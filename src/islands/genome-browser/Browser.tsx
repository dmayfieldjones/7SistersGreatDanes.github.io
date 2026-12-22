import { lazy, Suspense, useMemo, useRef, useState } from 'react'

import AgingStory from './AgingStory'
import { prefetchDog10kSvVcf } from './dog10kSvSource'
import BreedDots from './BreedDots'
import GeneStrip, { type StripRow } from './GeneStrip'
import GenomeIdeogram, { type ChromosomeInfo } from './GenomeIdeogram'
import type {
  CuratedGeneFeature,
  StoryMarker,
  StoryTrackId,
} from './JBrowseEmbed'

const JBrowseEmbed = lazy(() => import('./JBrowseEmbed'))

const DEFAULT_LOCATION = 'chr18:48,769,443-48,973,311'

interface TourStop {
  label: string
  gene: string
  hook: string
  // A second locus this stop's story genuinely depends on — shown alongside
  // `gene`, not just linked to, since the story doesn't make sense with only
  // one half of it.
  companionGene?: string
  // Other catalog genes the story covers: lit up on the chromosomes and
  // described in their own accordion.
  relatedGenes?: string[]
  // The gene category this story belongs to: opening the story turns on that
  // filter button, so the button and the chromosome map agree.
  category?: string
  intro?: string
  // Overrides the gene's own catalog coordinates for the live browser's
  // default view — for a story about a variant near, not inside, the gene
  // body (e.g. a duplication whose breakpoints sit outside it).
  location?: string
  // Evidence tracks for the live browser beyond the gene tracks. Only set
  // where that data is actually the story — at other loci it is unrelated
  // noise that suggests a finding that isn't there.
  tracks?: StoryTrackId[]
  // A small explainer drawn above the live browser for stories whose idea is
  // easier to see as a picture than as a genome track.
  diagram?: 'coat' | 'aging'
  // A static picture of the locus (no live browser needed to follow the story).
  strip?: 'coat' | 'fgf4' | 'amy2b' | 'behavior'
  // Specific published variants to mark on the browser.
  markers?: StoryMarker[]
  // Several places to look at for one story, switched between with buttons
  // above the browser — for a story that spans more than one gene.
  // 'optional': the written story and pictures carry it, and the live browser
  // opens only when the reader asks for it.
  // 'none': the story is told entirely by its pictures; no live browser.
  browser?: 'optional' | 'none'
  views?: {
    label: string
    location: string
    note: string
    // Overrides the story's `tracks` while this view is showing.
    tracks?: StoryTrackId[]
  }[]
}

// Three loci with a real, tellable story — each an exact-match `name` from
// categories2.tsv, so a click reuses the same lookup as the search box.
const TOUR_STOPS: TourStop[] = [
  {
    label: 'Coat pattern',
    gene: 'M Locus Merle premelanosome protein (PMEL17/SILV)',
    companionGene: 'H Locus Harlequin proteasome 20S subunit beta 7 (PSMB7)',
    diagram: 'coat',
    strip: 'coat',
    browser: 'optional',
    tracks: ['coat'],
    markers: [
      {
        // Exact site from the SINE junction unitigs in the Danes: the last
        // base of a 13-bp target-site duplication (chr10:644,501-644,513).
        refName: 'chr10',
        start: 644512,
        end: 644513,
        name: 'Merle insertion',
        description:
          'Merle: a SINE inserted at the boundary of PMEL intron 10 and exon 11 (Clark et al. 2006), chr10:644,513 in canFam4.',
      },
      {
        // OMIA lists this at canFam3 chr9:58,530,295 (T>G, c.146T>G, p.V49G);
        // lifted to canFam4 with UCSC's canFam3ToCanFam4 chain, where the
        // Dog10K SNP callset also has exactly this T>G.
        refName: 'chr9',
        start: 58614852,
        end: 58614853,
        name: 'Harlequin variant (PSMB7 T>G)',
        description:
          'Harlequin: PSMB7 c.146T>G, p.V49G (Clark et al. 2011), chr9:58,614,853 in canFam4.',
      },
    ],
    hook: 'Why do some Great Danes look like a black-and-white patchwork? It takes two genes stacked on top of each other.',
    intro:
      "This pattern comes from two genes. Merle, shown below, lays down random patches of diluted pigment by itself, and that pattern alone is recognized in Great Danes. Harlequin is what geneticists call a dominant modifier: a modifier changes how another gene's effect looks and does nothing alone, and dominant means one copy is enough. Harlequin acts only on merle. With one copy of harlequin on top of merle, the dilution is removed, which leaves solid black patches on white in place of the softer merle mottling. No dog with two copies has been found, which suggests those puppies are lost early in pregnancy. Breeders ran harlequin programs for a century before anyone knew the genetics: a 1988 study first argued that harlequin was a modified merle, and DNA work later found both genes. Merle was a disqualifying fault until the AKC accepted it in 2019. The length of the merle insertion also matters, because the longer a repetitive stretch inside it, the stronger the pattern, from 'cryptic' merles that look solid to the longest versions, found in harlequins.",
  },
  {
    label: 'Height',
    gene: 'FGF4',
    strip: 'fgf4',
    browser: 'optional',
    tracks: ['fgf4'],
    hook: 'Why are Great Danes so tall? Short-legged breeds carry an extra copy of FGF4, and Great Danes do not.',
  },
  {
    label: 'Health',
    gene: 'PRKCZ',
    browser: 'optional',
    hook: 'The health scare every Great Dane owner knows, found in the genome.',
  },
]

