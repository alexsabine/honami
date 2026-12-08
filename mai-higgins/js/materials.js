// Mai Higgins — Materials tab. The clock, rewound into the stuff it was made of.
// Coastlines: Natural Earth (public domain), simplified and projected offline.
const MH = window.MH;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const seg = (T, a, b) => ease(clamp((T - a) / (b - a)));
const lerp = (a, b, t) => a + (b - a) * t;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; };
const ref = (...n) => `<sup class="ref">[${n.join(', ')}]</sup>`;

/* ── projections (must match the offline path generator) ── */
const EU = { lon0: -11, lon1: 26.5, lat0: 42.8, lat1: 62, W: 640, H: 509 };
const IN = { lon0: -25, lon1: 125, lat0: -40, lat1: 60, W: 450, H: 300 };
const pe = ([lon, lat]) => [(lon - EU.lon0) / (EU.lon1 - EU.lon0) * EU.W, (EU.lat1 - lat) / (EU.lat1 - EU.lat0) * EU.H];
const pi = ([lon, lat]) => [(lon - IN.lon0) / (IN.lon1 - IN.lon0) * IN.W, (IN.lat1 - lat) / (IN.lat1 - IN.lat0) * IN.H];
function smooth(pts) { // Catmull-Rom → cubic Bézier
  if (pts.length < 3) return 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, k = 6;
    d += `C${(p1[0] + (p2[0] - p0[0]) / k).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / k).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / k).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / k).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/* ── icons: gilt line drawings on a 24 × 24 grid ── */
const IC = {
  oak: '<path d="M12 22v-8"/><path d="M12 15c-5 1.5-8.500-2-6.500-5.500C4.500 6 8 3.500 10.500 5c2-2.500 6.500-1 6.500 2.500 3 1.500 2.500 6.500-5 7.500z"/><path d="M12 14l-2.500-3M12 12l2.500-2.500"/>',
  pine: '<path d="M12 22v-5"/><path d="M12 2.500l-4 6h2.500l-4.500 6h12l-4.500-6H16z"/>',
  plank: '<path d="M3 9.500l15-3 3 2.500v5l-15 3-3-2.500z"/><path d="M3 9.500l3 2.500 15-3M6 12v5"/><path d="M9 13.500c2-.5 3 .5 5-.300" opacity=".7"/>',
  ingot: '<path d="M7 9h10l4 8H3z"/><path d="M7 9l-1 8M17 9l1 8"/><path d="M9.500 12h5" opacity=".7"/>',
  ore: '<path d="M3.500 19l2.500-8 5-4 6 2 3.500 10z"/><path d="M6 11l5 3 6-5M11 14l1 5"/><circle cx="8.500" cy="16" r=".8" fill="currentColor"/><circle cx="15.500" cy="14.500" r=".8" fill="currentColor"/>',
  bar: '<path d="M3 15l13-9 5 2.500-13 9z"/><path d="M3 15v2.500l5 2.500v-2.500M21 8.500V11l-13 9"/>',
  hand: '<path d="M12 22V9"/><path d="M12 9c-3-1-3-4 0-6.500 3 2.500 3 5.500 0 6.500z"/><circle cx="12" cy="13.500" r="2.200"/><path d="M10 20h4"/>',
  bell: '<path d="M5 17c2.500-2 2.500-4.500 2.500-7.500a4.500 4.500 0 0 1 9 0c0 3 0 5.500 2.500 7.500z"/><path d="M10 20a2 2 0 0 0 4 0M12 5V3"/>',
  weight: '<path d="M8 8h8v12.500H8z"/><path d="M12 8V5.500"/><circle cx="12" cy="4" r="1.500"/><path d="M10 11.500v6" opacity=".7"/>',
  galena: '<path d="M5 9l5-3 9 2v9l-5 3-9-2z"/><path d="M5 9l9 2 5-3M14 11v9"/><path d="M8 13l3 .7" opacity=".7"/>',
  gut: '<ellipse cx="12" cy="11" rx="7.500" ry="4.500"/><ellipse cx="12" cy="11" rx="4.500" ry="2.300"/><path d="M19 13c1 3-1 6-4 7.500"/>',
  sheep: '<path d="M6.500 10.500a2.700 2.700 0 0 1 3-3 2.800 2.800 0 0 1 5 0 2.700 2.700 0 0 1 3 3 2.700 2.700 0 0 1-1.500 4.500h-8a2.700 2.700 0 0 1-1.500-4.500z"/><path d="M9 15v4.500M15 15v4.500M17.500 9.500l3-.5.5 2.500-2.500 1"/>',
  pane: '<path d="M5 3.500h14v17H5z"/><path d="M12 3.500v17M5 12h14"/><path d="M7 6.500l2.500-1M14 15l3-1.500" opacity=".7"/>',
  kelp: '<path d="M8 21c-2-4.500 2.500-6 0-10.500S10 5 8.500 3M14.500 21c2-4.500-2.500-6 0-10s.5-5 1.500-6.500M3.500 21h17"/><path d="M11.500 21c0-2 .7-3 0-5" opacity=".7"/>',
  lac: '<path d="M2.500 18.500L21.500 7"/><ellipse cx="8" cy="13.500" rx="2.300" ry="1.500" transform="rotate(-31 8 13.500)" fill="currentColor"/><ellipse cx="12.500" cy="10.800" rx="2.300" ry="1.500" transform="rotate(-31 12.500 10.800)" fill="currentColor"/><ellipse cx="17" cy="8.100" rx="2" ry="1.300" transform="rotate(-31 17 8.100)" fill="currentColor"/><path d="M14 13.500c2 0 3.500 1 4.500 3M6 11c-.5-2 0-3.500 1.500-5"/>',
  flake: '<path d="M5 8l4-2 3 2.500-2 3.500-4-.5zM14 6l4.500 1 .5 3.500-4 1.500zM7 15l3.500-1 3 2-1.500 3.500-4 .5zM16 14.500l3.500 1-1 3.500-3-.5z"/>',
  flame: '<path d="M12 21c-3.500 0-5.500-2.500-5-5.500.5-2.500 3-4 3.500-7 3 2 6 5 6.500 8 .5 2.500-1.500 4.500-5 4.500z"/><path d="M14 6c1.500-1 .5-2.500 2-3.500M17.500 7.500c1-.5 1-1.500 2-2" opacity=".8"/>',
  chalk: '<path d="M3 20V10l4.500-3.500 3.500 3V6l6-1.500L21 9v11z"/><path d="M7.500 6.500V20M11 9.500V20M17 4.500l-1 15.500" opacity=".6"/>',
  drop: '<path d="M12 3c4 5.500 6 8.500 6 12a6 6 0 0 1-12 0c0-3.500 2-6.500 6-12z"/><path d="M9.500 15.500a2.700 2.700 0 0 0 2.500 2.500" opacity=".8"/>',
  acacia: '<path d="M12 21.500v-9M12 15l-4-4.500M12 14l4.500-4"/><path d="M3 9c2-4 6-5.500 9-5.500S19 5 21 9c-3 1.500-6 1.500-9 1.500S6 10.500 3 9z"/>',
  crystal: '<path d="M12 2.500l6 7-6 12-6-12z"/><path d="M6 9.500h12M12 2.500l-2 7 2 12 2-12z"/>',
  leaf: '<path d="M4.500 6.500h11v11h-11z"/><path d="M7.500 4h12v12" opacity=".7"/><path d="M4.500 17.500l11-11"/>',
  coin: '<circle cx="12" cy="12" r="8.500"/><path d="M12 5v14M5 12h14"/><circle cx="12" cy="12" r="3"/>',
  mercury: '<circle cx="12" cy="9" r="5.500"/><path d="M9.500 8a2.700 2.700 0 0 1 2.300-2" opacity=".8"/><path d="M8 18c0 2 1.500 3.500 4 3.500s4-1.500 4-3.500c0-1.500-1.500-2-2-3.500-1 1-1.500 1-2 0-.5 1.500-4 1.500-4 3.500z"/>',
  swatch: '<path d="M4 4h16v16H4z"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .900-1 1.700M12 16.500v.6"/>',
  pad: '<path d="M4 15c0-3 3.500-5 8-5s8 2 8 5v2H4z"/><path d="M9 10c0-3 1.500-5 3-5s3 2 3 5"/><path d="M3 20h18" opacity=".7"/>',
  graver: '<path d="M4 20L15 9l2 2L6 22z" transform="translate(0 -2)"/><path d="M15 7l2.500-2.500a1.500 1.500 0 0 1 2 2L17 9"/><path d="M14 19h7M15.500 16v3M19.500 16v3" opacity=".8"/>',
  hex: '<path d="M12 3l7.500 4.500v9L12 21l-7.500-4.500v-9z"/><path d="M12 8l4 2.300v4.600L12 17l-4-2.100v-4.600z" opacity=".7"/>',
  clock: '<path d="M7 3h10v5H7zM8.500 8v13h7V8"/><circle cx="12" cy="5.500" r="1.500"/><path d="M12 11v6" opacity=".7"/>',
  wheel: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.700"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800"/>',
  crate: '<path d="M4 8h16v11H4z"/><path d="M4 8l8-4 8 4M9 8v11M15 8v11"/>',
};
const icon = (k, size = 24) => `<svg class="mico" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(IC[k] || '').replace(/(\d)\.(\d)00/g, '$1.$2')}</svg>`;
const iconG = (k) => (IC[k] || '').replace(/(\d)\.(\d)00/g, '$1.$2');

/* ── sources ── */
const SOURCES = [
  ['John Stalker and George Parker, <em>A Treatise of Japaning and Varnishing</em> (Oxford, 1688). Digitised copy, Smithsonian Libraries. The recipes quoted on this page are from here.', 'https://library.si.edu/digital-library/book/treatisejapanin00stal'],
  ['Victoria and Albert Museum, “East Asian lacquer influence” (on European japanning, shellac and sandarac).', 'https://www.vam.ac.uk/articles/east-asian-lacquer-influence'],
  ['Katja Tovar Azuero, “The development of English black japanning 1620–1820”, <em>V&amp;A Conservation Journal</em> 52 (Spring 2006). Cited from its published summary; the V&amp;A page had moved when this site was made, so no link is given.', ''],
  ['Brian Loomes, “Longcase clocks in pine” (on case woods, including the oak-and-pine carcasses of lacquer cases).', 'https://www.deddingtonhistory.uk/clockmakers/deddingtonclockmakers/longcaseclocksinpine'],
  ['“Industries: Clock and watch-making”, <em>A History of the County of Middlesex</em>, vol. 2 (Victoria County History, 1911), via British History Online. Names Simon De Charmes and describes Clerkenwell, Soho and Holborn.', 'https://www.british-history.ac.uk/vch/middx/vol2/pp158-165'],
  ['Wikipedia, “Calamine brass”.', 'https://en.wikipedia.org/wiki/Calamine_brass'],
  ['Wikipedia, “Bristol Brass Company”.', 'https://en.wikipedia.org/wiki/Bristol_Brass_Company'],
  ['Grace’s Guide to British Industrial History, “Baptist Mills Brass Works”.', 'https://www.gracesguide.co.uk/Baptist_Mills_Brass_Works'],
  ['Wikipedia, “William Champion (metallurgist)”.', 'https://en.wikipedia.org/wiki/William_Champion_(metallurgist)'],
  ['Wikipedia, “Oregrounds iron”.', 'https://en.wikipedia.org/wiki/Oregrounds_iron'],
  ['Wikipedia, “Cementation process”.', 'https://en.wikipedia.org/wiki/Cementation_process'],
  ['English Heritage, “History of Derwentcote Steel Furnace”.', 'https://www.english-heritage.org.uk/visit/places/derwentcote-steel-furnace/history/'],
  ['Wikipedia, “Tempering (metallurgy)” (table of temper colours).', 'https://en.wikipedia.org/wiki/Tempering_(metallurgy)'],
  ['Wikipedia, “Bell metal”.', 'https://en.wikipedia.org/wiki/Bell_metal'],
  ['Wikipedia, “Derbyshire lead mining history”.', 'https://en.wikipedia.org/wiki/Derbyshire_lead_mining_history'],
  ['Wikipedia, “Catgut”.', 'https://en.wikipedia.org/wiki/Catgut'],
  ['Wikipedia, “Crown glass (window)”.', 'https://en.wikipedia.org/wiki/Crown_glass_(window)'],
  ['David Dungworth, “Innovations in the 17th-century glass industry: the introduction of kelp (seaweed) ash in Britain”, Association Verre et Histoire (Nancy, 2009).', 'https://verre-histoire.org/colloques/innovations/pages/p301_01_dungworth.html'],
  ['Wikipedia, “Shellac”.', 'https://en.wikipedia.org/wiki/Shellac'],
  ['Wikipedia, “Lac (resin)”.', 'https://en.wikipedia.org/wiki/Lac_(resin)'],
  ['Wikipedia, “Vermilion”.', 'https://en.wikipedia.org/wiki/Vermilion'],
  ['Wikipedia, “Almadén” (the mercury mines and their convict and enslaved workforce).', 'https://en.wikipedia.org/wiki/Almad%C3%A9n'],
  ['Wikipedia, “Gilding” (section on fire-gilding).', 'https://en.wikipedia.org/wiki/Fire-gilding'],
  ['McGill University Office for Science and Society, “The End of Gilder’s Palsy”.', 'https://www.mcgill.ca/oss/article/history-general-science/end-gilders-palsy'],
  ['Canadian Conservation Institute, <em>CCI Notes</em> 9/12, “How to Plate Silver onto Copper Alloys Using Chemicals” (the silver chloride, tartar and salt paste used on clock dials).', 'https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/plate-silver-copper-alloys.html'],
  ['Wikipedia, “Dutch metal”.', 'https://en.wikipedia.org/wiki/Dutch_metal'],
  ['JSTOR Daily, “Acacia: a legacy of artistry and extraction” (gum arabic).', 'https://daily.jstor.org/acacia-a-legacy-of-artistry-and-extraction/'],
  ['James L. A. Webb Jr, “The Trade in Gum Arabic: Prelude to French Conquest in Senegal”, <em>Journal of African History</em> 26 (1985).', 'https://www.cambridge.org/core/journals/journal-of-african-history/article/trade-in-gum-arabic-prelude-to-french-conquest-in-senegal/E67D08D996CD80665BF32B023E17E2C8'],
  ['Wikipedia, “Sound Dues”.', 'https://en.wikipedia.org/wiki/Sound_Dues'],
  ['Sound Toll Registers Online (University of Groningen and Tresoar): the toll-collectors’ books, searchable.', 'https://www.soundtoll.nl/'],
  ['Wikipedia, “East India Company”.', 'https://en.wikipedia.org/wiki/East_India_Company'],
  ['Wikipedia, “Royal African Company”.', 'https://en.wikipedia.org/wiki/Royal_African_Company'],
  ['Wikipedia, “Legal Quays”; and “Lighterman”.', 'https://en.wikipedia.org/wiki/Legal_Quays'],
  ['Wikipedia, “Falun Mine”.', 'https://en.wikipedia.org/wiki/Falun_Mine'],
  ['Wikipedia, “Panelling” (the history of the word and the timber “wainscot”).', 'https://en.wikipedia.org/wiki/Panelling'],
  ['Wikipedia, “Pinus sylvestris” (Scots pine, the “red” or “yellow deal” of the timber trade).', 'https://en.wikipedia.org/wiki/Deal_(wood)'],
  ['Wikipedia, “Mining in Cornwall and Devon”; and “Bal maiden”.', 'https://en.wikipedia.org/wiki/Mining_in_Cornwall_and_Devon'],
  ['Royal Museums Greenwich, longcase clock weight ZAA0260.5 (from an eight-day clock by Fromanteel, c. 1660; 234 mm tall, 60 mm across).', 'https://www.rmg.co.uk/collections/objects/rmgc-object-573471'],
  ['Wikipedia, “Smalt”.', 'https://en.wikipedia.org/wiki/Smalt'],
  ['Wikipedia, “Rotten stone” (tripoli).', 'https://en.wikipedia.org/wiki/Rotten_stone'],
  ['Wikipedia, “Gold leaf”.', 'https://en.wikipedia.org/wiki/Gold_leaf'],
  ['Victoria and Albert Museum, longcase clock by John Ebsworth (a London dial of the period; the catalogue entry mentions black wax filling of the engraving).', 'https://collections.vam.ac.uk/item/O53199/longcase-clock-john-ebsworth'],
  ['Wikipedia, “Lighterman”.', 'https://en.wikipedia.org/wiki/Lighterman'],
  ['Wikipedia, “Shipham” (calamine mining in the Mendips); and “Mendip Hills”.', 'https://en.wikipedia.org/wiki/Shipham'],
  ['Map coastlines: Natural Earth, public domain, simplified and redrawn for this page.', 'https://www.naturalearthdata.com/'],
];

/* ── the cabinet: one drawer per material ── */
const LV = { c: ['Certain for this clock', 'c'], t: ['Typical of clocks like it', 't'], g: ['Our best guess', 'g'] };
const MATS = [
  { id: 'oak', grp: 'case', name: 'Oak', ic: 'oak', line: 'The bones of the case', lv: 't', img: 'oak', cap: 'The inside of the trunk door, never japanned: bare, dark, open-grained wood. (Photograph lightened to show the grain.)',
    part: `The carcass: the boards of the trunk, the door, the base and the hood, underneath every layer of black and gold. Open the trunk door and you are looking at it.`,
    what: `European oak (<em>Quercus robur</em> or <em>Q. petraea</em>), almost certainly cut “on the quarter”, that is, sawn or split along the radius of the log so the growth rings stand upright in the board. Quarter-cut oak barely cups or twists, which matters for a two-metre box that has to keep a pendulum swinging freely inside it.`,
    from: `London cabinet-makers of the time worked a great deal in imported <strong>“wainscot”</strong>: straight, slow-grown, knot-free oak boards shipped from the Baltic ports (Danzig, Königsberg, Memel, Riga) and through Holland. The word itself comes from Low German <em>wagenschot</em>. It was preferred to home-grown oak because it was milder, lighter and more stable ${ref(35)}. English oak from the Weald or the Home Counties is the other possibility. Lacquer cases usually have a carcass of oak mixed with pine ${ref(4)}.`,
    travel: `If Baltic: felled inland, squared, rafted down the Vistula or the Niemen to the coast in spring, loaded on a timber ship, taxed at Elsinore as it passed through the Sound, and landed in the Thames some weeks later. The trees would have been 150 to 250 years old, so the acorn dates from somewhere around 1500 to 1570.`,
    work: `Pit-sawn into boards by two men, seasoned for years, then planed, grooved and glued up by a specialist clock-case maker. Stalker and Parker call oak a “rough-grain’d” wood that has to be filled with whiting and size before it can be japanned ${ref(1)}.`,
    sci: `Oak is ring-porous: each spring it lays down a row of wide vessels you can see as open pores. It is also full of tannins, which is why iron nails turn it blue-black and why it resists rot. Density is roughly 700 kg per cubic metre, half as heavy again as pine.`,
    honest: `What we can see: the bare wood inside the door has the coarse open grain of oak. What we cannot know without tree-ring dating: whether it grew in Poland or in Kent.` },
  { id: 'deal', grp: 'case', name: 'Deal', ic: 'pine', line: 'Softwood for the parts nobody sees', lv: 't', img: 'backboard', cap: 'The backboard, seen past the pulleys. Its wood cannot be identified from the photograph.',
    part: `Probably the backboard (the long plank the whole case hangs on), the seat-board the movement sits on, and perhaps glue blocks and the mouldings’ cores.`,
    what: `“Deal” was the trade word for sawn softwood planks: Scots pine (<em>Pinus sylvestris</em>, “red” or “yellow deal”) and Norway spruce (“white deal”) ${ref(36)}.`,
    from: `Norway and the Baltic. Norwegian sawmills on the rivers around Christiania (Oslo), Drammen and Fredrikstad cut logs by water power and shipped deals to London in enormous numbers, especially after the Great Fire of 1666.`,
    travel: `A short North Sea crossing of a week or two in a broad timber ship, then up the Thames to the timber yards. No Sound toll: Norway is outside the Baltic.`,
    work: `Sawn at source, so it arrived as ready planks. Easy to plane, cheap, light, and prone to woodworm, which is why old backboards are often patched.`,
    sci: `Softwood has no vessels, only long narrow tracheid cells, so it is light (about 470 kg per cubic metre ${ref(36)}) and resinous. The slow northern summers give tight growth rings and straighter, stronger boards than fast-grown pine.`,
    honest: `This is the least certain drawer in the case. We have not seen the back of the clock; the backboard could equally be oak. Treat “deal” as what is usual, not as observed.` },
  { id: 'brass', grp: 'mov', name: 'Brass', ic: 'ingot', line: 'Plates, wheels, dial, spandrels, pulleys', lv: 'c', img: 'movement', cap: 'Through the hood’s side window: brass plates and pillars, and the grooved barrel the gut line winds on.',
    part: `Most of what you would call “the clock”: the two movement plates and their turned pillars, every wheel, the barrels, the dial plate, chapter ring and seconds ring, the four cast spandrels, the weight pulleys, the face of the pendulum bob, and the caps and bases of the hood columns.`,
    what: `An alloy of copper and zinc. In 1720 nobody in Britain could yet smelt zinc metal: William Champion’s patent for that came in 1738 ${ref(6, 9)}. Brass was made by <strong>cementation</strong>: broken copper was packed in a crucible with charcoal and ground calamine (zinc carbonate ore) and held at red heat for hours, so that zinc vapour soaked into the copper ${ref(6)}.`,
    from: `Two likely routes. <strong>Bristol</strong>: the Bristol Brass Company was set up at Baptist Mills in 1702 by Abraham Darby and Quaker partners, and by 1712 it ran 25 furnaces making about 250 tons a year ${ref(7, 8)}. Its copper came largely from Cornwall and its calamine from the Mendip Hills ${ref(44)}. <strong>The Continent</strong>: plate and “latten” from the old brass towns of Aachen and Stolberg, sold through Holland, using Swedish copper from Falun.`,
    travel: `Copper ore by sea from Cornwall to the smelters; calamine by packhorse over the Mendips; finished brass up to London by road or round the coast.`,
    work: `Cast in sand as rough plates and wheel blanks by a founder, then hammered hard (hammering is what stiffens it), filed, scraped flat, and the teeth cut on a wheel-cutting engine. Clockmakers bought castings and blanks rather than pouring their own.`,
    sci: `Why brass? It casts cleanly, cuts crisply, does not rust, and runs with very little friction against steel. Clock trains pair brass wheels with steel pinions for exactly that reason: two different metals slide better than two of the same. Calamine brass tops out at roughly 30% zinc, and it carries traces of iron and lead that let analysts tell it from modern brass.`,
    honest: `That it is brass is plain from the photographs. Which furnace it came from is not: only chemical analysis might hint at Bristol or Stolberg. Some of the Bristol company’s capital, and many of its customers, were tied to the Atlantic slave trade ${ref(7)}.` },
  { id: 'steel', grp: 'mov', name: 'Steel and iron', ic: 'bar', line: 'Arbors, pinions, hands, pendulum rod', lv: 'c', img: 'hands', cap: 'The pierced steel hands, once heat-blued. The rest of the steel is hidden between the plates.',
    part: `The arbors (axles) and their pinions, the pallets of the escapement, the hands, the flat pendulum rod, the bell hammer and its spring, the clicks and screws, the hooks on the weights, and the door lock.`,
    what: `Two materials. <strong>Wrought iron</strong>, nearly pure, soft and tough, for the rod and hooks. <strong>Steel</strong>, iron with about 1% carbon, which can be hardened, for anything that must not wear.`,
    from: `The best steel in England was made from Swedish bar iron, above all “Oregrounds” iron, forged in Uppland from the ore of the Dannemora mine and shipped from the little port of Öregrund ${ref(10)}. English ironworks could not match its purity. The bars were converted to <strong>blister steel</strong> in cementation furnaces: packed in charcoal in sealed stone chests and kept red-hot for a week or more while carbon crept in ${ref(11)}. Around 1720 the centre of that trade was the Derwent valley near Newcastle ${ref(12)}.`,
    travel: `Stockholm, the Baltic, the Sound toll at Elsinore, the North Sea to Hull or Newcastle; then, as steel, down the east coast in a collier or coaster to the Thames.`,
    work: `Pinions were filed from drawn steel wire; arbors turned between centres on a bow-driven “turns”; pallets and hands filed, hardened, tempered and polished by hand.`,
    sci: `The blue of the hands is not paint. Polished steel heated in air grows an oxide skin a few hundred-millionths of a metre thick, and light reflecting from the top and bottom of that skin interferes with itself. As the skin thickens the colour runs from straw (about 205&nbsp;°C) through brown and purple to deep blue at roughly 290 to 310&nbsp;°C ${ref(13)}. The same heating tempers the steel, so the colour is also the thermometer.`,
    honest: `The hands on this clock now look nearly black: old bluing dulls with three centuries of air and oil. The Swedish origin of the steel is what was normal for good London work, not something we have tested.` },
  { id: 'bell', grp: 'mov', name: 'Bell metal', ic: 'bell', line: 'The voice of the clock', lv: 't', img: 'belltop', cap: 'The top of the movement through the hood’s side window. The bell is mounted above the plates, mostly out of sight here.',
    part: `The single hemispherical bell on top of the movement, struck once for each hour by the steel hammer.`,
    what: `A bronze with far more tin than usual: about 78% copper to 22% tin, where ordinary bronze has around 10% ${ref(14)}.`,
    from: `Copper as for the brass. The tin was Cornish: Cornwall and Devon were Europe’s great tin field, and every block was assayed and taxed at a “coinage” town such as Truro or Helston before it could be sold ${ref(37)}.`,
    travel: `Blocks of tin went by sea from Falmouth or Fowey up the Channel to London, much of it for the pewterers. A London founder cast small clock bells by the dozen.`,
    work: `Cast in a mould, then turned on a lathe inside and out. Turning tunes it: thinner walls, lower note.`,
    sci: `All that tin makes the alloy stiff and gives it very low internal damping, so a blow sets it ringing for seconds rather than thudding ${ref(14)}. The price is brittleness, which is why a bell is never hammered into shape and why old bells crack.`,
    honest: `We have not handled the bell. Its alloy is assumed from what clock bells were made of.` },
  { id: 'lead', grp: 'mov', name: 'Lead', ic: 'weight', line: 'Two weights: the clock’s whole power supply', lv: 'c', img: 'lead', cap: 'The two driving weights in their dark, dented cases, each hung on a brass pulley.',
    part: `The two cylindrical weights in the trunk, one for the going train and one for the strike, and almost certainly the filling of the pendulum bob behind its brass face.`,
    what: `Lead, the densest cheap metal there was: 11.3 times the weight of water. A weight has to store a week of energy in a narrow case, so density is the whole point.`,
    from: `England was one of Europe’s great lead producers. The Derbyshire Peak around Wirksworth was the largest field, with its own miners’ law and Barmote Court; the Mendips, the Yorkshire Dales and the North Pennines also mined lead ${ref(15)}.`,
    travel: `Smelted near the mines, cast into “pigs”, carried by packhorse to the river at Bawtry or straight to Hull, and shipped down the east coast to London’s plumbers and founders.`,
    work: `Melted in an iron pot (lead melts at only 327&nbsp;°C) and poured into a mould or straight into a sheet-metal case with an iron hook set in the top.`,
    sci: `Each weight falls a little over a metre in eight days. Twelve pounds falling that far delivers about 60 joules, a tiny fraction of what one AA battery holds, and that runs the clock for a week. The ore is galena, lead sulphide, which breaks into bright silver cubes.`,
    honest: `The weights are visible in the photographs, and their dull grey, dented skins look like lead or lead in thin metal cases. Their exact mass has not been measured: eight-day weights are typically 10 to 14 lb each. Weights are also the part of a clock most often swapped, so these may not be the originals.` },
  { id: 'gut', grp: 'mov', name: 'Gut line', ic: 'gut', line: 'Sheep’s intestine, holding up the lead', lv: 't', img: 'gut', cap: 'Lines running up from the brass pulleys to the barrels above.',
    part: `The two lines that run from each barrel down round a pulley and back up to the seat-board, carrying the weights.`,
    what: `“Catgut”, which has never had anything to do with cats: the cleaned, twisted and dried intestine wall of sheep or goats, sometimes cattle ${ref(16)}. Clock weights were traditionally hung on it.`,
    from: `London’s own livestock trade. Sheep were driven to Smithfield from all over England and Wales; gut-spinners worked near the slaughterhouses.`,
    travel: `It walked to London on four legs.`,
    work: `Intestines were soaked, scraped clean of fat and membrane, twisted together wet and dried under tension, then polished ${ref(16)}. The same trade made strings for violins and harps.`,
    sci: `Gut is almost pure collagen, a protein built as a triple-stranded rope, which is why a line two millimetres thick will carry a 12 lb weight for years. It lies neatly in the barrel’s grooves without kinking. It does eventually dry out and snap, usually with a memorable bang.`,
    honest: `The lines in the photograph may be gut or a modern replacement (nylon, or bronze cable) fitted at some service; they are replaced every few decades. Gut is what the clock was built for.` },
  { id: 'glass', grp: 'case', name: 'Glass', ic: 'pane', line: 'One door pane and two little windows', lv: 'c', img: 'glass', cap: 'The hood door glass over the dial, catching coloured lights from the room.',
    part: `The square pane in the hood door, and the two tall side windows of the hood through which you can see the movement.`,
    what: `In 1720 it would have been <strong>crown glass</strong>: a blown bubble opened out and spun on an iron rod until it flashed into a flat disc up to five feet across, then cut into panes ${ref(17)}.`,
    from: `London’s own glasshouses, on the south bank and down-river at Ratcliff. John Bowles was making crown glass in London by 1691 ${ref(18)}. The recipe was sand melted with the ash of burnt seaweed (kelp), in coal-fired furnaces: wood had been banned as glasshouse fuel a century before ${ref(18)}.`,
    travel: `Coal from Newcastle by collier; kelp ash from the rocky shores of northern and western Britain and Ireland; sand by barge. The pane itself only had to cross the river.`,
    work: `A glazier cut the pane from the disc with a diamond, avoiding the thick “bullseye” at the centre, and bedded it in the door rebate with putty of whiting and linseed oil.`,
    sci: `Old glass ripples because it was spun, not because it has flowed. The disc keeps faint concentric curves from the spinning, and no two parts are quite the same thickness. Glass is rigid at room temperature; the “it sags over centuries” story is a myth. Kelp glass can be recognised in the laboratory by its strontium, which comes from the sea ${ref(18)}.`,
    honest: `Glass breaks. We cannot tell from photographs whether these panes are the originals or flat modern replacements; a gentle wobble in the reflections would suggest old glass.` },
  { id: 'lac', grp: 'japan', name: 'Seed-lac', ic: 'lac', line: 'The varnish: resin from an insect', lv: 't', img: 'black', cap: 'The black ground on the side of the trunk.',
    part: `The whole glossy skin of the case. Coat upon coat of it carries the black, seals in the gold and gives the depth.`,
    what: `A resin secreted by the tiny lac insect, <em>Kerria lacca</em>, which coats the twigs of its host trees in a hard crust. Scraped off, crushed and washed, the crust becomes <strong>seed-lac</strong>; melted and strained it becomes shellac ${ref(19, 20)}. It takes somewhere between 50,000 and 300,000 insects to make a kilogram ${ref(19)}. Real East Asian lacquer is something else entirely: the sap of a tree, which could not survive the voyage to Europe ${ref(2)}.`,
    from: `India, especially Bengal and the forests behind it, and Siam. The word is Sanskrit <em>laksha</em>, the same word as <em>lakh</em>, a hundred thousand, for the swarming insects ${ref(20)}. The East India Company brought it to London, where druggists sold it by the pound. Stalker and Parker tell buyers to choose seed-lac that is “large-grained, bright, and clear, freest from dust, sticks, and dross” ${ref(1)}.`,
    travel: `Down the Hooghly, across the Indian Ocean, round the Cape of Good Hope, up the Atlantic: typically about six months in an East Indiaman.`,
    work: `Their recipe: “one gallon of good Spirit” (strong alcohol) to “one pound and a half of the best Seed-lacc”, left a day, shaken and strained ${ref(1)}. For black japan they describe some two dozen thin coats, each left to dry, then a week’s rest before polishing.`,
    sci: `Lac is a natural polyester, built by the insect from hydroxy-acids such as aleuritic acid ${ref(19)}. It dissolves in alcohol but not in water, and as the alcohol evaporates the chains knit into a hard, clear, amber film. The alcohol itself was “spirit of wine”, distilled from wine or grain.`,
    honest: `Seed-lac varnish is what the handbooks of the day prescribe and what analyses of English japanning generally find, sometimes with other resins such as sandarac ${ref(2, 3)}. This case has not been analysed, and it has very probably been re-varnished at least once in 300 years.` },
  { id: 'lampblack', grp: 'japan', name: 'Lampblack', ic: 'flame', line: 'The black: soot from a lamp', lv: 't', img: 'black', cap: 'Black, all the way down.',
    part: `The colour of the ground. The black is in the first layers of varnish, not painted on top.`,
    what: `Nearly pure carbon: the soot of an oil or resin flame burning with too little air, collected from a cold surface held above it.`,
    from: `Made in London, or at home. Stalker and Parker explain how to make it by burning oil in a lamp under a receiver, and are firm about it: “This is the only black for this business”, preferred even to ivory black for being “a fine, soft, and a very deep black” ${ref(1)}.`,
    travel: `None to speak of.`,
    work: `Stirred into the first coats of seed-lac varnish; the upper coats carry less and less, so the black seems to sit under glass.`,
    sci: `Soot particles are tens of nanometres across, far smaller than the wavelength of light, and they absorb every colour almost equally. Because carbon does not react with light or air, a lampblack ground does not fade. It is the same pigment as Chinese ink.`,
    honest: `Assumed from the recipes. Analysis could distinguish lampblack from bone or ivory black, which contain phosphate.` },
  { id: 'whiting', grp: 'japan', name: 'Whiting and size', ic: 'chalk', line: 'Chalk and glue: the ground, and the raised work', lv: 't', img: 'raised', cap: 'Roofs, walls and tiles standing proud of the black: raised work.',
    part: `Two jobs. First, a smooth white ground filling the grain of the oak before the black went on. Second, the <strong>raised work</strong>: the roofs, rocks, figures and blossoms that stand up from the door like low relief.`,
    what: `Whiting is chalk, ground and washed: calcium carbonate from the shells of microscopic sea creatures. Size is weak glue, boiled from skins and parchment scraps.`,
    from: `Chalk from the pits along the lower Thames and the North Downs. Size from London’s glue-boilers and parchment-makers.`,
    travel: `A few miles by barge.`,
    work: `For “rough-grain’d woods, as Deal, Oak”, Stalker and Parker say to brush on warm size and whiting again and again “until you have hid all the pores, crevises, and grain of your wood”, then smooth it with a wet rag and rushes ${ref(1)}. Their raised-work paste is “an ounce of Whiting, and a quarter of an ounce of the finest and best Bole-Armoniack” (a red clay) ground with strong gum-arabic water, dropped on with a pointed stick and built up “as high and even as you think convenient”.`,
    sci: `Chalk in glue is the same recipe as a painter’s gesso. It shrinks as it dries, and wood moves with the seasons while chalk does not, which is why old japanning cracks along the grain and sometimes lifts.`,
    honest: `The raised work is certain: you can see its shadow. The white ground underneath is the textbook method but not universal; the V&amp;A’s study of English black japanning found some pieces varnished straight onto the wood ${ref(3)}.` },
  { id: 'gum', grp: 'japan', name: 'Gum arabic', ic: 'drop', line: 'The binder: tears from an acacia', lv: 't', img: 'figures', cap: 'The two robed figures: colours bound in gum and laid over raised paste.',
    part: `The glue in the raised paste, and the medium for the metal powders and colours painted on top of the black.`,
    what: `The dried sap of acacia trees, chiefly <em>Senegalia senegal</em>: hard, glassy “tears” that dissolve completely in water ${ref(27)}.`,
    from: `Two belts of the same dry savanna. From the Sudan and Egypt through the ports of the Levant, the old route; and increasingly from the “gum coast” of Senegal and Mauritania, where European companies competed for it at the mouth of the Senegal river ${ref(27, 28)}. Stalker and Parker price “the whitest Gum-Arabick” at the druggist’s ${ref(1)}.`,
    travel: `Gathered by hand at the end of the rains, carried by caravan to the coast, and shipped to Europe. It was the one natural product West Africa exported in bulk in the age of the slave trade ${ref(27)}.`,
    work: `“In three quarters of a pint of fair water dissolve one ounce of the whitest Gum-Arabick”, strained through a rag: that is their gum-water, used with every colour ${ref(1)}.`,
    sci: `Gum arabic is a branched sugar polymer with a little protein attached. It dries to a brittle clear film and, unlike lac, re-dissolves in water, so painting in gum had to be sealed under varnish.`,
    honest: `Which acacia belt this clock’s gum came from cannot be known. The gum trade on the Senegal coast ran alongside the trade in enslaved people, through the same forts and companies.` },
  { id: 'vermilion', grp: 'japan', name: 'Vermilion', ic: 'crystal', line: 'The red of the peonies', lv: 't', img: 'peony', cap: 'Red peonies near the foot of the door.',
    part: `The red touches: the peonies, the roof ridges, details of dress.`,
    what: `Mercury sulphide, HgS. As a mineral it is cinnabar; made artificially from mercury and sulphur it is vermilion, and by 1700 the artificial kind was standard ${ref(21)}.`,
    from: `Amsterdam was Europe’s vermilion factory: the “Dutch method” of heating mercury and sulphur together was a seventeenth-century speciality ${ref(21)}. The mercury came from just two great mines, Almadén in Spain and Idrija in what is now Slovenia.`,
    travel: `Mercury in sealed flasks to Amsterdam; vermilion in cakes or powder across the North Sea to a London colourman.`,
    work: `Ground on a stone and mixed, Stalker and Parker say, either with size or, better, with thick seed-lac varnish, “because it will not then break off in polishing” ${ref(1)}.`,
    sci: `Vermilion absorbs blue and green light and reflects red very efficiently, which gives it great covering power: a little goes a long way. It can darken with long exposure to light. It is poisonous, and so was making it.`,
    honest: `Red on japanning of this date is nearly always vermilion, but red lead and red earths were also used and we have not tested. At Almadén the mining was done for centuries by convicts and enslaved people; about a quarter of the convicts sent there in the late 1500s died before release, mostly of mercury poisoning ${ref(22)}.` },
  { id: 'gold', grp: 'japan', name: 'Gold, or its understudy', ic: 'leaf', line: 'The gilt: leaf, powder, or brass dust', lv: 'g', img: 'pine', cap: 'The gnarled pine: ochre-gold over raised work.',
    part: `All the gilt drawing: the pine, the pavilions, the borders, the birds on the frieze, the bands on the mouldings.`,
    what: `One of three things, and probably a mixture. Real gold, as leaf about a ten-thousandth of a millimetre thick ${ref(41)} or ground to powder. Or <strong>“Dutch metal”</strong>: brass rich in copper, beaten into leaf or filed to dust, which looks like gold when fresh ${ref(26)}.`,
    from: `Gold leaf was beaten by London goldbeaters from coin and bullion, much of it West African: the guinea coin is named after the Guinea coast, whose gold the Royal African Company brought to the Mint ${ref(32)}. Brass dust came from Germany. Stalker and Parker say of one metal powder that none is made in England “fit for use, though it hath often been attempted, but comes from beyond Sea, as the rest of the Metals do that are good. Germany is the place where the best of all sorts is made” ${ref(1)}.`,
    travel: `Gold by ship from the Gold Coast; brass powders from Nuremberg down the Rhine and across from Rotterdam.`,
    work: `Painted in gum-water with the powder, or laid as leaf onto sticky gold-size, then sealed under clear varnish. The same authors cheerfully admit that in japanning “Brass-dust, and viler metals” were routinely passed off under grand names, deceiving the eye without endangering the purse ${ref(1)}.`,
    sci: `Gold is the most malleable metal: one gram can be beaten to cover about half a square metre. It never tarnishes. Brass powder does: it slowly goes brown-green unless sealed from the air, so duller, browner passages on old japanning are a clue to which is which.`,
    honest: `We do not know which this clock has. The warm ochre tone in the photographs would fit either old gold under yellowed varnish or metal powder. Only a conservator with a microscope could say.` },
  { id: 'blue', grp: 'japan', name: 'The grey-blue', ic: 'swatch', line: 'A colour we cannot name', lv: 'g', img: 'rock', cap: 'The grey-blue rock and blossom at the top of the door.',
    part: `The cool grey-blue of the rock, the round bush and parts of the figures’ robes.`,
    what: `Unknown without analysis. The candidates: <strong>smalt</strong>, a blue glass coloured with cobalt and ground to powder; <strong>indigo</strong>, a plant dye; <strong>blue verditer</strong>, a copper blue; or simply <strong>lead white with a little black</strong>, which reads as blue-grey beside warm gold.`,
    from: `Smalt was made in Saxony from the cobalt ores of the Ore Mountains and ground and sold through Holland ${ref(39)}. Indigo came from India and the Caribbean. Lead white was made in London from English lead and vinegar.`,
    travel: `Depends which it is.`,
    work: `For blue, Stalker and Parker say: “you must take Smalt, and mixing it with Gum Arabick-water put in what quantity of white-lead you please, to make it deeper or lighter” ${ref(1)}.`,
    sci: `Smalt has a well-known weakness: over time potassium leaches out of the glass and the blue turns grey ${ref(39)}. So a grey-blue today may once have been a much stronger blue. That is a possibility, not a finding.`,
    honest: `This drawer is a list of suspects. It would take a pinhead sample and an afternoon in a laboratory to settle.` },
  { id: 'tripoli', grp: 'japan', name: 'Tripoli and oil', ic: 'pad', line: 'How the shine was made', lv: 't', img: 'frieze', cap: 'The frieze of birds along the top of the hood.',
    part: `Nothing you can point to: it is the smoothness of the surface.`,
    what: `Tripoli, or rottenstone, is a very fine, soft powder of silica from weathered limestone, gentler than pumice ${ref(40)}.`,
    from: `Named after Tripoli; English rottenstone was also dug from limestone country. Stalker and Parker simply say “you may have it at the Iron-mongers” ${ref(1)}.`,
    travel: `Unknown.`,
    work: `After the last coat had rested for days, the japanner rubbed the surface with a wet rag dipped in scraped tripoli, “neither too hard or too soft”, stopping at once if he came near the gold; then cleared it with oil and lampblack, and finally stroked it with a clean rag until it would “glissen and reflect your face like a Mirror” ${ref(1)}.`,
    sci: `Polishing works by replacing big scratches with smaller ones until they are finer than the wavelength of light, at which point the surface stops scattering and starts reflecting.`,
    honest: `The method is from the 1688 handbook. The present shine also owes something to later wax and varnish.` },
  { id: 'silver', grp: 'mov', name: 'Silvering', ic: 'coin', line: 'The white that is no longer there', lv: 'g', img: 'chapter', cap: 'The chapter ring at VI, with the signature. Today it reads as bare brass.',
    part: `Originally, the chapter ring, the seconds ring and the date ring would normally have been silvered white, so the black numerals stood out against them and against the gold-coloured matted centre.`,
    what: `A film of pure silver far thinner than leaf, put on cold, with no electricity. Silver chloride is mixed with cream of tartar and salt and rubbed onto the clean brass; silver comes out of the paste onto the surface ${ref(25)}.`,
    from: `Silver in London mostly meant coin and plate, and most of Europe’s silver then came from the mines of Spanish America, landed at Cádiz. The tartar is the crust from wine barrels.`,
    travel: `Atlantic silver fleets to Spain, then through trade into every purse in Europe.`,
    work: `Stalker and Parker give the recipe under the heading “To Silver-over Brass or Copper, as the Clock-makers do their Dial-plates”: dissolve silver in aqua fortis (nitric acid), wash it, mix it with “Argal” (crude tartar), and “rub it on the work with a cork” until it is all silvered, then varnish it to stop it tarnishing ${ref(1)}.`,
    sci: `Zinc and copper atoms in the brass give up electrons to silver ions in the paste; the brass surface dissolves very slightly and silver metal takes its place. It is a swap, atom for atom, and stops as soon as the brass is covered, so the layer is only a fraction of a thousandth of a millimetre thick.`,
    honest: `This is our reading of the photographs, not a fact about this clock. The ring now looks brass-coloured, which is what happens when silvering is worn through by centuries of polishing; it is very common, and re-silvering is a routine restoration. It is also possible that a faint silvering survives and the warm light of the photograph hides it.` },
  { id: 'firegilt', grp: 'mov', name: 'Fire gilding', ic: 'mercury', line: 'Gold, put on with mercury', lv: 'g', img: 'spandrel', cap: 'One of the four cast spandrels, bright gold in the corner of the dial.',
    part: `The four corner spandrels, and possibly the matted dial centre.`,
    what: `Gold dissolved in mercury to a buttery paste, spread on the brass and heated until the mercury boils away, leaving a skin of gold bonded to the metal ${ref(23)}.`,
    from: `Gold from coin; mercury from Almadén or Idrija, as for vermilion.`,
    travel: `As for vermilion.`,
    work: `A specialist gilder’s job, done over a charcoal fire, followed by scratch-brushing and burnishing. Clockmakers sent their spandrels out for it.`,
    sci: `Mercury dissolves gold at room temperature and boils at 357&nbsp;°C, far below the point where brass is harmed. What is left is a gold layer several thousandths of a millimetre thick, much more durable than leaf.`,
    honest: `The spandrels are certainly gold-coloured and much brighter than the dial plate. Whether that is original fire gilding, later re-gilding or gold lacquer we cannot say from a photograph. The trade was deadly: gilders breathed mercury vapour daily, and the tremor it caused had its own name, gilder’s palsy ${ref(24)}.` },
  { id: 'wax', grp: 'mov', name: 'Engraver’s wax', ic: 'graver', line: 'The black in the numerals', lv: 't', img: 'numeral', cap: 'XII, and the minute ring: engraved lines filled with black.',
    part: `The black of every numeral, minute mark and half-hour marker, and of the signature “S. De Charmes London”.`,
    what: `A hard black wax: typically shellac or pitch and resin coloured with lampblack.`,
    from: `The same lac and the same soot as the case.`,
    travel: `As for seed-lac.`,
    work: `A specialist engraver cut the ring with a burin, a small steel chisel pushed by hand. The ring was then warmed, the wax melted into every cut, and the surplus rubbed off flat with fine stone, leaving black only in the engraving. Then it went for silvering.`,
    sci: `The cut is V-shaped, so the wax keys into it and survives cleaning that strips the surface around it. It is why the numerals are still crisp when the silver has gone.`,
    honest: `Black wax filling is how London dials of this date are catalogued ${ref(42)}. The engraver’s name is almost never recorded.` },
  { id: 'small', grp: 'case', name: 'Small things', ic: 'hex', line: 'Glue, wax, oil, a lock', lv: 't', img: 'lock', cap: 'The iron lock on the inside of the trunk door.',
    part: `Everything that holds the rest together.`,
    what: `<strong>Animal glue</strong>, boiled from hides and bones, in every joint of the case. <strong>Linseed oil</strong>, pressed from flax seed, in the glazing putty and the gold-size. <strong>Beeswax</strong> for later polish. An <strong>iron lock</strong> and hinges. And a drop of <strong>oil</strong> on each pivot.`,
    from: `Glue and wax from English farms and London’s trades; flax seed from England and the Baltic; the lock probably from the lock-making villages of the West Midlands.`,
    travel: `By cart and coaster.`,
    work: `Glue was used hot and sets as it cools and dries. It can be softened again with warmth and water, which is why old furniture can be taken apart and mended.`,
    sci: `The oil on the pivots is the clock’s weak point. Early clockmakers had only animal and vegetable oils, such as neat’s-foot oil from cattle shins or fine olive oil, which thicken and turn acid in a few years. A clock stops, usually, because its oil has turned to gum.`,
    honest: `All of this is what was usual. The lock and hinges are visible in the photographs; whether they are original is unknown.` },
];

const MAPS = {"eu":"M579.6 90L585.8 94.1L582.5 94.5L575.6 99.9L569.6 100.3L564.5 107.7L562.8 107L566.4 101.9L565 101.5L561.2 99.1L560.7 98.1L562.9 95.8L560.8 92.9L567.8 92.6L568.8 90.7L572.5 89.4ZM508.9 113.9L508.4 119.7L510.5 122L503.1 128.2L500.7 133.1L497.4 134.7L499.8 130.3L496.7 125.4L497.2 117.8L501.8 112.5L504.1 110.5L508.7 110.4L510.3 108.3L513.3 110.4ZM399.5 169.2L396.2 173.2L399.1 175.3L399.6 178L394.1 180.6L393.4 190.5L390.2 191.6L386.6 180.6L380.4 180.2L378.4 176.9L378.7 173.2L375.1 166.5L376.3 165.9L381 165.6L383.6 160.6L386.2 160.2L387.3 161.5L387.3 166.2L389.5 167.1L391.4 161.8L390.3 159.9L398.1 155.8L402.9 158.2L401.5 161.2L402.3 167.4ZM371.8 178.4L371.8 182.1L369.1 184.2L362.7 183.3L358.2 181.2L356 176.1L356 171.9L363.3 169.4L367 170.8L369.4 169.4L372.4 177ZM346.8 508.6L347.5 503.2L349.2 505.1L349.5 509ZM132.9 97.5L119.6 107.1L118.9 110L121.9 110.9L117.2 117.3L129.6 113.8L135.9 114.7L152.3 113.9L155.9 116.3L157.4 120L153.2 125.7L149.2 136.2L143.5 144.2L131.2 149.4L138.5 148.5L142.5 150.6L142.1 152.3L136.9 153.9L130.4 158.3L123.1 156.6L126.1 158.6L135.7 160.3L139.3 158.4L143.3 158.4L151.1 161.6L159.5 170.5L166.7 193.4L176.3 198.7L186.3 208.9L184.2 211.5L189.7 222.5L183.1 219.1L176.5 219.4L182.7 220.3L192.4 229.7L193.8 234.3L188.5 241.1L192.5 243.7L197.3 239.5L209.5 240.6L216 245.1L217.6 252.7L214.9 262L211.8 265.3L208.8 265.9L209.5 269.2L200.5 272.3L203.1 273.3L202.9 276.4L195 279.3L196.7 278.7L199.4 281.4L202.9 282.1L211.9 282L211.6 286.8L205.6 290.3L204.1 293.6L200.9 293.4L192.9 297.6L184.3 296.5L174.3 297.8L163.6 294.4L165 296.4L161.8 298.3L153.1 298.9L154.2 301.5L153 302.1L147.6 301.2L146.2 302.2L136.5 299.1L129.6 301.3L124.9 311.7L123 312.1L116.1 307.7L107 310.4L102.2 313.9L100.4 317.1L98.6 317.5L95 315.3L91.8 316.8L91.2 314.6L96.6 311.6L104.2 304L109.5 297.5L110.5 292.2L114.4 290.9L116.2 286.6L122.1 285.5L134.2 286.2L146.2 272L131.5 281.3L126.9 280.6L121.3 275.9L117.5 276.6L115.4 276.5L117.9 274.1L112.9 272L109.2 272.1L104.1 275L100.3 272.9L97.9 268.3L100.9 265.2L112.9 259.9L116.9 256.5L119.8 250.7L118.1 249L117.7 240.8L107.8 243.7L114.9 234.8L122.7 230.6L129.2 229.6L134.9 231.7L133.7 228.1L135.4 227.3L137.9 230.5L140.8 230.4L138 229.3L135.4 225L137.8 219.2L136 218.1L136.1 214.6L138.2 213.1L138.8 207.4L133.7 208.7L126.8 199.7L126.4 197.1L128.6 191.6L132 188L135.9 186.8L127.1 187L120.2 191.4L117.2 191.4L115.1 189.7L110.7 192L105.5 189.7L103.9 193.8L100.1 189.3L99.5 186L101.4 185.9L107.9 172.3L104.3 167.1L104.6 162.4L105.7 160.7L109.5 160.7L105.1 157.7L105.8 154.9L103.7 158.3L98.5 162.1L98.6 157.3L100.9 153.8L95.4 159.2L96 163.6L92.9 175.2L90 176.7L90.7 169L93.8 164.3L91.8 164L92 157.6L99.2 139L91.2 145L87.6 144.2L85.8 140.8L83.1 140L90 136.4L87.7 135.1L92.3 129.8L92.8 126.4L88.4 121L92.5 118L89.7 114.8L92 109.2L99.7 109.2L95.4 104.2L96.6 99.7L102.2 99.1L100.9 95.9L102.1 91L105.7 90.8L107.3 92.5L111.1 91L112.1 92.5L135.6 89.2L134.6 95.2ZM70.2 180.6L77.2 179.2L83.1 179.8L90.2 190.4L87.4 195.1L92.5 194.5L94.4 198.8L94.1 200.4L90.9 197.5L91.2 202L92.9 202.3L92 204.8L88.3 205.9L85 210.7L81.6 209.7L82.6 211.6L79.4 212.4L82.9 223.3L84.9 240.5L81.7 250.7L77.4 256L79.8 258.5L75.8 260.1L72 259.5L70.2 260.9L68.9 258.5L68.2 260.7L59.3 262.5L57.6 265.3L50.2 269.7L44.2 268.1L45.2 272L37.3 276.1L21.6 279.1L19.8 278.8L25.2 273.5L15 275.7L23.9 268.4L15.6 271.2L11.2 270.4L10.6 268.6L18.6 261.9L10.4 261.5L11 259.6L14.8 257.6L21 258.5L18.7 254.4L19.8 253.4L24.1 250.3L37.8 247.1L34.3 245.1L31.2 248.3L24.6 247.8L18.5 250L25.3 244.4L27.4 241.3L26.2 240L29 236L35.3 233.1L25.4 232.3L23.5 229.7L19.2 229.5L20.6 228.1L15.5 227.7L15.1 224L21.8 222.6L18.6 221.2L18.7 219.3L24.3 217.3L24.3 215.3L18.6 215.7L19.5 209.6L18.2 210.1L17.5 207.1L15.5 208L16.1 205.3L24.5 203.9L28.8 204.1L31.6 206.5L34.1 204.5L41.9 205.7L40.6 202.9L47.2 198.6L48.9 195.1L43.4 195.9L38.2 194L44.7 188.5L44.5 185L46.5 181.7L55.5 180.6L55.2 179L56.9 178.8L58.7 182.3L57 186.3L60.1 184.3L59.4 179L63.1 177.6L62 176L68.9 179.2L65.3 181.9L65.2 184.1L66.5 184.3ZM491.6 509L478.6 503.3L481.6 503L490.2 507.7L476.2 493.3L467.5 489.3L460.6 489.9L459.8 486.3L446.9 472.6L445.8 470.4L451.8 470L443.4 461.2L441.9 458.5L441.3 448.5L436 442.8L432 441.7L426.1 455L424.3 455L420.3 447.8L418.4 437.9L423 434L420.3 430.3L417.6 431.9L413.1 430.2L410.1 433.8L401 438.4L399.9 438.3L400.9 436.2L397.2 438.9L396.4 444.3L401.5 451.5L399.1 456L397.3 455.1L396.8 458.1L397.8 465.8L400.8 473.6L419.2 488.6L425.8 509L372.2 509L370.5 505.4L367.2 504.6L367.3 498.3L363.9 490.1L361.6 478.6L346.3 468.7L337.3 466L333.7 468L324.3 480.5L310.3 486.2L298.5 499.2L292.1 501.8L286.9 501.1L280 497.6L278.5 494.5L274.3 494L274.1 491.9L268.1 493.8L259.8 491L256.9 488L243.4 498.6L239.8 506L239.8 509L35.2 509L33.4 508.6L30.1 504.3L31.1 499.1L36.3 494.8L39.8 495.3L45.2 493.2L46.9 492.1L46.8 488.3L56.3 483.4L59.7 484.1L63.8 487.9L67.2 489L87.9 486.6L110.5 492.7L126.2 489.9L135.8 493.9L138.7 491.6L150.2 495.1L159.9 492.1L162.4 488.7L166.5 462.3L169.3 458.9L168 456.9L166.5 459.5L169.3 436.6L173.6 440.6L176 448.2L178.4 450.6L174.2 438.3L167.3 431.7L167.1 430.3L170.1 431L168.2 415.9L164 414.9L157.2 410.5L152.6 402.7L153.3 396.7L150.2 393.3L153.1 390.4L158 391.9L154 389.4L145 389.4L144.6 387.5L146.3 385.2L144.1 383.7L140.5 384L140.1 381.1L135.4 381.2L133.8 379.3L129 378.8L121.2 375.4L114.2 375.9L112.2 372L107.9 370.1L113.9 366.7L109.6 363.5L115.3 363.1L112.7 361.4L107.2 361.5L107.2 356.8L110.4 354.7L118.5 352.4L124.4 352.3L128.5 349.6L132.6 348.8L136.5 350.2L141.8 356.9L146 353.9L152.3 354L153.5 355.7L155.2 352.7L156.6 354.4L164.2 353.9L161 349.8L160.7 339.3L156.8 331.6L156.1 326.5L166.3 326.6L168.3 334.3L184.9 336.8L194.8 332.7L189.9 331.2L190.9 326L198.3 321.8L209 318.2L211.7 315.8L214.9 311.4L214.7 298.5L217.9 293.3L229.5 289.8L246.2 281.2L254 282.2L259.8 281.4L249 279.6L246.6 277.3L251.6 275.8L258.4 279.5L260.7 279.1L256.1 275.8L259.1 275.4L255.1 270.1L256.5 267L264.3 256.9L269.1 240.1L271.1 241L274.1 239.6L279.2 236L282.1 231.5L291.2 227.8L304.1 226.9L306.7 229.9L310.6 231.1L308.1 228.6L310.7 221.2L318 220.1L324.4 220.3L327.1 224.2L326.1 226.2L327.7 227.1L329.9 222.5L332.7 224.9L332.7 228.1L333.3 217.9L334.9 215.4L344.9 215.9L351.3 222.7L354.7 223.9L352.1 222.7L346.6 215.8L340.9 214L339.7 212.1L339.8 205.2L337.6 203.8L335.3 204.3L335.3 201.5L340.5 199.7L340.6 197.8L335.9 191.1L334.1 182L335.7 181.5L335.4 176.9L334.8 174.5L326.5 169.7L327.7 159.6L326.3 155.4L327 143L333.7 144.2L335.7 145.9L339.4 139.6L342.5 138L344.7 140.5L345.7 132.3L343.2 131.4L341.2 132.1L337.4 139.9L332.3 141.5L328.8 139.1L329.1 136.4L334.9 129.6L348.7 127.9L357.8 117.2L368.8 113L366.2 116.2L367.4 126.1L363.4 132.6L363.2 142.6L366.7 145.3L372.8 145.2L374.2 147.3L373.7 149.6L369 153.7L364.8 152.4L361.5 162.6L356.8 163.2L358.8 165.4L351.4 172.5L352.8 178.5L349.1 184.5L353.1 185.6L354.1 190.7L358.8 194.2L358.9 196.7L356.2 199.5L360.8 199.1L362 201.2L364.5 200.5L370.9 203.7L375.7 202L376.6 204.7L372.2 210.1L373 211.8L382.3 213.5L389 208.2L394.5 207.6L402.4 199.7L410.1 201.2L412.1 204.6L417.2 208.3L422 208L425.8 217.4L436.6 221.6L436.2 216.8L425.4 215.3L423.7 208.7L430.9 213.9L433.2 214.1L464.9 203.3L470.3 197.4L475.9 196.3L482.3 192.7L496.4 189.9L500.4 189.9L507.9 193.9L508.6 195.3L502.4 192.3L506.3 200.6L509.2 202.3L518.9 201.8L526.7 195.3L528.6 187.7L535.8 186.8L540.7 182.8L546.4 174.9L548.1 169.2L546.7 176.3L539.2 186.1L544.2 188L549.3 187.3L550.2 173.5L547.2 164L546.7 142.2L547.4 137.2L552.1 132.1L554 124L558.6 117.4L572.7 113.3L574.3 116.8L582.6 124L585.2 130.2L591.3 133.3L596.2 132.3L602.1 128L604.2 123.9L603 108.4L606.7 98L604 95.8L599.3 99L593.4 96.5L589 88.6L591.9 85.2L588.8 85.1L587.6 81.6L589 79.6L588.7 74.4L598.7 71.8L598.2 69.7L603.8 67L622 65.7L623.3 64.7L623.1 62.6L640 64.8L640 38.2L637.9 41.8L635 42.2L630.7 40.4L632.1 43.9L627.3 45.9L625.6 44.2L607.6 50L604.9 52.5L588.2 53.4L580.6 57.9L579.6 57.6L583.6 52.5L580.2 50.4L578.8 47.4L576 51.5L571.1 52.2L570.8 48.9L573.2 47L572 45.6L573.2 42.9L567.6 42.4L560.7 39.6L559.8 37.3L556.6 38.9L553.6 37.2L552.3 27.4L554.9 19L554.8 13.7L555.8 13.7L554.6 11.9L556.5 10.8L550.6 0L485.3 0L484.3 3.5L485.8 8.4L481.2 7.3L480.1 11.3L482.1 34.5L484 36L487.3 36L489.1 38.8L494.2 37.4L497.7 42.2L504.4 46.3L504.1 49L508.4 50.9L510.9 54.5L511.5 59.5L499.6 67.9L494.4 70L497.2 71.1L504.5 69.1L505.5 70.9L502 71.8L499.8 76.6L477.5 88.7L464.4 89.2L474.3 90.5L476.6 93L471.9 94.5L474 100.4L472.7 101.8L472.7 108.2L471 108.3L470.3 111L471.9 119.3L468.9 125.5L469.8 130.7L460.7 153.2L457.9 155.7L454.4 154.1L440 154.8L438.9 155.5L439.5 158.2L436.2 157.8L430.3 163.5L432.5 171.6L429.7 175.1L423.4 174.2L415.1 176.4L407.7 174.6L409.1 165.7L400.6 151.4L404.6 152.8L406.2 152.1L403.7 147.4L407.2 147.1L407.6 142.7L404.8 141.5L399.7 135L393.5 120.7L391.9 121.3L390.5 114.5L388 113.5L387.4 106.8L384.9 106L383.1 102.9L382.8 97L379.7 96.3L378 79.8L378.8 77.4L382 77.8L372.6 74.6L369.4 69.2L368.6 59.3L368.1 64L365.2 65.8L365.8 72.1L361.5 79.3L355.7 80.6L352.2 76.4L350.8 76.5L353.2 79.3L352.5 80.3L346.6 83.3L348.1 84.7L346.8 86.2L327.1 102.2L315.1 105.5L307.3 105.4L305.1 102L303.8 101.9L302.6 104.2L300.2 103.5L301.4 99.1L296.8 98.9L285.1 92.2L281.9 86.8L282.6 80.2L283.5 79.2L291.8 83L296.3 79.5L291.8 80.8L288.2 76.9L289.3 71.6L297.3 65L282.7 71.8L279.2 75.1L276 75.2L277.2 64.6L281.2 60.6L286.3 62L287.9 60.1L293.8 57.8L287.3 58.4L285.5 56.6L291.4 50.8L292.5 46.8L299 42.2L299.1 49L302.4 41.9L307.1 39.4L292.8 43.9L288 51.2L285 52.7L281.5 57.7L275.6 62.6L275.1 57.4L276.6 50.7L281.5 51.2L284.8 49.7L278 47.6L275.4 41.2L284.1 34.8L277.2 37.9L275.1 36.2L273.2 25.5L289.9 23.4L297.3 24.3L303.4 22.7L306.7 25L307.9 27.7L307.9 24.1L317.5 20.9L314.1 20.6L313.1 18.5L314.8 15L312.9 16.7L311.9 21.7L306.2 22.3L301.4 21L300.4 18.8L298.5 22.4L296.7 23L291.5 22.1L278.6 23.6L273.4 19.9L273.1 15L278.8 13.7L271.8 7.7L271.9 3.2L281 2.8L290.4 5.7L302.6 3.4L292.4 3.9L277.7 1.7L275.1 0L640 0L640 509ZM480.8 505.5L475.3 506.5L472.7 505.5L471.9 503.8ZM467.7 498.5L469.7 497.6L478.9 499.9L472.4 500.4ZM468.1 494.6L468.5 493.4L471.1 493.6L475.1 494.4L475.7 495.8L471.5 496.6ZM150.8 339.7L149.5 340L149.9 337.6L153.3 338.5L153.4 339.8ZM574.5 87.3L571.3 87.2L570.2 83.2L564.1 81L571.1 80.2L574.3 77.2L575.6 79.2L578.7 79.7L580.4 83.9L577.5 85.4L576.3 84.3ZM583.1 88.1L586 88.9L586.1 91.4L581.4 89.8ZM106 210.1L110.8 202.1L113.1 201.7L113.7 204.9L112.4 207.2L109 210.5ZM95.7 169.2L97 166.8L99.7 167.9L100.6 173.7L96.8 172.8ZM80.2 150.1L82.1 149.6L82.9 146.1L80.1 144.4L80.1 143.2L83.6 141.9L89.4 146.1L89.2 149.9L82.3 151.4L80 151.3ZM83.8 168.2L80.1 169.5L80.4 165.1L76.9 167.1L77.4 165.2L78.3 162.9L83.1 160.9ZM84.1 163.1L84.6 161L86.8 159.7L86.4 157.8L88.8 156.2L90 155.9L85.8 164ZM170.6 34L170.1 37.3L169.5 39.7L167.9 37L169.1 33.9ZM168.7 42L169.8 41.2L169.5 42.9L165.6 56.2L164.6 55.4L165.7 49L162.5 48.4L161.8 46.9L159.3 45.5L164.3 44.2L163 40.6L160.9 39.9L163.6 37.1L165.5 36.9L165.8 40.6ZM172.2 34.8L171.9 31.9L173 31.7L174.5 31.8L173.6 34.9ZM129.7 82.6L131.9 82.1L132.9 84.5L131.8 85.3ZM116.1 232.8L113.1 235L111.4 233.9L109.8 228.4L114.1 227.5L116.8 230.6L118.6 230.5ZM139.7 80L140.6 80.7L138.9 82.4L136.6 81.1L133.1 81.5L132.4 79.5L130.9 80.3L130.6 77.8L132.3 75.7L136.2 77.5L135.4 79.4ZM71 4.2L70.2 2.7L74 3.7L74.3 6.2ZM70.2 12.3L69.4 9.7L72.7 11.4L73.7 15.5ZM137.1 72.2L135.7 71L137 70.3L139.7 73.2L141.3 73.7L139.7 75.2ZM75.9 103.6L78.5 104L78.1 105.5L69 112.7L66.8 111L70.7 108.1L67.3 105.9L68.5 104.7L67 104L67.8 100.1L72.9 101L72.1 98.1L81.3 92.7L82 96.4L79.8 101ZM83 124.2L90.9 125.9L85.5 131.4L84.7 127.2L80.8 127.7L77.8 123.9L73.8 122.9L72.5 120.4L80.1 114.7L82.5 117ZM59.5 116.6L62.7 115L64.8 114.5L66.7 115.9L65.1 118.4ZM61.2 127.5L61.3 122.5L63.7 122.7L64 129.5L61.7 129.1ZM12.5 212.7L13.9 211.6L17.8 212.4L17.9 215.1L16 213.2ZM532 44.7L533.5 46.1L532.4 47.9L529.8 48.2L529.6 50.5L524.7 50.4L523.5 46.8L524.6 45.6L526.5 47.2L526.9 45L525.4 43.6L527.2 42.2ZM514.3 106.5L517.6 107L514.7 108.1L514.4 109.8L512.7 108.4ZM467.5 146.3L477.8 124.1L479.9 124.1L469.8 151.4L468.2 152.6ZM438.9 179.2L439.7 177.7L446 181.7L445.2 185L438.3 182.8ZM417.8 203.1L415.8 205.6L412.3 201.6L413.7 195.2L415.3 193.6L417.3 194.9L420.8 197.2L419.5 199.8L422.2 203.7L421.7 204.6ZM394.6 187.9L397.2 183.9L399.7 184.7L401.3 186.9ZM388.4 191.7L388.6 194.1L383.3 195.4L376.1 191.6L376.2 188.4L376.4 187.2L379.9 186.8ZM354.5 184L358.4 185.9L359.4 188L357.6 189L355.1 188.1ZM370.2 188.1L374.2 181.4L374.1 183.9L370.9 192.2L369 189.5ZM367.7 161.5L367.7 159.3L369.1 163.5L368.5 165.3L367.4 164.8ZM376.2 198.4L379.5 198.8L380.3 201L377.7 201.1L375.6 199.7ZM376.9 123.8L378.4 124L376.4 125.9L373.3 125.6ZM332 184.1L330.7 188.2L334.5 189.1L330.2 189.6L329.1 191.8L329.3 188ZM164 423.3L167.6 426.7L167 429ZM166.4 302.5L161 300.5L165.3 297.6L169.6 299.8ZM268.6 236.2L271.1 233.7L271.1 236.7L269.4 238.6L268.1 237.7ZM435.4 449.7L434.1 448.1L436.4 444.7L438.6 448.3L440.5 451.3L438.4 451.8ZM443.7 465.7L439.3 458.7L443.8 463L447.8 467.9L446.5 469ZM446.1 479.6L441.5 472.7L447 479.3ZM432 453.3L431.6 446.8L432.8 446.2L433.4 449.9L434.6 451.5L434.9 460.7ZM255.2 275L251.4 273.6L250.9 272.3L252.4 271.8L256.8 273.5L257.3 274.4ZM568.5 45.9L569.4 48.6L567.6 48.6L565.6 46L564.5 45.4L566.2 43.2L569.2 43.6L570.3 45ZM550.3 39.1L550 36.6L551.2 37.2L553.8 39L553.6 40.2ZM270.7 21.4L272.6 22.6L272.4 24.2L269.7 24.3ZM272.1 45.8L272.3 41.2L273.9 42.7L274.6 48Z","wo":"M225.6 228L224.6 226.2L224 227.1L224.3 230.6L216.3 254.8L211.2 256.8L207.1 255L206.3 253.4L204.8 246.2L208.4 238.3L206.9 232.2L208.3 228.6L213.9 227.3L218.1 223.8L218.6 221L219.9 221.4L222.6 216.1L225.2 220.7L226.4 225.7ZM447.1 280.4L446 281.7L434.7 281.9L429.1 285.2L424.9 285.1L420.1 282.6L420.1 280.9L422.1 279.8L422.4 276.6L420.1 268.4L415 258.4L416.3 259.6L415.3 256.9L417.7 258.9L415.9 254.1L415.2 253.2L417.4 245.3L417.7 247.6L418.9 245.5L425.1 242.1L437.6 239.1L441.7 234.6L441.9 231.8L444 229.2L445.3 231.8L446.6 231.2L445.5 229.8L446.5 228.3L447.8 229L448.1 226.7L450 224.9L450 278.3L447.7 278.9ZM436.3 209L437.3 209.9L435.9 210.8L431.9 208.7L434.7 208.1ZM446.9 207.9L450 206.5L450 208.5L448.3 210.4L445.4 210.7ZM428.9 206.7L425.2 207.1L426.2 205.4L427.9 205.3L428.7 204.3L431.6 204.8L432.4 206.1ZM434.8 205.3L441 205.4L443.7 204.3L443.3 206L438.8 206.8L434.8 206.4ZM413.9 202.8L418.4 203.3L422.1 205.1L418.7 206.3L394.4 202.1L393.8 200.8L391.1 200.6L393.2 197.7L396.8 197.9L400.9 200.3L406.6 200.6L407.3 199.4L412.8 200.8ZM438.2 178.9L435.5 179.3L435.1 181.6L437.8 184.2L439.4 182.9L445 181.8L444.8 183.2L443.5 182.8L439.5 185.7L442.4 189.6L441.8 190.6L444.5 194.1L444.5 196L442.9 196.9L441.7 195.9L443.2 193.4L440.2 194.6L439.5 193.7L439.9 192.6L437.7 190.8L437.9 187.9L435.9 188.8L436.3 196.6L434.4 197L433.1 196.1L433.5 190.5L432.2 190.5L431.3 188.4L435.1 178.3L437.7 176.1L447.2 177.2L450 175.2L450 176.6L448.3 178.7L446.1 179.3ZM381.5 190.8L372.8 179.4L370.8 174.5L361.1 165.1L360.9 163.6L367.5 164.3L376.9 173.7L380 173.7L382.5 175.8L386.5 179.7L385.3 182.1L388.1 183.3L389.7 187L391.9 187.3L393.3 189.2L392.5 197.6L389.1 197.6ZM427.6 182.4L424.7 184.5L423.4 192L423 191L419.6 192.3L418.4 190.5L414.8 189.4L411.2 190.4L410.1 189L405.7 188.8L405.2 184.8L402.3 181.4L402.2 176L404 174L406.2 175L408.5 174.4L409.1 171.9L410.4 171.3L414 170.7L425.2 159.2L426.4 159.2L428.1 162L432.5 163.8L432.3 165L430.3 165.1L430.9 166.6L428.6 167.6L426.9 170.3L429.1 173.1L428.6 174.5L432 177.3L428.4 177.6ZM446.8 159.3L447.7 157.9L445.8 156.5L441.3 159.3L441.9 155.9L443.8 155.1L445.5 153.9L446.5 155.3L450 153.1L450 162.7L447.7 161.5ZM315.4 150.5L317.5 152.2L320.4 157.4L319.9 160.6L316 162.1L314.6 159.7L314.1 155.4ZM442.1 150.9L443.8 147.4L445.5 147.2L445 149.2L447.2 146.3L447 149.2L444 152.9ZM432 148.9L433.5 145.9L434.1 148.3L430.5 152.1L426.5 154.9ZM442.9 147.8L441 148.7L440.7 144.3L444.4 145.2ZM449.3 147.5L447.9 145.5L449.7 145.8L449.6 144.6L447.8 142.3L450 142.4L450 149.3ZM438.5 139.7L439.6 140.8L438.8 143.4L436 139.6ZM441.5 126.6L442.5 128.7L441.8 131.2L440 132.2L440.2 137L443.1 137L446.9 138.7L447.2 142.4L443.8 139.3L443 140.4L441.1 138.6L438.4 139.1L436.9 138.4L438 136.4L437.1 135.7L436.7 136.8L435.2 135.1L434.6 130.9L435.9 131.9L437.1 124.5L440.8 125.3L441.7 124.6ZM402.4 120.5L407.4 119.8L408 120.9L406.7 122.2L406 124L403.4 125.4L401 124.5L400.9 121.9ZM437.1 106.4L439.5 104.1L440.9 105L438.5 111.6L437.2 114.1L435.7 111.6L435.3 109.3ZM173.9 76.3L171.8 74.7L173.8 73.8L178.7 73L176.7 74.3L177 75.1ZM152.2 74.5L153.9 74.1L153.5 75L149.2 75.2L145.5 74.2L146.1 72.9ZM118 69L112.3 67.2L112.7 65.6L119.3 65.6L121.6 65.3L120.9 68.6L120.3 70.1ZM101.4 63.3L100.3 62.5L99.5 57.1L101.1 57.3L102.6 56.4L104.4 58.5L104 62.5ZM101.2 52.1L103.2 51L103.7 53.5L102.7 55.9L101.3 55.2ZM45.9 18.4L52.3 14.6L54.8 14.5L58 16.3L56.4 18.4L56.9 20.5L54.6 23.2L49.3 25L45.1 24.5L47.5 21.4ZM112.1 11.7L113.1 13.2L111.3 15.6L107.7 12.7ZM68.3 9.4L65.6 12.1L68.7 12.3L71.7 16.1L73.7 16.6L76.4 21.2L80 21.8L79.7 23.7L78.1 24.6L79.3 26.1L76.6 27.7L66.1 27.9L64.2 29.3L61.4 29L59.3 30.1L57.7 29.5L62.1 26.4L64.8 25.7L60 25.2L59.2 24L62.3 23.1L60.7 21.5L61.3 19.5L65.7 19.8L66.2 18L64.1 16.2L60.5 15.6L59.8 14.8L60.8 13.5L59.9 12.6L58.2 14.1L58.1 11.2L56.5 9.6L57.6 6.5L60 4.1L66 4.1L62.8 7.3L69.1 6.9ZM449.9 66.2L449.1 65.7L450 61.2L447.8 60.2L438.2 63.3L439.8 61.9L439.1 60.7L441.5 58.7L439.9 57.2L432.1 62.2L429.1 62.4L427.6 63.8L429.2 65.8L431.6 66.3L431.7 67.7L434.1 68.5L437.5 66.4L442.1 67.6L442.6 69.2L438.3 70L432.5 75.3L435.7 76.9L440.7 84.9L440.7 87.2L438.8 88L441.3 90.5L440 95.3L438.4 95.6L431 106.4L422.7 111.7L419.3 112L417.5 113.3L416.4 112.4L414.7 113.8L407.4 115.8L406.3 119L404.7 119.2L403.9 117L404.6 115.8L400.6 114.9L395.1 117.9L392.6 120.7L392 122.8L397.1 129.9L401.6 134.2L403 139.7L402.6 145L390.5 154.2L389.4 152.3L390.2 150.2L385.5 148.1L382.8 143.4L377.5 142.1L377.9 139.8L375.3 139.8L372.7 152.3L374.6 152.4L376.4 157.7L382.1 161.6L385.1 165.4L385.5 171.6L387.7 175.1L387.7 176.1L385.6 176.3L379.2 171.7L375.6 164.1L375.3 160.6L370.5 154.9L370 156.6L369.4 155L371.3 145.7L366.5 129.2L361.1 132.9L357.6 131.9L358.6 128.2L358 125.4L355.6 121.9L356 120.8L354.2 120.4L352.1 118L349.3 111.7L346.5 111.6L345.8 114.5L342.1 113.8L341.7 114.9L335.9 115.5L336.1 117.8L334.5 119.5L330.2 121.6L321.6 128.9L321.6 130.3L316 132.3L315.1 134.6L315.9 141L314.6 143.8L314.6 148.9L313 149.1L311.7 151.4L312.6 152.4L309.8 153.2L307.6 156.1L304.8 153.3L299.6 141.8L298.3 136.1L295.6 132L292.9 115.9L288.5 117.7L286.4 117.4L282.5 113.7L283.9 112.6L283 111.5L277.3 108.2L274.1 103.7L259.5 104.8L247.2 102.8L245.9 99.1L244.5 98.6L239.1 100.6L229.6 96.4L225.3 89.6L223.7 90L221.8 89L220.7 90.2L218.9 90.1L221.4 96.9L225.5 99.9L225.3 102.2L227.4 105.7L228 102L229.8 102.6L229.2 106.1L230.4 107.9L237 107.6L244.1 100.8L244.2 105.2L245.5 107.3L251.2 109.3L254.4 113.1L250.5 118.7L248.5 119.3L248.1 123.2L244.8 124.3L243.9 126.4L240.8 127.1L240.8 128.3L232.2 130.9L231.5 133.2L223.7 135.9L221 138L211.9 140.1L210 141.9L205.4 142.1L202.8 134.4L203 129.7L197.8 121.5L192.4 116.1L192.2 112.3L190.5 108.9L187.5 107.1L180.4 95.8L178.9 95.8L179.8 91.5L176.8 97.1L172.3 90.4L177.3 101.6L182.1 108.2L181.6 110.7L185.6 114L187.4 124.2L190.2 126L192.8 132.2L205 142.8L204.9 144.1L203.1 144.8L207.3 148.7L208.8 148.7L228.3 143.9L226.7 152.4L220.8 164L214.7 171.4L204.4 179.1L199.8 185.1L195.8 187.7L192.6 194L191.4 199.4L193.3 200.5L192.6 205.5L196.4 212.3L197.3 224.1L196.4 226.2L193.4 230.2L187.2 232.8L179.4 239.4L179.1 241.5L181.7 246.3L181.4 252.4L172.7 257.2L173.8 258.6L172.4 264.9L165.2 273.4L159.7 278.3L152.3 281.8L142.7 281.6L133.8 284.5L129.7 281.6L128.8 277.8L129.7 277.3L129.7 275L120.6 261.3L117.8 246.3L110.4 234.2L109.9 230L111.5 223.3L115.9 216.1L116.1 212.2L113.6 207.5L114.7 205.7L110.7 195.1L101.4 183.3L104.4 170.8L100.5 165.7L92.7 167.2L88 161.2L80.6 161.6L69.1 165.9L61.1 164.5L52.4 167L48 165.5L37.7 158.2L30.5 147.4L25.2 143.5L24.9 139.2L22.1 135.8L25.6 131.6L26.6 125.7L26.2 119.7L23.8 117L24.1 114.3L26.2 112L27.1 108.8L29.7 106.4L31.7 101.2L37.1 95.9L39.9 95.6L46.3 90.2L45.6 86.5L47.1 82.3L54.3 77.7L57.2 72.7L68.5 74.5L79.4 70.2L91 69.8L93.8 68.7L100.3 69.2L103.5 67.9L105.6 68.3L105.5 69.8L108.3 69.3L106.8 70.8L107.8 72.9L107.4 75.5L105.5 77L106 78.6L107.6 78.7L109.5 80.6L120.7 83.2L122.1 85.9L132.3 89.2L135.2 87L134.5 84.7L135.4 83.3L139.6 81.5L143.7 82.1L144.7 83.4L149.8 84.3L150.5 85.3L154.5 85.2L161.7 87.4L167.9 85.3L170.1 85.7L170.9 87.2L171.6 86.2L176.3 87.1L178.7 85.4L183 76.1L183.4 72.5L182.3 71.2L183.5 70L179.1 69.6L177.1 71.3L172.5 71.7L170.1 70.1L166.9 70L166.2 71.2L164.1 71.6L161.2 70L157.9 70L154 65.4L155.4 63L153.5 61.6L156.8 58.7L161.5 58.6L162.7 56.3L168.4 56.7L175.5 53.9L180.5 53.9L190 57.2L196.1 57L199.7 55.4L200.1 54.1L199.4 52.1L185 44.3L187.2 43.8L189.7 41.3L188 40.1L192.4 38.2L179.9 41.2L180.1 43L184.6 43.6L184 44.7L176.6 46.9L175 46.3L175.6 44.9L172.4 44L175.8 42.4L174.9 41.8L170.2 41L170 39.9L167.2 40.3L163.9 44.9L161.5 45.3L160.7 48.9L158 52.3L159.3 55.1L162 56.1L161.4 56.8L157.9 57L154.1 59.5L153.2 57.5L149.8 57.2L146.1 57.9L148.2 59.6L146.7 60.1L145 60.1L143.4 58.6L142.9 59.2L145.1 62.4L143.9 63.1L147.1 65.3L147.1 67L144.3 66.2L145.2 67.8L143.3 68.1L144.5 70.7L142.5 70.8L140 69.5L138.4 65.1L133.2 59.2L133.6 54.8L123 49.5L120.5 47.3L119.7 44.8L117.8 44.3L116.9 45.6L116 44.6L116.8 43.2L114.4 42.8L112 43.9L112.8 47.7L120.4 54.1L122.8 54.1L123.5 54.8L122.7 55.4L130.4 59.5L129.9 60.6L125.6 58.7L124.4 60.6L126.5 61.7L126.2 63.3L124.9 63.5L123.3 66L122.1 66.3L123.3 63.1L121.2 59.9L111.3 54.9L106.5 51.2L105.6 48.2L101.7 46.9L94.6 50.6L88.7 49.8L84.3 50.8L84.1 54.3L81.3 56.3L77.4 57L74.2 62.1L75.3 63.8L73 67.1L70.7 67.7L68.6 70L61.9 70L58.9 72.2L57.4 71.9L55.4 69.2L48.3 69.4L48.5 65.2L46.4 63.8L48.7 57.7L48 52.2L46.8 50.9L51.1 48.8L69.3 49.7L70.8 47.9L71.4 42L66.1 37.3L61.5 36.1L61.2 33.9L65.1 33.3L70.1 34.1L69.2 30.7L72 32L79 29.6L79.9 27.2L86.5 25.1L89.1 20.7L96.3 18.9L99.4 19.4L101.4 17.9L99.4 13.4L99.3 10.4L100.6 8.7L106.7 6.8L105.8 9.3L107.7 10.6L103.9 13.6L104.8 16.2L107.8 16.9L107.8 18L112.6 16.6L117.4 18.7L127.9 15.4L134 16.7L134.7 15.4L138.8 14.4L138.3 9.6L139.7 7.8L142.6 6.7L145 9L147.4 8.9L148.3 4.8L145.3 4.2L145 2.4L152.6 1.2L158.9 1.6L162.2 0L131.2 0L128.6 3.1L125.5 3.8L122.6 11.7L119 11.4L117.3 13.8L113.8 13.9L108.1 3.4L106.1 1.6L100.1 5.1L96.2 5.8L92 4.2L90.8 0L450 0Z"};

/* ── the rewind: tokens (one travelling medallion per raw material) ── */
const LON = [-0.1, 51.5], TM = [1.4, 51.5], DOV = [1.5, 51.05], SK = [10.8, 57.95], KAT = [11.7, 56.8], ELS = [12.62, 56.04];
const TOK = [
  { id: 'oak', mat: 'oak', name: 'Oak', made: 'plank', raw: 'oak', d: 2.0, a: 3.85, by: 'Timber ship, through the Sound',
    path: [LON, TM, [2.6, 52.8], [4.6, 55.6], [8.4, 57.7], SK, KAT, ELS, [12.8, 55.3], [14.6, 54.9], [17.2, 55.1], [18.9, 54.45], [19.6, 53.4], [20.9, 52.6]],
    place: 'The Vistula', note: 'wainscot oak', rawNote: 'an oak, 200 years old', lb: [-15, -1, 'end'], via: [[18.66, 54.37], 'Danzig', 'timber port', [9, -9, 'start']] },
  { id: 'deal', mat: 'deal', name: 'Deal', made: 'plank', raw: 'pine', d: 2.1, a: 3.6, by: 'Timber ship across the North Sea',
    path: [LON, TM, [2.8, 53.2], [4.6, 56.4], [8.2, 58.2], [10.4, 59.0], [10.7, 59.9], [11.0, 60.7]],
    place: 'Norway', note: 'deals', rawNote: 'pine and spruce', lb: [-15, -6, 'end'] },
  { id: 'iron', mat: 'steel', name: 'Iron and steel', made: 'bar', raw: 'ore', d: 2.05, a: 3.95, by: 'Coaster to Newcastle; Baltic ship beyond',
    path: [LON, TM, [1.9, 53.0], [0.3, 54.5], [-1.45, 55.0], [1.5, 55.9], [6, 57.3], [9.3, 58.0], SK, KAT, ELS, [12.8, 55.3], [14.8, 55.25], [17.6, 56.8], [19.5, 58.9], [18.9, 60.3], [18.4, 60.35], [17.85, 60.2]],
    place: 'Dannemora', note: 'Oregrounds iron', rawNote: 'iron ore in the rock', lb: [-12, 18, 'end'], via: [[-1.6, 54.97], 'Newcastle', 'blister steel', [-10, -3, 'end']] },
  { id: 'lead', mat: 'lead', name: 'Lead', made: 'weight', raw: 'galena', d: 2.15, a: 3.3, by: 'Packhorse to Hull; coaster to London',
    path: [LON, TM, [1.7, 52.7], [0.6, 53.5], [-0.33, 53.72], [-1.0, 53.43], [-1.57, 53.08]],
    place: 'The Peak', note: 'lead', rawNote: 'galena, the lead ore', lb: [-15, -5, 'end'] },
  { id: 'copper', mat: 'brass', name: 'Copper', made: 'ingot', raw: 'ore', d: 2.1, a: 3.45, by: 'Road to Bristol; ore boats from Cornwall',
    path: [LON, [-1.3, 51.52], [-2.58, 51.47], [-3.4, 51.3], [-4.7, 51.0], [-5.8, 50.45], [-5.45, 50.22], [-5.22, 50.24]],
    place: 'Cornwall', note: 'copper and tin', rawNote: 'copper and tin ore', lb: [-4, 28, 'middle'], via: [[-2.58, 51.47], 'Bristol', 'brass works', [-9, -10, 'end']] },
  { id: 'calamine', mat: 'brass', name: 'Calamine (zinc ore)', made: 'ingot', raw: 'chalk', d: 2.25, a: 3.2, by: 'Packhorse over the Mendips',
    path: [LON, [-1.3, 51.42], [-2.5, 51.42], [-2.8, 51.3]],
    place: '', note: '', rawNote: 'calamine, the zinc ore, in the Mendip Hills', lb: [0, 0, 'start'], minor: 1 },
  { id: 'tin', mat: 'bell', name: 'Tin', made: 'bell', raw: 'ore', d: 2.2, a: 3.5, by: 'Coaster up the Channel',
    path: [LON, TM, DOV, [0, 50.45], [-3, 50.0], [-4.1, 50.2], [-4.05, 50.5]],
    place: '', note: '', rawNote: 'tin ore', lb: [0, 0, 'start'], minor: 1 },
  { id: 'kelp', mat: 'glass', name: 'Kelp ash for glass', made: 'pane', raw: 'kelp', d: 2.3, a: 3.4, by: 'Coaster down the east coast',
    path: [LON, TM, [2.1, 53.0], [0.9, 55.0], [-1.4, 56.2], [-2.5, 56.35]],
    place: 'Kelp shores', note: 'ash for glass', rawNote: 'seaweed on the rocks', lb: [-15, -6, 'end'], minor: 1 },
  { id: 'chalk', mat: 'whiting', name: 'Chalk for whiting', made: 'chalk', raw: 'chalk', d: 2.4, a: 2.9, by: 'Thames barge',
    path: [LON, [0.4, 51.36], [0.95, 51.2]],
    place: '', note: '', rawNote: 'chalk downs', lb: [0, 0, 'start'], minor: 1 },
  { id: 'verm', mat: 'vermilion', name: 'Vermilion and mercury', made: 'crystal', raw: 'mercury', d: 2.2, a: 3.8, by: 'Packet from Amsterdam; mercury from the mines',
    path: [LON, TM, [3.4, 52.35], [4.9, 52.37], [7.2, 50.6], [10.8, 48.3], [13, 47], [14.03, 46.0]],
    place: 'Idrija', note: 'mercury', rawNote: 'cinnabar, the mercury ore', lb: [15, -3, 'start'], via: [[4.9, 52.37], 'Amsterdam', 'vermilion', [8, -8, 'start']] },
  { id: 'dust', mat: 'gold', name: 'Brass dust', made: 'leaf', raw: 'ingot', d: 2.3, a: 3.6, by: 'Rhine barge and North Sea packet',
    path: [LON, TM, [3.2, 51.85], [4.4, 51.9], [6.2, 51.75], [6.95, 50.94], [8.3, 50.0], [11.08, 49.45]],
    place: 'Nuremberg', note: 'metal powders', rawNote: 'brass, beaten and filed', lb: [15, -3, 'start'], minor: 1 },
  { id: 'silverx', hid: 'silver', mat: 'silver', name: 'Silver', made: 'coin', raw: 'ore', d: 2.2, a: 3.0, exit: 1, by: 'Through trade, from the Spanish silver fleets',
    path: [LON, TM, DOV, [-2, 49.95], [-6, 48.0], [-9.5, 45.6], [-11.6, 43.6]], place: '', note: '', rawNote: 'silver ore, Mexico and Peru', lb: [0, 0, 'start'] },
  { id: 'lacx', hid: 'lac', mat: 'lac', name: 'Seed-lac', made: 'flake', raw: 'lac', d: 2.0, a: 2.9, exit: 1, by: 'East Indiaman round the Cape, about six months',
    path: [LON, TM, DOV, [-2, 49.75], [-6, 48.4], [-9.5, 46.6], [-11.6, 45.4]], place: '', note: '', rawNote: 'lac insects on a twig', lb: [0, 0, 'start'] },
];
const ITOK = [
  { id: 'lac', mat: 'lac', name: 'Seed-lac', made: 'flake', raw: 'lac', d: 2.0, a: 4.0, by: 'East Indiaman round the Cape, about six months',
    path: [LON, [-7, 47.5], [-13, 39], [-19, 25], [-20, 10], [-13, -6], [-5.7, -15.9], [9, -31], [18.5, -36], [31, -36], [47, -27], [58, -11], [73, 2], [84, 11], [89, 19], [88.3, 22.6]],
    place: 'Bengal', note: 'seed-lac', rawNote: 'lac insects on a twig', lb: [0, 25, 'middle'] },
  { id: 'gum', mat: 'gum', name: 'Gum arabic', made: 'drop', raw: 'acacia', d: 2.2, a: 3.5, by: 'Ship from the gum coast',
    path: [LON, [-8, 47], [-13.5, 39], [-19.5, 25], [-18, 18], [-16.5, 16]],
    place: 'Senegal', note: 'gum', rawNote: 'acacia tree, weeping gum', lb: [13, 2, 'start'] },
  { id: 'aurum', mat: 'gold', name: 'Gold', made: 'leaf', raw: 'ore', d: 2.3, a: 3.7, by: 'Ship from the Guinea coast',
    path: [LON, [-9, 47], [-14.5, 39], [-21, 25], [-20, 12], [-13, 4.5], [-4, 3.6], [-1.2, 5.1]],
    place: 'Gold Coast', note: 'gold', rawNote: 'gold dust', lb: [13, 12, 'start'] },
  { id: 'silver', mat: 'silver', name: 'Silver', made: 'coin', raw: 'ore', d: 2.2, a: 3.3, by: 'Through trade, from the Spanish silver fleets at Cádiz',
    path: [LON, [-5.5, 48], [-10.5, 43], [-10, 38], [-6.3, 36.53]], place: 'Cádiz', note: 'silver', rawNote: 'silver of Mexico and Peru', lb: [13, 4, 'start'] },
];
// places with no token of their own: quiet labels
const QUIET = [
  [[15.6, 60.6], 'Falun', 'copper', [0, -21, 'middle']], [[24.1, 56.95], 'Riga', '', [0, -9, 'middle']], [[21.1, 55.72], 'Memel', '', [8, -5, 'start']],
  [[6.2, 50.77], 'Stolberg', 'brass', [-4, 16, 'middle']], [[-0.33, 53.74], 'Hull', '', [9, 3, 'start']],
];
const SEAS = [[[3.4, 57.1], 'The North Sea', -14], [[19.3, 57.2], 'Baltic Sea', -58], [[-5.2, 45.3], 'Bay of Biscay', 0], [[5, 43.25], 'Mediterranean', 0]];
// London inset: who did what, where (schematic, 450 × 250)
const LSPOT = [
  { x: 98, y: 130, ic: 'clock', n: 'Charing Cross', s: 'De Charmes’s shop', lb: [0, 26, 'middle'], lv: 'From the 1705 advertisement copied in the note that came with the clock. Whether he was still at this address in 1720 is not known.' },
  { x: 70, y: 84, ic: 'wheel', n: 'Soho', s: 'Huguenot watchmakers', lb: [4, -29, 'middle'], lv: 'An “important settlement of French watchmakers” (Victoria County History).' },
  { x: 170, y: 40, ic: 'wheel', n: 'Clerkenwell', s: 'the working trade', lb: [15, 0, 'start'], lv: 'From about 1700 “the great centre of the working members of the trade” (Victoria County History).' },
  { x: 208, y: 88, ic: 'sheep', n: 'Smithfield', s: 'gut, glue, size', lb: [-15, 1, 'end'], lv: 'London’s livestock market. That the gut and glue came from here is what was usual, not recorded.' },
  { x: 236, y: 128, ic: 'plank', n: 'St Paul’s', s: 'cabinet-makers', lb: [-15, 2, 'end'], lv: 'St Paul’s Churchyard was one centre of cabinet-making and japanning around 1720, as far as we know. Where this case was made is not recorded.' },
  { x: 300, y: 98, ic: 'crate', n: 'Leadenhall St', s: 'East India House', lb: [0, -30, 'middle'], lv: 'Headquarters of the East India Company, where its cargoes, lac among them, were sold.' },
  { x: 300, y: 141, ic: 'bar', n: 'Legal Quays', s: 'cargo landed', lb: [0, 27, 'middle'], lv: 'By law, every dutiable cargo was landed on the twenty quays between London Bridge and the Tower.' },
  { x: 204, y: 188, ic: 'pane', n: 'Bankside', s: 'glasshouses', lb: [0, 26, 'middle'], lv: 'South London had coal-fired glasshouses making crown window glass from the 1690s.' },
];

const STAGES = [
  ['Today', 0], ['The shop, c. 1720', 1], ['The workshops', 2], ['Road and sea', 3], ['Where it grew', 4], ['Raw', 5],
];
const CAPTIONS = [
  [0, 'Today', 'Mai Higgins as she stands: about three hundred years old, and still going.'],
  [0.12, 'Rewinding', 'Three centuries run backwards. The gold brightens, the worn silver returns to the chapter ring, the tassel on the key un-ties itself.'],
  [0.9, 'About 1720', 'Finished and newly wound, in Simon De Charmes’s shop near Charing Cross. This is the last moment it is one thing.'],
  [1.1, 'About 1720', 'It comes apart into the work of separate trades. De Charmes made, or had made, the movement; the case came from a case-maker and a japanner.'],
  [1.36, 'Un-japanning', 'Off comes the gold, then the red and the raised work, then two dozen coats of black seed-lac varnish…'],
  [1.62, 'Un-japanning', '…then the white ground of chalk and glue, and there is the bare oak box the case-maker delivered.'],
  [1.95, 'London’s workshops', 'Every part goes back to the workshop that made it, and from there to the quay, the market or the druggist’s shelf.'],
  [2.25, 'On the river', 'Lighters carry it down to the Pool of London. Nothing has left the Thames yet.'],
  [2.6, 'Road and sea', 'Coasters up the east coast. Timber ships for the Baltic. An East Indiaman dropping down the Channel, bound for the Cape.'],
  [3.0, 'Road and sea', 'The Baltic ships pay toll at Elsinore, under the guns of Kronborg. The lac is somewhere off Africa, months from home.'],
  [3.45, 'Landfall', 'Danzig, Newcastle, Bristol, Amsterdam, Cádiz. One by one the cargoes reach the ports they were shipped from.'],
  [3.9, 'Where it grew', 'Up the rivers and over the packhorse tracks to the forests, mines and shores where the clock began.'],
  [4.3, 'Raw', 'Now it is not a clock at all. It is an oak in a Polish forest, ore in Swedish rock, lead under a Derbyshire hill…'],
  [4.72, 'Raw', '…seaweed on a rock, a sheep on a hill, and a crust of insects on a twig in Bengal. Drag forward again to make the clock.'],
];
function yearAt(T) {
  if (T <= 1) return String(Math.round(lerp(2026, 1720, ease(T))));
  if (T < 2) return 'c. 1720';
  if (T < 4.06) return 'c. 1719';
  return 'c. ' + Math.round(lerp(1719, 1520, ease(T - 4)) / 10) * 10;
}

/* ── the weight-and-measure tally (kilograms; all estimates) ── */
const TALLY = [
  ['Oak', 17, '15–20 kg', 'About 0.025 cubic metres of board in trunk, base, hood and door, at roughly 700 kg per cubic metre.', 'oak'],
  ['Lead', 12, '10–14 kg', 'Two eight-day weights at a typical 10–14 lb each, plus about a kilogram in the pendulum bob. A solid lead cylinder the size of the Greenwich Fromanteel weight (234 × 60 mm) would be 7.5 kg.', 'lead'],
  ['Brass', 4.5, '4–5 kg', 'Two plates of about 16 × 12 cm, 3 mm thick; a 12-inch dial plate 2 mm thick; chapter ring, wheels, barrels, pillars, spandrels, pulleys, bob face.', 'brass'],
  ['Deal', 4, '3–5 kg', 'A backboard about 1.9 m × 0.3 m × 15 mm and a seat-board, at about 470 kg per cubic metre. If the backboard is oak, add this to the oak.', 'deal'],
  ['Steel and iron', 0.9, 'about 1 kg', 'Arbors, pinions, pendulum rod, hammer, hands, screws, hooks, hinges and lock.', 'steel'],
  ['Whiting and size', 0.5, '0.3–0.8 kg', 'A ground a fraction of a millimetre thick over roughly two square metres, plus the raised work.', 'whiting'],
  ['Glass', 0.5, 'about 0.5 kg', 'Roughly 0.12 square metres of pane about 2 mm thick.', 'glass'],
  ['Bell metal', 0.45, '0.4–0.5 kg', 'One hemispherical bell about 11 cm across.', 'bell'],
  ['Seed-lac', 0.25, '200–300 g', 'A dried varnish film of roughly a tenth of a millimetre over about two square metres. That is the life’s work of tens of thousands of insects.', 'lac'],
  ['Gut', 0.013, '10–15 g', 'Two lines of about three metres each.', 'gut'],
  ['Lampblack', 0.01, '5–20 g', 'A little soot colours a great deal of varnish.', 'lampblack'],
  ['Vermilion', 0.003, 'a few grams', 'Thin touches of a dense, strongly covering pigment.', 'vermilion'],
  ['Gold', 0.0005, 'under 1 g', 'If the gilt is real leaf: about 0.2 square metres at a ten-thousandth of a millimetre is 0.4 g. Fire gilding on four spandrels might add as much again. If it is brass powder, there may be almost none.', 'gold'],
  ['Silver', 0.00008, 'under 0.1 g', 'A chemical silvering film on about 400 square centimetres of chapter ring, when new. Most of it has since been polished away.', 'silver'],
];

/* ── drawing: the clock ── */
function clockSVG() {
  const roof = (x, y, w, h) => `<path d="M${x - w} ${y}q${w * 0.35} ${-h * 0.2} ${w} ${-h}q${w * 0.65} ${h * 0.8} ${w} ${h}l-3 2.500h${-2 * w + 6}z" fill="var(--gilt)"/>`;
  const pad = (x, y, r = 6) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.42}" fill="var(--gilt)"/>`;
  const bird = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="var(--gilt)" stroke-width="1.6" stroke-linecap="round"><path d="M-7 1q7-5 14 0M0 0l-7-6M1 0l8-5M-7 1l-4 2"/></g>`;
  const vine = (x) => { let s = `<path d="M${x} 296` + Array.from({ length: 12 }, (_, i) => `q${i % 2 ? 4 : -4} 12 0 24`).join('') + `" fill="none" stroke="var(--gilt)" stroke-width="1"/>`; for (let i = 0; i < 12; i++) s += `<circle cx="${x + (i % 2 ? 2.500 : -2.500)}" cy="${308 + i * 24}" r="1.800" fill="var(--gilt)"/>`; return s; };
  const numerals = Array.from({ length: 12 }, (_, i) => `<path d="M0 -41V-31" transform="rotate(${i * 30})" stroke="#15120d" stroke-width="${i % 3 === 0 ? 4.200 : 3}"/>`).join('');
  const minutes = Array.from({ length: 60 }, (_, i) => `<path d="M0 -44.500v1.500" transform="rotate(${i * 6})" stroke="#15120d" stroke-width=".5"/>`).join('');
  const spand = (sx, sy) => `<g transform="translate(${sx * 47} ${sy * 47}) scale(${-sx} ${-sy})"><path d="M2 2h17c-1 4-4 5-7 4 2 3 0 6-3 5 1 3-1 6-3 7-2-2-4-3-4-6z" fill="#e7b73a" stroke="#8a650f" stroke-width=".5"/><circle cx="8" cy="8" r="2" fill="#8a650f" opacity=".6"/></g>`;
  return `<svg class="mt-clock" viewBox="0 -24 420 814" role="img" aria-label="Drawing of the clock: a tall black japanned case with gilt decoration, a square brass dial, two lead weights and a pendulum. It comes apart as you rewind.">
  <g transform="translate(230 0)">
   <g class="ghost" fill="none" stroke="#8a7a52" stroke-width="1" stroke-dasharray="3 4">
     <path d="M-52 268h104v340l18 24v138h-140v-138l18-24z"/>
     <rect x="-80" y="70" width="160" height="177" transform="translate(-125 -55)"/>
     <rect x="-47" y="133" width="94" height="94" transform="translate(125 -10)"/>
     <rect x="-40" y="286" width="80" height="304" transform="translate(-118 70)"/>
     <rect x="-30" y="150" width="60" height="74"/>
   </g>
   <g class="p-trunk">
     <path class="jp" d="M-72 247h144l-20 21h-104z"/>
     <rect class="jp" x="-52" y="268" width="104" height="340"/>
     <rect x="-38" y="288" width="76" height="300" fill="#1c130b"/>
     <path class="jp" d="M-52 608h104l18 24h-140z"/>
     <rect class="jp" x="-70" y="632" width="140" height="120"/>
     <rect class="jp" x="-76" y="752" width="152" height="18"/>
     <g class="dec">${vine(-46)}${vine(46)}
       <path d="M-70 632h140M-52 608h104M-76 752h152" stroke="var(--gilt)" stroke-width="1.6"/>
       <rect x="-61" y="641" width="122" height="102" fill="none" stroke="var(--gilt)" stroke-width="1.2"/>
       <path d="M-40 720c2-14-4-22 4-34" fill="none" stroke="var(--gilt)" stroke-width="2.500"/>${pad(-44, 680, 9)}${pad(-30, 674, 9)}${pad(-36, 688, 8)}${pad(-22, 684, 7)}
       <g stroke="var(--gilt)" stroke-width="1.500" fill="none"><path d="M36 690l-4-20h8zM36 670l-11-9M36 670l11-9M36 670l-9 11M36 670l9 11"/></g>
       <g fill="#a5522f" stroke="var(--gilt)" stroke-width=".8"><ellipse cx="30" cy="722" rx="12" ry="6"/><path d="M40 718l5-7 2 3-3 6zM22 726v10M27 727v9M35 727v9M40 725v10" fill="none"/></g>
       <g stroke="var(--gilt)" stroke-width="1.300" fill="none"><circle cx="-34" cy="712" r="2.500"/><path d="M-34 715l-4 16h8zM-26 706v26"/></g>
       ${bird(4, 700, 0.7)}${bird(-4, 662, 0.6)}
     </g>
   </g>
   <g class="p-weights">
     <path d="M-20 290V326M-8 290V326M8 290V326M20 290V326" stroke="#b7a27a" stroke-width=".8"/>
     <circle cx="-14" cy="331" r="7" fill="#c8a44e" stroke="#6d5416" stroke-width=".8"/><circle cx="14" cy="331" r="7" fill="#c8a44e" stroke="#6d5416" stroke-width=".8"/>
     <path d="M0 292V540" stroke="#55606c" stroke-width="2.200"/>
     <rect x="-23" y="346" width="18" height="78" fill="#4a4a45" stroke="#22221f" stroke-width=".8"/><rect x="5" y="346" width="18" height="78" fill="#4a4a45" stroke="#22221f" stroke-width=".8"/>
     <path d="M-14 338v8M14 338v8" stroke="#55606c" stroke-width="1.200"/>
     <ellipse cx="0" cy="548" rx="13" ry="11" fill="#c8a44e" stroke="#6d5416" stroke-width=".8"/>
   </g>
   <g class="p-mov">
     <rect x="-54" y="226" width="108" height="7" fill="#d2b178" stroke="#8a6b34" stroke-width=".6"/>
     <path d="M-19 150q19-27 38 0z" fill="#a98a3f" stroke="#6d5416" stroke-width=".8"/><path d="M24 136l-9 10" stroke="#55606c" stroke-width="1.600"/>
     <rect x="-30" y="152" width="60" height="74" fill="#c8a44e" stroke="#6d5416" stroke-width=".9"/>
     <g fill="none" stroke="#6d5416" stroke-width="1.200"><circle cx="-10" cy="200" r="15" stroke-dasharray="1.400 1.400"/><circle cx="13" cy="196" r="12" stroke-dasharray="1.400 1.400"/><circle cx="2" cy="172" r="9" stroke-dasharray="1.200 1.200"/><circle cx="-10" cy="200" r="5"/><circle cx="13" cy="196" r="4"/></g>
     <g fill="#55606c"><circle cx="-10" cy="200" r="1.500"/><circle cx="13" cy="196" r="1.500"/><circle cx="2" cy="172" r="1.500"/></g>
   </g>
   <g class="p-hood">
     <rect class="jp" x="-80" y="70" width="160" height="8"/><rect class="jp" x="-76" y="78" width="152" height="6"/>
     <rect class="jp" x="-70" y="84" width="140" height="30"/><rect class="jp" x="-82" y="114" width="164" height="7"/>
     <rect class="jp" x="-66" y="121" width="132" height="118"/><rect class="jp" x="-84" y="239" width="168" height="8"/>
     <rect x="-49" y="131" width="98" height="98" fill="#1c130b"/>
     <rect class="jp" x="-79" y="125" width="9" height="110"/><rect class="jp" x="70" y="125" width="9" height="110"/>
     <g fill="#c8a44e" stroke="#6d5416" stroke-width=".6"><rect x="-81" y="121" width="13" height="5"/><rect x="-81" y="234" width="13" height="5"/><rect x="68" y="121" width="13" height="5"/><rect x="68" y="234" width="13" height="5"/></g>
     <g class="dec">${bird(-44, 100)}${bird(0, 98)}${bird(44, 100)}
       <path d="M-82 117.500h164M-80 74h160M-84 243h168" stroke="var(--gilt)" stroke-width="2.200"/>
       <rect x="-56" y="124" width="112" height="112" fill="none" stroke="var(--gilt)" stroke-width="3"/>
       <path d="M-74.500 130v100M74.500 130v100" stroke="var(--gilt)" stroke-width="1.200" stroke-dasharray="2 4"/>
     </g>
   </g>
   <g class="p-dial"><g transform="translate(0 180)">
     <rect x="-47" y="-47" width="94" height="94" fill="#b6913d" stroke="#6d5416" stroke-width=".8"/>
     ${spand(-1, -1)}${spand(1, -1)}${spand(-1, 1)}${spand(1, 1)}
     <circle r="45.500" fill="var(--ring)" stroke="#6d5416" stroke-width=".6"/>${minutes}${numerals}
     <circle r="29.500" fill="#a88942" stroke="#6d5416" stroke-width=".6"/>
     <circle cy="-15" r="9" fill="var(--ring)" stroke="#6d5416" stroke-width=".5"/><circle cy="-15" r="5.500" fill="#a88942"/>
     <rect x="-3.500" y="15" width="7" height="7" fill="#efe6cc" stroke="#6d5416" stroke-width=".5"/>
     <circle cx="-13" cy="3" r="2.400" fill="#15120d"/><circle cx="13" cy="3" r="2.400" fill="#15120d"/>
     <g stroke="var(--hand)" stroke-linecap="round" fill="none"><path d="M0 0V-24" stroke-width="3.200" transform="rotate(161)"/><path d="M0 3V-41" stroke-width="1.800" transform="rotate(138)"/><path d="M0 -15v-7" stroke-width="1" transform="rotate(200 0 -15)"/></g>
     <circle r="2.600" fill="var(--hand)"/>
   </g></g>
   <g class="p-glass"><rect x="-50" y="130" width="100" height="100" fill="rgba(190,225,235,.2)" stroke="rgba(120,150,160,.7)" stroke-width=".8"/><path d="M-40 160l26-24M-36 178l44-42" stroke="rgba(255,255,255,.55)" stroke-width="2"/></g>
   <g class="p-door">
     <rect class="jp" x="-40" y="286" width="80" height="304"/>
     <g class="dec">
       <rect x="-36" y="290" width="72" height="296" fill="none" stroke="var(--gilt)" stroke-width="1.400"/><rect x="-32" y="294" width="64" height="288" fill="none" stroke="var(--gilt)" stroke-width=".7"/>
       <path d="M-6 356c6-10-4-18 4-30 3-5 10-4 14-8" fill="none" stroke="var(--gilt)" stroke-width="2"/>${pad(-14, 318)}${pad(-2, 311, 7)}${pad(10, 316)}${pad(-8, 327, 5)}${pad(4, 324, 5)}${pad(16, 326, 5)}
       <circle cx="20" cy="342" r="7" fill="none" stroke="var(--gilt)" stroke-width="1.600"/><circle cx="20" cy="342" r="2.500" fill="#a5522f"/>
       <path d="M22 350l8 4 2 16-9-5z" fill="#7f9aa0"/><circle cx="6" cy="424" r="8" fill="#7f9aa0"/>
       ${roof(-16, 384, 8, 7)}${roof(-4, 376, 7, 7)}<path d="M-22 386h12v20h-12zM-9 378h10v28h-10z" fill="none" stroke="var(--gilt)" stroke-width="1"/>
       ${roof(-2, 430, 22, 10)}<path d="M-20 433h36v22h-36zM-8 440h10v15h-10z" fill="none" stroke="var(--gilt)" stroke-width="1"/><path d="M-22 428h40" stroke="#a5522f" stroke-width="1.600"/>
       ${roof(4, 474, 26, 11)}${roof(-8, 498, 20, 9)}<path d="M-24 502v20M-12 502v20M0 502v20M12 502v20" stroke="var(--gilt)" stroke-width="1.600"/><path d="M-24 506q6-6 12 0q6-6 12 0q6-6 12 0" fill="none" stroke="var(--gilt)" stroke-width="1"/>
       <circle cx="-18" cy="530" r="2.600" fill="var(--gilt)"/><path d="M-18 533l-5 17h10z" fill="#7f9aa0" stroke="var(--gilt)" stroke-width=".7"/><circle cx="-26" cy="536" r="3" fill="none" stroke="var(--gilt)" stroke-width="1"/>
       <circle cx="12" cy="534" r="2.600" fill="var(--gilt)"/><path d="M12 537l-8 11h16z" fill="#8a5a3c" stroke="var(--gilt)" stroke-width=".7"/>
       <g fill="#b4472d" stroke="var(--gilt)" stroke-width=".8"><circle cx="-4" cy="562" r="5"/><circle cx="8" cy="566" r="5.500"/><circle cx="-14" cy="568" r="4"/></g>
       <path d="M20 578l3-16M24 578l5-13M-24 578l-2-12" stroke="var(--gilt)" stroke-width="1" fill="none"/>${bird(-12, 302, 0.45)}${bird(10, 300, 0.4)}
     </g>
     <g class="tassel"><path d="M-41 440q-8 20-6 44" fill="none" stroke="#d6b04a" stroke-width="1.600"/><path d="M-52 484h10l3 34h-16z" fill="#d6b04a" stroke="#9a7a22" stroke-width=".6"/><path d="M-51 496v20M-47 496v22M-43 496v20" stroke="#9a7a22" stroke-width=".6"/></g>
   </g>
   <g class="lbls" font-family="IM Fell English, Georgia, serif" font-style="italic" font-size="20" fill="#5a5346" text-anchor="middle">
     <text x="-125" y="2">hood</text><text x="125" y="232">dial</text><text x="125" y="-2">crown glass</text>
     <text x="0" y="112">movement, bell</text><text x="-118" y="346">trunk door</text>
     <text x="62" y="376" text-anchor="start">weights,</text><text x="62" y="399" text-anchor="start">gut lines,</text><text x="62" y="422" text-anchor="start">pendulum</text>
     <text x="82" y="700" text-anchor="start">carcass</text>
   </g>
  </g></svg>`.replace(/(\d)\.(\d)00/g, '$1.$2');
}

/* ── drawing: the maps ── */
const tokenG = (t, r = 10.5) => `<g class="tok" data-id="${t.id}" data-mat="${t.mat}" tabindex="0" role="button" aria-label="${t.name}: open its drawer">
  <circle r="${r + 7}" fill="transparent"/><circle r="${r}" fill="#0f0d0a" stroke="#e0ae35" stroke-width="1.400"/><circle r="${r - 2.6}" fill="none" stroke="#e0ae35" stroke-width=".5" opacity=".7"/>
  <g class="i-made" transform="translate(-7.400 -7.400) scale(.62)" fill="none" stroke="#ffe9a6" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" color="#ffe9a6">${iconG(t.made)}</g>
  <g class="i-raw" transform="translate(-7.400 -7.400) scale(.62)" fill="none" stroke="#ffe9a6" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" color="#ffe9a6">${iconG(t.raw)}</g></g>`.replace(/(\d)\.(\d)00/g, '$1.$2');
