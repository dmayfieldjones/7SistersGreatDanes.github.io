// The dog-page server. One entry point for API Gateway (HTTP API, payload v2). It checks the sign-in token, runs the same rules the demo
// follows (public/dog-api.js, the single copy of the rules), and saves what changed.
//
// POST /api/call   {"method": "...", "args": [...]}   with an optional  Authorization: Bearer <Cognito id token>
// GET  /api/health
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { searchDanesWorld, fetchPedigree } from './danesworld.mjs';
import { loadNetwork } from './network.mjs';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

// The calls a browser may make. Anything else (setActor, useLogin, importState, ...) does not exist as far as the outside world goes.
export const METHODS = new Set([
  'session', 'authors', 'lookup', 'find', 'lookupByName', 'findExternal', 'importExternal', 'addIdentifier', 'raiseDiff', 'agreeDiff', 'resolveDiff', 'reopenDiff', 'openDiffs', 'activityReport', 'fillPedigree', 'ourDogs', 'confirmDog', 'claimDog', 'unclaimDog', 'setVisibility', 'noteGalaxy', 'getDog', 'getPedigree',
  'openAncestor', 'saveFact', 'addRecord', 'flagClaim', 'correctClaim', 'hideClaim', 'suggestCategory',
  'wanted', 'markAdded', 'accountRequests', 'decideRequest', 'actionLog',
]);
const STATUS = { login_required: 401, forbidden: 403, not_found: 404, invalid: 400, rate_limited: 429 };
const MAX_BODY = 20000, MAX_STRING = 2000;

// The rules module keeps its state in one place, so calls are handled one at a time.
let chain = Promise.resolve();
const exclusive = (fn) => { const run = chain.then(fn, fn); chain = run.catch(() => {}); return run; };