interface MoreStory extends TourStop {
  theme: string
}

// A second, deliberately separate tier: the flagship tour above stays fixed
// at three stops so it never dilutes into a browsable catalog, and this is
// where additional stories go instead as the collection grows — grouped by
// theme rather than appended to one flat, ever-longer list.
const MORE_STORIES: MoreStory[] = [
  {
    theme: 'Origins',
    label: 'The starch gene',
    gene: 'AMY2B',
    strip: 'amy2b',
    browser: 'optional',
    hook: 'Why are dogs better than wolves at digesting starch?',
    location: 'chr6:47,370,000-47,398,000',
    tracks: ['sv'],
    intro:
      "Most dogs carry a duplication of this gene that wolves lack, and it is a well-documented sign of domestication. Extra copies of the gene mean more of the enzyme that digests starch, which let early dogs live on grain and food scraps around human settlements. Below, the duplication is called in 8 of the 12 long-read genomes in our structural-variant data, including Zoey, our Great Dane. The other four, including the Greenland Wolf and the dingo, have no duplication call, and a missing call does not show that the duplication is absent.",
  },
  {
    theme: 'Aging',
    label: 'Aging and size',
    gene: 'IGF1',
    diagram: 'aging',
    browser: 'none',
    hook: 'Big dogs live shorter lives, and a new study finds that their DNA ages faster.',
    intro:
      "Small breeds can live up to twice as long as giant ones. The Dog Aging Project (Mariner, McCoy et al., Science, October 2026) asked whether big dogs die earlier or age faster. They measured methylation, chemical tags on DNA that change predictably with age, in 1,640 blood samples from 894 pet dogs, and found that larger dogs, and males, age faster by this molecular clock. The biggest differences were in transposons, the 'jumping genes' that make up a large share of the genome. Transposons lose tags with age, which can wake them up, and they lose tags faster in larger dogs, most of all in the youngest LINE-1 families. The authors caution that the pattern in tags does not show cause, because they did not measure transposon activity. The pictures above use the study's public data.",
  },
  {
    theme: 'Behavior',
    label: 'Personality',
    category: 'behavior',
    gene: 'PHIP',
    relatedGenes: ['IRAK1BP1', 'NTNG1', 'PRMT6', 'GPR35', 'RAMP1'],
    strip: 'behavior',
    browser: 'optional',
    hook: 'Do the genes behind a bold or friendly dog also shape human personality?',
    markers: [
      {
        refName: 'chr12',
        start: 40043579,
        end: 40043580,
        name: 'Boldness variant',
        description:
          'Lead variant for boldness after a surprising event (Gnanadesikan et al. 2026), chr12:40,043,580 in canFam4.',
      },
      {
        refName: 'chr6',
        start: 44898300,
        end: 44898301,
        name: 'Closeness variant (chr6)',
        description:
          'Lead variant for time spent close to a person (Gnanadesikan et al. 2026), chr6:44,898,301 in canFam4.',
      },
      {
        refName: 'chr25',
        start: 50895534,
        end: 50895535,
        name: 'Closeness variant (GPR35)',
        description:
          'Lead variant for time spent close to a person (Gnanadesikan et al. 2026), chr25:50,895,535 in canFam4.',
      },
      {
        refName: 'chr25',
        start: 48758023,
        end: 48758024,
        name: 'Self-control variant',
        description:
          'Lead variant for inhibitory control in the cylinder task (Gnanadesikan et al. 2026), chr25:48,758,024 in canFam4.',
      },
    ],
    views: [
      {
        label: 'Boldness (PHIP)',
        location: 'chr12:40020000-40250000',
        note: 'The marker is the variant most strongly associated with boldness after a surprising event. It lies between genes, with IRAK1BP1 and PHIP to its right.',
      },
      {
        label: 'Closeness (NTNG1, PRMT6)',
        location: 'chr6:44480000-45040000',
        note: 'The marker is a variant associated with time spent close to a person. PRMT6 is the nearest gene, and NTNG1 is the long gene to the left.',
      },
      {
        label: 'Closeness (GPR35)',
        location: 'chr25:50880000-50902000',
        note: 'The marker is another of the four variants associated with time spent close to a person. It lies inside GPR35.',
      },
      {
        label: 'Self-control (RAMP1)',
        location: 'chr25:48703000-48780000',
        note: 'The marker is the variant most strongly associated with self-control. It lies inside a non-coding RNA gene, just past the end of RAMP1.',
      },
    ],
    intro:
      "Researchers at the University of Arizona and Canine Companions (Gnanadesikan et al., PLOS Genetics, December 2026) gave 1,089 Labradors, golden retrievers and their crosses the same set of behavior tests, then compared the results with the dogs' DNA. Nine places in the genome were associated with self-control, relearning a task, interest in people, or boldness. The six genes shown here are the candidates the authors discuss at four of those places. None of the variants changes a protein, so they may affect when and where a nearby gene is switched on. Each place has a small effect. The DNA differences measured across the whole genome explained about 27% of the variation in boldness after a surprise, and the region beside PHIP explained about 1%. Most of the genetic part is spread over many genes, as it is in human personality, and the other 73% was not explained by the DNA measured. The link to people comes from comparing whole sets of genes. Genes associated with staying close to a person overlapped with genes tied to extraversion in people, and genes associated with boldness overlapped with genes tied to human temperament. Of the six genes here, only RAMP1 is on any of those human lists, and one match in six could easily be chance. The human lists come mostly from people of European ancestry. The overlap suggests that dogs and people share some of the biology of personality, but it does not show that any one of these genes shapes personality in people. No Great Danes were tested. The results still need to be repeated in other dogs, and the authors caution against assuming that they hold beyond this group.",
  },
]