const routeG = (t, d, pre) => `<mask id="${pre}m-${t.id}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="760" height="760"><path class="rmask" d="${d}" fill="none" stroke="#fff" stroke-width="7"/></mask>
  <g class="route" data-id="${t.id}"><path d="${d}" fill="none" stroke="#b98619" stroke-width="2.6" opacity=".16" mask="url(#${pre}m-${t.id})"/><path class="rline" d="${d}" fill="none" stroke="#7a540b" stroke-width="1.500" stroke-linecap="round" stroke-dasharray=".1 4.600" mask="url(#${pre}m-${t.id})"/></g>`;
const lbl = (p, name, note, [dx, dy, anc], cls = '') => `<g class="plc ${cls}" transform="translate(${(p[0] + dx).toFixed(1)} ${(p[1] + dy).toFixed(1)})" text-anchor="${anc}"><text class="pn">${name}</text>${note ? `<text class="pt" y="14">${note}</text>` : ''}</g>`;
const frame = (W, H) => `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="#b98619" stroke-width="2"/><rect x="5.500" y="5.500" width="${W - 11}" height="${H - 11}" fill="none" stroke="#e0ae35" stroke-width=".8"/>`;
const seaDefs = (id) => `<pattern id="${id}" width="26" height="9" patternUnits="userSpaceOnUse"><path d="M0 4.500q3.200-2.400 6.500 0t6.500 0" fill="none" stroke="#cdbf95" stroke-width=".6" opacity=".7"/></pattern>`;

