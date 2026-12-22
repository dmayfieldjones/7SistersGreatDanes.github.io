---
title: "The Deep History of Dogs, Part 3: Sighthound or Mastiff?"
description: "We compared modern Great Dane genomes with two 16th-century German dogs from a new Nature paper, one greyhound-like and one mastiff-like, to test the old standard's claim that the Dane sits between the Mastiff and the Greyhound."
date: 2026-12-21
updated: 2026-12-22
categories: ["Breeding", "Research", "Genetics"]
tags: ["Ancient DNA", "Breed History", "Evolution"]
featured: true
---

<style>
  .df-todo { border: 2px dashed #d4a017; background: #fff8e1; border-radius: 8px; padding: .75rem 1rem; margin: 1.25rem 0; font-size: .95rem; }
  .df-todo::before { content: "DRAFT NOTE · "; font-weight: 700; color: #8a6500; }
  .df-fig { margin: 2rem 0 2.25rem; }
  .df-fig figcaption { font-size: .92rem; color: #444; line-height: 1.5; margin-top: .6rem; }
  .df-fig figcaption b { color: #111; }
  .df-card-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.5rem 0 1rem; }
  @media (max-width: 640px) { .df-card-wrap { grid-template-columns: 1fr; } }
  .df-card { border: 1px solid #e3e3e3; border-radius: 14px; padding: 1.1rem 1.2rem 1rem; background: linear-gradient(180deg, #fff, #fafafa); position: relative; overflow: hidden; transition: box-shadow .25s, transform .25s; }
  .df-card:hover { box-shadow: 0 8px 28px rgba(0,0,0,.08); transform: translateY(-2px); }
  .df-card::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: var(--df-c); }
  .df-card .df-name { font-size: 1.5rem; font-weight: 700; color: var(--df-c); letter-spacing: .3px; }
  .df-card .df-date { font-size: .85rem; text-transform: uppercase; letter-spacing: 1.2px; color: #666; margin-bottom: .4rem; }
  .df-card ul { margin: .5rem 0 .6rem 1.1rem; padding: 0; font-size: .93rem; line-height: 1.45; }
  .df-card .df-links { font-size: .85rem; display: flex; gap: .9rem; flex-wrap: wrap; }
  .df-heights { margin: .5rem 0 1.75rem; }
  .df-panel { border: 1px solid #ececec; border-radius: 14px; padding: 1rem 1rem .5rem; background: #fff; }
  .df-controls { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; margin-bottom: .5rem; }
  .df-controls input { font: inherit; font-size: .95rem; padding: .4rem .7rem; border: 1px solid #ccc; border-radius: 999px; min-width: 14rem; }
  .df-controls input:focus { outline: 2px solid #bf141c33; border-color: #bf141c; }
  .df-chip { font: inherit; font-size: .85rem; padding: .3rem .75rem; border-radius: 999px; border: 1px solid #d5d5d5; background: #fff; cursor: pointer; color: #222; display: inline-flex; align-items: center; gap: .4rem; }
  .df-chip i { width: .7rem; height: .7rem; border-radius: 50%; background: var(--df-c); display: inline-block; }
  @media (max-width: 640px) { .df-controls { gap: .3rem; } .df-controls input { min-width: 0; width: 100%; } .df-chip { font-size: .72rem; padding: .25rem .4rem; gap: .25rem; } }
  .df-chip[aria-pressed="true"] { border-color: var(--df-c, #333); box-shadow: inset 0 0 0 1px var(--df-c, #333); background: #fafafa; font-weight: 600; }
  .df-svg { width: 100%; height: auto; display: block; overflow: visible; }
  .df-svg text { font-family: Arial, Helvetica, sans-serif; }
  .df-svg .df-hit { cursor: pointer; }
  .df-svg .df-dot { transition: opacity .25s, r .25s; }
  .df-tip { position: fixed; z-index: 50; pointer-events: none; background: #191919; color: #fff; font: 13px/1.4 Arial, sans-serif; padding: .5rem .7rem; border-radius: 8px; max-width: 18rem; box-shadow: 0 6px 20px rgba(0,0,0,.25); opacity: 0; transition: opacity .12s; }
  .df-tip b { color: #fff; }
  .df-tip .df-tip-sub { color: #c9c9c9; font-size: 12px; }
  .df-tip .df-tip-act { color: #ffb3b6; font-size: 12px; margin-top: .25rem; }
  .df-dl { display: grid; grid-template-columns: auto 1fr; gap: .35rem 1rem; font-size: .93rem; align-items: baseline; }
  .df-dl a { white-space: nowrap; }
  .df-table { width: 100%; border-collapse: collapse; font-size: .93rem; margin: 1rem 0; }
  .df-table th, .df-table td { border-bottom: 1px solid #e6e6e6; padding: .45rem .5rem; text-align: left; vertical-align: top; }
  .df-table th { font-weight: 600; background: #fafafa; }
  .df-match { color: #00835f; font-weight: 600; }
  .df-quote { margin: 1.5rem 0 2rem; padding: 1.6rem 1.8rem 1.3rem; border-radius: 14px; background: linear-gradient(90deg, rgba(37,125,224,.08), rgba(0,163,131,.08)); position: relative; }
  .df-quote p { margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: 1.45rem; line-height: 1.45; color: #1d1d1d; text-align: left; }
  .df-quote .df-m { color: #1f6fcc; font-weight: 600; }
  .df-quote .df-g { color: #00866b; font-weight: 600; }
  .df-quote cite a { color: #bf141c; text-decoration: underline; text-underline-offset: 2px; }
  .df-quote cite { display: block; margin-top: .8rem; font-style: normal; font-size: .85rem; letter-spacing: .5px; color: #666; text-transform: uppercase; }
</style>

[← Back to Blog Archive](/archive)

*A follow-up to [Part 1](/posts/2025-10-01-the-deep-history-of-dogs-ancient-dna) and [Part 2](/posts/2026-03-28-the-deep-history-of-dogs-palaeolithic-partners) of The Deep History of Dogs.*

*[Colin Diesh](https://scholar.google.com/citations?user=--FwzsgAAAAJ&hl=en&oi=ao) and I did this analysis together.*

<figure class="df-fig" style="max-width:440px;margin-left:auto;margin-right:auto">
<a href="https://commons.wikimedia.org/wiki/File:Le_grand_Danois._-_dessin_-_De_Seve._1753._-_btv1b10527954b.jpg" target="_blank" rel="noopener"><img src="/img/dane-f4/le-grand-danois-de-seve-1753.jpg" alt="Gray ink drawing of a lean, long-legged dog with a white blaze and collar markings, standing in profile on a terrace in front of a formal garden pavilion" loading="lazy" style="width:100%;height:auto;border-radius:8px" /></a>
<figcaption><i>Le grand Danois</i>, drawn by Jacques de Sève in 1753. De Sève drew the animals for Buffon's <i>Histoire naturelle</i>, whose volume on dogs, published in 1755, includes a plate of the grand Danois. Public domain, from the Bibliothèque nationale de France; click to see it on Wikimedia Commons.</figcaption>
</figure>

<div class="df-quote"><p>&ldquo;The Great Dane is not so heavy or massive as the <span class="df-m">Mastiff</span>, nor should he too nearly approach the <span class="df-g">Greyhound</span> type.&rdquo;</p><cite>Great Dane Club standard, as printed in <a href="https://archive.org/details/historydescripti1897leer/page/341/mode/1up" target="_blank" rel="noopener" title="Rawdon Lee, Modern Dogs, Sporting Division (1897), p. 341: scan of the original page">1897</a> and <a href="https://archive.org/details/dogsallaboutthem00leig/page/47/mode/1up" target="_blank" rel="noopener" title="Robert Leighton, Dogs and All About Them (1910), p. 47: scan of the original page">1910</a></cite></div>

The first writers on dog breeds often described one breed by comparing it with others. Early in the development of the breed, the Great Dane standard said the Dane should fall between the Mastiff and the Greyhound, and the same writers described the Irish Wolfhound by comparison with the Dane. Eventually the standards dropped those comparisons. Describing breeds by one another is circular, and it only works while the other breeds stay the same. The old sentence stayed with me, though. On December 9, [a new paper](https://doi.org/10.1038/s41586-026-11383-w) came out with the DNA of two German dogs of the 1500s, one built like a greyhound and one like a mastiff. With that data in hand, I was excited to test modern Danes against dogs that lived about 300 years before the breed's first standard.

The standard describes how a Dane should look, not where it came from, but DNA can show whether the Dane leans toward either kind of dog. Comparing Danes with today's Mastiffs and Greyhounds runs into the same problem the old standards had, because those breeds have changed since the 1500s, and breeds were crossed with each other along the way. The two German dogs from the 1500s can't have changed since they died, and their skeletons tell us their build, so they make fixed reference points. They also come from what is now Germany, the breed's official country of origin. The breed's own standard names boar hounds and mastiff-type dogs among the Dane's forerunners, and the paper suggests the mastiff-like dog belonged to a type used for guarding or boar hunting.

The paper, by Laura Botigué and colleagues in *Nature*, reports 51 ancient dog genomes. Horst1 lived in western Germany in 1534, and Soe1 lived nearby around 1600. The paper compared each ancient dog with the modern breeds in the Dog10K collection and reported the breeds each one matched best. Dog10K has no Great Danes, so the Dane was never tested. Colin and I added three Great Dane genomes and put the Danes and every Dog10K breed on a single scale running from Horst1 to Soe1.

The Danes came out close to halfway between the two, at 0.59, where 0 is the mastiff breeds and 1 is the European sighthounds. Most breeds land near the middle too, so we ran a second test, starting from the Mastiff, to ask whether the DNA that sets Danes apart from Mastiffs came from greyhound-type dogs. We found no sign that it did.

## The Question

For a while the sentence quoted at the top of this post opened the Great Dane standard. It appears in the Great Dane Club's standard as Rawdon Lee printed it in 1897 and as Robert Leighton printed it in 1910, and Leighton's version also asks for a second thigh "long and well developed as in a Greyhound." Later standards dropped those comparisons. I'll come back to why at the end.

<figure class="df-fig" style="max-width:720px;margin-left:auto;margin-right:auto">
<a href="https://archive.org/details/dogsallaboutthem00leig/page/n68/mode/1up" target="_blank" rel="noopener"><img src="/img/dane-f4/viola-of-redgrave-1910.jpg" alt="Black-and-white photograph of a brindle Great Dane with natural ears, standing in profile on a lawn, wearing a thin collar." style="width:100%;height:auto;border-radius:12px;display:block" loading="lazy" width="1200" height="846" /></a>
<figcaption>Mrs. H. Horsfall's Great Dane, Ch. Viola of Redgrave, photographed by Coe of Norwich. Leighton printed this plate facing page 48 of <i>Dogs and All About Them</i> (1910), right next to the standard. Click to see the original scan.</figcaption>
</figure>

<details>
<summary><span class="accent-color">More from the old books</span></summary>
<div>

The comparison turns up all over the older books. Harry Huntington's [*My Dog and I*](https://archive.org/details/mydogibeingconci00hunt/page/20/mode/1up), published in New York in 1897, gives the Dane's general appearance as "not so heavy as the mastiff, nor too much of the greyhound type." Leighton's own chapter puts it a little differently: "the lightness of the Greyhound, as well as the heaviness of the Mastiff, must be avoided."

</div>
</details>

You could argue it either way. The FCI files the Dane with the mastiff-type breeds, its German name, *Deutsche Dogge*, means a mastiff-type dog, and a 2017 family tree of 161 breeds puts it in a European mastiff group with the Mastiff, the Cane Corso and the Rhodesian Ridgeback. But the old standard leaned on the Greyhound for the loin, the thigh and the ears, and a boarhound had to run a boar down before it could hold it.

## The Two Dogs

Neither dog is a known Great Dane ancestor. They lived about 70 km apart, and the paper matched each one to the modern breeds it most resembles.

<div class="df-card-wrap">
<div class="df-card" style="--df-c:#00a383">
<div class="df-date">1534 CE · Gelsenkirchen</div>
<div class="df-name">Horst1</div>
<ul>
<li>Found in a castle; stood 70–73 cm at the withers</li>
<li>"A large, slender dog, with long legs and an elongated skull"</li>
<li>Closest modern relatives: Whippet, Scottish Deerhound, Magyar Agár</li>
</ul>
<div class="df-links"><a href="https://doi.org/10.1038/s41586-026-11383-w" target="_blank" rel="noopener">Read the paper ↗</a><a href="https://www.ebi.ac.uk/ena/browser/view/PRJNA1316715" target="_blank" rel="noopener">Raw DNA reads ↗</a></div>
</div>
<div class="df-card" style="--df-c:#257de0">
<div class="df-date">About 1600 CE · Soest</div>
<div class="df-name">Soe1</div>
<ul>
<li>A 65 cm adult over seven years old, with the remains of a collar</li>
<li>Possibly an alaunt, "a powerful molosser-type group of working dogs used for guarding or boar hunting"</li>
<li>Closest modern relatives: English Bulldog, then the bull terrier breeds</li>
</ul>
<div class="df-links"><a href="https://doi.org/10.1038/s41586-026-11383-w" target="_blank" rel="noopener">Read the paper ↗</a><a href="https://www.ebi.ac.uk/ena/browser/view/PRJNA1316715" target="_blank" rel="noopener">Raw DNA reads ↗</a></div>
</div>
</div>

<figure class="df-fig df-heights">
<div id="df-heights"></div>
<figcaption>Withers heights for the two dogs from Botigué <i>et al.</i> 2026, next to the minimum heights in the AKC Great Dane standard. The 1897 standard set the same minimums: 30 inches for a dog and 28 for a bitch.</figcaption>
</figure>

## Where the Danes Landed

<figure class="df-fig">
<div class="df-panel"><div id="df-axis"></div></div>
<figcaption>Each dot shows a group's position on the scale, and the bars are 95% intervals. The diamonds are the two reference groups, which sit at 0 and 1 by definition. Hover over a row for the numbers, click a group to find its breeds in the next figure, or click one of the Danes to open its record at NCBI.</figcaption>
</figure>

All three Danes fell between the two groups, at 0.53, 0.55 and 0.70, and pooled they sit at 0.59, close to halfway. They lean further toward the greyhound-like dog than the heavy mastiff and bulldog breeds do (the Mastiff, Bullmastiff, Boxer and their relatives), and not as far as the Whippet, Deerhound and other European sighthounds. Both differences hold up statistically. That sounds like a tidy answer, but on its own it isn't much of one, because most breeds land in the middle of this scale. The middle doesn't mean half mastiff and half greyhound. It means no special pull toward either dog, and a 50/50 cross of the two types would land there too.

Of the 322 breeds in the next figure, about four in five fall between 0.25 and 0.75, and the Danes sit right beside the Kuvasz, the Belgian Malinois and the Swedish Elkhound. Among the big mastiff groups, the one we couldn't tell the Danes apart from was the mountain and livestock mastiffs, the Saint Bernard, Newfoundland, Spanish Mastiff and Pyrenean Mastiff. That fits an older study of 161 breeds by [Parker and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC5492993), which found the Great Dane sharing long stretches of DNA with the Saint Bernard and the Leonberger, along with the Irish Wolfhound, the Rottweiler and several others. Stretches that long point to crosses since the mid-1800s, not to ancient shared ancestry.

<details>
<summary><span class="accent-color">Why most breeds land in the middle</span></summary>
<div>

Horst1 and Soe1 were both German dogs of the same century, so they share most of their ancestry with each other and with nearly every modern European breed. The scale only picks up the part each one doesn't share with the other, and a breed moves toward an end only if it carries a lot of one dog's particular branch. Only two kinds of breeds move out toward the ends, the bulldog and bull terrier breeds at the mastiff end and the true sighthounds, such as the Deerhound, Polish Greyhound and Galgo, at the other.

The 95% interval runs from 0.37 to 0.82, which is wide, and most of that width comes from the two old dogs rather than from the Danes, so adding more Danes would only narrow it a little.

</div>
</details>

## Every Breed on the Same Scale

Here are 322 breeds from Dog10K, a public collection of dog genomes, on the same scale. Click Great Danes to see how many breeds share their spot, or type your own breed into the search box to see where it lands.

<figure class="df-fig">
<div class="df-panel">
<div class="df-controls">
<input id="df-search" list="df-breeds" placeholder="Find a breed…" aria-label="Find a breed" autocomplete="off" />
<datalist id="df-breeds"></datalist>
<button class="df-chip" data-pool="sight" style="--df-c:#00a383" aria-pressed="false"><i></i>Sighthounds</button>
<button class="df-chip" data-pool="mast" style="--df-c:#257de0" aria-pressed="false"><i></i>Mastiff breeds</button>
<button class="df-chip" data-pool="dane" style="--df-c:#bf141c" aria-pressed="false"><i></i>Great Danes</button>
</div>
<div id="df-strip"></div>
</div>
<figcaption>The paper reported only the closest breeds to each old dog, so we placed all 322 Dog10K breeds on this scale ourselves. Each dot is one Dog10K breed, except in the red Great Danes row, which shows the three Danes we added: the solid dot is all three together, with its 95% interval, and the open circles are each Dane on its own. The axis uses the same scale as the first figure, with the average molosser at 0 and the average European sighthound at 1, and the dashed line marks a breed that shares equally with both old dogs. Hover for the numbers, click a dot to pin its name, or <a href="/data/dane-f4/breeds_f4_horst1_soe1_coyote.tsv" download>download the table (TSV)</a>, which gives the raw values, <i>f</i><sub>4</sub>(Horst1, Soe1; breed, coyote) × 1,000, measured against coyotes as a fixed outside reference.</figcaption>
</figure>

## The Breeds Closest to the Danes

We also asked which breeds share the most genetic history with the Danes.

<figure class="df-fig">
<div class="df-panel">
<div class="df-controls" role="tablist">
<button class="df-chip" data-f3="Great Dane" style="--df-c:#bf141c" aria-pressed="true"><i></i>Great Danes</button>
<button class="df-chip" data-f3="Horst1" style="--df-c:#00a383" aria-pressed="false"><i></i>Horst1</button>
<button class="df-chip" data-f3="Soe1" style="--df-c:#257de0" aria-pressed="false"><i></i>Soe1</button>
</div>
<div id="df-f3"></div>
</div>
<figcaption>Outgroup <i>f</i><sub>3</sub>(coyote; dog, breed), where a higher value means more shared history, with 95% intervals. The buttons switch between the Danes and the two old dogs. <a href="/data/dane-f4/outgroup_f3.tsv" download>Download all three lists (TSV)</a>.</figcaption>
</figure>

The top of the list is the Dogo Argentino. Antonio Nores Martínez, a surgeon from Córdoba, built that breed by crossing an old local fighting dog with a list of other breeds, and the Great Dane appears on that list in the [FCI breed presentation](https://www.fci.be/Nomenclature/Education/292g02-PRE-en.pdf) (in Spanish). The analysis knew nothing about the Dogo's history and picked out the Dane's descendant anyway. The Dogo Canario and the Mastiff come next, but the intervals overlap enough that I'd read this as a group of close breeds rather than a ranking.

<figure class="df-fig" style="max-width:420px;margin-left:auto;margin-right:auto">
<img src="/img/dane-f4/dogo-argentino-argentina.jpg" alt="Dustin crouching on a city sidewalk at night to greet a white Dogo Argentino in a harness, in Mendoza, Argentina." style="width:100%;border-radius:12px;display:block" loading="lazy" />
<figcaption>I finally got to see a Dogo Argentino in Argentina, on my last night there. I was in Mendoza to help with a vineyard trial for FrostDefense, a company founded by Dr. Manfredo Seufferheld that makes a biodegradable coating to protect grapevine buds from frost. I met Manfredo through my job at the University of Illinois Research Park.</figcaption>
</figure>

Put the two charts together and the result looks like a contradiction at first. The Danes' closest relatives are the Dogo Argentino, the Dogo Canario and the Mastiff, but on the first scale those breeds sit at the mastiff end, at −0.07, 0.01 and 0.10, while the Danes sit at 0.59. All twelve of the Danes' closest relatives land between −0.28 and 0.13.

The two charts measure different things. The closest-relatives chart counts all of the DNA history two breeds share, and the Dane shares a lot with the mastiff and bulldog breeds. The first scale ignores what breeds have in common and asks only which of the two old dogs a breed leans toward. The Dogos and the Mastiff carry mostly mastiff and bulldog ancestry, which pulls them toward Soe1. The Dane shares much of that ancestry, but it also carries enough of something else to pull it toward the middle. A family works the same way: a child can be closest kin to the cousins on the mother's side and still land halfway between the two parents' backgrounds.

A dose of greyhound-type ancestry would pull a mastiff relative toward the middle, which fits what the old breed histories describe. So would ancestry from almost any other European breed, since most of them sit in the middle too, and this scale can't tell those two apart.

<details>
<summary><span class="accent-color">How we did it, and how we checked it</span></summary>
<div>

The test is called an *f*<sub>4</sub> statistic. At about 1.3 million places in the genome where dogs commonly differ, we looked at the spots where Horst1 and Soe1 carry different versions and asked which one the Danes match, then asked the same of every modern breed. The paper itself never tested Great Danes, because Dog10K doesn't include any, so we added three public Dane genomes.

Before trusting the result we downloaded the raw ancient DNA, aligned it ourselves, and reran the paper's own test of which breeds each old dog most resembles. Our answers came back the same as theirs. We also checked that the two dogs really do separate sighthounds from mastiffs; modern European sighthounds side with Horst1 far more often than mastiff-type breeds do (Z = 11.4, where anything over 3 counts as strong evidence).

<table class="df-table">
<thead><tr><th></th><th>The paper's closest breeds</th><th>Our closest breeds</th></tr></thead>
<tbody>
<tr><td><b>Horst1</b></td><td>Whippet, Scottish Deerhound, Magyar Agár</td><td class="df-match">Scottish Deerhound, Whippet, Magyar Agár</td></tr>
<tr><td><b>Soe1</b></td><td>English Bulldog, then the bull terrier subgroup</td><td class="df-match">English Bulldog, Continental Bulldog, Boxer, Staffordshire Bull Terrier</td></tr>
</tbody>
</table>

<details>
<summary><span class="accent-color">How to read the numbers</span></summary>
<div>

***f*<sub>4</sub> statistic.** *f*<sub>4</sub>(Horst1, Soe1; Great Dane, X) asks whether Great Danes share more DNA variants with Horst1, relative to Soe1, than breed X does. Positive means the Dane leans further toward Horst1 than X does, negative means further toward Soe1, and zero means no difference.

**Position on the line (*f*<sub>4</sub>-ratio).** For any breed X, the position equals *f*<sub>4</sub>(Horst1, Soe1; X, molossers) divided by *f*<sub>4</sub>(Horst1, Soe1; European sighthounds, molossers). Molossers land at 0 and European sighthounds at 1 by construction. **A position is not a percentage of ancestry.** A breed at 0.5 shares about as much with Horst1, relative to Soe1, as a point halfway between the two groups would. A breed with exactly equal affinity to both dogs would sit at about 0.67, which is why most breeds cluster near the middle.

**Z score.** A result divided by its standard error. Above 3 is strong evidence of a real difference; below 2 is consistent with no difference.

**Standard errors.** We left out each 5-million-letter stretch of the genome in turn (465 stretches) and watched how much the answer moved. Neighboring DNA is inherited together, so this accounts for nearby sites not being independent evidence.

**Ancient DNA damage.** Old DNA breaks down in a way that mimics one kind of mutation (transitions). We used only the other kind (transversions), which the damage rarely fakes.

</div>
</details>

</div>
</details>

## What the Dane Carries Beyond the Mastiff

The first scale can't tell greyhound-type ancestry from ancestry from any other European breed, so we ran a second test. It starts from the Mastiff, one of the Dane's closest relatives, and asks which breeds share more DNA with the Danes than with Mastiffs. If greyhound-type dogs went into the Dane, the Whippet, the Deerhound and the other European sighthounds should stand out on the right side of this chart.

<figure class="df-fig">
<div class="df-panel">
<div id="df-mastiff"></div>
</div>
<figcaption>The paper didn't run this test, so we ran it for every Dog10K breed. Each dot is one Dog10K breed, or one of the two old German dogs, compared with the three Danes and six Mastiffs. Dots to the right share more DNA with the Danes than with Mastiffs. The dashed line marks the typical breed. Mastiff and mountain mastiff breeds are left out. Hover for the numbers: <i>f</i><sub>4</sub>(Great Dane, Mastiff; breed, coyote) × 1,000, or <a href="/data/dane-f4/dane_vs_mastiff_f4.tsv" download>download the table (TSV)</a>.</figcaption>
</figure>

They don't stand out. The European sighthounds land among the ordinary breeds, and none of them differs from the typical breed by more than chance would explain. Horst1 lands to the right of most breeds, but not by enough for us to be sure. The breeds at the top are the Rhodesian Ridgeback and the Dogo Argentino. The Dogo descends partly from the Dane, and Parker's study found the Dane sharing long stretches of DNA with the Ridgeback. The Greyhound itself isn't in Dog10K, so the Whippet, the Deerhound and their relatives stand in for it here, and none of them points to greyhound-type ancestry in the Dane.

<details>
<summary><span class="accent-color">Two results we can't explain yet</span></summary>
<div>

Salukis, Sloughis, Azawakhs and Afghan Hounds share slightly more with the Danes than ordinary breeds do. We suspected that Mastiff relatives among the ordinary breeds were skewing the comparison, but leaving out the 30 breeds closest to the Mastiff shrank the difference by only about a fifth, and it holds against village dogs as well. That doesn't mean Danes descend from Salukis or Afghans. Older ancestry shared across many dogs could produce the same pattern, and we haven't tested which explanation fits.

German Shepherds and breeds made from them also sit near the top. Most of that comes from one of our three Danes, Great Dane 1, which matches German Shepherds and the reference genome (itself a German Shepherd) more closely than the other two Danes do. The Methods below have the details.

</div>
</details>

## What This Doesn't Tell Us

The 0.59 isn't an ancestry percentage, it can't tell a mastiff-greyhound cross from a breed with no special tie to either dog, and it counts everything that went into the breed after the 1500s, so it describes the modern Dane rather than its 16th-century ancestors. Two single dogs with thin DNA define the scale, and the Greyhound, the Irish Wolfhound and the Borzoi aren't in Dog10K, so we couldn't compare the Dane with them directly. The Methods section below has the details.

<details>
<summary><span class="accent-color">What an older study shows about the Irish Wolfhound</span></summary>
<div>

Parker and colleagues' study fills in part of that gap. They looked for long stretches of DNA shared between breeds, the mark of crosses made since the mid-1800s or so. The Great Dane's largest share was with the Irish Wolfhound. Its other shares were with mastiff-type and working breeds, such as the Rottweiler, the Rhodesian Ridgeback, the Leonberger and the Saint Bernard, and it showed no clear sharing with the Greyhound, the Whippet, the Deerhound or the Borzoi. A shared stretch can't show which breed went into which, but the Wolfhound's history does. When Captain G. A. Graham set out to revive the Irish Wolfhound in 1862, he crossed in Scottish Deerhounds, Borzoi and Great Danes ([Bernini and colleagues, 2026](https://doi.org/10.1038/s41598-026-56093-5)).

</div>
</details>

It also says nothing about what these dogs were for. I think about that more than the sighthound-or-mastiff label. The breed histories call the Dane's ancestors boar hunters, and other accounts describe estate guards or personal protection dogs. Sorting that out with credible sources would be a research project of its own.

## Back to the Standard

So did the old standard have it right? Partly. The Dane doesn't sit with the Mastiff, even though the mastiff breeds are its closest relatives, and it doesn't sit with the sighthounds either. But by this measure, "between the Mastiff and the Greyhound" describes most dogs, the Toy Poodle included, so it can't tell us whether greyhound blood went into the Dane. The second test looked for that in the DNA that sets the Dane apart from the Mastiff and didn't find it.

The same books show how tangled the comparisons could get: Lee's description of the Irish Wolfhound, which Huntington reprinted, calls that breed "not so heavy or massive as the Great Dane, but more so than the deerhound." The Dane was measured against the Mastiff and the Greyhound, and the Wolfhound was then measured against the Dane.

The comparisons didn't last. The current FCI standard, kept by the German breed club, describes the Dane on its own terms and mentions the Mastiff and the Greyhound only in its historical summary, where it says the Dane's forerunners "were midway between the strong Mastiff of English type and the fast, handy Greyhound." It files the breed with the mastiff-type molossers.

Our analysis makes the same comparison the old standard made, a Dane measured against a mastiff and a greyhound. What keeps it from going in circles is that Horst1 and Soe1 lived and died more than four hundred years ago, so unlike a modern Mastiff or Greyhound, neither one can drift with a breed standard.

## Data, Methods and Sources

<details>
<summary><span class="accent-color">Data downloads</span></summary>
<div>

We did all of this with public data. The numbers behind each figure are here if you want to check them or use them yourself.

<div class="df-dl">
<a href="/data/dane-f4/dane_axis_positions.tsv" download>dane_axis_positions.tsv</a><span>Positions on the 0-to-1 line, with 95% intervals (first figure)</span>
<a href="/data/dane-f4/breeds_f4_horst1_soe1_coyote.tsv" download>breeds_f4_horst1_soe1_coyote.tsv</a><span>322 Dog10K breeds plus the Danes on the Horst1–Soe1 axis (second figure)</span>
<a href="/data/dane-f4/dane_vs_groups_f4.tsv" download>dane_vs_groups_f4.tsv</a><span>Danes against each comparison group, and the checks between the three Danes</span>
<a href="/data/dane-f4/outgroup_f3.tsv" download>outgroup_f3.tsv</a><span>Shared genetic history between every breed and the Danes, Horst1 and Soe1 (third figure)</span>
<a href="/data/dane-f4/controls.tsv" download>controls.tsv</a><span>The Dane position and checks for each version of the ancient data (Methods)</span>
<a href="/data/dane-f4/dane_vs_mastiff_f4.tsv" download>dane_vs_mastiff_f4.tsv</a><span>The Mastiff test for every breed, the village dogs and the two old dogs (fourth figure)</span>
<a href="/data/dane-f4/dane_vs_mastiff_f4_by_dane.tsv" download>dane_vs_mastiff_f4_by_dane.tsv</a><span>The Mastiff test for each Dane separately</span>
<a href="/data/dane-f4/recall_compare.txt" download>recall_compare.txt</a><span>The processing check on one Mastiff and one Whippet (Methods)</span>
<a href="/data/dane-f4/extra_checks.txt" download>extra_checks.txt</a><span>The non-European sighthound and Great Dane 1 checks (Methods)</span>
</div>

</div>
</details>

<details>
<summary><span class="accent-color">Methods</span></summary>
<div>

**Ancient dogs.** All 12 sequencing runs for Horst1 and Soe1 from [PRJNA1316715](https://www.ebi.ac.uk/ena/browser/view/PRJNA1316715). AdapterRemoval 3.0.2 trimmed adapters and low-quality ends and dropped reads under 30 bp. Reads were aligned to the UU_Cfam_GSD_1.0 reference with BWA-MEM; we kept reads with mapping quality of at least 30 and at least 35 aligned bases, marked duplicates, and drew one random read per site (pseudohaploid calls, the standard approach for sparse ancient DNA).

**Modern dogs.** Three public Great Dane genomes, aligned the same way, with diploid genotypes called at the panel sites with bcftools: [SAMN10741017](https://www.ncbi.nlm.nih.gov/biosample/SAMN10741017) (Cornell University), [SAMN14820584](https://www.ncbi.nlm.nih.gov/biosample/SAMN14820584) and [SAMN14820585](https://www.ncbi.nlm.nih.gov/biosample/SAMN14820585) (University of Helsinki). Dog10K breeds, village dogs, wolves and coyotes ([PRJEB62420](https://www.ebi.ac.uk/ena/browser/view/PRJEB62420)) as released. The Dog10K sample table lists 325 breed labels. Two of them, Griffon and Huntaway, have no dogs in the released genotypes, and one is "Unknown", which leaves the 322 breeds we used. The paper reports 331 breeds, and we couldn't account for the difference from the public table.

**Sites.** 1,340,362 transversion SNPs that vary among Dog10K coyotes and among modern dogs. Choosing sites that vary in coyotes, a group outside the dogs, avoids favoring variants common in any one breed.

**Statistics.** *f*<sub>4</sub> statistics, *f*<sub>4</sub>-ratios and outgroup *f*<sub>3</sub> statistics from population allele frequencies, with standard errors from a weighted block jackknife over 465 blocks of 5 Mb. We used *f*-statistics rather than a phylogenetic tree because dog breeds have mixed heavily, which breaks the tree models' assumption that lineages stay apart after they split, and because *f*-statistics handle low-coverage, pseudohaploid ancient genomes like Horst1 and Soe1 well. 

**Checks on the ancient DNA.** Old DNA is damaged and comes in short pieces, and short reads can match the reference genome (a German Shepherd) better than they should. So we repeated the analysis on six versions of the ancient data: the first run (seven sequencing runs from one library type, which the first version of this post used), all 12 runs, each of the two library types in the archive on its own, short reads only (35 to 50 aligned bases) and long reads only (51 or more). The Dane position came out at 0.54, 0.59, 0.56, 0.58, 0.55 and 0.52, each with a standard error of 0.11 to 0.12, and no version differed from the first run by more than two standard errors. European sighthounds and molossers separated clearly in every version (Z = 10.8 to 11.4), and the order of the breeds barely changed (rank correlation with the first run 0.96 to 0.98). The test for bias toward the reference genome was significant in only one library type (Z = −3.6), and not with all runs combined (Z = −1.7) or in the short or long reads alone (Z = 0.1 and −0.5). We haven't run a stricter test that re-aligns the reads. The full results are in [controls.tsv](/data/dane-f4/controls.tsv).

**The Mastiff test.** *f*<sub>4</sub>(Great Dane, Mastiff; X, coyote) for every Dog10K breed, the village dog groups, Horst1, Soe1 and the reference genome, using all six Dog10K Mastiffs. European sighthounds ranged from −0.45 to +0.19 (× 1,000; every |Z| below 1.2), against a median of −0.18 for the 302 other breeds, and as a group they didn't differ from the other breeds (Z = 1.0) or from village dogs (Z = −0.2). Horst1 was +0.61 (Z = 1.4), above 96% of the other breeds. Against the other breeds directly it came out at Z = 2.0 to 2.7, depending on how many Mastiff relatives we left out, which we read as suggestive at most. The Danes do lean to Horst1 over Soe1 here (Z = 3.4), which matches the first scale. Non-European sighthounds as a group scored 0.67 against all other breeds (Z = 4.1), 0.53 without the 30 breeds closest to the Mastiff (Z = 3.3) and 0.49 against village dogs (Z = 3.0). The highest breeds were the Rhodesian Ridgeback (+1.55, Z = 4.0), the Dogo Argentino (+1.39, Z = 2.8) and the German Shepherd Dog (+1.11, Z = 2.7). The highest value of all was the reference genome (+2.16, Z = 4.6). Results for each Dane separately are in [dane_vs_mastiff_f4_by_dane.tsv](/data/dane-f4/dane_vs_mastiff_f4_by_dane.tsv).

**Processing check.** We called the Danes' genotypes with our own pipeline, and Dog10K called the Mastiffs' with theirs, so part of any difference could be technical. To measure that, we re-aligned and re-called one Dog10K Mastiff (MAST000001) and one Whippet (WHIP000001) with the Danes' settings. This check used only one dog of each breed. Genotypes from the two pipelines agreed at 99.5% of sites for each dog. Our calls lean slightly toward the reference genome, which accounts for about a third of the Danes' extra match to it. Repeating the Mastiff test with that one Mastiff, using each pipeline's calls in turn, gave nearly the same results: European sighthounds against other breeds 0.07 and 0.08 (Z = 0.4 and 0.5), non-European sighthounds 0.59 and 0.61 (Z = 2.9 and 3.0), Horst1 0.79 and 0.54 (Z = 1.6 and 1.1), and a breed rank correlation of 0.999. Correcting the main scale for the pipeline difference moves the Danes from 0.59 to 0.62. Details are in [recall_compare.txt](/data/dane-f4/recall_compare.txt).

**Great Dane 1.** Compared with Danes 2 and 3, Great Dane 1 matches the reference genome more closely (Z = 6.6) and German Shepherds more closely than other breeds (Z = 3.8). Four of the five breeds it favors most are German Shepherds or breeds developed from them. At its heterozygous sites, its reads split evenly between the two variants (0.50 reference), so we see no read-level bias toward the reference, but we can't fully separate German Shepherd ancestry from a technical effect. Without Great Dane 1, the Danes sit at 0.54 (95% interval 0.29 to 0.79), still in the middle. Details are in [extra_checks.txt](/data/dane-f4/extra_checks.txt).

**Comparison groups.** Molossers: Mastiff, Bullmastiff, Boxer, English Bulldog, Dogue de Bordeaux, Neapolitan Mastiff, Cane Corso. Mountain and livestock mastiffs: Saint Bernard, Newfoundland, Spanish Mastiff, Pyrenean Mastiff. European sighthounds: Whippet, Scottish Deerhound, Magyar Agár, Polish Greyhound, Galgo Español. Non-European sighthounds: Saluki, Sloughi, Azawakh, Afghan Hound.

</div>
</details>

<details>
<summary><span class="accent-color">Sources</span></summary>
<div>

**Breed standards:**

Lee, R. B. (1897). *A History and Description of the Modern Dogs of Great Britain and Ireland (Sporting Division)*, new edition. London: Horace Cox. The Great Dane standard, p. 341. [Scan of the original page](https://archive.org/details/historydescripti1897leer/page/341/mode/1up) (Internet Archive, from the Webster Family Library of Veterinary Medicine).

Huntington, H. W. (1897). *My Dog and I*. New York: Caxton Press. The Great Dane, p. 20. [Scan of the original page](https://archive.org/details/mydogibeingconci00hunt/page/20/mode/1up) (Internet Archive, from the Webster Family Library of Veterinary Medicine); [searchable text](https://www.gutenberg.org/ebooks/73034) (Project Gutenberg).

Leighton, R. (1910). *Dogs and All About Them*. London: Cassell. Chapter VI, The Great Dane; standard on p. 47. [Scan of the original page](https://archive.org/details/dogsallaboutthem00leig/page/47/mode/1up) (Internet Archive, from the Boston Public Library); [searchable text](https://www.gutenberg.org/ebooks/10991) (Project Gutenberg).

Fédération Cynologique Internationale. [FCI Standard No. 235, Great Dane (Deutsche Dogge)](https://www.doggen.de/fileadmin/PDF/Allgemeines/Standard_2024-10-2_en.pdf), English version of 2024, Deutscher Doggen Club 1888.

**Primary research:**

Botigué, L., Winkelbach, L., Bertino, T., et al. (2026). Lineages leading to European dog breeds diverged by the high Middle Ages. *Nature*. [DOI: 10.1038/s41586-026-11383-w](https://doi.org/10.1038/s41586-026-11383-w)

Bernini, F., Marelli, S. P., Poli, M., & Strillacci, M. G. (2026). An analysis of the genomic architecture of the worldwide Irish Wolfhound dogs. *Scientific Reports*, 16, 20534. [DOI: 10.1038/s41598-026-56093-5](https://doi.org/10.1038/s41598-026-56093-5)

Meadows, J. R. S., et al. (2023). Genome sequencing of 2000 canids by the Dog10K consortium advances the understanding of demography, genome function and architecture. *Genome Biology*, 24, 187. [DOI: 10.1186/s13059-023-03023-7](https://doi.org/10.1186/s13059-023-03023-7)

Parker, H. G., Dreger, D. L., Rimbault, M., et al. (2017). Genomic analyses reveal the influence of geographic origin, migration, and hybridization on modern dog breed development. *Cell Reports*, 19, 697–708. [DOI: 10.1016/j.celrep.2017.03.079](https://doi.org/10.1016/j.celrep.2017.03.079)

**Breed history:**

Sève, J. de (1753). *Le grand Danois* [drawing]. Bibliothèque nationale de France. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Le_grand_Danois._-_dessin_-_De_Seve._1753._-_btv1b10527954b.jpg) (public domain).

UC Davis Veterinary Genetics Laboratory. [Great Dane genetic diversity report](https://vgl.ucdavis.edu/sites/g/files/dgvnsk15116/files/media/documents/GD_Preliminary_Report_v2.pdf) (2022).

Fédération Cynologique Internationale. [Dogo Argentino breed presentation](https://www.fci.be/Nomenclature/Education/292g02-PRE-en.pdf) (in Spanish).

American Kennel Club. [Official Standard of the Great Dane](https://www.akc.org/dog-breeds/great-dane/).

</div>
</details>

<script>
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var C = { dane: '#bf141c', mast: '#257de0', sight: '#00a383', other: '#bdbdbd', ink: '#191919', ink2: '#5e5e5e', grid: '#ececec' };
  var FAM = { euro: 'sight', noneuro: 'sight', molossers: 'mast', mountain: 'mast', dane: 'dane', other: 'other' };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PAPER = 'https://doi.org/10.1038/s41586-026-11383-w';

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function svg(host, w, h, label) {
    var s = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'df-svg', role: 'img', 'aria-label': label });
    host.appendChild(s);
    return s;
  }
  function txt(p, x, y, s, o) {
    o = o || {};
    return el('text', { x: x, y: y, 'font-size': o.size || 13, 'text-anchor': o.anchor || 'start', fill: o.fill || C.ink, 'font-weight': o.weight || 'normal' }, p, s);
  }
  function compact(host) { return host.clientWidth < 600; }
  function fmt(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d == null ? 2 : d); }

  var tip = document.createElement('div');
  tip.className = 'df-tip';
  document.body.appendChild(tip);
  function showTip(ev, html) {
    tip.innerHTML = html;
    tip.style.opacity = 1;
    var x = ev.clientX + 14, y = ev.clientY + 14, r = tip.getBoundingClientRect();
    if (x + r.width > window.innerWidth - 8) x = ev.clientX - r.width - 14;
    if (y + r.height > window.innerHeight - 8) y = ev.clientY - r.height - 14;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  function hideTip() { tip.style.opacity = 0; }
  function hover(node, html) {
    node.addEventListener('mousemove', function (e) { showTip(e, typeof html === 'function' ? html() : html); });
    node.addEventListener('mouseleave', hideTip);
  }
  function whenVisible(node, fn) {
    if (reduce || !('IntersectionObserver' in window)) return fn();
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); fn(); }
    }, { threshold: 0.25 });
    io.observe(node);
  }

  // ---------- heights ----------
  (function heights() {
    var host = document.getElementById('df-heights');
    if (!host) return;
    var items = [
      { label: 'Soe1', sub: 'about 1600, Soest', cm: 65, c: C.mast },
      { label: 'Horst1', sub: '1534, Gelsenkirchen', cm: 71.5, lo: 70, hi: 73, c: C.sight },
      { label: 'Great Dane bitch', sub: 'AKC minimum, 28 in', cm: 71.1, c: C.dane, min: true },
      { label: 'Great Dane dog', sub: 'AKC minimum, 30 in', cm: 76.2, c: C.dane, min: true }
    ];
    var cp = compact(host);
    var W = cp ? 420 : 760, H = 230, base = 190, scale = 2.1, left = cp ? 50 : 70, gap = cp ? 92 : 170;
    if (cp) { items[2].label = 'Dane bitch'; items[2].sub = 'AKC min.'; items[3].label = 'Dane dog'; items[3].sub = 'AKC min.'; items[0].sub = 'about 1600'; items[1].sub = '1534'; }
    var s = svg(host, W, H, 'Withers heights of Soe1, Horst1 and the AKC Great Dane minimums');
    [0, 20, 40, 60, 80].forEach(function (cm) {
      var y = base - cm * scale;
      el('line', { x1: left - 10, x2: W - 10, y1: y, y2: y, stroke: C.grid }, s);
      txt(s, left - 16, y + 4, cm + ' cm', { size: 11, anchor: 'end', fill: C.ink2 });
    });
    items.forEach(function (d, i) {
      var x = left + (cp ? 12 : 40) + i * gap, w = cp ? 62 : 74, h = (d.hi || d.cm) * scale;
      var g = el('g', { class: 'df-hit' }, s);
      var bar = el('rect', { x: x, y: base, width: w, height: 0, rx: 6, fill: d.c, 'fill-opacity': d.min ? 0.18 : 0.9, stroke: d.c, 'stroke-width': d.min ? 2 : 0, 'stroke-dasharray': d.min ? '5 4' : '' }, g);
      var cap = d.lo ? el('rect', { x: x, y: base - d.hi * scale, width: w, height: (d.hi - d.lo) * scale, fill: '#fff', 'fill-opacity': 0, 'pointer-events': 'none' }, g) : null;
      var v = txt(g, x + w / 2, base - h - 8, d.lo ? d.lo + '–' + d.hi + ' cm' : (d.min ? '≥ ' : '') + d.cm + ' cm', { anchor: 'middle', weight: 600, size: 13 });
      txt(g, x + w / 2, base + 18, d.label, { anchor: 'middle', weight: 600, size: 13, fill: d.min ? C.dane : C.ink });
      txt(g, x + w / 2, base + 34, d.sub, { anchor: 'middle', size: 11, fill: C.ink2 });
      hover(g, '<b>' + d.label + '</b><div class="df-tip-sub">' + (d.min ? 'Minimum height in the AKC standard' : 'Withers height from the skeleton (Botigué et al. 2026)') + '</div>');
      v.setAttribute('opacity', 0);
      whenVisible(host, function () {
        var t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var k = reduce ? 1 : Math.min(1, (ts - t0) / (700 + i * 150));
          k = 1 - Math.pow(1 - k, 3);
          bar.setAttribute('y', base - h * k);
          bar.setAttribute('height', h * k);
          if (k >= 1) { v.setAttribute('opacity', 1); if (cap) cap.setAttribute('fill-opacity', 0.45); } else requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    });
    el('line', { x1: left - 10, x2: W - 10, y1: base, y2: base, stroke: '#999' }, s);
  })();

  // ---------- Mastiff test ----------
  fetch('/data/dane-f4/dane_vs_mastiff_f4.tsv').then(function (r) { return r.text(); }).then(function (T) {
    var host = document.getElementById('df-mastiff');
    if (!host) return;
    var lines = T.trim().split('\n'), H0 = lines.shift().split('\t'), data = [];
    lines.forEach(function (l) { var c = l.split('\t'), o = {}; H0.forEach(function (h, i) { o[h] = c[i]; }); o.v = +o.f4_x1000; o.se = +o.se_x1000; o.z = +o.z; o.n = +o.dogs; data.push(o); });
    var rowOf = { 'European sighthound': 'euro', 'non-European sighthound': 'noneuro', 'ancient': 'ancient', 'other': 'other' };
    var rows = [['euro', 'European sighthounds'], ['noneuro', 'Non-European sighthounds'], ['ancient', 'The two old German dogs'], ['other', 'Other Dog10K breeds (302)']];
    var show = { 'Whippet': 'left', 'Scottish Deerhound': 'down', 'Polish Greyhound': 'right', 'Saluki': 'down', 'Afghan Hound': 'right', 'Horst1': 'up', 'Soe1': 'up', 'Rhodesian Ridgeback': 'right', 'Dogo Argentino': 'right', 'Boerboel': 'up' };
    var nudge = { 'Rhodesian Ridgeback': -9, 'Dogo Argentino': 9, 'Scottish Deerhound': 5, 'Whippet': -5 };
    var cp = compact(host);
    var W = cp ? 420 : 760, left = cp ? 14 : 210, right = cp ? 14 : 20, top = 16, rh = cp ? 70 : 62, H = top + rh * rows.length + 58;
    var a0 = -5.4, a1 = 3.6;
    function X(v) { return left + (v - a0) / (a1 - a0) * (W - left - right); }
    var s = svg(host, W, H, 'Strip chart of the Mastiff test: which breeds share more DNA with Great Danes than with Mastiffs');
    for (var t = -5; t <= 3; t++) {
      el('line', { x1: X(t), x2: X(t), y1: top, y2: top + rh * rows.length, stroke: t === 0 ? '#bdbdbd' : C.grid }, s);
      txt(s, X(t), top + rh * rows.length + 18, t === 0 ? '0' : fmt(t, 0), { anchor: 'middle', size: 12, fill: C.ink2 });
    }
    var others = data.filter(function (d) { return d.X_group === 'other'; }).map(function (d) { return d.v; }).sort(function (a, b) { return a - b; });
    var med = others[Math.floor(others.length / 2)];
    el('line', { x1: X(med), x2: X(med), y1: top - 4, y2: top + rh * rows.length, stroke: '#777', 'stroke-dasharray': '4 4' }, s);
    txt(s, X(med), top + rh * rows.length + 34, 'typical breed', { anchor: 'middle', size: 11.5, fill: C.ink2 });
    txt(s, X(a0), top + rh * rows.length + 50, '← more like the Mastiffs', { size: 12.5, fill: C.mast, weight: 600 });
    txt(s, X(a1), top + rh * rows.length + 50, 'more like the Danes →', { size: 12.5, fill: C.dane, weight: 600, anchor: 'end' });
    var rowY = {};
    rows.forEach(function (r, i) {
      var y = top + rh * i + rh / 2;
      rowY[r[0]] = y;
      if (i % 2 === 0) el('rect', { x: left - 6, y: y - rh / 2, width: W - left - right + 12, height: rh, fill: '#fafafa' }, s).parentNode.insertBefore(s.lastChild, s.firstChild);
      if (cp) { txt(s, left - 2, y - rh / 2 + 14, r[1], { size: 12, weight: 600, fill: C.ink2 }); rowY[r[0]] = y + 6; }
      else txt(s, left - 14, y + 4, r[1], { anchor: 'end', size: 13, fill: C.ink });
    });
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; }
    var labels = el('g', {}, null), dots = [];
    data.forEach(function (d) {
      var row = rowOf[d.X_group];
      if (!row) return;
      var col = row === 'other' ? C.other : row === 'ancient' ? (d.X === 'Horst1' ? C.sight : C.mast) : C.sight;
      var y = rowY[row] + (show[d.X] || row === 'ancient' ? (nudge[d.X] || 0) : rnd() * (row === 'other' ? 30 : 14));
      var g = el('g', { class: 'df-hit' }, s);
      el('circle', { cx: X(d.v), cy: y, r: 10, fill: 'transparent' }, g);
      var c = el('circle', { class: 'df-dot', cx: X(a0 + (a1 - a0) / 2), cy: y, r: row === 'other' ? 4 : row === 'ancient' ? 8 : 6, fill: col, stroke: '#fff', 'stroke-width': 1.5 }, g);
      dots.push({ c: c, x: X(d.v) });
      hover(g, '<b>' + d.X + '</b><br>' + fmt(d.v) + ' (95% interval ' + fmt(d.v - 1.96 * d.se) + ' to ' + fmt(d.v + 1.96 * d.se) + ')<div class="df-tip-sub">' + (d.X_group === 'ancient' ? (d.X === 'Horst1' ? 'greyhound-like, 1534' : 'mastiff-like, about 1600') : d.n + ' dog' + (d.n > 1 ? 's' : '')) + ' · Z = ' + d.z.toFixed(1) + '</div>');
      if (show[d.X]) {
        var pos = show[d.X], lx = X(d.v) + (pos === 'left' ? -9 : pos === 'right' ? 9 : 0), ly = pos === 'up' ? y - 11 : pos === 'down' ? y + 20 : y + 4;
        var lt = txt(labels, lx, ly, d.X, { anchor: pos === 'left' ? 'end' : pos === 'right' ? 'start' : 'middle', size: 11.5, fill: C.ink });
        lt.setAttribute('stroke', '#fff'); lt.setAttribute('stroke-width', 3); lt.setAttribute('paint-order', 'stroke');
      }
    });
    s.appendChild(labels);
    labels.setAttribute('opacity', 0);
    whenVisible(host, function () {
      var t0 = null;
      function step(ts) {
        if (t0 == null) t0 = ts;
        var k = reduce ? 1 : Math.min(1, (ts - t0) / 900), e = 1 - Math.pow(1 - k, 3);
        dots.forEach(function (d) { var x0 = X(a0 + (a1 - a0) / 2); d.c.setAttribute('cx', x0 + (d.x - x0) * e); });
        if (k < 1) requestAnimationFrame(step); else labels.setAttribute('opacity', 1);
      }
      requestAnimationFrame(step);
    });
  });

  fetch('/data/dane-f4/dane-f4.json').then(function (r) { return r.json(); }).then(function (D) {
    var strip = null;

    // ---------- figure 1: the axis ----------
    (function axis() {
      var host = document.getElementById('df-axis');
      var P = {};
      D.positions.forEach(function (p) { P[p.key] = p; });
      var ZP = {};
      (D.pools || []).forEach(function (q) { if (q.breeds) ZP[q.pool] = q.z; });
      var rows = [
        { key: 'European sighthounds', label: 'European sighthounds', sub: 'Whippet, Deerhound, Magyar Agár…', fam: 'sight', ref: true, pool: 'euro' },
        { key: 'non-European sighthounds', label: 'Non-European sighthounds', sub: 'Saluki, Sloughi, Azawakh, Afghan', fam: 'sight', pool: 'noneuro' },
        { key: 'Great Dane', label: 'Great Danes, all three', sub: '', fam: 'dane', big: true, pool: 'dane' },
        { key: 'Great Dane SAMN10741017', label: 'Great Dane 1', sub: 'Cornell University', fam: 'dane', ind: true },
        { key: 'Great Dane SAMN14820584', label: 'Great Dane 2', sub: 'University of Helsinki', fam: 'dane', ind: true },
        { key: 'Great Dane SAMN14820585', label: 'Great Dane 3', sub: 'University of Helsinki', fam: 'dane', ind: true },
        { key: 'mountain and livestock mastiffs', label: 'Mountain and livestock mastiffs', sub: 'Saint Bernard, Newfoundland…', fam: 'mast', pool: 'mountain' },
        { key: 'molossers', label: 'Molossers', sub: 'Mastiff, Bullmastiff, Boxer…', fam: 'mast', ref: true, pool: 'molossers' }
      ];
      var cp = compact(host);
      var W = cp ? 420 : 760, left = cp ? 14 : 250, right = cp ? 14 : 24, top = cp ? 62 : 54, rh = cp ? 54 : 44, H = top + rh * rows.length + 62;
      var x0 = -0.1, x1 = 1.1;
      function X(v) { return left + (v - x0) / (x1 - x0) * (W - left - right); }
      var s = svg(host, W, H, 'Positions of Great Danes and comparison groups between molossers (0) and European sighthounds (1)');
      var defs = el('defs', {}, s);
      var grad = el('linearGradient', { id: 'df-grad', x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
      el('stop', { offset: '0', 'stop-color': C.mast, 'stop-opacity': 0.10 }, grad);
      el('stop', { offset: '1', 'stop-color': C.sight, 'stop-opacity': 0.10 }, grad);
      el('rect', { x: X(0), y: top - 8, width: X(1) - X(0), height: rh * rows.length + 8, fill: 'url(#df-grad)', rx: 8 }, s);
      // end caps: the two old dogs
      var capY = cp ? 18 : 22;
      [[0, '◀ Soe1 side', 'mastiff-like, about 1600', C.mast, 'start'], [1, 'Horst1 side ▶', 'greyhound-like, 1534', C.sight, 'end']].forEach(function (c) {
        var a = el('a', { href: PAPER, target: '_blank', rel: 'noopener' }, s);
        var tx = c[4] === 'start' ? X(c[0]) : X(c[0]);
        txt(a, tx, capY, c[1], { anchor: c[4], weight: 700, fill: c[3], size: 14 });
        txt(a, tx, capY + 16, c[2], { anchor: c[4], size: 11.5, fill: C.ink2 });
        hover(a, '<b>' + (c[0] ? 'Horst1' : 'Soe1') + '</b><div class="df-tip-act">Click to open the Botigué et al. 2026 paper ↗</div>');
      });
      [0, 0.25, 0.5, 0.75, 1].forEach(function (t) {
        el('line', { x1: X(t), x2: X(t), y1: top - 8, y2: top + rh * rows.length, stroke: t === 0 || t === 1 ? '#c8c8c8' : '#ffffff', 'stroke-width': t === 0 || t === 1 ? 1 : 1.5 }, s);
        txt(s, X(t), top + rh * rows.length + 18, String(t), { anchor: 'middle', size: 12, fill: C.ink2 });
      });
      txt(s, cp ? X(0) - 10 : X(0), top + rh * rows.length + 34, 'like molossers', { anchor: cp ? 'start' : 'middle', size: 11.5, fill: C.ink2 });
      txt(s, X(1), top + rh * rows.length + 34, cp ? 'like sighthounds' : 'like European sighthounds', { anchor: cp ? 'end' : 'middle', size: 11.5, fill: C.ink2 });
      if (cp) s.lastChild.setAttribute('x', X(1) + 10);
      var anims = [];
      rows.forEach(function (r, i) {
        var p = P[r.key], y = top + rh * i + rh / 2, col = C[r.fam];
        var yRow = y;
        var g = el('g', { class: 'df-hit' }, s);
        el('rect', { x: 0, y: yRow - rh / 2, width: W, height: rh, fill: r.big ? 'rgba(191,20,28,0.06)' : 'transparent', rx: 8 }, g);
        if (cp) {
          txt(g, left + 4, y - 12, r.label + (r.ind ? ' · ' + r.sub.replace('University of ', '').replace(' University', '') : ''), { size: 12.5, weight: r.big || r.ref ? 700 : 'normal', fill: r.fam === 'dane' ? C.dane : C.ink });
        } else {
          txt(g, left - 14, y + (r.sub ? -1 : 4), r.label, { anchor: 'end', size: r.ind ? 12.5 : 13.5, weight: r.big || r.ref ? 700 : 'normal', fill: r.fam === 'dane' ? C.dane : C.ink });
          if (r.sub) txt(g, left - 14, y + 14, r.sub, { anchor: 'end', size: 11, fill: C.ink2 });
        }
        y = cp ? y + 8 : y;
        var line = null, mark;
        if (p.se > 0) line = el('line', { x1: X(p.value), x2: X(p.value), y1: y, y2: y, stroke: col, 'stroke-width': r.big ? 4 : 2.5, 'stroke-linecap': 'round', 'stroke-opacity': r.ind ? 0.6 : 0.85 }, g);
        if (r.ref) {
          mark = el('path', { d: 'M0 -8 L8 0 L0 8 L-8 0 Z', fill: col, stroke: '#fff', 'stroke-width': 2, transform: 'translate(' + X(p.value) + ',' + y + ')' }, g);
        } else {
          mark = el('circle', { cx: X(0.5), cy: y, r: r.big ? 9 : 6.5, fill: col, stroke: '#fff', 'stroke-width': 2, opacity: 0 }, g);
          var lab = txt(g, X(p.value), cp ? y + 22 : y - 12, p.value.toFixed(2), { anchor: 'middle', size: 12, weight: r.big ? 700 : 'normal', fill: C.ink });
          lab.setAttribute('opacity', 0);
          anims.push({ mark: mark, line: line, lab: lab, p: p, i: i });
        }
        var act = r.ind ? 'Click to open its public DNA record at NCBI ↗' : (r.pool ? 'Click to find these breeds in the next figure ↓' : '');
        hover(g, '<b>' + r.label + '</b><br>' + (p.se > 0 ? 'Position ' + p.value.toFixed(2) + ' (95% interval ' + p.lo.toFixed(2) + ' to ' + p.hi.toFixed(2) + ')' : 'Fixed at ' + p.value + ' by definition') + (r.ind ? '<div class="df-tip-sub">' + r.sub + ' · ' + p.biosample + '</div>' : '') + (ZP[r.key] != null ? '<div class="df-tip-sub">Danes vs. this group: Z = ' + ZP[r.key].toFixed(1) + (Math.abs(ZP[r.key]) >= 3 ? ', a clear difference' : Math.abs(ZP[r.key]) >= 2 ? ', a weak difference' : ', no clear difference') + '</div>' : '') + (act ? '<div class="df-tip-act">' + act + '</div>' : ''));
        g.addEventListener('click', function () {
          if (r.ind) window.open('https://www.ncbi.nlm.nih.gov/biosample/' + p.biosample, '_blank', 'noopener');
          else if (r.pool && strip) { strip.highlightPool(r.pool); document.getElementById('df-strip').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }
        });
      });
      whenVisible(host, function () {
        var t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          anims.forEach(function (a) {
            var k = reduce ? 1 : Math.max(0, Math.min(1, (ts - t0 - a.i * 90) / 900));
            k = 1 - Math.pow(1 - k, 3);
            var v = 0.5 + (a.p.value - 0.5) * k;
            a.mark.setAttribute('cx', X(v));
            a.mark.setAttribute('opacity', Math.min(1, k * 2));
            if (a.line) { a.line.setAttribute('x1', X(v - (a.p.value - a.p.lo) * k)); a.line.setAttribute('x2', X(v + (a.p.hi - a.p.value) * k)); }
            a.lab.setAttribute('x', X(v));
            a.lab.setAttribute('opacity', k >= 1 ? 1 : 0);
          });
          if (anims.some(function (a) { return a.lab.getAttribute('opacity') === '0'; })) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    })();

    // ---------- figure 2: every breed ----------
    strip = (function stripChart() {
      var host = document.getElementById('df-strip');
      var rows = [
        ['euro', 'European sighthounds'], ['noneuro', 'Non-European sighthounds'], ['dane', 'Great Danes'],
        ['mountain', 'Mountain and livestock mastiffs'], ['molossers', 'Molossers'], ['other', 'Other Dog10K breeds']
      ];
      var named = { 'Whippet': 1, 'Scottish Deerhound': 1, 'Saluki': 1, 'Mastiff': 1, 'Boxer': 1, 'Saint Bernard': 1, 'Dogo Argentino': 1, 'Dogo Canario': 1 };
      var cp = compact(host);
      var W = cp ? 420 : 760, left = cp ? 14 : 210, right = cp ? 14 : 20, top = 16, rh = cp ? 66 : 58, H = top + rh * rows.length + 58;
      var a0 = -3.2, a1 = 2.2;
      function X(v) { return left + (v - a0) / (a1 - a0) * (W - left - right); }
      top = 30; H = top + rh * rows.length + 58;
      var s = svg(host, W, H, 'Strip chart of every Dog10K breed on the Horst1 to Soe1 axis');
      // dots are placed by raw f4; the axis is labeled on the same 0-to-1 scale as the first figure
      function poolMean(pool) { var v = D.breeds.filter(function (b) { return b.pool === pool; }).map(function (b) { return b.f4; }); return v.reduce(function (a, b) { return a + b; }, 0) / v.length; }
      var MOL = poolMean('molossers'), EU = poolMean('euro');
      function POS(f) { return (f - MOL) / (EU - MOL); }
      function F(p) { return MOL + p * (EU - MOL); }
      [-0.25, 0, 0.25, 0.5, 0.75, 1, 1.25].forEach(function (t) {
        var key = t === 0 || t === 1;
        el('line', { x1: X(F(t)), x2: X(F(t)), y1: top, y2: top + rh * rows.length, stroke: key ? '#bdbdbd' : C.grid }, s);
        txt(s, X(F(t)), top + rh * rows.length + 18, String(t), { anchor: 'middle', size: 12, fill: key ? C.ink : C.ink2, weight: key ? 600 : 'normal' });
      });
      el('line', { x1: X(0), x2: X(0), y1: top - 4, y2: top + rh * rows.length, stroke: '#888', 'stroke-dasharray': '4 4' }, s);
      txt(s, X(0), top - 7, 'equal to both', { anchor: 'middle', size: 11, fill: C.ink2 });
      txt(s, X(a0), top + rh * rows.length + 40, cp ? '← more like Soe1' : '← shares more with Soe1 (mastiff-like)', { size: 12.5, fill: C.mast, weight: 600 });
      txt(s, X(a1), top + rh * rows.length + 40, cp ? 'more like Horst1 →' : 'shares more with Horst1 (greyhound-like) →', { size: 12.5, fill: C.sight, weight: 600, anchor: 'end' });
      var rowY = {};
      rows.forEach(function (r, i) {
        var y = top + rh * i + rh / 2;
        rowY[r[0]] = y;
        if (i % 2 === 0) el('rect', { x: left - 6, y: y - rh / 2, width: W - left - right + 12, height: rh, fill: '#fafafa' }, s).parentNode.insertBefore(s.lastChild, s.firstChild);
        if (cp) { txt(s, left - 2, y - rh / 2 + 14, r[1], { size: 12, weight: r[0] === 'dane' ? 700 : 600, fill: r[0] === 'dane' ? C.dane : C.ink2 }); rowY[r[0]] = y + 6; }
        else txt(s, left - 14, y + 4, r[1], { anchor: 'end', size: 13, weight: r[0] === 'dane' ? 700 : 'normal', fill: r[0] === 'dane' ? C.dane : C.ink });
      });
      var seed = 11;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; }
      var dots = [], labelLayer = el('g', {}, null), list = document.getElementById('df-breeds');
      D.breeds.forEach(function (b) {
        var fam = FAM[b.pool], y = rowY[b.pool] + (b.pool === 'dane' ? 0 : rnd() * (b.pool === 'other' ? 30 : 14));
        if (named[b.name]) y = rowY[b.pool];
        var g = el('g', { class: 'df-hit' }, s);
        if (b.pool === 'dane') {
          el('line', { x1: X(b.f4 - 1.96 * b.se), x2: X(b.f4 + 1.96 * b.se), y1: y, y2: y, stroke: C.dane, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
        }
        el('circle', { cx: X(b.f4), cy: y, r: 10, fill: 'transparent' }, g);
        var c = el('circle', { class: 'df-dot', cx: X(b.f4), cy: y, r: b.pool === 'dane' ? 9 : fam === 'other' ? 4 : 6, fill: C[fam], stroke: '#fff', 'stroke-width': 1.5 }, g);
        var d = { b: b, g: g, c: c, x: X(b.f4), y: y, fam: fam, r0: +c.getAttribute('r') };
        dots.push(d);
        hover(g, '<b>' + b.name + '</b><br>' + POS(b.f4).toFixed(2) + (b.pool === 'dane' ? ' (95% interval ' + POS(b.f4 - 1.96 * b.se).toFixed(2) + ' to ' + POS(b.f4 + 1.96 * b.se).toFixed(2) + ')' : '') + '<div class="df-tip-sub">' + b.n + ' dog' + (b.n > 1 ? 's' : '') + ' · Z = ' + b.z.toFixed(1) + '</div><div class="df-tip-act">Click to pin its label</div>');
        g.addEventListener('click', function () { focus([d]); input.value = b.name; });
        if (b.pool !== 'dane') { var o = document.createElement('option'); o.value = b.name; list.appendChild(o); }
      });
      // the three Great Danes we added, each on its own (placed from its 0-1 position)
      (function () {
        function mean(pool) { var v = D.breeds.filter(function (b) { return b.pool === pool; }).map(function (b) { return b.f4; }); return v.reduce(function (a, b) { return a + b; }, 0) / v.length; }
        var pooled = D.breeds.filter(function (b) { return b.pool === 'dane'; })[0];
        var pooledPos = D.positions.filter(function (q) { return q.key === 'Great Dane'; })[0];
        if (!pooled || !pooledPos) return;
        var slope = mean('euro') - mean('molossers'), icpt = pooled.f4 - pooledPos.value * slope;
        var y0 = rowY.dane + (cp ? 18 : 17);
        D.positions.filter(function (q) { return q.biosample; }).forEach(function (q) {
          var x = X(icpt + q.value * slope);
          var g = el('g', { class: 'df-hit' }, s);
          el('circle', { cx: x, cy: y0, r: 9, fill: 'transparent' }, g);
          el('circle', { cx: x, cy: y0, r: 5, fill: '#fff', stroke: C.dane, 'stroke-width': 2.2 }, g);
          hover(g, '<b>' + q.label + '</b><br>Position ' + q.value.toFixed(2) + ' on the 0 to 1 scale<div class="df-tip-sub">' + q.source + ' · ' + q.biosample + '</div><div class="df-tip-act">Click to open its public DNA record at NCBI ↗</div>');
          g.addEventListener('click', function () { window.open('https://www.ncbi.nlm.nih.gov/biosample/' + q.biosample, '_blank', 'noopener'); });
        });
      })();
      s.appendChild(labelLayer);
      function label(d, strong) {
        var up = d.y - (d.r0 + 7), t = txt(labelLayer, d.x, up, d.b.name, { anchor: 'middle', size: strong ? 13 : 11.5, weight: strong ? 700 : 'normal', fill: C.ink });
        t.setAttribute('stroke', '#fff'); t.setAttribute('stroke-width', 3); t.setAttribute('paint-order', 'stroke');
        if (strong) {
          var bb = t.getBBox();
          var bg = el('rect', { x: bb.x - 5, y: bb.y - 2, width: bb.width + 10, height: bb.height + 4, rx: 5, fill: '#fff', stroke: C[d.fam] === C.other ? '#888' : C[d.fam], 'stroke-width': 1.2 }, null);
          labelLayer.insertBefore(bg, t);
        }
      }
      function defaults() {
        while (labelLayer.firstChild) labelLayer.removeChild(labelLayer.firstChild);
        var placed = [];
        dots.filter(function (d) { return named[d.b.name]; }).sort(function (a, b) { return a.x - b.x; }).forEach(function (d) {
          var w = d.b.name.length * 6.2, clash = placed.some(function (p) { return p.y === d.y && Math.abs(p.x - d.x) < (w + p.w) / 2 + 4; });
          if (clash) { var t = txt(labelLayer, d.x, d.y + 20, d.b.name, { anchor: 'middle', size: 11.5, fill: C.ink }); }
          else { label(d, false); placed.push({ x: d.x, y: d.y, w: w }); }
        });
      }
      function reset() {
        dots.forEach(function (d) { d.c.style.opacity = 1; d.c.setAttribute('r', d.r0); });
        defaults();
      }
      function focus(sel, keepDefaults) {
        var on = new Set(sel);
        dots.forEach(function (d) {
          d.c.style.opacity = on.has(d) || d.b.pool === 'dane' ? 1 : 0.18;
          d.c.setAttribute('r', on.has(d) && sel.length < 4 ? d.r0 + 3 : d.r0);
        });
        while (labelLayer.firstChild) labelLayer.removeChild(labelLayer.firstChild);
        if (sel.length < 4) sel.forEach(function (d) { label(d, true); });
      }
      var chips = Array.prototype.slice.call(document.querySelectorAll('.df-chip[data-pool]'));
      function setChip(fam) {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.pool === fam ? 'true' : 'false'); });
      }
      chips.forEach(function (c) {
        c.addEventListener('click', function () {
          var was = c.getAttribute('aria-pressed') === 'true';
          input.value = '';
          if (was) { setChip(null); reset(); return; }
          setChip(c.dataset.pool);
          focus(dots.filter(function (d) { return d.fam === c.dataset.pool; }));
        });
      });
      var input = document.getElementById('df-search');
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        setChip(null);
        if (!q) return reset();
        var exact = dots.filter(function (d) { return d.b.name.toLowerCase() === q; });
        var hits = exact.length ? exact : dots.filter(function (d) { return d.b.name.toLowerCase().indexOf(q) >= 0 && d.b.pool !== 'dane'; });
        if (hits.length) focus(hits); else reset();
      });
      reset();
      return {
        highlightPool: function (pool) {
          setChip(null);
          input.value = '';
          focus(dots.filter(function (d) { return d.b.pool === pool; }));
          var fam = FAM[pool];
          if (pool === 'dane') setChip('dane');
        }
      };
    })();

    // ---------- figure 3: outgroup f3 ----------
    (function f3() {
      var host = document.getElementById('df-f3');
      var fam = {};
      D.breeds.forEach(function (b) { fam[b.name] = FAM[b.pool]; });
      var cp = compact(host);
      var W = cp ? 420 : 760, left = cp ? 190 : 210, right = cp ? 16 : 30, top = 10, rh = 27, n = 12, H = top + rh * n + 40;
      var s = svg(host, W, H, 'Breeds sharing the most genetic history with the selected dog');
      var layer = el('g', {}, s);
      function draw(target) {
        while (layer.firstChild) layer.removeChild(layer.firstChild);
        var rows = D.f3top[target].slice(0, n);
        var lo = Math.min.apply(null, rows.map(function (r) { return r.f3 - 1.96 * r.se; }));
        var hi = Math.max.apply(null, rows.map(function (r) { return r.f3 + 1.96 * r.se; }));
        var pad = (hi - lo) * 0.05; lo -= pad; hi += pad;
        function X(v) { return left + (v - lo) / (hi - lo) * (W - left - right); }
        var step = (hi - lo) > 0.006 ? 0.002 : 0.001;
        for (var t = Math.ceil(lo / step) * step; t <= hi; t += step) {
          el('line', { x1: X(t), x2: X(t), y1: top, y2: top + rh * n, stroke: C.grid }, layer);
          txt(layer, X(t), top + rh * n + 16, t.toFixed(3), { anchor: 'middle', size: 11, fill: C.ink2 });
        }
        txt(layer, (left + W - right) / 2, top + rh * n + 34, cp ? 'shared history (f3) →' : 'shared genetic history (outgroup f3) →', { anchor: 'middle', size: 12, fill: C.ink2 });
        rows.forEach(function (r, i) {
          var y = top + rh * i + rh / 2, f = fam[r.name] || 'other', col = f === 'other' ? '#8a8a8a' : C[f];
          var g = el('g', { class: 'df-hit' }, layer);
          el('rect', { x: 0, y: y - rh / 2, width: W, height: rh, fill: i % 2 ? 'transparent' : '#fafafa' }, g);
          txt(g, left - 10, y + 4, (i + 1) + '. ' + (cp ? r.name.replace('American Staffordshire', 'Am. Staffordshire') : r.name), { anchor: 'end', size: cp ? 11.5 : 12.5, weight: i < 3 ? 700 : 'normal' });
          var ln = el('line', { x1: X(r.f3), x2: X(r.f3), y1: y, y2: y, stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-opacity': 0.55 }, g);
          var c = el('circle', { cx: X(r.f3), cy: y, r: 6, fill: col, stroke: '#fff', 'stroke-width': 1.5 }, g);
          hover(g, '<b>' + r.name + '</b><br>f3 = ' + r.f3.toFixed(4) + ' ± ' + (1.96 * r.se).toFixed(4) + '<div class="df-tip-sub">' + (f === 'sight' ? 'Sighthound' : f === 'mast' ? 'Mastiff breed' : 'Other breed') + '</div>');
          var t0 = null;
          (function anim(ts) {
            if (!ts) return requestAnimationFrame(anim);
            if (!t0) t0 = ts;
            var k = reduce ? 1 : Math.min(1, (ts - t0) / 500);
            ln.setAttribute('x1', X(r.f3 - 1.96 * r.se * k));
            ln.setAttribute('x2', X(r.f3 + 1.96 * r.se * k));
            if (k < 1) requestAnimationFrame(anim);
          })();
        });
      }
      var chips = Array.prototype.slice.call(document.querySelectorAll('.df-chip[data-f3]'));
      chips.forEach(function (c) {
        c.addEventListener('click', function () {
          chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
          draw(c.dataset.f3);
        });
      });
      draw('Great Dane');
    })();
  });
})();
</script>