let apiPromise = null;
function loadApi(dataDir) {
  if (!apiPromise) {
    apiPromise = (async () => {
      await import('../public/dog-api.js');
      const api = globalThis.DogAPI;
      api.setLoader(async (path) => JSON.parse(await readFile(join(dataDir, path.replace(/^\/data\//, '')), 'utf8')));
      await api.init();
      return api;
    })();
  }
  return apiPromise;
}

// arguments are plain data of a sane size: no functions, no huge strings, no deep nesting
function sane(v, depth = 0) {
  if (v === null || typeof v === 'number' || typeof v === 'boolean') return true;
  if (typeof v === 'string') return v.length <= MAX_STRING;
  if (depth > 3) return false;
  if (Array.isArray(v)) return v.length <= 30 && v.every((x) => sane(x, depth + 1));
  if (typeof v === 'object') { const k = Object.keys(v); return k.length <= 30 && k.every((x) => x.length <= 60 && sane(v[x], depth + 1)); }
  return false;
}

export function makeHandler({ store, verify, dataDir = join(HERE, '..', 'public', 'data'), adminUsers = ['dmj'], allowOrigin = '*', external = searchDanesWorld, externalPedigree = fetchPedigree, network = loadNetwork(join(HERE, '..', 'private')) }) {
  const admins = new Set(adminUsers.map((u) => u.toLowerCase()));
  const headers = {
    'content-type': 'application/json',
    'access-control-allow-origin': allowOrigin,
    'access-control-allow-headers': 'authorization,content-type',
    'access-control-allow-methods': 'POST,GET,OPTIONS',
    'cache-control': 'no-store',
  };
  const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });
  const error = (code, message, status) => reply(status || STATUS[code] || 500, { ok: false, error: { code, message } });

  return async function handler(event) {
    const http = (event.requestContext && event.requestContext.http) || {};
    const method = (http.method || '').toUpperCase(), path = event.rawPath || '';
    if (method === 'OPTIONS') return { statusCode: 204, headers, body: '' };
    if (method === 'GET' && path.endsWith('/health')) return reply(200, { ok: true });
    if (method !== 'POST' || !path.endsWith('/call')) return error('not_found', 'No such address.', 404);

    let raw = event.body || '';
    if (event.isBase64Encoded) raw = Buffer.from(raw, 'base64').toString();
    if (raw.length > MAX_BODY) return error('invalid', 'That request is too large.', 413);
    let req;
    try { req = JSON.parse(raw); } catch { return error('invalid', 'The request was not understood.', 400); }
    if (!req || typeof req.method !== 'string' || !METHODS.has(req.method)) return error('not_found', 'No such call.', 404);
    const args = req.args === undefined ? [] : req.args;
    if (!Array.isArray(args) || args.length > 4 || !sane(args)) return error('invalid', 'The request was not acceptable.', 400);

    // who is calling: only a token that verifies counts; a bad one is refused rather than treated as a visitor
    let who = null;
    const auth = (event.headers && (event.headers.authorization || event.headers.Authorization)) || '';
    if (auth) {
      const m = /^Bearer (.+)$/.exec(auth);
      try { if (!m) throw new Error('x'); who = await verify(m[1]); }
      catch { return error('login_required', 'Your sign-in could not be verified. Sign in again.', 401); }
    }
    // a visitor's page reports galaxy matches too; only a signed-in member's report may change the wanted list
    if (!who && req.method === 'noteGalaxy') return reply(200, { ok: true, result: { ok: true } });

    const api = await loadApi(dataDir);

    // one call against the saved state, retried if someone else saved first; throws {code, message} when the rules refuse
    const transact = (fn) => exclusive(async () => {
      for (let attempt = 0; attempt < 5; attempt++) {
        const { version, state } = await store.get();
        api.importState(state);
        const before = JSON.stringify(api.exportState());
        if (who) await api.useLogin({ username: who.username, name: who.name, admin: admins.has(who.username) });
        const result = await fn(api);
        const next = api.exportState();
        if (JSON.stringify(next) === before || await store.put(version, next)) return result;
        // someone else saved first: read again and redo the call
      }
      throw { code: 'internal', message: 'The server was busy. Try again.', status: 503 };
    });
    const fail = (e) => (e && e.code ? error(e.code, e.message, e.status) : error('internal', 'Something went wrong.', 500));

    try {
      if (req.method === 'findExternal') {
        // Ask another database for a dog, for a signed-in member, within their hourly share. The fetch happens outside the lock so a slow
        // site never holds everyone else up, and what comes back is saved on the server: a confirmation is checked against that copy.
        const q = String((args[0] && args[0].q) || '').trim().slice(0, 140);
        if (!q) return error('invalid', 'Enter a name or a registration number.');
        // 1. our own private network: instant, free, and no other site is asked
        if (network) {
          await transact((a) => a.externalBudget('network'));
          const found = network.search(q);
          if (found.length) return reply(200, { ok: true, result: { choices: await transact((a) => a.stashCandidates(found)) } });
          // no dog has exactly that name: a kennel name or part of a name shows the dogs that contain it (a short list, never the whole file)
          const part = network.searchPartial(q, 25);
          if (part.total) return reply(200, { ok: true, result: { choices: await transact((a) => a.stashCandidates(part.rows)), partial: { total: part.total, shown: part.rows.length, query: q } } });
        }
        // 2. nothing there: ask DANES World, within the member's smaller hourly share
        await transact((a) => a.externalBudget());
        let rows;
        try { rows = await external(q); } catch { return error('unavailable', 'DANES World could not be reached just now. Open the searches below yourself.', 503); }
        return reply(200, { ok: true, result: { choices: await transact((a) => a.stashCandidates(rows)) } });
      }
      if (req.method === 'getPedigree' && who && network && typeof network.ancestors === 'function') {
        // A page filled from the network saved only its first four generations (a whole pedigree per dog would fill the saved state). When a
        // signed-in member opens the page, the empty positions are read from the network instead, as deep as the page asks, and not saved.
        const res = await transact((a) => a.getPedigree.apply(a, args));
        const nodes = res && res.nodes, root = nodes && nodes[1];
        const reg = root && String(root[1] || '').split(' \u00b7 ')[0];
        const hit = reg && /\d{5,}/.test(reg) ? network.search(reg) : [];
        if (hit.length === 1 && hit[0].number && hit[0].number.toUpperCase().replace(/[^A-Z0-9]/g, '') === reg.toUpperCase().replace(/[^A-Z0-9]/g, '')) {
          const gens = Math.min(Math.max(Number(args[1]) || 8, 1), 10), more = network.ancestors(hit[0].netId, gens);
          for (const k of Object.keys(more)) {
            if (nodes[k]) continue;
            const v = more[k];
            nodes[k] = [String(v.name).slice(0, 120), String(v.number || '').slice(0, 30) + ' \u00b7 ' + String(v.color || '').slice(0, 20) + ' \u00b7 ' + (Number(k) % 2 ? 'F' : 'M') + ' \u00b7 ' + String(v.born || '').slice(0, 10), '', [], { health: 0, dna: 0 }];
          }
        }
        return reply(200, { ok: true, result: res });
      }
      if (req.method === 'fillPedigree') {
        // A page with no pedigree is filled in from our private network when the network has exactly one dog it could be: the same name, a
        // compatible sex, and the same birth year when both know it. Nothing is guessed; an unclear match is left for the member to confirm.
        if (!network) return reply(200, { ok: true, result: { attached: false } });
        const need = await transact((a) => a.pedigreeNeed(args[0]));
        if (!need.needs) return reply(200, { ok: true, result: { attached: false } });
        const yr = /^\d{4}/.test(need.born) ? need.born.slice(0, 4) : '';
        const hits = network.search(need.name).filter((c) => (!need.sex || !c.sex || c.sex === need.sex) && (!yr || !c.born || c.born.slice(0, 4) === yr));
        if (hits.length !== 1) return reply(200, { ok: true, result: { attached: false } });
        const ped = network.pedigree(hits[0].netId);
        return reply(200, { ok: true, result: await transact((a) => a.attachPedigree(args[0], ped)) });
      }
      if (req.method === 'importExternal') {
        // Confirming a dog: one more request to the same site for its pedigree, so its ancestors come with it. If that fails the dog is still
        // added, just without ancestors. The pedigree is passed in by the server alone; whatever else the browser sent is ignored.
        const cand = await transact((a) => a.externalCandidate(args[0]));
        let ped = null;
        if (cand.source === 'network' && network) ped = network.pedigree(cand.netId);
        else if (cand.siteId) { try { ped = await externalPedigree(cand.siteId); } catch { ped = null; } }
        return reply(200, { ok: true, result: await transact((a) => a.importExternal(args[0], ped)) });
      }
      return reply(200, { ok: true, result: await transact((a) => a[req.method].apply(a, args)) });
    } catch (e) { return fail(e); }
  };
}