const AMY2B_ROWS: StripRow[] = [
  { label: 'Great Dane (Zoey)', state: 'yes', group: 'Dogs' },
  { label: 'Bernese (BD)', state: 'yes' },
  { label: 'Bernese (OD)', state: 'yes' },
  { label: 'German Shepherd (Mischka)', state: 'yes' },
  { label: 'Basenji (China)', state: 'yes' },
  { label: 'Boxer (Tasha)', state: 'yes' },
  { label: 'Labrador (Yella)', state: 'yes' },
  { label: 'Cairn Terrier (CA611)', state: 'yes' },
  { label: 'German Shepherd (Nala)', state: 'none' },
  { label: 'Basenji (Wags)', state: 'none' },
  { label: 'Dingo (Sandy)', state: 'none', group: 'Wild canids' },
  { label: 'Greenland Wolf', state: 'none' },
]

function StoryStrip({ kind }: { kind: NonNullable<TourStop['strip']> }) {
  switch (kind) {
    case 'coat':
      return (
        <>
          <GeneStrip
            title="Merle: PMEL on chromosome 10"
            chr="chr10"
            start={640000}
            stop={656000}
            genes={[{ name: 'PMEL', start: 644259, stop: 651766 }]}
            markers={[
              {
                pos: 644513,
                label: 'Merle SINE insertion',
                note: 'Found in the sequencing reads of 3 of the 8 Great Danes.',
              },
            ]}
          />
          <GeneStrip
            title="Harlequin: PSMB7 on chromosome 9"
            chr="chr9"
            start={58600000}
            stop={58690000}
            genes={[{ name: 'PSMB7', start: 58614281, stop: 58677679 }]}
            markers={[{ pos: 58614853, label: 'T>G (p.V49G)' }]}
            caption="Two genes on two different chromosomes. Harlequin changes the coat only on top of merle."
          />
        </>
      )
    case 'fgf4':
      return <BreedDots />
    case 'behavior':
      return (
        <>
          <GeneStrip
            title="Boldness after a surprise: chromosome 12"
            chr="chr12"
            start={40020000}
            stop={40250000}
            genes={[
              { name: 'IRAK1BP1', start: 40060083, stop: 40086305 },
              { name: 'PHIP', start: 40102603, stop: 40234495 },
            ]}
            markers={[{ pos: 40043580, label: 'Boldness variant' }]}
          />
          <GeneStrip
            title="Staying close to a person: chromosome 6"
            chr="chr6"
            start={44480000}
            stop={45040000}
            genes={[
              { name: 'NTNG1', start: 44504683, stop: 44821791 },
              {
                name: 'PRMT6',
                start: 44890485,
                stop: 44893116,
                labelLeft: true,
              },
            ]}
            markers={[{ pos: 44898301, label: 'Closeness variant' }]}
          />
          <GeneStrip
            title="Staying close to a person: chromosome 25"
            chr="chr25"
            start={50880000}
            stop={50902000}
            genes={[
              { name: 'GPR35', start: 50882551, stop: 50897299 },
            ]}
            markers={[{ pos: 50895535, label: 'Closeness variant' }]}
          />
          <GeneStrip
            title="Self-control: chromosome 25"
            chr="chr25"
            start={48703000}
            stop={48780000}
            genes={[
              { name: 'RAMP1', start: 48710077, stop: 48748033 },
              {
                name: 'Non-coding RNA',
                start: 48754680,
                stop: 48768183,
                labelLeft: true,
              },
            ]}
            markers={[{ pos: 48758024, label: 'Self-control variant' }]}
            caption="Each dot is the DNA variant most strongly associated with the behavior at that place, in a study of 1,089 retrievers. The genes drawn are the candidates nearby; which ones matter is not yet known. Other non-coding genes in these windows are left out."
          />
        </>
      )
    case 'amy2b':
      return (
        <GeneStrip
          title="AMY2B on chromosome 6"
          chr="chr6"
          start={47365000}
          stop={47400000}
          genes={[{ name: 'AMY2B', start: 47381288, stop: 47388483 }]}
          span={{
            start: 47375677,
            stop: 47390529,
            label: '~15 kb duplication',
          }}
          rows={AMY2B_ROWS}
          rowsNote="8 of the 10 dogs have a duplication call. Neither the dingo nor the wolf does."
          caption="Red bar: duplication called in that sample. Dashed line: no call, which does not show the duplication is absent."
        />
      )
  }
}