function euSVG() {
  const L = pe(LON);
  let routes = '', toks = '', labels = '';
  for (const t of TOK) {
    t.pts = t.path.map(pe); t.dpath = smooth(t.pts);
    routes += routeG(t, t.dpath, 'e');
    toks += tokenG(t);
    const end = t.pts[t.pts.length - 1];
    if (t.place) labels += lbl(end, t.place, t.note, t.lb, `t-${t.id}${t.minor ? ' minor' : ''}`);
    if (t.via) labels += lbl(pe(t.via[0]), t.via[1], t.via[2], t.via[3], `via t-${t.id}`) + `<circle class="via plcdot t-${t.id}" cx="${pe(t.via[0])[0].toFixed(1)}" cy="${pe(t.via[0])[1].toFixed(1)}" r="2.600" fill="#fbf7ec" stroke="#7a540b" stroke-width="1.200"/>`;
  }
  const quiet = QUIET.map(([ll, n, s, o]) => { const p = pe(ll); return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" fill="#7a540b" opacity=".7"/>` + lbl(p, n, s, o, 'quiet minor'); }).join('');
  const seas = SEAS.map(([ll, n, rot]) => { const p = pe(ll); return `<text class="sea" transform="translate(${p[0].toFixed(0)} ${p[1].toFixed(0)}) rotate(${rot})" text-anchor="middle">${n}</text>`; }).join('');
  let grat = '';
  for (let lon = -10; lon <= 30; lon += 10) grat += `M${pe([lon, 0])[0].toFixed(1)} 0V${EU.H}`;
  for (let lat = 40; lat <= 60; lat += 10) grat += `M0 ${pe([0, lat])[1].toFixed(1)}H${EU.W}`;
  const els = pe(ELS), cp = pe([-8.7, 57.9]);
  return `<svg class="mt-map" viewBox="0 0 ${EU.W} ${EU.H}" role="img" aria-label="Map of Europe about 1720 with dotted routes from London to the places the clock’s materials came from.">
  <defs>${seaDefs('mt-sea-e')}<clipPath id="mt-clip-e"><rect width="${EU.W}" height="${EU.H}"/></clipPath></defs>
  <rect width="${EU.W}" height="${EU.H}" fill="#f6f0dd"/><rect width="${EU.W}" height="${EU.H}" fill="url(#mt-sea-e)"/>
  <g clip-path="url(#mt-clip-e)"><path d="${grat}" stroke="#cdbf95" stroke-width=".5" fill="none" opacity=".6"/>
   <path d="${MAPS.eu}" fill="none" stroke="#d9c88f" stroke-width="7" stroke-linejoin="round" opacity=".45"/>
   <path d="${MAPS.eu}" fill="#f0e5c5" stroke="#8a650f" stroke-width=".8" stroke-linejoin="round"/></g>
  ${seas}
  <g transform="translate(${cp[0].toFixed(0)} ${cp[1].toFixed(0)}) scale(.78)" fill="none" stroke="#8a650f" stroke-width=".8"><circle r="17"/><circle r="12.500" opacity=".5"/><path d="M0-26L4-4 26 0 4 4 0 26-4 4-26 0-4-4z" fill="#f6f0dd"/><path d="M0-26L4-4-4-4zM0 26L-4 4 4 4z" fill="#8a650f"/><text y="-30" text-anchor="middle" class="pn" stroke="none">N</text></g>
  <g class="cart" transform="translate(16 18)"><rect width="196" height="74" fill="#0f0d0a" stroke="#b98619" stroke-width="1.500"/><rect x="3.500" y="3.500" width="189" height="67" fill="none" stroke="#e0ae35" stroke-width=".6"/>
    <text x="98" y="24" text-anchor="middle" class="c1">A MAP of the TRADES</text><text x="98" y="42" text-anchor="middle" class="c2">that furnished one clock</text><text x="98" y="60" text-anchor="middle" class="c3">London, about 1720</text></g>
  <g class="routes">${routes}</g>
  <g class="exit" transform="translate(9 ${(pe([0, 46.3])[1]).toFixed(0)})"><text class="pt">to Africa and the Indies</text><text class="pt" y="${(pe([0, 43.9])[1] - pe([0, 46.3])[1]).toFixed(0)}">to Cádiz, for American silver</text></g>
  ${quiet}
  <g class="sound" transform="translate(${els[0].toFixed(1)} ${els[1].toFixed(1)})"><circle r="3.200" fill="#b4472d" stroke="#fbf7ec" stroke-width="1"/><g transform="translate(8 -18)"><text class="pn">Elsinore</text><text class="pt" y="14">the Sound toll</text></g></g>
  <g class="labels">${labels}</g>
  <g class="lon" transform="translate(${L[0].toFixed(1)} ${L[1].toFixed(1)})"><circle class="halo" r="15" fill="#e0ae35" opacity=".0"/><path d="M0-7L7 0 0 7-7 0z" fill="#0f0d0a" stroke="#e0ae35" stroke-width="1.500"/><text class="pn big" x="2" y="-13" text-anchor="middle">LONDON</text></g>
  <g class="toks">${toks}</g>
  ${frame(EU.W, EU.H)}</svg>`.replace(/(\d)\.(\d)00/g, '$1.$2');
}

function inSVG() {
  let routes = '', toks = '', labels = '';
  for (const t of ITOK) {
    t.pts = t.path.map(pi); t.dpath = smooth(t.pts);
    routes += routeG(t, t.dpath, 'i'); toks += tokenG(t, 9.5);
    labels += lbl(t.pts[t.pts.length - 1], t.place, t.note, t.lb, `t-${t.id}`);
  }
  const L = pi(LON), cape = pi([18.5, -34.4]), canton = pi([113.3, 23.1]), sth = pi([-5.7, -15.9]);
  return `<svg class="mt-inset" viewBox="0 0 ${IN.W} ${IN.H}" role="img" aria-label="Map from Britain round Africa to India, with routes for seed-lac from Bengal, gum from Senegal and gold from the Guinea coast.">
  <defs>${seaDefs('mt-sea-i')}</defs>
  <rect width="${IN.W}" height="${IN.H}" fill="#f6f0dd"/><rect width="${IN.W}" height="${IN.H}" fill="url(#mt-sea-i)"/>
  <path d="${MAPS.wo}" fill="#f0e5c5" stroke="#8a650f" stroke-width=".7" stroke-linejoin="round"/>
  <text class="ttl" x="${IN.W - 12}" y="${IN.H - 14}" text-anchor="end">The long way round</text>
  <g class="routes">${routes}</g>
  <circle cx="${cape[0].toFixed(1)}" cy="${cape[1].toFixed(1)}" r="2" fill="#7a540b"/>${lbl(cape, 'The Cape', '', [6, -6, 'start'], 'quiet')}
  <circle cx="${sth[0].toFixed(1)}" cy="${sth[1].toFixed(1)}" r="1.600" fill="#7a540b"/>${lbl(sth, 'St Helena', '', [7, 4, 'start'], 'quiet minor')}
  <circle cx="${canton[0].toFixed(1)}" cy="${canton[1].toFixed(1)}" r="2.400" fill="#b4472d"/>${lbl(canton, 'Canton', 'where the fashion began', [8, -31, 'end'], 'quiet')}
  <g class="labels">${labels}</g>
  <g transform="translate(${L[0].toFixed(1)} ${L[1].toFixed(1)})"><path d="M0-5L5 0 0 5-5 0z" fill="#0f0d0a" stroke="#e0ae35" stroke-width="1.200"/><text class="pn" x="8" y="-6">London</text></g>
  <g class="toks">${toks}</g>${frame(IN.W, IN.H)}</svg>`.replace(/(\d)\.(\d)00/g, '$1.$2');
}

function lonSVG() {
  const spots = LSPOT.map((s, i) => `<g class="spot" data-i="${i}" tabindex="0" role="button" aria-label="${s.n}: ${s.s}" transform="translate(${s.x} ${s.y})"><circle r="17" fill="transparent"/><circle r="10.5" fill="#0f0d0a" stroke="#e0ae35" stroke-width="1.300"/>
    <g transform="translate(-7.400 -7.400) scale(.62)" fill="none" stroke="#ffe9a6" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" color="#ffe9a6">${iconG(s.ic)}</g>
    <g transform="translate(${s.lb[0]} ${s.lb[1]})" text-anchor="${s.lb[2]}"><text class="pn">${s.n}</text><text class="pt" y="13">${s.s}</text></g></g>`).join('');
  const river = 'M-8 224C46 230 84 207 98 160c7-17 38-13 82-10 52 4 100 1 146 3 32 2 44 28 64 22';
  return `<svg class="mt-london" viewBox="0 0 380 240" role="img" aria-label="Sketch map of London about 1720 showing where the clock trades worked: Charing Cross, Soho, Clerkenwell, Smithfield, St Paul’s, Leadenhall Street, the Legal Quays and Bankside.">
  <rect width="380" height="240" fill="#f6f0dd"/>
  <path d="M30 62q150-26 330 6M130 14v120M262 20v118M36 108q160-18 330 0" fill="none" stroke="#e3d9b8" stroke-width="5" opacity=".7"/>
  <path d="${river}" fill="none" stroke="#b9cfd0" stroke-width="20" stroke-linecap="round"/>
  <path d="${river}" fill="none" stroke="#8fb0b3" stroke-width="1" stroke-dasharray="6 5" opacity=".8"/>
  <path d="M258 143v20" stroke="#5a5346" stroke-width="4"/>
  <text class="sea" x="128" y="206" transform="rotate(-3 128 206)">Thames</text>
  <text class="ttl" x="12" y="22">London, about 1720</text><text class="pt" x="12" y="36">a sketch, not to scale</text>
  ${spots}${frame(380, 240)}</svg>`.replace(/(\d)\.(\d)00/g, '$1.$2');
}

/* ── state ── */
let narrow = false;
let root, T = 0, playing = false, playDir = 1, raf = 0, last = 0, visible = true, tabShown = true, hl = null;
const el = {};
const matById = Object.fromEntries(MATS.map((m) => [m.id, m]));
const tokForMat = (id) => [...new Set([...TOK, ...ITOK].filter((t) => t.mat === id).map((t) => t.hid || t.id))];

function drawerHTML(m) {
  const [lvName, lvKey] = LV[m.lv];
  const sec = (h, b) => (b ? `<h4 class="mtd-h">${h}</h4><p>${b}</p>` : '');
  const hasRoute = tokForMat(m.id).length > 0;
  return `<figure class="mtd-crop"><img src="img/materials/${m.img}.jpg" alt="${m.cap.replace(/"/g, '&quot;')}" loading="lazy"><figcaption class="small">${m.cap} <span style="opacity:.7">Detail of the family’s own photograph.</span></figcaption></figure>
  <p class="mtd-lv"><span class="mtd-pip ${lvKey}"></span><span>${lvName}</span></p>
  ${sec('On the clock', m.part)}${sec('What it is', m.what)}${sec('Where it most likely came from, about 1720', m.from)}${sec('How it travelled', m.travel)}${sec('How it was worked', m.work)}${sec('The science', m.sci)}
  <p class="honest">${m.honest}</p>
  ${hasRoute ? `<p style="margin-top:16px"><button class="btn sm mtd-go" data-mat="${m.id}">Show its journey on the map</button></p>` : ''}
  <p class="cite" style="margin-top:14px">Numbers in brackets refer to the Sources list at the foot of the Materials page.</p>`;
}
function openMat(id) {
  const m = matById[id]; if (!m) return;
  MH.drawer(m.name, drawerHTML(m), m.line);
  const b = document.querySelector('#drawer .mtd-go');
  if (b) b.addEventListener('click', () => { MH.closeDrawer(); focusOn(tokForMat(id), 4); });
}

function buildDOM() {
  const ticks = STAGES.slice().reverse().map(([n, t]) => `<button type="button" class="tick" data-t="${t}"><i></i><span>${n}</span></button>`).join('');
  const cards = MATS.map((m) => `<button type="button" class="lacquer tight mdraw" data-id="${m.id}" data-grp="${m.grp}">
      <span class="mdraw-ic">${icon(m.ic, 44)}</span><span class="mdraw-n">${m.name}</span><span class="mdraw-l">${m.line}</span>
      <span class="mdraw-lv"><i class="mtd-pip ${LV[m.lv][1]}"></i>${LV[m.lv][0]}</span><span class="mdraw-pull" aria-hidden="true"></span></button>`).join('');
  const tally = TALLY.map(([n, kg, txt, why, mat], i) => `<button type="button" class="trow" data-i="${i}" data-mat="${mat}"><span class="tn">${n}</span><span class="tb"><i></i></span><span class="tv">${txt}</span></button><p class="twhy small" hidden>${why} <button type="button" class="lnk" data-mat="${mat}">Open the drawer</button></p>`).join('');
  const src = SOURCES.map(([t, u]) => `<li>${t}${u ? ` <a href="${u}" target="_blank" rel="noopener">Link</a>` : ''}</li>`).join('');
  root.innerHTML = `
<header class="mast"><div class="wrap">
  <p class="caps">Materials · London, about 1700 to 1725</p>
  <h1>What a clock <em>is made of</em></h1>
  <p class="lead">Before it was a clock it was an oak tree, a seam of ore, a flock of sheep and a crust of insects on a twig in Bengal. Wind it backwards and watch it go home.</p>
</div></header>

<section class="band" style="padding-top:8px"><div class="wrap">
  <div class="lacquer rw" id="mt-rewind"><i class="spray tl"></i><i class="spray tr"></i>
    <div class="rw-bar">
      <div class="rw-top">
        <button type="button" class="btn" id="mt-play"><span class="gilt">Rewind the clock</span></button>
        <p class="rw-when"><span class="readout" id="mt-year">2026</span><span class="caps" id="mt-stage">Today</span></p>
      </div>
      <label class="sr" for="mt-range">Rewind: drag left to go back in time</label>
      <div class="rw-slide"><span class="end">raw</span><input type="range" id="mt-range" min="0" max="500" step="1" value="500"><span class="end">today</span></div>
      <div class="rw-ticks">${ticks}</div>
      <p class="rw-cap" id="mt-cap" aria-live="polite"></p>
    </div>
    <div class="rw-stage">
      <figure class="rw-clock">${clockSVG()}<p class="rw-gone" id="mt-gone"></p></figure>
      <figure class="rw-map">${euSVG()}</figure>
      <div class="rw-side">
        <figure class="rw-lon">${lonSVG()}</figure>
        <figure class="rw-in">${inSVG()}</figure>
      </div>
    </div>
    <p class="small rw-foot"><span class="lvl one">Simply</span>Drag the slider to the left, or press the button. Every black medallion is a material: touch one to open its drawer. The routes are the usual trade routes of about 1720, not a record of this clock’s own cargoes; each drawer says how sure we are.</p>
  </div>
</div></section>

<section class="band wash" id="mt-cabinet"><div class="wrap">
  <p class="caps">The material cabinet</p>
  <h2>Twenty drawers</h2>
  <p class="lead" style="max-width:60ch">One for each thing the clock is made of. Pull any drawer for what it is, where it came from, how it was worked, and a little of the science.</p>
  <div class="cab-bar"><div class="chips" role="radiogroup" aria-label="Show drawers for">
    <label><input type="radio" name="mt-grp" value="all" checked><span>Everything</span></label>
    <label><input type="radio" name="mt-grp" value="case"><span>The case</span></label>
    <label><input type="radio" name="mt-grp" value="japan"><span>The japanning</span></label>
    <label><input type="radio" name="mt-grp" value="mov"><span>Movement and dial</span></label>
  </div>
  <p class="small key"><span><i class="mtd-pip c"></i>seen in the photographs</span><span><i class="mtd-pip t"></i>usual for such clocks</span><span><i class="mtd-pip g"></i>our best guess</span></p></div>
  <div class="grid cab">${cards}</div>
</div></section>

<section class="band" id="mt-tally"><div class="wrap">
  <div class="split">
    <div>
      <p class="caps">Weight and measure</p>
      <h2>Kilograms of lead, <em>a whisper of gold</em></h2>
      <p>Roughly how much of each material is in the clock. Lead and oak make up most of its forty-odd kilograms. The things that make it beautiful weigh almost nothing.</p>
      <div class="chips" role="radiogroup" aria-label="Scale">
        <label><input type="radio" name="mt-scale" value="lin" checked><span>True scale</span></label>
        <label><input type="radio" name="mt-scale" value="log"><span>Powers of ten</span></label>
      </div>
      <p class="small" id="mt-scale-note" style="margin-top:12px"></p>
      <p class="honest">Every figure here is an estimate worked out from the photographs and from typical clocks, not a weighing. Touch a row for the reasoning. The honest error on most rows is a quarter either way; on gold and silver, far more.</p>
      <details class="drill"><summary><span><span class="lvl two">A little more</span>How the estimates were made</span></summary><div>
        <p>Wood: board areas judged from the case’s proportions (about 2.1 m tall), multiplied by a thickness of 15 to 20 mm and by density. Metals: the sizes of plates, dial and weights that are standard for a London eight-day movement with a 12-inch dial. Films (varnish, gilding, silvering): area times a typical thickness times density.</p>
        <p>Gold leaf is about 0.1 micrometres thick ${ref(41)}; gold weighs 19.3 grams per cubic centimetre. So a whole square metre of leaf weighs under two grams.</p>
      </div></details>
    </div>
    <div class="lacquer tight tally" role="list" aria-label="Estimated mass of each material">${tally}<div class="trow tax" aria-hidden="true"><span></span><span class="tb" id="mt-axis"></span><span></span></div></div>
  </div>
</div></section>

<section class="band wash" id="mt-world"><div class="wrap">
  <p class="caps">The world in 1720</p>
  <h2>Six things the map is telling you</h2>
  <div class="split" style="margin-top:18px">
    <div>
      <details class="drill" open><summary><span><span class="lvl one">Simply</span>A clock took many hands</span></summary><div>
        <p>“S. De Charmes” on the dial names her maker, but a London clock of this date was rarely one person’s work. London clockmaking was a web of small specialist workshops: founders who cast brass, wheel-cutters, spring-makers, engravers, gilders, bell-founders, case-makers and japanners. The master whose name went on the dial typically designed, assembled, finished and sold.</p>
        <p>From about 1700 Clerkenwell was “the great centre of the working members of the trade”, Soho held a colony of French Huguenot watchmakers, and Holborn was full of horological craftsmen ${ref(5)}. The same history lists Simon De Charmes as admitted to the Clockmakers’ Company in 1691.</p>
        <p class="honest">This is how the trade usually worked, not something recorded about Mai herself. We do not know how much of her De Charmes made with his own hands, who made her case, who japanned it or who engraved the dial. If any of them signed their work, we have not found it.</p>
        <button type="button" class="btn sm" data-t="2" data-focus="">Show London’s workshops</button>
      </div></details>
      <details class="drill"><summary><span><span class="lvl one">Simply</span>The Thames was the motorway</span></summary><div>
        <p>Almost nothing heavy reached London by road. Lead, iron, timber, coal, tin and glass-makers’ kelp all came by water. By law every dutiable cargo had to be landed at the twenty “Legal Quays” crammed between London Bridge and the Tower ${ref(33)}. Ships moored in the stream and lightermen worked the cargo ashore in flat barges, riding the tide up and the ebb down ${ref(43)}.</p>
        <button type="button" class="btn sm" data-t="2.4" data-focus="lead,iron,kelp,tin">Show the coasting trade</button>
      </div></details>
      <details class="drill"><summary><span><span class="lvl two">A little more</span>The Baltic, and a toll at Elsinore</span></summary><div>
        <p>England could no longer supply itself with enough good timber. Oak boards, pine deals, bar iron, hemp, tar and flax came from the Baltic and Norway, and every ship entering or leaving the Baltic had to stop at Elsinore (Helsingør) and pay the King of Denmark’s Sound toll. It ran from 1429 to 1857, from 1567 as a percentage of the cargo’s value, and at times it supplied a large share of the Danish crown’s income ${ref(29)}. The toll books survive: about 1.8 million passages, now searchable online ${ref(30)}.</p>
        <p>There is a neat circle here. The note that came with this clock is partly in Danish: at some point it lived in a Danish-speaking home. Its oak and its steel may have paid Danish toll on the way to becoming a clock, two centuries earlier.</p>
        <p class="honest">“May have”: only if the oak is Baltic and the steel Swedish, which is likely but untested.</p>
        <button type="button" class="btn sm" data-t="3.1" data-focus="oak,iron">Show the Sound</button>
      </div></details>
    </div>
    <div>
      <details class="drill"><summary><span><span class="lvl two">A little more</span>The East India Company, and why it is called japanning</span></summary><div>
        <p>The fashion came from lacquer cabinets and screens shipped from China and Japan. The real thing could not be copied, because true lacquer is tree sap that will not survive the voyage ${ref(2)}. So English craftsmen imitated it with what the same ships could bring: lac resin from India. By 1708 the Company was a single united monopoly, selling its cargoes at East India House in Leadenhall Street ${ref(31)}.</p>
        <p>That is why the scene on the door is neither Chinese nor Japanese but an English daydream of both, with a windmill in it.</p>
        <p class="honest">The Company’s trade in Bengal was already backed by forts and force, and within forty years it would be a conquest. The lac itself was gathered by forest people whose names no ledger kept.</p>
        <button type="button" class="btn sm" data-t="3.4" data-focus="lac">Show the voyage</button>
      </div></details>
      <details class="drill"><summary><span><span class="lvl two">A little more</span>Africa: gum, gold and the guinea</span></summary><div>
        <p>Gum arabic for the raised work and gold for the leaf both point to West Africa. From the late 1600s gum was the most important thing Europeans bought on the coast of Senegal and Mauritania ${ref(27, 28)}. Gold from the Guinea coast, brought by the Royal African Company, was coined at the Mint with a little elephant under the King’s head and gave the guinea its name ${ref(32)}.</p>
        <p class="honest">The same company, from the same forts, shipped enslaved people: its records show more than 180,000 men, women and children carried across the Atlantic between 1672 and 1731, of whom some 16,000 died on the voyage ${ref(32)}. The reward in the 1705 advertisement for De Charmes’s lost watch was “2 guineas”.</p>
        <button type="button" class="btn sm" data-t="3.6" data-focus="gum,aurum">Show the African coast</button>
      </div></details>
      <details class="drill"><summary><span><span class="lvl two">A little more</span>Who dug it out</span></summary><div>
        <p>Every metal in the clock began with someone underground. In Derbyshire, lead was mined by small partnerships of “free miners” under their own ancient customs ${ref(15)}. At Falun in Sweden, the copper mine that had once supplied two-thirds of Europe was described by Linnaeus as being as horrible as hell itself ${ref(34)}. In Cornwall, breaking and sorting the ore at the surface was the work of women and girls, the “bal maidens” ${ref(37)}.</p>
        <p class="honest">The worst of it was mercury. At Almadén in Spain the mines were worked by convicts and enslaved North Africans into the 1700s ${ref(22)}, and the gilders who used the mercury in London breathed its vapour for a living ${ref(23, 24)}. The bright corners of the dial cost somebody their health.</p>
        <button type="button" class="btn sm" data-t="4.2" data-focus="verm,lead,copper,iron,tin,silver">Show the mines</button>
      </div></details>
    </div>
  </div>
</div></section>

<section class="band"><div class="wrap narrow">
  <p class="caps">Sources</p>
  <h2>Where this comes from</h2>
  <p class="honest" style="margin:14px 0 18px">Three kinds of statement are mixed on this page and we have tried to keep them apart. What the photographs show (the materials you can see). What was normal for London clocks of 1700 to 1725 (most of the trade routes). And what is only our reading (the lost silvering, the kind of gold, the blue). No sample of this clock has been analysed.</p>
  <ol class="sources">${src}</ol>
</div></section>`;
}

/* ── render: everything is a pure function of T (0 today … 5 raw) ── */
function setupTokens() {
  const prep = (list, svg) => {
    for (const t of list) {
      t.g = $(`.tok[data-id="${t.id}"]`, svg); t.mask = $(`mask[id$="m-${t.id}"] .rmask`, svg); t.route = $(`.route[data-id="${t.id}"]`, svg);
      t.line = $('.rline', t.route); t.len = t.line.getTotalLength();
      t.lab = $$(`.t-${t.id}`, svg); t.im = $('.i-made', t.g); t.ir = $('.i-raw', t.g);
      t.pt = $(`.plc.t-${t.id}:not(.via) .pt`, svg);
    }
  };
  prep(TOK, el.eu); prep(ITOK, el.ins);
}
function render() {
  const e = seg(T, 1.0, 1.35), c = el.clock;
  // today → new: silver returns, gilt brightens, hands blue, tassel goes
  const n = seg(T, 0.1, 0.9);
  c.style.setProperty('--ring', mix('#c2a253', '#e9e7df', n));
  c.style.setProperty('--gilt', mix('#b98a2b', '#ecc04a', n));
  c.style.setProperty('--hand', mix('#1c1b1f', '#27477a', n));
  c.style.setProperty('--jp', T < 1.7 ? mix('#14110c', '#efe9d8', seg(T, 1.52, 1.7)) : mix('#efe9d8', '#a87b45', seg(T, 1.7, 1.92)));
  el.tassel.style.opacity = 1 - seg(T, 0.15, 0.6);
  el.decs.forEach((d) => { d.style.opacity = 1 - seg(T, 1.36, 1.56); });
  const gone = (a, b) => 1 - seg(T, a, b);
  const put = (g, x, y, o) => { g.setAttribute('transform', `translate(${(x * e).toFixed(1)} ${(y * e).toFixed(1)})`); g.style.opacity = o; };
  put(el.pHood, -125, -55, gone(2.5, 2.8)); put(el.pDial, 125, -10, gone(2.2, 2.5)); put(el.pGlass, 125, -125, gone(2.02, 2.25));
  put(el.pDoor, -118, 70, gone(2.4, 2.7)); put(el.pMov, 0, 0, gone(2.3, 2.6)); put(el.pW, 0, 0, gone(2.1, 2.4)); put(el.pTrunk, 0, 0, gone(2.6, 2.95));
  el.ghost.style.opacity = seg(T, 2.2, 3) * 0.7;
  el.lbls.style.opacity = e * gone(2.05, 2.5);
  el.gone.style.opacity = seg(T, 2.9, 3.2);
  el.gone.textContent = T < 3.95 ? 'Nothing is left here but the idea of a clock. The rest is on the road, or at sea.' : 'The idea has not been had yet. The oak is still growing.';
  // London
  el.lonHalo.setAttribute('opacity', (0.55 * seg(T, 0.8, 1.1) * (1 - seg(T, 2.6, 3.2))).toFixed(2));
  el.lonHalo.setAttribute('r', (15 + 5 * Math.sin(T * 9)).toFixed(1));
  el.lonFig.style.opacity = lerp(0.6, 1, seg(T, 0.85, 1.2) * (1 - seg(T, 2.7, 3.3)));
  el.spots.forEach((s, i) => { s.style.opacity = i === 0 ? 1 : seg(T, 1.1 + i * 0.07, 1.4 + i * 0.07); });
  // tokens
  const run = (list, ks) => {
    for (const t of list) {
      const p = seg(T, t.d, t.a), on = clamp((T - t.d + 0.02) / 0.12);
      const pt = t.line.getPointAtLength(t.len * p);
      const dim = hl && !hl.has(t.hid || t.id) ? 0.22 : 1, fade = t.exit ? 1 - clamp((p - 0.86) / 0.12) : 1;
      t.g.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) scale(${((0.6 + 0.4 * on) * ks).toFixed(2)})`);
      t.g.style.opacity = on * dim * fade; t.g.style.pointerEvents = on * fade > 0.5 ? 'auto' : 'none';
      t.mask.setAttribute('stroke-dasharray', `${(t.len * p).toFixed(1)} ${t.len + 10}`);
      t.route.style.opacity = dim;
      const r = seg(T, 4.15, 4.6); t.im.style.opacity = 1 - r; t.ir.style.opacity = r;
      const lo = seg(T, t.a - 0.35, t.a) * dim; t.lab.forEach((l) => { l.style.opacity = l.classList.contains('via') ? seg(T, t.d + 0.4, t.d + 0.8) * dim : lo; });
      if (t.pt) { const want = r > 0.5 ? t.rawNote : t.note; if (t.pt.textContent !== want) t.pt.textContent = want; }
    }
  };
  run(TOK, narrow ? 1.45 : 1); run(ITOK, narrow ? 1.2 : 1);
  root.classList.toggle('mt-late', T >= 2.75);
  el.exit.style.opacity = seg(T, 2.7, 3.0);
  el.sound.style.opacity = lerp(0.35, 1, seg(T, 2.7, 3.1));
  el.insFig.style.opacity = lerp(0.6, 1, seg(T, 2.1, 2.6));
  // read-outs
  let cap = CAPTIONS[0]; for (const k of CAPTIONS) if (T >= k[0]) cap = k;
  if (el.cap.dataset.k !== String(cap[0])) { el.cap.dataset.k = cap[0]; el.cap.textContent = cap[2]; el.stage.textContent = cap[1]; }
  el.year.textContent = yearAt(T);
  const si = Math.round(T);
  el.ticks.forEach((b) => b.classList.toggle('on', +b.dataset.t === si));
  el.range.value = Math.round(500 - T * 100);
  el.range.setAttribute('aria-valuetext', `${cap[1]}, ${yearAt(T)}`);
  el.playTxt.textContent = playing ? 'Pause' : T > 4.95 ? 'Make it again' : T < 0.05 ? 'Rewind the clock' : (playDir > 0 ? 'Keep rewinding' : 'Keep making');
}
function setT(v, keepHL) { T = clamp(v, 0, 5); if (!keepHL) hl = null; render(); }
function stop() { playing = false; cancelAnimationFrame(raf); raf = 0; render(); }
function loop(now) {
  if (!playing) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  T = clamp(T + playDir * dt * 0.24, 0, 5); render();
  if ((playDir > 0 && T >= 5) || (playDir < 0 && T <= 0)) { stop(); return; }
  raf = requestAnimationFrame(loop);
}
function play() {
  if (T > 4.95) playDir = -1; else if (T < 0.05) playDir = 1;
  if (MH.reducedMotion) { setT(playDir > 0 ? Math.min(5, Math.floor(T + 1.001)) : Math.max(0, Math.ceil(T - 1.001))); return; }
  playing = true; last = performance.now(); render(); raf = requestAnimationFrame(loop);
}
let glide = 0;
function glideTo(target, keepHL) {
  if (playing) stop(); cancelAnimationFrame(glide);
  if (MH.reducedMotion || !visible) { setT(target, keepHL); return; }
  const from = T, t0 = performance.now(), dur = 500 + 500 * Math.abs(target - from);
  const step = (now) => { const k = clamp((now - t0) / dur); setT(lerp(from, target, ease(k)), keepHL); if (k < 1) glide = requestAnimationFrame(step); };
  glide = requestAnimationFrame(step);
}
function focusOn(ids, t) {
  hl = ids && ids.length ? new Set(ids) : null;
  $('#mt-rewind', root).scrollIntoView({ behavior: MH.reducedMotion ? 'auto' : 'smooth', block: 'start' });
  glideTo(t, true);
}

function renderTally(mode) {
  const max = 20, lo = -5, hi = Math.log10(max);
  $$('.trow[data-i]', root).forEach((r) => {
    const kg = TALLY[+r.dataset.i][1];
    const w = mode === 'lin' ? kg / max * 100 : (Math.log10(kg) - lo) / (hi - lo) * 100;
    $('i', r).style.width = Math.max(0, w).toFixed(2) + '%';
  });
  const tk = mode === 'lin' ? [[0, '0'], [50, '10 kg'], [100, '20 kg']] : [[-5, '0.01 g'], [-3, '1 g'], [-1, '100 g'], [1, '10 kg']].map(([k, s]) => [(k - lo) / (hi - lo) * 100, s]);
  $('#mt-axis', root).innerHTML = tk.map(([x, s]) => `<b style="left:${x.toFixed(1)}%">${s}</b>`).join('');
  $('#mt-scale-note', root).textContent = mode === 'lin'
    ? 'True scale: one bar-length is 20 kg. Everything below the bell is too light to draw at all, which is the point.'
    : 'Powers of ten: each step along the bar is ten times heavier than the last. Now the gold and silver can be seen, a hundred thousand times lighter than the lead.';
}

export async function init(r) {
  root = r; buildDOM();
  el.clock = $('.mt-clock', root); el.eu = $('.mt-map', root); el.ins = $('.mt-inset', root); el.lon = $('.mt-london', root);
  for (const [k, s] of [['pHood', '.p-hood'], ['pDial', '.p-dial'], ['pGlass', '.p-glass'], ['pDoor', '.p-door'], ['pMov', '.p-mov'], ['pW', '.p-weights'], ['pTrunk', '.p-trunk'], ['ghost', '.ghost'], ['lbls', '.lbls'], ['tassel', '.tassel']]) el[k] = $(s, el.clock);
  el.decs = $$('.dec', el.clock); el.gone = $('#mt-gone', root);
  el.lonHalo = $('.lon .halo', el.eu); el.exit = $('.exit', el.eu); el.sound = $('.sound', el.eu);
  el.lonFig = $('.rw-lon', root); el.insFig = $('.rw-in', root); el.spots = $$('.spot', el.lon);
  el.cap = $('#mt-cap', root); el.stage = $('#mt-stage', root); el.year = $('#mt-year', root); el.range = $('#mt-range', root);
  el.ticks = $$('.tick', root); el.play = $('#mt-play', root); el.playTxt = $('.gilt', el.play);
  setupTokens();

  el.range.addEventListener('input', () => { if (playing) stop(); cancelAnimationFrame(glide); setT((500 - el.range.value) / 100); });
  el.play.addEventListener('click', () => { cancelAnimationFrame(glide); if (playing) stop(); else play(); });
  el.ticks.forEach((b) => b.addEventListener('click', () => { hl = null; glideTo(+b.dataset.t); }));
  // tokens: tip + drawer
  const tokOf = (g) => [...TOK, ...ITOK].find((t) => t.id === g.dataset.id);
  $$('.tok', root).forEach((g) => {
    const t = tokOf(g);
    g.addEventListener('click', () => { MH.tip(null); openMat(t.mat); });
    g.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openMat(t.mat); } });
    g.addEventListener('pointermove', (ev) => { if (ev.pointerType === 'mouse') MH.tip(ev, t.name, `${T > 4.3 ? t.rawNote.replace(/^./, (ch) => ch.toUpperCase()) + '. ' : ''}${t.by}. Click to open the drawer.`); });
    g.addEventListener('pointerleave', () => MH.tip(null));
  });
  el.spots.forEach((s) => {
    const d = LSPOT[+s.dataset.i];
    const show = (ev) => MH.tip(ev, d.n, d.lv);
    s.addEventListener('pointermove', (ev) => { if (ev.pointerType === 'mouse') show(ev); });
    s.addEventListener('pointerleave', () => MH.tip(null));
    s.addEventListener('click', (ev) => { show(ev); setTimeout(() => MH.tip(null), 4500); });
    s.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const b = s.getBoundingClientRect(); show({ clientX: b.left, clientY: b.bottom }); } });
    s.addEventListener('blur', () => MH.tip(null));
  });
  // cabinet
  $$('.mdraw', root).forEach((b) => b.addEventListener('click', () => openMat(b.dataset.id)));
  $$('input[name="mt-grp"]', root).forEach((i) => i.addEventListener('change', () => {
    $$('.mdraw', root).forEach((b) => { b.hidden = !(i.value === 'all' || b.dataset.grp === i.value); });
  }));
  // tally
  $$('input[name="mt-scale"]', root).forEach((i) => i.addEventListener('change', () => renderTally(i.value)));
  $$('.trow[data-i]', root).forEach((r) => {
    const d = TALLY[+r.dataset.i];
    r.addEventListener('pointermove', (ev) => { if (ev.pointerType === 'mouse') MH.tip(ev, `${d[0]}: ${d[2]}`, d[3]); });
    r.addEventListener('pointerleave', () => MH.tip(null));
    r.addEventListener('click', () => { MH.tip(null); const w = r.nextElementSibling; const open = w.hidden; $$('.twhy', root).forEach((x) => { x.hidden = true; }); w.hidden = !open; r.setAttribute('aria-expanded', open); });
  });
  $$('.twhy .lnk', root).forEach((b) => b.addEventListener('click', () => openMat(b.dataset.mat)));
  // world panel buttons
  $$('#mt-world button[data-t]', root).forEach((b) => b.addEventListener('click', () => focusOn(b.dataset.focus ? b.dataset.focus.split(',') : null, +b.dataset.t)));
  MH.whenVisible($('#mt-rewind', root), (v) => { visible = v; if (!v && playing) stop(); });
  const ro = new ResizeObserver(() => { const w = $('.rw-map', root).clientWidth; if (!w) return; const nw = w < 470; if (nw !== narrow) { narrow = nw; root.classList.toggle('mt-narrow', nw); el.eu.setAttribute('viewBox', nw ? `0 0 585 ${EU.H}` : `0 0 ${EU.W} ${EU.H}`); render(); } });
  ro.observe($('.rw-map', root));
  renderTally('lin'); render();
}
export function show() { tabShown = true; }
export function hide() { tabShown = false; if (playing) stop(); cancelAnimationFrame(glide); MH.tip(null); }