// The 12 long-read dog genomes in the Dog10K structural-variant track, and
// which breed each one is — mirrors public/data/dog10k-svs-samples.tsv,
// which the live browser uses to group and label the same 12 rows by breed.
const DOG10K_SV_SAMPLES = [
  { sample: 'Zoey', breed: 'Great Dane' },
  { sample: 'BD', breed: 'Bernese Mountain Dog' },
  { sample: 'OD', breed: 'Bernese Mountain Dog' },
  { sample: 'Mischka', breed: 'German Shepherd' },
  { sample: 'Nala', breed: 'German Shepherd' },
  { sample: 'China', breed: 'Basenji' },
  { sample: 'Wags', breed: 'Basenji' },
  { sample: 'Tasha', breed: 'Boxer' },
  { sample: 'Yella', breed: 'Labrador Retriever' },
  { sample: 'CA611', breed: 'Cairn Terrier' },
  { sample: 'Sandy', breed: 'Dingo' },
  { sample: 'mCanLor', breed: 'Greenland Wolf' },
]

// A gene's own coordinates fill the whole view, which leaves nothing around
// it to make sense of — pad each side by a few gene-lengths (at least 15 kb)
// so neighboring genes and repeats are visible for context.
function padLocation(location?: string) {
  const match = location?.replaceAll(',', '').match(/^(.+):(\d+)-(\d+)$/)
  if (!match) return location
  const [, chr, start, end] = match
  const flank = Math.max((Number(end) - Number(start)) * 3, 15000)
  return `${chr}:${Math.max(1, Number(start) - flank)}-${Number(end) + flank}`
}

const COAT_PATCHES = [
  [18, 20, 11, 7],
  [44, 12, 9, 8],
  [62, 28, 13, 8],
  [30, 38, 10, 6],
  [78, 14, 7, 6],
  [86, 40, 8, 7],
  [52, 46, 9, 5],
]

function CoatSwatch({ base, patch }: { base: string; patch?: string }) {
  return (
    <svg viewBox="0 0 100 56" className="genome-coat-swatch" aria-hidden="true">
      <clipPath id={`coat-${base.slice(1)}`}>
        <rect width="100" height="56" rx="10" />
      </clipPath>
      <g clipPath={`url(#coat-${base.slice(1)})`}>
        <rect width="100" height="56" fill={base} stroke="#bbb" />
        {patch
          ? COAT_PATCHES.map(([cx, cy, rx, ry]) => (
              <ellipse
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                fill={patch}
              />
            ))
          : null}
      </g>
    </svg>
  )
}

function CoatDiagram() {
  return (
    <div className="genome-coat-diagram">
      <div className="genome-coat-step">
        <CoatSwatch base="#1a1a1a" />
        <strong>Neither gene</strong>
        <span>Solid coat</span>
      </div>
      <span className="genome-coat-plus">+ merle &rarr;</span>
      <div className="genome-coat-step">
        <CoatSwatch base="#8a8a90" patch="#1a1a1a" />
        <strong>Merle gene</strong>
        <span>Random patches of diluted pigment</span>
      </div>
      <span className="genome-coat-plus">+ harlequin &rarr;</span>
      <div className="genome-coat-step">
        <CoatSwatch base="#ffffff" patch="#1a1a1a" />
        <strong>Merle + harlequin</strong>
        <span>
          The harlequin gene is a dominant modifier of merle: one copy removes
          the dilution, leaving solid black patches on white
        </span>
      </div>
    </div>
  )
}

interface DescriptionComponentProps {
  geneEntry: Record<string, string>
}

function DescriptionComponent({ geneEntry }: DescriptionComponentProps) {
  return (
    <div className="genome-description">
      <strong>{geneEntry.name}</strong> - {geneEntry.summary}{' '}
      {geneEntry.citations?.split(';').map((citation, idx) => (
        <a key={citation} target="_blank" href={geneEntry[`doi${idx + 1}`]}>
          {citation}
        </a>
      ))}
      {geneEntry.location ? (
        <ul className="genome-description-links">
          <li>
            <a
              href={`https://jbrowse.org/code/jb2/main/?config=/ucsc/canFam4/config.json&assembly=canFam4&loc=${geneEntry.location}&tracks=canFam4-ncbiRefSeq`}
              target="_blank"
            >
              Link to JBrowse (canFam4)
            </a>
          </li>
        </ul>
      ) : null}
    </div>
  )
}

interface BrowserProps {
  geneCategories: Record<string, string>[]
  chromosomes: ChromosomeInfo[]
}

export default function Browser({ geneCategories, chromosomes }: BrowserProps) {
  const [type, setType] = useState('all')
  const [gene, setGene] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [showCompanion, setShowCompanion] = useState(false)
  const [viewIndex, setViewIndex] = useState(0)
  const [liveBrowserOpen, setLiveBrowserOpen] = useState(false)
  const storyRef = useRef<HTMLDivElement>(null)

  // Treat 'all' and empty string the same - show all genes
  const effectiveType = type === '' ? 'all' : type

  const categories = [
    ...new Set<string>(geneCategories.map(entry => entry.type)),
  ].toSorted()

  const placedGenes = geneCategories.filter(entry => !!entry.location)
  const unplacedGenes = geneCategories.filter(entry => !entry.location)
  const moreStoryThemes = [...new Set(MORE_STORIES.map(story => story.theme))]

  const geneEntry = geneCategories.find(entry => entry.name === gene)
  const activeTourStop = [...TOUR_STOPS, ...MORE_STORIES].find(
    stop => stop.gene === gene,
  )
  const companionEntry = geneCategories.find(
    entry => entry.name === activeTourStop?.companionGene,
  )

  const relatedEntries = geneCategories.filter(entry =>
    activeTourStop?.relatedGenes?.includes(entry.name),
  )

  const annotations = placedGenes.flatMap(entry => {
    const { location, name, type: category } = entry
    const [chrRaw, rest] = location.split(':')
    const range = rest?.split('-')
    if (!range || range.length !== 2) return []
    return [
      {
        chr: chrRaw.replace('chr', ''),
        start: Number(range[0].replaceAll(',', '')),
        stop: Number(range[1].replaceAll(',', '')),
        name,
        category,
      },
    ]
  })

  const curatedGenes: CuratedGeneFeature[] = useMemo(
    () =>
      annotations.map(({ chr, start, stop, name, category }) => ({
        refName: chr.startsWith('chr') ? chr : `chr${chr}`,
        start: start - 1,
        end: stop,
        name,
        category,
      })),
    [annotations],
  )

  const liveLocation = (
    activeTourStop?.views?.[viewIndex]?.location ??
    activeTourStop?.location ??
    padLocation(
      (showCompanion ? companionEntry?.location : undefined) ??
        geneEntry?.location,
    ) ??
    DEFAULT_LOCATION
  ).replaceAll(',', '')

  const categoryGenes =
    effectiveType !== 'all'
      ? placedGenes
          .filter(entry => entry.type === effectiveType)
          .toSorted((a, b) => a.name.localeCompare(b.name))
      : []

  // Categories whose genes carry a `group` in the catalog are listed under
  // those headings; the rest are one unlabeled list.
  const categoryGroups = [
    ...new Set(categoryGenes.map(entry => entry.group ?? '')),
  ].toSorted()

  const searchMatches = searchQuery.trim()
    ? geneCategories
        .filter(entry =>
          entry.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
        )
        .slice(0, 8)
    : []

  function selectGene(name: string) {
    setGene(name)
    setShowCompanion(false)
    setViewIndex(0)
    setSearchQuery('')
    setSearchOpen(false)
  }

  // Picking a gene from the whole-genome explorer changes what the stage above
  // shows, which is off-screen by then — bring it back into view.
  function selectGeneFromExplorer(name: string) {
    selectGene(name)
    requestAnimationFrame(() => {
      storyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  function selectType(newType: string) {
    setType(newType)
    setGene('')
  }

  function openTourStop(stop: TourStop) {
    selectGene(stop.gene)
    setType(stop.category ?? 'all')
    // Start the live browser loading now, in the background, but scroll to
    // the written story first — by the time someone reads it and scrolls
    // past the karyotype themselves, the browser below is more likely to
    // have already finished loading its tracks.
    if (stop.browser !== 'optional') {
      prefetchDog10kSvVcf()
      setLiveBrowserOpen(true)
    }
    requestAnimationFrame(() => {
      storyRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  const storyTracks = useMemo(
    () =>
      activeTourStop?.views?.[viewIndex]?.tracks ??
      activeTourStop?.tracks ??
      [],
    [activeTourStop, viewIndex],
  )
  const markers = useMemo(() => activeTourStop?.markers ?? [], [activeTourStop])
  const storyGenes = useMemo(
    () =>
      [
        activeTourStop?.gene,
        activeTourStop?.companionGene,
        ...(activeTourStop?.relatedGenes ?? []),
      ].filter((name): name is string => !!name),
    [activeTourStop],
  )
  const showSvTrack = storyTracks.includes('sv')
  const showStage = !!gene || liveBrowserOpen
  const stageTitle = activeTourStop?.label ?? geneEntry?.name

  return (
    <div>
      <div className="content">
        <main className="content-wrapper">
          <section className="hero-section">
            <img
              src="/img/Colorlogo_nobackground.png"
              alt="7Sisters Farm Logo"
              width={300}
              height="auto"
              className="hero-logo"
              loading="lazy"
              style={{ margin: '0 auto' }}
            />
          </section>
          <h1 className="genome-page-title">
            <span className="accent-color">7</span>Sisters Genome Browser
            <span className="genome-page-subtitle"> (CanFam4)</span>
          </h1>
        </main>
      </div>
      <div className="content">
        <main className="content-wrapper">
          <section className="genome-tour">
            <img
              src="/img/close-up-puppy-faces-cart-illinois-corn-field-sunset.jpg"
              alt="Great Dane puppies in a wagon at 7Sisters Farm"
              className="genome-tour-photo"
              loading="lazy"
            />
            <div className="genome-tour-body">
              <h2 className="genome-tour-title">Take the tour</h2>
              <p className="genome-tour-intro">
                Three places in a Great Dane&rsquo;s genome, with a story for
                each.
              </p>
              <div className="genome-tour-cards">
                {TOUR_STOPS.map(stop => (
                  <button
                    key={stop.gene}
                    type="button"
                    className={
                      'genome-tour-card' +
                      (stop.gene === gene ? ' genome-tour-card-active' : '')
                    }
                    onClick={() => openTourStop(stop)}
                  >
                    <span className="genome-tour-card-label">{stop.label}</span>
                    <span className="genome-tour-card-hook">{stop.hook}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
          {MORE_STORIES.length ? (
            <section className="genome-more-stories">
              <h3 className="genome-more-stories-title">More stories</h3>
              {moreStoryThemes.map(theme => (
                <div key={theme} className="genome-more-stories-theme">
                  <div className="genome-more-stories-theme-label">{theme}</div>
                  <div className="genome-more-stories-list">
                    {MORE_STORIES.filter(story => story.theme === theme).map(
                      story => (
                        <button
                          key={story.gene}
                          type="button"
                          className="genome-more-stories-item"
                          onClick={() => openTourStop(story)}
                        >
                          <span className="genome-more-stories-item-label">
                            {story.label}
                          </span>
                          <span className="genome-more-stories-item-hook">
                            {story.hook}
                          </span>
                        </button>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </section>
          ) : null}

          <div className="genome-stage" ref={storyRef}>
            {showStage ? (
              <>
                <div className="genome-stage-header">
                  {stageTitle ? (
                    <h2 className="genome-stage-title">{stageTitle}</h2>
                  ) : null}
                  {activeTourStop ? (
                    <p className="genome-stage-hook">{activeTourStop.hook}</p>
                  ) : null}
                </div>
                {activeTourStop?.diagram === 'coat' ? <CoatDiagram /> : null}
                {activeTourStop?.diagram === 'aging' ? <AgingStory /> : null}
                {activeTourStop?.strip ? (
                  <StoryStrip kind={activeTourStop.strip} />
                ) : null}
                {activeTourStop?.views &&
                activeTourStop.browser !== 'none' &&
                (activeTourStop.browser !== 'optional' || liveBrowserOpen) ? (
                  <>
                    <div className="genome-locus-switch" role="group">
                      <span>Show in the browser:</span>
                      {activeTourStop.views.map((view, index) => (
                        <button
                          key={view.label}
                          type="button"
                          className={
                            'genome-pill' +
                            (viewIndex === index ? ' genome-pill-active' : '')
                          }
                          onClick={() => setViewIndex(index)}
                        >
                          {view.label}
                        </button>
                      ))}
                    </div>
                    <p className="genome-locus-note">
                      {activeTourStop.views[viewIndex]?.note}
                    </p>
                  </>
                ) : null}
                {companionEntry && liveBrowserOpen ? (
                  <div className="genome-locus-switch" role="group">
                    <span>Show in the browser:</span>
                    {[
                      { label: 'Merle gene (PMEL)', companion: false },
                      { label: 'Harlequin gene (PSMB7)', companion: true },
                    ].map(({ label, companion }) => (
                      <button
                        key={label}
                        type="button"
                        className={
                          'genome-pill' +
                          (showCompanion === companion
                            ? ' genome-pill-active'
                            : '')
                        }
                        onClick={() => setShowCompanion(companion)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                ) : null}
                {companionEntry && liveBrowserOpen && showCompanion ? (
                  <p className="genome-locus-note">
                    The blue marker is the published harlequin change (a T
                    swapped for a G in exon 2). Of the 8 Great Danes in the top
                    rows, whose coat colors were not recorded, 2 carry one copy
                    of the G, as expected for harlequin dogs, which carry
                    exactly one. Among the 1,987 dogs in the Dog10K callset
                    (which has no Great Danes), only a single village dog from
                    Peru has it.
                  </p>
                ) : null}
                {activeTourStop?.browser === 'none' ? null : liveBrowserOpen ? (
                  <Suspense
                    fallback={
                      <div className="genome-live-loading">
                        Loading genome browser&hellip;
                      </div>
                    }
                  >
                    <JBrowseEmbed
                      // The view state is built once from its props, so a story
                      // with different markers needs a fresh one.
                      key={markers.map(marker => marker.name).join('|')}
                      curatedGenes={curatedGenes}
                      location={liveLocation}
                      storyTracks={storyTracks}
                      markers={markers}
                      hideControls={activeTourStop?.diagram === 'aging'}
                      hideRefSeq={activeTourStop?.diagram === 'aging'}
                    />
                  </Suspense>
                ) : (
                  <button
                    type="button"
                    className="genome-live-toggle"
                    onClick={() => {
                      prefetchDog10kSvVcf()
                      setLiveBrowserOpen(true)
                    }}
                  >
                    {activeTourStop?.browser === 'optional'
                      ? 'Explore the data in the genome browser (optional)'
                      : `Open live genome browser${geneEntry ? `: ${geneEntry.name}` : ''}`}
                  </button>
                )}
                <div className="genome-accordions" key={gene}>
                  {activeTourStop?.intro ? (
                    <details className="genome-accordion">
                      <summary>The story</summary>
                      <p className="genome-accordion-body">
                        {activeTourStop.intro}
                      </p>
                    </details>
                  ) : null}
                  {geneEntry ? (
                    <details className="genome-accordion">
                      <summary>About this gene</summary>
                      <div className="genome-accordion-body">
                        <DescriptionComponent geneEntry={geneEntry} />
                      </div>
                    </details>
                  ) : null}
                  {companionEntry ? (
                    <details className="genome-accordion">
                      <summary>The companion gene</summary>
                      <div className="genome-accordion-body">
                        <DescriptionComponent geneEntry={companionEntry} />
                      </div>
                    </details>
                  ) : null}
                  {relatedEntries.length ? (
                    <details className="genome-accordion">
                      <summary>The other genes in this story</summary>
                      <div className="genome-accordion-body">
                        {relatedEntries.map(entry => (
                          <DescriptionComponent
                            key={entry.name}
                            geneEntry={entry}
                          />
                        ))}
                      </div>
                    </details>
                  ) : null}
                </div>
              </>
            ) : null}
            <div className="genome-accordions">
              {activeTourStop?.browser === 'none' ? null : (
                <details className="genome-accordion">
                  <summary>What the live browser shows</summary>
                  <div className="genome-accordion-body">
                    <p>
                      An in-page JBrowse view of the CanFam4 assembly: our
                      curated gene catalog (red) and the full NCBI RefSeq gene
                      annotation.
                      {storyTracks.includes('coat')
                        ? ' Below them, SNP genotypes, one row per dog, at common variant sites in each gene\u2019s region: 8 Great Danes (top, genotyped from Logan\u2019s assembled public sequencing data) against 34 other dogs (32 from 12 breeds, plus 2 wolves). The merle insertion itself is one row at the PMEL site, found by searching each dog\u2019s assembled sequence for the insertion\u2019s junctions. Switch between the two genes above.'
                        : null}
                      {storyTracks.includes('fgf4')
                        ? ' Below them, the footprint of the FGF4 retrocopy in 38 dogs from 10 breeds. All 19 short-legged dogs (Dachshund, Basset Hound, Cardigan Corgi, Cocker Spaniel, Lhasa Apso) carry two deletions at the FGF4 introns, which indicate an extra, intron-free copy elsewhere in the genome. None of the 19 dogs from five large breeds (Mastiff, Saint Bernard, Newfoundland, Scottish Deerhound, Bullmastiff) do. Great Danes are not in this cohort, so these large breeds, which we picked, stand in.'
                        : null}
                      {storyTracks.includes('methylation')
                        ? ' Below them, methylation (the share of DNA copies carrying the chemical tag) at the sites the Dog Aging Project sequenced, pooled across 268 dogs under 3 and 377 dogs aged 8 and older.'
                        : null}
                      {storyTracks.includes('lineLoss')
                        ? ' Below them, how much methylation each jumping-gene site loses per year of age, in smaller dogs, in larger dogs, and the difference (our analysis of the Dog Aging Project data, split at the median predicted adult size).'
                        : null}
                      {showSvTrack
                        ? ' Below them, a structural-variant track genotyped in 12 named samples (10 dogs, a dingo and a wolf), with one row per sample, grouped by breed. One of the dogs is a Great Dane.'
                        : storyTracks.length
                          ? null
                          : ' Each story adds the evidence tracks that apply to it.'}
                    </p>
                    {showSvTrack ? (
                      <table className="genome-sv-samples-table">
                        <tbody>
                          {DOG10K_SV_SAMPLES.map(({ sample, breed }) => (
                            <tr key={sample}>
                              <td>{sample}</td>
                              <td>{breed}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : null}
                  </div>
                </details>
              )}
              <details className="genome-accordion">
                <summary>How this browser is built</summary>
                <ul className="genome-accordion-body">
                  <li>
                    Reference sequence: UCSC canFam4 / UU_Cfam_GSD_1.0, read
                    directly from{' '}
                    <a
                      href="https://hgdownload.soe.ucsc.edu/goldenPath/canFam4/"
                      target="_blank"
                    >
                      hgdownload.soe.ucsc.edu
                    </a>
                    .
                  </li>
                  <li>
                    Gene annotation: the full NCBI RefSeq set for canFam4, from
                    JBrowse&rsquo;s own hosted UCSC mirror.
                  </li>
                  <li>
                    Structural variants: 12 long-read dog genomes, including the
                    Great Dane reference assembly &ldquo;Zoey&rdquo; (
                    <a
                      href="https://doi.org/10.1073/pnas.2016274118"
                      target="_blank"
                    >
                      Halo et al., 2021, PNAS
                    </a>
                    ), genotyped by{' '}
                    <a
                      href="https://doi.org/10.5281/zenodo.14968874"
                      target="_blank"
                    >
                      Schall &amp; Kidd, 2025
                    </a>
                    .
                  </li>
                  <li>
                    Methylation (Aging story): the Dog Aging Project&rsquo;s
                    public data from{' '}
                    <a
                      href="https://doi.org/10.1126/science.aeb2986"
                      target="_blank"
                    >
                      Mariner, McCoy et al., 2026, Science
                    </a>{' '}
                    (
                    <a
                      href="https://doi.org/10.5281/zenodo.20709041"
                      target="_blank"
                    >
                      Zenodo, CC BY 4.0
                    </a>
                    ), re-analyzed by us at LINE repeats from UCSC RepeatMasker.
                    Our simplified analysis is not the authors&rsquo;.
                  </li>
                  <li>
                    Curated gene catalog: our own, {geneCategories.length}{' '}
                    genes. So far{' '}
                    {geneCategories.filter(entry => entry.citations).length} of
                    them link to published sources, and we are adding the rest.
                  </li>
                  <li>
                    Built with{' '}
                    <a href="https://jbrowse.org" target="_blank">
                      JBrowse 2
                    </a>
                    , the open-source genome browser platform.
                  </li>
                </ul>
              </details>
            </div>
          </div>
        </main>
      </div>
      <div className="content">
        <main className="content-wrapper">
          <p className="genome-explore-intro">
            Each bar is one dog chromosome from the CanFam4 reference, drawn to
            scale; the small tick is the centromere, dividing the p (short) and
            q (long) arms. Colored dots mark genes we&rsquo;ve placed. Hover a
            dot for details, or click it to read the gene&rsquo;s story above.
            Picking a story lights up its genes here.
          </p>
          <div className="genome-controls">
            <div className="genome-search">
              <input
                type="text"
                className="genome-search-input"
                placeholder="Search genes by name..."
                value={searchQuery}
                onChange={event => {
                  setSearchQuery(event.target.value)
                  setSearchOpen(true)
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
              />
              {searchOpen && searchMatches.length ? (
                <ul className="genome-search-results">
                  {searchMatches.map(entry => (
                    <li key={entry.name}>
                      <button
                        type="button"
                        onMouseDown={event => event.preventDefault()}
                        onClick={() => selectGeneFromExplorer(entry.name)}
                      >
                        {entry.name}
                        <span className="genome-search-category">
                          {entry.type}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <div
              className="genome-pills"
              role="group"
              aria-label="Filter by category"
            >
              <button
                type="button"
                className={
                  'genome-pill' +
                  (effectiveType === 'all' ? ' genome-pill-active' : '')
                }
                onClick={() => selectType('all')}
              >
                All ({geneCategories.length})
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  type="button"
                  className={
                    'genome-pill' +
                    (effectiveType === category ? ' genome-pill-active' : '')
                  }
                  onClick={() => selectType(category)}
                >
                  {category} (
                  {geneCategories.filter(e => e.type === category).length})
                </button>
              ))}
            </div>
          </div>
          {categoryGenes.length ? (
            <div className="genome-category-genes">
              <div className="genome-category-genes-title">
                {effectiveType} genes ({categoryGenes.length}) - select one to
                learn more
              </div>
              {categoryGroups.map(group => (
                <div key={group} className="genome-category-genes-group">
                  {group ? (
                    <div className="genome-category-genes-group-label">
                      {group}
                    </div>
                  ) : null}
                  <div className="genome-category-genes-chips">
                    {categoryGenes
                      .filter(entry => (entry.group ?? '') === group)
                      .map(entry => (
                        <button
                          key={entry.name}
                          type="button"
                          className={
                            'genome-chip' +
                            (storyGenes.includes(entry.name) ||
                            entry.name === gene
                              ? ' genome-chip-active'
                              : '')
                          }
                          onClick={() => selectGeneFromExplorer(entry.name)}
                        >
                          {entry.name}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </main>
      </div>
      <GenomeIdeogram
        chromosomes={chromosomes}
        annotations={annotations}
        selectedGene={gene}
        highlightGenes={storyGenes}
        activeCategory={effectiveType}
        onSelectGene={selectGeneFromExplorer}
      />
      {unplacedGenes.length ? (
        <div className="genome-unplaced">
          <div className="genome-unplaced-title">
            Genes without genome coordinates yet ({unplacedGenes.length})
          </div>
          <div className="genome-unplaced-chips">
            {unplacedGenes
              .toSorted((a, b) => a.name.localeCompare(b.name))
              .map(entry => {
                const isDimmed =
                  effectiveType !== 'all' && entry.type !== effectiveType
                return (
                  <button
                    key={entry.name}
                    type="button"
                    className={
                      'genome-chip' +
                      (entry.name === gene ? ' genome-chip-active' : '') +
                      (isDimmed ? ' genome-chip-dimmed' : '')
                    }
                    onClick={() => selectGeneFromExplorer(entry.name)}
                  >
                    {entry.name}
                  </button>
                )
              })}
          </div>
        </div>
      ) : null}
    </div>
  )
}
