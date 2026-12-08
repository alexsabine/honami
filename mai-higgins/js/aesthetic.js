// Mai Higgins — Aesthetic tab: the japanned decoration, motif by motif; how it was made; a canvas that paints the door.
const IMG = 'img/aesthetic/';
const MH = window.MH;

/* ───────────────────────── sources ───────────────────────── */
const SRC = [
  /* 1 */ `John Stalker and George Parker, <em>A Treatise of Japaning and Varnishing</em> (Oxford, 1688). Full text, Early English Books Online / Text Creation Partnership: <a href="https://quod.lib.umich.edu/e/eebo/A61253.0001.001" target="_blank" rel="noopener">quod.lib.umich.edu/e/eebo/A61253.0001.001</a>; page images of the Getty Research Institute copy, with the 24 pattern plates: <a href="https://archive.org/details/gri_33125009355344" target="_blank" rel="noopener">archive.org/details/gri_33125009355344</a>. All quotations on this page were checked against the EEBO-TCP transcription (long s modernised).`,
  /* 2 */ `Victoria and Albert Museum, “The influence of East Asian lacquer on European furniture”. <a href="https://www.vam.ac.uk/articles/east-asian-lacquer-influence" target="_blank" rel="noopener">vam.ac.uk/articles/east-asian-lacquer-influence</a>`,
  /* 3 */ `Kate Helwig, “Materials Analysis of a Japanned Long Case Clock”, <em>Journal of the Canadian Association for Conservation</em> 26 (2001), pp. 27–33. <a href="https://www.cac-accr.ca/wp-content/uploads/2018/12/Vol26_doc4.pdf" target="_blank" rel="noopener">cac-accr.ca (PDF)</a>`,
  /* 4 */ `Victoria and Albert Museum, longcase clock by Joseph Davis, London, about 1740, green japanned case (W.29:1 to 3-1911), catalogue record. <a href="https://collections.vam.ac.uk/item/O321519/longcase-clock-davis-joseph" target="_blank" rel="noopener">collections.vam.ac.uk/item/O321519</a>`,
  /* 5 */ `Victoria and Albert Museum, longcase clock signed Joseph Knibb, japanned case (W.15:1 to 3-1970), catalogue record. <a href="https://collections.vam.ac.uk/item/O52978/longcase-clock-knibb-joseph" target="_blank" rel="noopener">collections.vam.ac.uk/item/O52978</a>`,
  /* 6 */ `Deborah Bigelow and Liz Hickey, “A Review of the Consolidation System Used in the Conservation of a Japanned Clock”, Wooden Artifacts Group, American Institute for Conservation, 1990. <a href="https://www.wag-aic.org/1990/WAG_90_bigelow.pdf" target="_blank" rel="noopener">wag-aic.org (PDF)</a>`,
  /* 7 */ `Anthony Beech ACR, “Japanning” (from a conservation report on a green japanned longcase clock), Peterborough Museum blog, 15 April 2026. <a href="https://peterboroughmuseum.org.uk/news/blog-japanning" target="_blank" rel="noopener">peterboroughmuseum.org.uk/news/blog-japanning</a>`,
  /* 8 */ `<em>The Case of the Joyners Company, against the Importation of Manufactured Cabinet-Work from the East-Indies</em> (London, undated broadside; libraries date it between about 1700 and 1710). Text: EEBO-TCP B18678, <a href="https://github.com/textcreationpartnership/B18678" target="_blank" rel="noopener">github.com/textcreationpartnership/B18678</a>; catalogue record, Lewis Walpole Library, Yale: <a href="https://collections.library.yale.edu/catalog/16227503" target="_blank" rel="noopener">collections.library.yale.edu/catalog/16227503</a>`,
  /* 9 */ `Phyllis Whitman Hunter, “Japanned furniture: global objects in provincial America”, <em>The Magazine Antiques</em>, May 2009 (cites the japanners’ petition, <em>The Case of the Japaners of England</em>, 1700). <a href="https://www.themagazineantiques.com/?p=10651" target="_blank" rel="noopener">themagazineantiques.com</a>`,
  /* 10 */ `Daniel Defoe, <em>A Tour thro’ the Whole Island of Great Britain</em> (1724–27), Letter 2, as quoted in the University of Zurich “China and the West” chronology. <a href="https://e-aoi.uzh.ch/apps/china-west/chronologies/26722" target="_blank" rel="noopener">e-aoi.uzh.ch/apps/china-west/chronologies/26722</a>`,
  /* 11 */ `Team Queens, “Mary II and Asian luxury goods”, 28 April 2022. <a href="https://teamqueens.org/2022/04/28/mary-ii-and-asian-luxury-goods/" target="_blank" rel="noopener">teamqueens.org</a>`,
  /* 12 */ `The Metropolitan Museum of Art, New York: Writing box (<em>suzuribako</em>) with chrysanthemums and autumn grasses, Japan, second half of the 17th century (2023.226a–g). Open Access, public domain. <a href="https://www.metmuseum.org/art/collection/search/894317" target="_blank" rel="noopener">metmuseum.org/art/collection/search/894317</a>`,
  /* 13 */ `The Metropolitan Museum of Art, New York: <em>Palace Scene</em>, twelve-panel lacquered screen, China, datable to 1689–90 (09.6a–l). Open Access, public domain. <a href="https://www.metmuseum.org/art/collection/search/61665" target="_blank" rel="noopener">metmuseum.org/art/collection/search/61665</a>`,
  /* 14 */ `Wikipedia, “Lacquer”, “Urushiol” and “Toxicodendron vernicifluum” (the lacquer tree, its sap, and why it irritates skin). <a href="https://en.wikipedia.org/wiki/Lacquer" target="_blank" rel="noopener">Lacquer</a> · <a href="https://en.wikipedia.org/wiki/Urushiol" target="_blank" rel="noopener">Urushiol</a> · <a href="https://en.wikipedia.org/wiki/Toxicodendron_vernicifluum" target="_blank" rel="noopener">Toxicodendron vernicifluum</a>`,
  /* 15 */ `Wikipedia, “Maki-e”, “Coromandel lacquer”, “Dejima”, “Shellac” and “Japanning”. <a href="https://en.wikipedia.org/wiki/Maki-e" target="_blank" rel="noopener">Maki-e</a> · <a href="https://en.wikipedia.org/wiki/Coromandel_lacquer" target="_blank" rel="noopener">Coromandel lacquer</a> · <a href="https://en.wikipedia.org/wiki/Dejima" target="_blank" rel="noopener">Dejima</a> · <a href="https://en.wikipedia.org/wiki/Shellac" target="_blank" rel="noopener">Shellac</a> · <a href="https://en.wikipedia.org/wiki/Japanning" target="_blank" rel="noopener">Japanning</a>`,
  /* 16 */ `Wikipedia, “Chinese garden” (pine as “the emblem of longevity and tenacity”; garden rocks), “Gongshi” (scholars’ rocks) and “Three Friends of Winter”. <a href="https://en.wikipedia.org/wiki/Chinese_garden" target="_blank" rel="noopener">Chinese garden</a> · <a href="https://en.wikipedia.org/wiki/Gongshi" target="_blank" rel="noopener">Gongshi</a> · <a href="https://en.wikipedia.org/wiki/Three_Friends_of_Winter" target="_blank" rel="noopener">Three Friends of Winter</a>`,
  /* 17 */ `Wikipedia, “Crane in Chinese mythology”, “Fenghuang”, “Mandarin duck”. <a href="https://en.wikipedia.org/wiki/Crane_in_Chinese_mythology" target="_blank" rel="noopener">Crane</a> · <a href="https://en.wikipedia.org/wiki/Fenghuang" target="_blank" rel="noopener">Fenghuang</a> · <a href="https://en.wikipedia.org/wiki/Mandarin_duck" target="_blank" rel="noopener">Mandarin duck</a>`,
  /* 18 */ `Wikipedia, “Paeonia × suffruticosa” (tree peony) and “Chrysanthemum”. <a href="https://en.wikipedia.org/wiki/Paeonia_%C3%97_suffruticosa" target="_blank" rel="noopener">Tree peony</a> · <a href="https://en.wikipedia.org/wiki/Chrysanthemum" target="_blank" rel="noopener">Chrysanthemum</a>`,
  /* 19 */ `Wikipedia, “Hand fan” (the round rigid fan, <em>tuanshan</em>), “Pagoda” and “Windmill”. <a href="https://en.wikipedia.org/wiki/Hand_fan" target="_blank" rel="noopener">Hand fan</a> · <a href="https://en.wikipedia.org/wiki/Pagoda" target="_blank" rel="noopener">Pagoda</a> · <a href="https://en.wikipedia.org/wiki/Windmill" target="_blank" rel="noopener">Windmill</a>`,
  /* 20 */ `University of Idaho Library, Asian American Comparative Collection glossary, “Ho-o Bird (鳳凰)” (on the English trade word “ho-ho bird”). <a href="https://www.lib.uidaho.edu/digital/hjccc/glossary/ho-o-bird.html" target="_blank" rel="noopener">lib.uidaho.edu</a>`,
  /* 21 */ `Gary Gach, “Hidden Meanings: Symbolism in Chinese Art”, asianart.com, 29 November 2006 (on Terese Tse Bartholomew’s exhibition at the Asian Art Museum, San Francisco). <a href="https://www.asianart.com/articles/rebuses/index.html" target="_blank" rel="noopener">asianart.com/articles/rebuses</a>`,
  /* 22 */ `Victoria and Albert Museum, daybed attributed to Giles Grendey, from a large suite of scarlet-japanned furniture sent from London to Lazcano, northern Spain, about 1735–40. <a href="https://collections.vam.ac.uk/item/O49426/daybed-grendey-giles" target="_blank" rel="noopener">collections.vam.ac.uk/item/O49426</a>`,
];
const BOOKS = `Standard books for going further. They are named here as the places to look next; nothing on this page is quoted from them, because we could not check their pages while writing: Hans Huth, <em>Lacquer of the West: The History of a Craft and an Industry, 1550–1950</em> (1971); Oliver Impey, <em>Chinoiserie: The Impact of Oriental Styles on Western Art and Decoration</em> (1977); Dawn Jacobson, <em>Chinoiserie</em> (1993); Adam Bowett, <em>English Furniture 1660–1714: From Charles II to Queen Anne</em> (2002); C. A. S. Williams, <em>Outlines of Chinese Symbolism and Art Motives</em> (1931, often reprinted); Terese Tse Bartholomew, <em>Hidden Meanings in Chinese Art</em> (2006); Merrily Baird, <em>Symbols of Japan: Thematic Motifs in Art and Design</em> (2001).`;
const r = (...n) => `<sup class="ref">[${n.join(', ')}]</sup>`;
const zh = (s) => `<span class="zh">${s}</span>`;
const SP = (q, where) => `<blockquote>“${q}”<cite>Stalker &amp; Parker, 1688${where ? ' · ' + where : ''}</cite></blockquote>`;

/* ───────────────────────── the map: zones and motifs ───────────────────────── */
// x,y are percentages of the zone image. k = zoom of the drawer crop.
const ZONES = {
  hood: {
    name: 'Hood', title: 'The hood: frieze, columns and door', img: 'hood.jpg', w: 1000, h: 950, max: 760,
    cap: 'The hood from the front. To lose the reflections in the glass, the dial here is dropped in from the photograph taken with the hood door open; everything japanned is as photographed.',
    spots: [['h-birds', 50, 19.5, 2.6], ['h-birds', 20, 20, 2.6], ['h-birds', 81, 21, 2.6], ['h-cornice', 40, 7, 2.4], ['h-columns', 13, 58, 2.2], ['h-columns', 87, 58, 2.2], ['h-caps', 12.2, 31.5, 4], ['h-door', 50, 33.5, 3], ['h-door', 78, 62, 3], ['h-dial', 50, 60, 1.6]],
  },
  hoodside: {
    name: 'Hood, side', title: 'Round the side of the hood', img: 'hood-side.jpg', w: 640, h: 1085, max: 480,
    cap: 'The right-hand side of the hood, with its little window on the movement. The pale streak is sunlight on the phone lens, not on the clock.',
    spots: [['hs-bird', 46, 19.5, 2.6], ['hs-sprigs', 15, 20.5, 3.4], ['hs-fronds', 22, 60, 1.8], ['hs-fronds', 64, 55, 1.8], ['hs-window', 42, 62, 1.7]],
  },
  door: {
    name: 'Trunk door', title: 'The trunk door: a garden that never was', img: 'door.jpg', w: 671, h: 2059, max: 520,
    cap: 'The whole door, joined and straightened from two of the photographs (the sharp close-up for the top two-thirds, the whole-clock picture for the bottom, which is why the peonies are softer). The gold tassel is on the key.',
    spots: [['d-birds', 32, 9.2, 4], ['d-birds', 66, 9.6, 4], ['d-pine', 42, 15, 2.4], ['d-blossom', 60, 16.2, 3.4], ['d-rock', 72, 21.5, 3], ['d-bough', 66, 26.6, 3.2], ['d-towers', 35, 23.5, 2.6], ['d-wall', 46, 30.6, 3.4], ['d-tree', 57, 33.2, 3.6], ['d-roofs', 40, 36.6, 2.2], ['d-arches', 38, 42.2, 3], ['d-stupa', 74.5, 40, 4], ['d-shell', 67, 49.6, 3], ['d-portico', 46, 55.5, 2.4], ['d-lady', 29.5, 61.6, 3.6], ['d-seated', 61, 61, 3.4], ['d-fence', 44.5, 63.3, 4], ['d-rockflowers', 75.5, 64.5, 3.4], ['d-ground', 45, 68.6, 3.4], ['d-peony', 57, 81, 2.6], ['d-reeds', 28, 86.5, 3], ['d-duck', 46, 88.6, 4], ['d-rules', 16.6, 32, 3], ['d-tassel', 16, 71.5, 2.6]],
  },
  border: {
    name: 'Door surround', title: 'The surround: a border of flowers', img: 'border.jpg', w: 354, h: 850, max: 400,
    cap: 'One upright of the border round the trunk door, photographed with the door open and straightened: its top half on the left, its bottom half on the right.',
    spots: [['b-sprays', 24, 9, 2.6], ['b-ground', 12, 44, 3], ['b-flowers', 26, 70, 2.6], ['b-bloom', 25, 93, 2.6], ['b-bird', 79, 20, 2.6], ['b-insect', 73, 34.5, 3.4], ['b-flowers', 77, 53, 2.6]],
  },
  base: {
    name: 'Base', title: 'The base: a windmill wanders in', img: 'base.jpg', w: 900, h: 1010, max: 660,
    cap: 'The base panel, enlarged from the whole-clock photograph and lightened so the raised work can be read. This is the least sharp picture we have; treat fine detail with caution.',
    spots: [['ba-tree', 30, 33, 2], ['ba-mill', 72, 28.5, 3], ['ba-hills', 52, 37, 3], ['ba-man', 24.5, 61, 3], ['ba-gate', 40, 55, 3.2], ['ba-birds', 66, 53, 3.2], ['ba-birds', 51, 48.5, 3.6], ['ba-goat', 64, 66, 2.2], ['ba-plinth', 47, 6.5, 2.6]],
  },
  side: {
    name: 'Trunk, side', title: 'Round the side: the diving bird', img: 'side.jpg', w: 385, h: 2145, max: 330,
    cap: 'The right-hand side of the trunk and base, photographed at a steep angle beside a window (hence the haze at the top), lightened a little.',
    spots: [['s-bird', 42, 16, 2], ['s-chrys', 30, 37, 2.6], ['s-chrys', 47, 44, 2.6], ['s-roses', 47, 54, 3], ['s-grass', 40, 62.5, 2.4], ['s-line', 13.5, 28, 3], ['s-plinth', 38, 76.5, 2.6], ['s-posy', 38, 89, 2.2]],
  },
};

const M = {
  /* ── hood ── */
  'h-birds': { t: 'Birds flying along the frieze', short: 'Flying birds',
    see: `Three gilt birds in a row, wings up, long tails streaming, with leaf sprigs between them. Each is drawn flat in a few quick, practised strokes: no raised work here, just metal powder and a fine brush.`,
    east: `Two great birds of East Asian art could be meant. The crane (${zh('鶴')} <em>hè</em>; Japanese <em>tsuru</em>) is the bird of long life, the mount of the Immortals${r(17)}. The <em>fenghuang</em> (${zh('鳳凰')}; Japanese <em>hō-ō</em>) is the “king of birds”, a creature of good omen that stands for the empress when paired with the emperor’s dragon${r(17)}. Cranes have long necks and long legs. These have short necks and flowing tails, so they sit nearer the phoenix.`,
    london: `English dealers ended up calling any such long-tailed bird a “ho-ho bird”, a mangling of <em>hō-ō</em>${r(20)}. The London japanner did not need to know either story. Stalker and Parker’s pattern book gives a whole plate of birds like these to trace from (below), and promises only that the designs are copied from “their Cabinets, Screens, Boxes”${r(1)}.`,
    extra: `<figure><img src="${IMG}sp-plate9.jpg" alt="Engraved plate of many flying birds and insects from Stalker and Parker's Treatise, 1688" loading="lazy"><figcaption>Plate 9 of Stalker &amp; Parker’s <em>Treatise</em> (1688): birds to copy. Getty Research Institute copy via the Internet Archive; public domain.</figcaption></figure>` },
  'h-cornice': { t: 'Running scrolls on the cornice', short: 'Cornice scrolls',
    see: `Along the hollow moulding under the flat top runs a loose gilt scribble of leaves and tendrils, repeated all the way round to the sides.`,
    east: `Nothing here is Chinese or Japanese. A cornice, a frieze and a pair of columns make a small classical temple front, the standard architecture of a London clock hood at this date.`,
    london: `This is the japanner filling an English shape with an “Indian” pattern. That mixture, far more than any single motif, is what chinoiserie is.` },
  'h-columns': { t: 'Columns wound with gilt leaves', short: 'Leafy columns',
    see: `Two free-standing turned columns, japanned black and trailed from top to bottom with gilt leaves, standing on brass bases under brass capitals.`,
    east: `Columns with caps and bases come from Greece and Rome by way of every London joiner’s pattern. The trailing leaf could be bamboo or willow; it is too summary to name.`,
    london: `A case-maker built the columns; the japanner then treated them like any other surface. Round work was awkward to trace on, so a freehand trail of leaves was the sensible choice.` },
  'h-caps': { t: 'Brass capitals and bases', short: 'Brass capitals',
    see: `Turned brass rings at the head and foot of each column, the one part of the hood front that is neither wood nor japan.`,
    east: `No Eastern reference at all: a plain classical capital.`,
    london: `Bright brass against black and gold was part of the look. For where the brass came from, see the Materials page.`,
    links: [['materials', 'Materials']] },
  'h-door': { t: 'Blossoms round the glass', short: 'Hood-door flowers',
    see: `The frame of the glazed hood door carries a chain of small open flowers with rounded petals, linked by leaves, inside a gilt moulding.`,
    east: `A five-petalled round blossom is how plum blossom (${zh('梅')} <em>méi</em>) is usually drawn in China and Japan. With pine and bamboo it makes the “Three Friends of Winter”, plants that do not give in to the cold and so stand for steadfastness${r(16)}. There is a pine on the door below.`,
    london: `Whether the painter meant plum, or simply “small flowers”, we cannot tell. Borders like this were the bread and butter of the trade.`,
    honest: `We are reading these as five-petalled from a phone photograph. Some may have four petals, which would make them plain rosettes.` },
  'h-dial': { t: 'The dial: brass, not japan', short: 'The dial',
    see: `Behind the glass is the square brass dial signed by S. De Charmes. It belongs to the clockmaker’s side of the story, not the japanner’s.`,
    east: `Stalker and Parker do stray into the clockmaker’s territory once, with a recipe “To silver over Brass or Copper, as the Clock-makers do their Dial-plates”${r(1)}.`,
    london: `The movement and dial were one trade, the wooden case another, and the japanning a third. They met in the clockmaker’s shop.`,
    links: [['workings', 'Workings'], ['history', 'History']] },
  /* ── hood side ── */
  'hs-bird': { t: 'A lone bird on the side frieze', short: 'Side-frieze bird',
    see: `One bird flying towards the front of the clock, its body stippled with dots for feathers, its tail in three long plumes, and what may be a sprig in its beak.`,
    east: `The same family as the birds on the front: nearer the long-tailed <em>fenghuang</em> / <em>hō-ō</em> (${zh('鳳凰')}) than the long-legged crane${r(17)}.`,
    london: `A “ho-ho bird”${r(20)}. The sides of a clock were seen less, so they got one bird where the front got three.` },
  'hs-sprigs': { t: 'Leaf sprigs', short: 'Leaf sprigs',
    see: `Small sprays of pointed leaves, three or four strokes each, used to space out the birds.`,
    east: `Too slight to carry a meaning. On real Japanese lacquer such fill-in sprigs are often bamboo or autumn grasses.`,
    london: `Every stroke is one touch of a loaded brush: press, pull, lift. You can count them.` },
  'hs-fronds': { t: 'Tall fronds beside the window', short: 'Tall fronds',
    see: `Two bold upright sprays of long leaves, each leaf laid in flat metal and then given a darker midrib and edge.`,
    east: `They read as bamboo or palm, but they are really ornament: tall things to fill a tall space.`,
    london: `The dark lines on the leaves are what Stalker and Parker call “setting off”:${SP('to make the black and shining veins of your leaves, the tiling of your buildings, and foldage of garments, appear through your gold and metals, as some of the Indian work does, exercise your Tracing-pencil', 'ch. XV')}` },
  'hs-window': { t: 'A window on the works', short: 'Side window',
    see: `A glazed slot in a gilt frame. Through it you can see the brass plates of the movement, a grooved barrel with its gut line, and the bell on top.`,
    east: `Nothing to do with the East: it is there so the owner can enjoy the mechanism.`,
    london: `Side windows are a feature of good London hoods of the period.`,
    links: [['workings', 'See the workings']] },
  /* ── door ── */
  'd-birds': { t: 'Tiny birds in the sky', short: 'Birds in the sky',
    see: `Two little flights of birds, each bird a single flick of gold, high in the empty black above the pine.`,
    east: `Leaving most of the panel empty and letting a few specks stand for distance is a habit of Chinese and Japanese painting, and of the gold-on-black lacquer that Europe imported.`,
    london: `They do a job the japanner could not do with perspective. Stalker and Parker admit they left perspective out on purpose:${SP('Had we industriously contriv’d prospective, or shadow’d them otherwise than they are; we should have wandred from our Design, which is only to imitate the true genuine Indian work', 'Epistle to the Reader')}` },
  'd-pine': { t: 'The gnarled pine', short: 'Gnarled pine',
    see: `A crooked trunk zig-zagging up the panel, its foliage gathered into flat-bottomed pads like small clouds, each fringed underneath with hanging needles. The pads are raised: built up in paste, then gilded.`,
    east: `The pine (${zh('松')} <em>sōng</em>; Japanese <em>matsu</em>) stays green through winter and lives to a great age, so for Chinese scholars it was “the emblem of longevity and tenacity”, and of constancy in friendship${r(16)}. With bamboo and plum it is one of the Three Friends of Winter${r(16)}. Drawing its needles as layered pads is an East Asian convention, and this is the most faithfully Eastern thing on the clock.`,
    london: `Copied, at one or two removes, from a real lacquer or porcelain original. The painter is unlikely to have known that he was wishing the owner a long life. On a clock, and on a retirement present, it is a happy accident.` },
  'd-blossom': { t: 'A blossom as big as the tree', short: 'Giant blossom',
    see: `Beside the pine, a scalloped, shell-like flower with a dark eye, nearly as large as the tree’s whole crown.`,
    east: `Scale is not the point in this kind of picture: a flower can be as big as a house if it balances the panel. It may be a peony or a chrysanthemum seen from the side. In Chinese painting a great flower growing by a rock is a subject in its own right.`,
    london: `Stalker and Parker’s plates are full of such giants; plate 13 in their book is a single “great Sprig” filling a whole sheet${r(1)}.`,
    honest: `We can’t name the species. Neither, probably, could the man who painted it.` },
  'd-rock': { t: 'The scholar’s rock', short: 'Scholar’s rock',
    see: `A tall, twisting, grey-blue mass leaning out from behind the blossom, modelled in relief and coloured in a cool grey rather than gold.`,
    east: `This is a garden rock of the kind Chinese scholars collected and set up like sculpture: <em>gōngshí</em> (${zh('供石')}), the finest being water-worn limestone from Lake Tai, <em>Tàihú shí</em> (${zh('太湖石')}). Connoisseurs since the Tang dynasty have judged them by four qualities: thinness, openness, perforations and wrinkling${r(16)}.`,
    london: `To a Londoner it was simply one of the “Rocks” that Indian work always had. Stalker and Parker list them among the things they copied (“their Buildings, Towers and Steeples, Figures, Rocks, and the like”) and tell the japanner how to raise them:${SP('of Rocks, where in position the first must always surmount and swell beyond that which skulks behind', 'ch. XI')}`,
    honest: `The grey could be a tin or silver powder, or a paint. Only analysis could say. On one japanned clock that has been analysed the conservator found gold leaf, powdered brass and powdered tin${r(3)}.` },
  'd-bough': { t: 'A pine bough in fine line', short: 'Pine bough',
    see: `Below the rock, a second, smaller pine: a bent branch with star-bursts of needles, drawn in thin gold line with no raised work at all.`,
    east: `Needles drawn as little fans or stars is, again, how East Asian painters write “pine”.`,
    london: `Flat line-work next to raised work gave a cheap, effective sense of near and far.` },
  'd-towers': { t: 'Twin pagoda towers', short: 'Pagoda towers',
    see: `Two slim towers side by side, each with tiled, up-curling roofs stacked one above another and a finial on top.`,
    east: `A pagoda (${zh('塔')} <em>tǎ</em>) is a tiered tower with many eaves, usually Buddhist, descended from the Indian stupa that housed relics${r(19)}. In a Chinese picture it marks a temple.`,
    london: `To Stalker and Parker these were just the natives’ “Towers and Steeples”${r(1)}: the nearest English word for a tall thin religious building. The towers on this door stand in the middle of what looks like a house, which no real pagoda does.`,
    extra: `<figure><img src="${IMG}sp-plate1.jpg" alt="Engraved plate of patterns for powder boxes with towers, rocks and birds, from Stalker and Parker's Treatise, 1688" loading="lazy"><figcaption>Plate 1 of Stalker &amp; Parker’s <em>Treatise</em> (1688): towers, rocks and birds for the lids of powder boxes. Getty Research Institute copy via the Internet Archive; public domain.</figcaption></figure>` },
  'd-wall': { t: 'A brick wall', short: 'Brick wall',
    see: `A gable wall with every brick drawn, in red-brown and black line, running up at a slant behind the first roof.`,
    east: `Walls enclose every Chinese garden and courtyard, though they are usually shown plastered and capped with tiles.`,
    london: `The careful brickwork looks like something the painter knew from his own street. The slanting line is as near as he comes to perspective.` },
  'd-tree': { t: 'A round grey tree', short: 'Grey tree',
    see: `A dome of foliage in the same cool grey as the rock, its leaves drawn as overlapping scallops, tucked between the buildings.`,
    east: `No particular species: a tidy garden tree to break up the roofs.`,
    london: `Using a second, cooler metal or colour here and there stops a gold-on-black scene looking flat. Stalker and Parker advise varying the metals in just this way: one part in gold, another in silver, another in copper${r(1)}.` },
  'd-roofs': { t: 'Tiled roofs, tier on tier', short: 'Tiled roofs',
    see: `Sweeping roofs with turned-up corners, hatched with fine black lines for tiles and edged with a scalloped ridge picked out in red.`,
    east: `The curving, wide-eaved tiled roof is the signature of Chinese and Japanese building, on halls, gates and garden pavilions alike.`,
    london: `The hatching is “the tiling of your buildings” that Stalker and Parker tell the japanner to scratch through the gold so the black shows${r(1)}. The buildings are piled up the panel, not set back into it, so the door reads like a map of a garden.` },
  'd-arches': { t: 'A gatehouse with round arches', short: 'Arched gatehouse',
    see: `A two-storey block with a pair of round-headed openings below and lattice panels beside them.`,
    east: `Round moon-gates and arched city gates do exist in China, but paired round arches like these are rare in Chinese pictures.`,
    london: `These look Roman, or like a London arcade. It is one of several places where the painter’s own world shows through.` },
  'd-stupa': { t: 'A little shrine at the edge', short: 'Little shrine',
    see: `Half-hidden at the right edge, a small tiered structure, three bands tall, like a lantern or a miniature pagoda.`,
    east: `Stone lanterns and small pagodas stand in temple courts and gardens in both China and Japan.`,
    london: `Probably there because the composition wanted something at that edge.`,
    honest: `It is only a few millimetres across on the clock and partly cut by the frame. Lantern, shrine or far-off tower: we can’t be sure.` },
  'd-shell': { t: 'The scalloped fan with a blue flower', short: 'Scalloped fan',
    see: `Over the lower roof sits a large ribbed, scalloped half-round, like an open shell or fan, with a grey-blue flower painted on a dark ground at its centre.`,
    east: `It could be a fan-shaped window or an ornamental gable; fan-shaped openings are a known feature of Chinese garden walls.`,
    london: `Our best guess is that the scallop shell, the favourite ornament of English furniture in exactly these years, has crept into a Chinese roof.`,
    honest: `This is a guess. We have found no source that explains this shape.` },
  'd-portico': { t: 'A porch on classical columns', short: 'Columned porch',
    see: `A pitched roof carried on plain shafts whose tops curl into scrolls, with lattice screens and a tiled floor behind.`,
    east: `Chinese timber halls do stand on rows of columns, but the columns carry brackets, not scrolled capitals.`,
    london: `Those scrolls look very like Ionic volutes. The painter has given his Chinese pavilion the same classical order as the clock’s own hood.` },
  'd-lady': { t: 'The standing figure with a fan', short: 'Standing figure',
    see: `A figure in a long grey-blue robe with wide sleeves, hair dressed high with ornaments, the face drawn in fine black line. One hand holds up an oval, ribbed, orange-gold object on a short handle.`,
    east: `We think it is a round fan: the rigid silk fan called <em>tuánshàn</em> (${zh('團扇')}) in China and <em>uchiwa</em> in Japan. In China rigid fans were mostly carried by women and folding fans by men${r(19)}, and a lady with a round fan in a garden is a stock subject of Chinese painting.`,
    london: `The figures were the hardest part and the part buyers looked at first. Stalker and Parker say of theirs: “Perhaps we have helpt them a little in their proportions, where they were lame or defective, and made them more pleasant, yet altogether as Antick”${r(1)}.`,
    honest: `The ribs on the object would also suit a paper lantern on a stick. Fan is our reading; lantern is possible.` },
  'd-seated': { t: 'The seated figure', short: 'Seated figure',
    see: `A second figure sits on the terrace beside a low balustrade, robe patterned in brown and gold, one arm stretched towards the flowers, hair pinned up.`,
    east: `People at ease in a garden pavilion, watching, talking or waiting, fill Chinese lacquer screens and export porcelain.`,
    london: `Stalker and Parker explain how such a figure is built: the robe raised in paste, the nearest folds highest, then:${SP('with a little Gum-water, Vermilion, and a Pencil, trace out the lines for the face, hands, or foldage of the garments', 'ch. XI')}<p>A “pencil” in 1688 is a fine brush.</p>` },
  'd-fence': { t: 'A balustrade and its post', short: 'Balustrade',
    see: `A low fence panel filled with cloud-like scrolls, ending in a stout ringed post.`,
    east: `Low balustrades edge the terraces of Chinese halls. The rings on the post suggest bamboo.`,
    london: `It gives the seated figure something to sit beside, and gave the gilder a broad shape to fill with pattern.` },
  'd-rockflowers': { t: 'A pale rock in bloom', short: 'Flowering rock',
    see: `At the right edge, a pale, knobbly mass with leaves and flowers springing from it, worked in a lighter metal than the gold around it.`,
    east: `A pierced rock with flowers growing through it is one of the standard corners of a Chinese garden picture${r(16)}.`,
    london: `Stalker and Parker thought the brightest silver too “glaring a metal for black Japan”, and suggest “powder-Tin, or dirtie silver” for such passages${r(1)}.` },
  'd-ground': { t: 'Dotted ground and little plants', short: 'Dotted ground',
    see: `The garden floor is suggested by trails of gold dots, with small three-leaved plants set here and there, and a wavy line that may be the bank of a pond.`,
    east: `The dots imitate the look of true Japanese <em>maki-e</em>, “sprinkled picture”, where gold powder is scattered into wet lacquer${r(15)}.`,
    london: `The English called scattered metal “Speckles”, and Stalker and Parker have a chapter on laying them “on the Drawing part of Japan-work, as Rocks, Garments, Flowers”${r(1)}.` },
  'd-peony': { t: 'Peonies', short: 'Peonies',
    see: `Three full, many-petalled flowers in vermilion with gold leaves: the only strong red on the door, placed low where it catches the eye.`,
    east: `The tree peony (${zh('牡丹')} <em>mǔdān</em>; Japanese <em>botan</em>) is China’s “king of flowers”, standing for honour, wealth and rank, and also for love and feminine beauty${r(18)}.`,
    london: `To the japanner: a showy flower that justified opening the pot of vermilion. Stalker and Parker’s recipe for red japan starts from the same pigment${r(1)}.` },
  'd-reeds': { t: 'Reeds at the water’s edge', short: 'Reeds',
    see: `Long, arching blades in thin gold line rising from the bottom of the panel, crossing in front of the duck.`,
    east: `They tell you the bottom of the picture is water. Japanese lacquer is especially fond of reeds and autumn grasses; the Japanese writing box shown further down this page is covered in them${r(12)}.`,
    london: `Quick, elegant and cheap to do: a single stroke each.` },
  'd-duck': { t: 'The duck', short: 'Duck',
    see: `A small duck among the reeds, body in grey with gold, a dab of red on the head.`,
    east: `The famous duck of Chinese art is the mandarin duck, <em>yuānyāng</em> (${zh('鴛鴦')}). They were believed to pair for life, so a pair means a faithful, happy marriage${r(17, 21)}. They are almost always shown as a couple.`,
    london: `Ours is alone. So it is probably just a duck, borrowed from the corner of some imported lacquer or porcelain picture without its partner or its meaning.`,
    honest: `This part of the door is only in the whole-clock photograph, so we can’t rule out a second duck hidden in the reeds.` },
  'd-rules': { t: 'Three gold frames', short: 'Gold rules',
    see: `Three nested gilt lines run right round the door, stepping in towards the picture, with plain black between them.`,
    east: `Panels on imported lacquer cabinets and screens are often bordered with gold lines.`,
    london: `They turn a door into a framed picture. This site borrows them: every black panel you see here has the same double gold rule.` },
  'd-tassel': { t: 'Not decoration: the key', short: 'The key tassel',
    see: `A gold silk tassel hangs from the door key.`,
    east: `No symbolism.`,
    london: `The lock is original equipment for a trunk door: it kept fingers away from the weights and pendulum. The tassel is modern, and rather suits it. In the painting animation below it has been lifted out of the way.` },
  /* ── border ── */
  'b-sprays': { t: 'Long leaf sprays', short: 'Leaf sprays',
    see: `At the top of each upright, sprays of long pointed leaves hang down, three or four to a bunch.`,
    east: `They resemble bamboo leaves, which hang in just such bunches. Bamboo is one of the Three Friends of Winter with pine and plum${r(16)}.`,
    london: `Border work was done freehand, fast, by someone who had painted the same spray a thousand times.` },
  'b-ground': { t: 'A grainy ground', short: 'Grainy ground',
    see: `In this raking view the black between the flowers is not glassy but finely pitted and grainy.`,
    east: `True lacquer cures to a very hard, smooth skin${r(14)}.`,
    london: `English japan is a stack of spirit-varnish coats over a chalk ground, softer than the real thing, and it ages. A grainy or crazed look on old japan can come from age, from the oak grain telegraphing through, or from later revarnishing.`,
    honest: `We can’t tell which from a photograph, and we are not claiming anything about this clock’s condition.` },
  'b-flowers': { t: 'A trail of small flowers', short: 'Small flowers',
    see: `Open, flat-faced flowers with four or five broad petals, joined by stalks and leaves, climbing the border.`,
    east: `Flowering stems in a border are common on Chinese export wares, but these particular flowers look more like an English hedgerow: pansies, perhaps, or dog-roses.`,
    london: `The border is where a japanner was most himself. Stalker and Parker’s plates include long strips of exactly this kind “for frames”${r(1)}.` },
  'b-bloom': { t: 'One large bloom', short: 'Large bloom',
    see: `Lower down, a single much larger flower with frilled petals, drawn with dark lines over the gold.`,
    east: `Perhaps a peony seen from above (see the peonies on the door).`,
    london: `A big flower every so often gives the trail a rhythm.` },
  'b-bird': { t: 'A bird in the border', short: 'Border bird',
    see: `A long-beaked bird with raised wings and a fan of tail feathers, diving head-down through the leaves.`,
    east: `Bird-and-flower painting (${zh('花鳥畫')} <em>huāniǎo huà</em>) is one of the great branches of Chinese painting, and birds among flowering stems fill the borders of export lacquer.`,
    london: `Seen straight on, at the clock, this is easy to miss: it looks like a twist of leaves. It is the same diving pose as the big bird on the side of the trunk.` },
  'b-insect': { t: 'An insect', short: 'Insect',
    see: `Just below the bird, a small winged shape with a thin body: a dragonfly or some such.`,
    east: `Insects among plants are a classic small subject of Chinese painting.`,
    london: `Stalker and Parker scatter flies, moths and dragonflies all over their plates as space-fillers. See the crane plate below.`,
    extra: `<figure><img src="${IMG}sp-plate11.jpg" alt="Engraved plate of a large crane with smaller birds and insects, from Stalker and Parker's Treatise, 1688" loading="lazy"><figcaption>Plate 11 of Stalker &amp; Parker’s <em>Treatise</em> (1688): a crane, with flies to fill the gaps. Getty Research Institute copy via the Internet Archive; public domain.</figcaption></figure>` },
  /* ── base ── */
  'ba-tree': { t: 'A great spreading tree', short: 'Spreading tree',
    see: `A thick leaning trunk with a broad, heavy crown, built up in relief with a pebbly surface, filling the upper left of the panel.`,
    east: `It stands where the pine stands on the door, but it is drawn quite differently: a mass of foliage, not layered pads.`,
    london: `It looks more like an English oak than a Chinese pine. With the windmill and the animal, the whole base reads as a European country scene in japanner’s dress.` },
  'ba-mill': { t: 'The windmill', short: 'Windmill',
    see: `On the skyline at the top right: four lattice sails on a small body. Unmistakably a windmill.`,
    east: `The upright, four-sailed windmill is a machine of north-western Europe, where it appeared in the twelfth century${r(19)}. It has no place in a Chinese garden.`,
    london: `And that is the charm of it. English japanners were imitating pictures they did not fully understand, of countries they lumped together as “the Indies”. Stalker and Parker say outright that “all work of this kind was by a general name called Indian”${r(1)}. When the pattern ran out, the painter drew what he knew. The Dutch, who carried most of the lacquer to Europe${r(2)}, would have felt quite at home.`,
    honest: `We don’t know why a windmill. It may simply be the painter’s fancy; it may be a later repainting of a damaged panel. Either way it is a European intrusion.` },
  'ba-hills': { t: 'Low buildings on a hill', short: 'Hillside buildings',
    see: `Between the tree and the mill, a ridge with a couple of low, long roofs.`,
    east: `Nothing identifiably Eastern.`,
    london: `Barns or cottages, by the look of them.`,
    honest: `The photograph is too soft here to say more.` },
  'ba-man': { t: 'A figure with a staff', short: 'Figure with staff',
    see: `A small standing figure at the lower left in a belted coat with full skirts, one arm out, holding a long pole that crosses the gate.`,
    east: `Herdsmen and travellers with staffs do appear in Chinese landscapes.`,
    london: `This one’s clothes look more like a countryman’s coat than a robe. With the gate and the animal he makes a shepherd or goatherd.`,
    honest: `At this size and sharpness we are guessing at the costume.` },
  'ba-gate': { t: 'A gate or fence', short: 'Field gate',
    see: `Rails and a diagonal brace, set between the figure and the animal.`,
    east: `Garden fences on lacquer are usually lattice or bamboo.`,
    london: `This has the diagonal brace of an ordinary field gate.` },
  'ba-birds': { t: 'Two birds', short: 'Two birds',
    see: `One bird swooping with wings spread, another smaller one near the tree.`,
    east: `As on the door, birds give the black “sky” some life.`,
    london: `They tie the base to the rest of the case, which has birds on every face.` },
  'ba-goat': { t: 'A goat, or a deer', short: 'Goat or deer',
    see: `A long-legged animal with horns curving back over its neck, striding in from the right. The body is in a redder metal than the rest.`,
    east: `If it is a deer: in China the deer (${zh('鹿')} <em>lù</em>) is a creature of good fortune. If a goat or ram: (${zh('羊')} <em>yáng</em>) is also a well-omened animal.`,
    london: `We lean towards goat, because of the backward-curving horns and the herdsman. Stalker and Parker suggest “bright red copper” powder for variety${r(1)}, which may be what gives it its colour.`,
    honest: `Goat or deer: honestly not sure. We have not found a published source for the Chinese readings in this entry that we could check, so treat them as common knowledge, not as a cited fact.` },
  'ba-plinth': { t: 'Flowers on the moulding', short: 'Moulding flowers',
    see: `The sloping moulding between trunk and base carries a horizontal spray of flowers and leaves, with a leaf spray folded round each corner.`,
    east: `—`,
    london: `Mouldings were japanned like everything else. The bases of clocks take the most knocks: the V&amp;A notes of one of its japanned clocks, “surface considerably damaged especially on the base”${r(4)}.` },
  /* ── side ── */
  's-bird': { t: 'The diving bird', short: 'Diving bird',
    see: `A big bird plunging head-first down the panel, wings swept up behind, tail feathers streaming to the top of the frame. It is drawn flat, in pale gold, with hundreds of fine feather-strokes.`,
    east: `This is the nearest the clock comes to the <em>fenghuang</em> (${zh('鳳凰')}), the Chinese “king of birds”, known in Japan as the <em>hō-ō</em>. It appears only in times of peace and good government; paired with a dragon it stands for the empress; in both China and Japan it is tied to the imperial house${r(17)}.`,
    london: `In the English trade it became the “ho-ho bird”${r(20)}, and it turned up on everything from clock cases to mirror frames. Here it swoops on a bed of chrysanthemums.`,
    honest: `A long-tailed pheasant would look much the same. The painter is unlikely to have distinguished them.` },
  's-chrys': { t: 'Chrysanthemums', short: 'Chrysanthemums',
    see: `Large daisy-like flowers with many narrow petals round a centre, on tall leafy stems.`,
    east: `The chrysanthemum (${zh('菊')} <em>jú</em>; Japanese <em>kiku</em>) is the flower of autumn and of the ninth month. Chrysanthemum wine was drunk on the ninth day of the ninth month to lengthen life, so the flower means longevity; it is one of the “Four Gentlemen” of Chinese painting. In Japan it is the imperial crest, and the monarchy is called the Chrysanthemum Throne${r(18)}.`,
    london: `So: a bird of good omen above the flower of long life. In London, a pretty panel for the side nobody looks at.` },
  's-roses': { t: 'A cluster of small round flowers', short: 'Small round flowers',
    see: `Lower down, five or six small, tightly whorled flowers, like little roses, in a bunch.`,
    east: `Hard to match to an Eastern flower.`,
    london: `They look like English roses, or the painter’s all-purpose “small round flower”.` },
  's-grass': { t: 'Grasses', short: 'Grasses',
    see: `At the foot of the panel, long blades fan out with finer hair-like strokes between them.`,
    east: `Autumn grasses with chrysanthemums are one of the best-loved subjects of Japanese lacquer${r(12)}.`,
    london: `The combination on this side panel is, by accident or design, the most Japanese-looking passage on the whole case.` },
  's-line': { t: 'A single gold line', short: 'Gold line',
    see: `One plain gilt line frames the side panel, where the door has three.`,
    east: `—`,
    london: `Less work on the side: a fair reflection of where the money was spent.` },
  's-plinth': { t: 'A chrysanthemum and corner leaves', short: 'Moulding flower',
    see: `On the moulding, one many-petalled flower head between corner sprays of broad feathery leaves.`,
    east: `The flower repeats the chrysanthemums above.`,
    london: `The corner leaves are close to the acanthus of ordinary English ornament.` },
  's-posy': { t: 'A posy on the base', short: 'Base posy',
    see: `The side of the base has a single loose bunch of leaves and a flower or two inside its gold line.`,
    east: `—`,
    london: `A quiet finish. Note that the front of the base, by contrast, has a whole landscape.` },
};

/* ───────────────────────── how it was made ───────────────────────── */
const STEPS = [
  { k: 'oak', n: 'i', t: 'A plain case', sub: 'the joiner’s work', tag: 'Bare wood',
    body: `<p>The clock case arrives from the case-maker as bare joinery. The inside of this trunk door shows its timber: it looks like oak. Other japanned cases were built in cheaper softwood (“deal”)${r(4, 7)}, and one analysed in America was oak and pine together${r(6)}.</p><p>Oak’s open grain is a nuisance to a japanner. Stalker and Parker’s black japan chapter starts with <q>wood, close-grained, and well wrought off</q>, and gives a whole chapter to preparing <q>ordinary, rough-grain’d woods, as Deal, Oak, &amp;c.</q>${r(1)}</p>` },
  { k: 'white', n: 'ii', t: 'Size and whiting', sub: 'a chalk skin to hide the grain', tag: 'Whiting ground',
    body: `${SP('Lay your work once over with this mixture of Whiting and Size, and so often repeat it, until you have hid all the pores, crevises, and grain of your wood', 'ch. XII')}<p>Whiting is ground chalk; size is thin animal glue. When dry it was smoothed with a wet rag (“Water-plaining”) and rubbed down with Dutch rushes, the horsetail plant, which is naturally gritty${r(1)}. A conservation scientist who sampled a London japanned clock found just this: <q>a thick gesso layer composed of calcium carbonate (chalk) in a protein medium</q>${r(3)}.</p>` },
  { k: 'black', n: 'iii', t: 'Black, coat upon coat', sub: 'lampblack in seed-lac varnish, then tripoli', tag: 'Black varnish',
    body: `${SP('pour some of the thickest Seed-Lacc-varnish into a Gallipot, adding to it as much Lamblack as will at the first wash blacken and discolour the work', 'ch. V')}<p>Seed-lac is the raw resin of the lac insect, dissolved in spirit of wine; lampblack is soot. Their recipe calls for three coats, then three more, then six, then twelve of the finest: twenty-four in all, each left to dry${r(1)}. After some days it is polished with tripoli (a soft abrasive earth) and water until it will</p>${SP('glissen and reflect your face like a Mirror or Looking-glass', 'ch. II')}<p class="honest">Workshops did not all follow the book. On the analysed clock the varnish resin came from a tree, not from the lac insect${r(3)}. We don’t know which was used on this one.</p>` },
  { k: 'trace', n: 'iv', t: 'The design traced on', sub: 'chalk on the back of a pattern', tag: 'Tracing',
    body: `${SP('with whiting rub all over the back-side of your Print or Draught … Then lay the Print on the Table or Box, with the whited side next to it', 'ch. XIV')}<p>The lines are gone over with <q>a needle or piece of iron-wyer round and smooth at the point … which we call a Tracing-pencil</q>, leaving a white ghost of the design on the black. That is then fixed by going over it with a fine brush in vermilion and gum-water${r(1)}.</p><p>The pattern might come from a book like theirs, from a workshop’s own drawings, or from a real piece of lacquer.</p>` },
  { k: 'paste', n: 'v', t: 'Raised work', sub: 'chalk, bole and gum, dropped on from a stick', tag: 'Raised work',
    body: `${SP('an ounce of Whiting, and a quarter of an ounce of the finest and best Bole-Armoniack; break them on your Grinding-stone with the Gum-water, until they are made as fine as butter', 'ch. XI')}<p>Bole is a fine red clay, which is why the paste is pinkish. It is dropped from a pointed stick <q>on the Rock, Tree, Flower, or House which you purpose to raise</q>, a little at a time, highest where the thing is nearest the eye${r(1)}. On this door the pine pads, the roofs, the rock and the figures stand proud of the surface.</p><p class="honest">Recipes varied here too: the analysed clock’s raised work was chalk bound in drying oil, not gum${r(3)}.</p>` },
  { k: 'gold', n: 'vi', t: 'Gold size and metal dust', sub: 'sticky red size, then “gold” rubbed on with a finger', tag: 'Gilding',
    body: `<p>Gold size is a boiled oil-and-resin varnish, coloured with vermilion so the japanner can see where it has gone. It is painted <q>all over that part, and that part only, which you resolve shall be guilded</q>, left until it is <q>glutinous and clammy</q>, and then:</p>${SP('take a piece of soft, washt leather … wrapt about your forefinger, dip it into your gold-dust, and rub where the gold-size is laid, for it will stick on the size, and no where else', 'ch. VII')}<p>The “gold” was usually not gold. <q>Brass-dust, which is commonly amongst the Artists called Gold-dust</q>, came from Germany, alongside powdered copper, tin and silver. As Stalker and Parker cheerfully put it, <q>although they deceive the eye, they neither pick or endanger the purse</q>${r(1)}. The analysed clock had all three: gold leaf, powdered brass and powdered tin, on a size coloured with vermilion${r(3)}.</p>` },
  { k: 'colour', n: 'vii', t: 'Setting off', sub: 'black line, vermilion, a little colour', tag: 'Setting off',
    body: `<p>Now the detail: faces, hands, roof tiles, the veins of leaves, the folds of robes. Some is drawn on in black; some is scratched through the fresh metal so the black ground shows.</p>${SP('to make the black and shining veins of your leaves, the tiling of your buildings, and foldage of garments, appear through your gold and metals, as some of the Indian work does, exercise your Tracing-pencil', 'ch. XV')}<p>The peonies and the ridge tiles get vermilion; the rock, the round tree and the standing figure’s robe a cool grey.</p>` },
  { k: 'varnish', n: 'viii', t: 'Securing varnish', sub: 'clear coats, and a last polish', tag: 'Securing varnish',
    body: `<p>Brass powder tarnishes, so the whole surface is sealed under clear varnish, <q>both draught and ground</q>, five or six times, warmed gently between coats${r(1)}. Then a last, careful polish, easing off wherever it comes near the gold:</p>${SP('the fruits of your industry will be a dazling lustre, and an incomparable gloss', 'ch. III')}<p>That clear varnish is also what yellows and crazes with age, and what later restorers most often renewed.</p>` },
];
// animation stages: [key, seconds, index of STEPS]
const STAGES = [['oak', 2.4, 0], ['white', 4.2, 1], ['black', 7.6, 2], ['polish', 2.6, 2], ['trace', 4.6, 3], ['paste', 5.6, 4], ['gold', 13.5, 5], ['colour', 6.5, 6], ['varnish', 4.6, 7]];
const TOTAL = STAGES.reduce((a, s) => a + s[1], 0);
const STAGE_T0 = []; { let a = 0; for (const s of STAGES) { STAGE_T0.push(a); a += s[1]; } }

// motif boxes on the door, in % of door.jpg (x0,y0,x1,y1); painted in this order.
const PW = 512, PH = 1904;
const pu = (x) => (x * 6.71 - 84) / PW, pv = (y) => (y * 20.59 - 94) / PH;
const INNER = [pu(20.5), pv(7.7), pu(79.8), pv(95.4)];
const PM = [
  ['frame', null],
  ['birds', [22, 8, 79, 11]], ['pine', [27, 10.5, 56, 21.8]], ['blossom', [54, 13.5, 70, 19.6]], ['rock', [63, 17.5, 80, 25.4]], ['bough', [55, 24.5, 80, 31]],
  ['towers', [21, 20.5, 43, 30]], ['wall', [21, 28, 53, 34.6]], ['tree', [50, 31.2, 65, 35.4]], ['roofs', [21, 34.6, 80, 41]], ['court', [21, 41, 80, 47.4]],
  ['shell', [21, 46.6, 80, 53.4]], ['porch', [21, 52.6, 80, 60.2]], ['lady', [21, 58.6, 37.5, 70.6]], ['seated', [37.5, 58.4, 67, 66]], ['rockflowers', [66, 58, 80, 69.4]],
  ['ground', [21, 66, 80, 77]], ['peonies', [21, 76, 80, 85]], ['reeds', [21, 83.6, 80, 95.4]],
].map(([name, b]) => ({ name, box: b && [pu(b[0]), pv(b[1]), pu(b[2]), pv(b[3])] }));
const BH = 46 / PH; // brush-stroke height, in v
{ // time slots
  let tot = 0;
  for (const m of PM) {
    if (!m.box) { m.nb = 1; m.wgt = 2.2; } else { m.nb = Math.max(1, Math.ceil((m.box[3] - m.box[1]) / BH)); m.wgt = m.nb * (0.45 + (m.box[2] - m.box[0])); }
    tot += m.wgt;
  }
  let a = 0;
  PM.forEach((m, i) => { m.q0 = Math.round(a / tot * 255); a += m.wgt; m.q1 = i === PM.length - 1 ? 255 : Math.round(a / tot * 255); m.t0 = m.q0 / 255; m.dur = (m.q1 - m.q0) / 255; });
}
function frameS(u, v) { // perimeter parameter for the gold rules
  if (v < INNER[1]) return 0.1 * u;
  if (u > INNER[2]) return 0.1 + 0.4 * v;
  if (v > INNER[3]) return 0.5 + 0.1 * (1 - u);
  return 0.6 + 0.4 * (1 - v);
}
function frameTip(s) {
  if (s < 0.1) return [s / 0.1, 0.018];
  if (s < 0.5) return [0.945, (s - 0.1) / 0.4];
  if (s < 0.6) return [1 - (s - 0.5) / 0.1, 0.991];
  return [0.055, 1 - (s - 0.6) / 0.4];
}
function zigTip(p, nb, box) { // where the brush is at progress p of a boustrophedon sweep
  const s = Math.min(0.9999, Math.max(0, p)) * nb, b = Math.floor(s); let f = s - b; if (b % 2) f = 1 - f;
  return [box[0] + f * (box[2] - box[0]), box[1] + (b + 0.5) * (box[3] - box[1]) / nb];
}
function motifTip(p) {
  let m = PM[PM.length - 1];
  for (const q of PM) if (p < q.t0 + q.dur) { m = q; break; }
  const s = Math.min(1, Math.max(0, (p - m.t0) / (m.dur || 1)));
  return m.box ? zigTip(s, m.nb, m.box) : frameTip(s);
}

/* ───────────────────────── WebGL painter ───────────────────────── */
const VS = `attribute vec2 p;varying vec2 vUv;void main(){vUv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FS = `precision highp float;
varying vec2 vUv;
uniform sampler2D uPhoto,uA,uB,uC;
uniform float uWhite,uBlack,uPolish,uTrace,uPaste,uGold,uCol,uVar,uTime,uCy,uHv,uSplit,uTipOn;
uniform vec2 uTip;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p*=2.03;a*=.5;}return s;}
float zig(vec2 uv,float nb){float b=min(floor(uv.y*nb),nb-1.);float f=uv.x;if(mod(b,2.)>.5)f=1.-f;float yy=fract(uv.y*nb)-.5;return (b+f+yy*yy*.22)/nb;}
vec3 door(vec2 uv){
  vec2 q=vec2(uv.x,uv.y*3.72);
  float g=fbm(vec2(q.x*34.+fbm(q*2.6)*3.,q.y*2.1));
  float ray=smoothstep(.70,.92,noise(vec2(q.x*8.,q.y*52.)))*.09;
  vec3 col=mix(vec3(.36,.24,.13),vec3(.62,.46,.27),g)+ray;
  col*=.86+.14*smoothstep(0.,.05,uv.x)*smoothstep(0.,.05,1.-uv.x);
  float streak=noise(vec2(q.x*5.,q.y*230.));
  float tw=zig(uv,9.)+(streak-.5)*.012;
  float dw=uWhite*1.04-tw;float aw=smoothstep(0.,.012,dw);
  vec3 white=vec3(.93,.90,.82)*(.92+.08*streak);
  col=mix(col,white,aw*.97);
  col-=aw*(1.-smoothstep(0.,.07,dw))*.10;
  for(int k=0;k<3;k++){
    float fk=float(k);
    vec2 u2=uv;if(k==1)u2.x=1.-u2.x;
    float tk=zig(u2,7.)+(streak-.5)*.02;
    float d=(uBlack-fk)*1.05-tk;
    float a=smoothstep(0.,.012,d);
    float wet=a*(1.-smoothstep(0.,.11,d));
    vec3 bc=mix(vec3(.11,.085,.06),vec3(.03,.027,.025),fk*.5);
    col=mix(col,bc,a*(k==0?.82:(k==1?.94:1.)));
    col+=wet*vec3(.13,.115,.10)*(.4+.6*streak);
  }
  vec3 lac=vec3(.030,.027,.025)+vec3(.05,.045,.04)*pow(1.-uv.x,2.5)*(.6+.4*sin(uv.y*9.));
  float sweep=uv.x*.35+uv.y*.65;
  float hb=1.-smoothstep(0.,.10,abs(sweep-(uPolish*1.3-.15)));
  col=mix(col,lac,uPolish)+hb*step(.001,uPolish)*step(uPolish,.999)*vec3(.30,.28,.24);
  vec4 A=texture2D(uA,uv);vec4 B=texture2D(uB,uv);vec4 C=texture2D(uC,uv);vec3 ph=texture2D(uPhoto,uv).rgb;
  float T=A.g+A.b*B.r;float gold=B.g,raised=B.b,ink=C.r,edge=C.g;
  float at=edge*smoothstep(0.,.004,uTrace-T)*(1.-uVar);
  col=mix(col,vec3(.86,.80,.68),at*.62);
  float ap=raised*smoothstep(0.,.004,uPaste-T);
  vec3 paste=vec3(.72,.52,.40)*(.86+.28*noise(q*110.));
  paste+=(B.b-texture2D(uB,uv+vec2(.004,.0012)).b)*.5;
  col=mix(col,paste,ap);
  float dg=uGold-T;
  float size=gold*smoothstep(-.030,-.027,dg)*(1.-smoothstep(-.002,.001,dg));
  col=mix(col,vec3(.46,.13,.06),size*.92);
  float ag=smoothstep(0.,.003,dg)*gold;
  col=mix(col,ph*1.05,ag);
  float front=smoothstep(0.,.002,dg)*(1.-smoothstep(.002,.035,dg));
  float tw2=hash(floor(uv*vec2(256.,952.))+floor(uTime*14.));
  col+=gold*front*vec3(1.,.90,.58)*(.35+.9*tw2*tw2);
  float settled=smoothstep(.035,.2,dg)*gold*step(uGold,.999);
  col+=settled*vec3(1.,.92,.65)*step(.9965,hash(floor(uv*vec2(512.,1904.))+floor(uTime*5.)))*.9;
  float ac=smoothstep(0.,.004,uCol-T)*max(ink,gold);
  col=mix(col,ph,ac);
  float dv=uVar*1.32-(uv.y*.86+uv.x*.14);
  float av=smoothstep(0.,.07,dv);
  col=mix(col,ph,av);
  col+=vec3(1.,.96,.82)*.20*smoothstep(0.,.03,dv)*(1.-smoothstep(.03,.22,dv))*step(.001,uVar);
  return col;
}
void main(){
  vec3 japan=vec3(.059,.051,.039);
  float gap=.012;
  if(vUv.x<uSplit){
    vec2 uv=vec2(vUv.x/uSplit,vUv.y);
    vec3 c=door(uv);
    float inside=step(uCy-uHv*.5,uv.y)*step(uv.y,uCy+uHv*.5);
    c*=mix(.55,1.,inside);
    float fy=min(abs(uv.y-(uCy-uHv*.5)),abs(uv.y-(uCy+uHv*.5)));
    float fx=min(uv.x,1.-uv.x);
    float fr=max((1.-smoothstep(.0012,.0026,fy))*inside*0.+ (1.-smoothstep(.0012,.0026,fy))*step(uCy-uHv*.5-.003,uv.y)*step(uv.y,uCy+uHv*.5+.003),(1.-smoothstep(.012,.022,fx))*inside);
    c=mix(c,vec3(1.,.85,.42),fr*.9);
    vec2 dd=(uv-uTip)*vec2(512.,1904.);
    c+=uTipOn*vec3(1.,.9,.55)*(1.-smoothstep(8.,26.,length(dd)));
    gl_FragColor=vec4(c,1.);
  } else if(vUv.x<uSplit+gap){
    gl_FragColor=vec4(japan,1.);
  } else {
    vec2 uv=vec2((vUv.x-uSplit-gap)/(1.-uSplit-gap),uCy-uHv*.5+vUv.y*uHv);
    vec3 c=door(uv);
    vec2 dd=(uv-uTip)*vec2(512.,1904.);
    c+=uTipOn*vec3(1.,.84,.5)*.13*exp(-dot(dd,dd)/5200.);
    float vg=smoothstep(0.,.06,vUv.y)*smoothstep(0.,.06,1.-vUv.y);
    c*=.86+.14*vg;
    gl_FragColor=vec4(c,1.);
  }
}`;

function boxBlur(src, w, h, R) {
  const tmp = new Float32Array(w * h), out = new Float32Array(w * h), n = 2 * R + 1;
  for (let y = 0; y < h; y++) {
    let s = 0; const o = y * w;
    for (let x = -R; x <= R; x++) s += src[o + Math.min(w - 1, Math.max(0, x))];
    for (let x = 0; x < w; x++) { tmp[o + x] = s / n; s += src[o + Math.min(w - 1, x + R + 1)] - src[o + Math.max(0, x - R)]; }
  }
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let y = -R; y <= R; y++) s += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
    for (let y = 0; y < h; y++) { out[y * w + x] = s / n; s += tmp[Math.min(h - 1, y + R + 1) * w + x] - tmp[Math.max(0, y - R) * w + x]; }
  }
  return out;
}
const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Work out, from the photograph itself, where the gold, the raised work and the other colours are, and when each pixel gets painted.
function analyse(img) {
  const w = PW, h = PH, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0, w, h);
  const d = cx.getImageData(0, 0, w, h).data, N = w * h;
  const lum = new Float32Array(N);
  for (let i = 0; i < N; i++) lum[i] = (0.3 * d[i * 4] + 0.59 * d[i * 4 + 1] + 0.11 * d[i * 4 + 2]) / 255;
  const bg1 = boxBlur(lum, w, h, 28), mn = new Float32Array(N);
  for (let i = 0; i < N; i++) mn[i] = Math.min(lum[i], bg1[i]);
  const bg = boxBlur(mn, w, h, 28);
  const ink = new Float32Array(N), gold = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const R = d[i * 4] / 255, G = d[i * 4 + 1] / 255, B = d[i * 4 + 2] / 255, mx = Math.max(R, G, B);
    const k = sst(0.035, 0.13, lum[i] - bg[i]); ink[i] = k;
    const warm = (R - B) / Math.max(mx, 0.05), red = (R - G) / Math.max(R, 0.05);
    gold[i] = k * sst(0.05, 0.2, warm) * (1 - sst(0.34, 0.46, red));
  }
  const ink3 = boxBlur(ink, w, h, 3), ink2 = boxBlur(ink, w, h, 1);
  const A = new Uint8Array(N * 4), Bt = new Uint8Array(N * 4), C = new Uint8Array(N * 4);
  const nm = PM.length;
  for (let y = 0; y < h; y++) {
    const v = (y + 0.5) / h;
    for (let x = 0; x < w; x++) {
      const u = (x + 0.5) / w, i = y * w + x;
      let mi = 0, s;
      if (u > INNER[0] && u < INNER[2] && v > INNER[1] && v < INNER[3]) {
        let best = 1e9;
        for (let m = 1; m < nm; m++) {
          const b = PM[m].box, dx = Math.max(b[0] - u, 0, u - b[2]) * w, dy = Math.max(b[1] - v, 0, v - b[3]) * h, dd = dx * dx + dy * dy;
          if (dd < best) { best = dd; mi = m; if (dd === 0) break; }
        }
        const m = PM[mi], b = m.box, nb = m.nb, bandH = (b[3] - b[1]) / nb;
        const by = Math.min(nb - 1, Math.max(0, Math.floor((v - b[1]) / bandH)));
        let f = Math.min(1, Math.max(0, (u - b[0]) / (b[2] - b[0]))); if (by % 2) f = 1 - f;
        const yy = Math.min(1, Math.max(0, (v - b[1]) / bandH - by)) - 0.5;
        f = f * 0.9 + yy * yy * 0.4 + 0.012 * Math.sin(y * 1.7) + 0.01 * Math.sin(y * 0.61 + 2);
        s = Math.min(1, Math.max(0, (by + Math.min(1, Math.max(0, f))) / nb));
      } else s = frameS(u, v);
      const m = PM[mi], o = i * 4;
      A[o] = 0; A[o + 1] = m.q0; A[o + 2] = m.q1 - m.q0; A[o + 3] = 255;
      Bt[o] = Math.round(s * 255); Bt[o + 1] = Math.round(gold[i] * 255); Bt[o + 2] = Math.round(sst(0.5, 0.82, ink3[i]) * 255); Bt[o + 3] = 255;
      C[o] = Math.round(ink2[i] * 255); C[o + 1] = Math.round(Math.min(1, Math.abs(ink[i] - ink3[i]) * 2.4) * (ink3[i] > 0.12 ? 1 : 0) * 255); C[o + 3] = 255;
    }
  }
  return { A, B: Bt, C };
}

function makePainter(root) {
  const box = root.querySelector('.ae-canvasbox'), canvas = box.querySelector('canvas'), brush = box.querySelector('.ae-brush'), tag = box.querySelector('.ae-stagetag');
  const big = box.querySelector('.ae-big'), range = root.querySelector('.ae-ctl input'), bPlay = root.querySelector('[data-a=play]'), bRe = root.querySelector('[data-a=restart]');
  const ticks = [...root.querySelectorAll('.ae-ticks button')], steps = [...root.querySelectorAll('.ae-step')];
  const st = { t: TOTAL, playing: false, ready: false, visible: false, shown: true, cy: 0.2, raf: 0, last: 0, gl: null, u: {}, img: null, split: 0.27, hv: 0.38, snap: true };
  const SPLIT_GAP = 0.012;

  function stageAt(t) { let i = STAGES.length - 1; for (let k = 0; k < STAGES.length; k++) if (t < STAGE_T0[k] + STAGES[k][1]) { i = k; break; } return i; }
  function prog(t) { const p = {}; STAGES.forEach((s, k) => { p[s[0]] = Math.min(1, Math.max(0, (t - STAGE_T0[k]) / s[1])); }); return p; }
  function tipAt(t) {
    const k = stageAt(t), key = STAGES[k][0], p = Math.min(1, Math.max(0, (t - STAGE_T0[k]) / STAGES[k][1]));
    const whole = [0, 0, 1, 1];
    if (t >= TOTAL) return { on: false, pos: [0.5, 0.5], cy: 0.5, kind: 'none' };
    if (key === 'oak') return { on: false, pos: [0.5, 0.1 + 0.25 * p], cy: 0.16 + 0.2 * p, kind: 'none' };
    if (key === 'white') { const q = zigTip(p * 1.04, 9, whole); return { on: true, pos: q, cy: q[1], kind: 'wide' }; }
    if (key === 'black') { const c = Math.min(2, Math.floor(p * 3)), pp = p * 3 - c; const q = zigTip(pp * 1.05, 7, whole); if (c === 1) q[0] = 1 - q[0]; return { on: true, pos: q, cy: q[1], kind: 'wide' }; }
    if (key === 'polish') { const y = p * 1.3 - 0.15; return { on: false, pos: [0.5, y], cy: Math.min(0.85, Math.max(0.15, y)), kind: 'none' }; }
    if (key === 'varnish') { const y = p * 1.32 - 0.05; return { on: false, pos: [0.5, y], cy: Math.min(0.82, Math.max(0.18, y * 0.9)), kind: 'none' }; }
    const q = motifTip(key === 'gold' ? -0.03 + 1.03 * p + 0.012 : p);
    return { on: true, pos: q, cy: q[1], kind: key === 'gold' ? 'pad' : 'fine' };
  }

  function initGL() {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
    if (!gl) return false;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = (unit, name, data, filter, isImg) => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      if (isImg) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, data);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, PW, PH, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(gl.getUniformLocation(pr, name), unit);
    };
    const an = analyse(st.img);
    tex(0, 'uPhoto', st.img, gl.LINEAR, true); tex(1, 'uA', an.A, gl.NEAREST); tex(2, 'uB', an.B, gl.LINEAR); tex(3, 'uC', an.C, gl.LINEAR);
    for (const n of ['uWhite', 'uBlack', 'uPolish', 'uTrace', 'uPaste', 'uGold', 'uCol', 'uVar', 'uTime', 'uCy', 'uHv', 'uSplit', 'uTipOn', 'uTip']) st.u[n] = gl.getUniformLocation(pr, n);
    st.gl = gl; return true;
  }
  function resize() {
    const cssW = canvas.clientWidth, cssH = canvas.clientHeight; if (!cssW) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(cssW * dpr), H = Math.round(cssH * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    // overview strip shows the whole door; close-up shows the full width of the door
    st.split = Math.min(0.3, (cssH * PW / PH) / cssW);
    const cw = cssW * (1 - st.split - SPLIT_GAP); st.hv = (cssH / cw) * (PW / PH);
  }
  function draw() {
    resize();
    const p = prog(st.t), tip = tipAt(st.t), hv = st.hv;
    const target = Math.min(1 - hv / 2, Math.max(hv / 2, tip.cy));
    if (st.snap || !st.playing) st.cy = target; else st.cy += (target - st.cy) * 0.07;
    st.snap = false;
    const k = stageAt(st.t);
    if (st.gl) {
      const gl = st.gl, u = st.u; gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(u.uWhite, p.white); gl.uniform1f(u.uBlack, p.black * 3); gl.uniform1f(u.uPolish, p.polish); gl.uniform1f(u.uTrace, p.trace);
      gl.uniform1f(u.uPaste, p.paste); gl.uniform1f(u.uGold, -0.03 + 1.03 * p.gold); gl.uniform1f(u.uCol, p.colour); gl.uniform1f(u.uVar, p.varnish);
      gl.uniform1f(u.uTime, (st.t * 1.0) % 1000); gl.uniform1f(u.uCy, st.cy); gl.uniform1f(u.uHv, hv); gl.uniform1f(u.uSplit, st.split);
      gl.uniform1f(u.uTipOn, tip.on ? 1 : 0); gl.uniform2f(u.uTip, tip.pos[0], tip.pos[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (st.cx2d) {
      const c = st.cx2d, W = canvas.width, H = canvas.height; c.fillStyle = '#0f0d0a'; c.fillRect(0, 0, W, H);
      const a = Math.min(1, Math.max(0, (st.t - STAGE_T0[4]) / (TOTAL - STAGE_T0[4])));
      c.globalAlpha = a; const sw = W * st.split; c.drawImage(st.img, 0, 0, sw, H);
      c.drawImage(st.img, 0, (st.cy - hv / 2) * PH, PW, hv * PH, sw + W * SPLIT_GAP, 0, W - sw - W * SPLIT_GAP, H); c.globalAlpha = 1;
    }
    // the brush
    const cssW = canvas.clientWidth, cssH = canvas.clientHeight;
    const bx = (st.split + SPLIT_GAP + tip.pos[0] * (1 - st.split - SPLIT_GAP)) * cssW, by = ((tip.pos[1] - (st.cy - hv / 2)) / hv) * cssH;
    const on = tip.on && by > 4 && by < cssH - 2 && st.t > 0.01;
    brush.classList.toggle('on', on); brush.dataset.kind = tip.kind;
    if (on) brush.style.transform = `translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)` + (tip.kind === 'wide' ? ' scale(1.5)' : '');
    // labels
    const si = st.t >= TOTAL ? 7 : STAGES[k][2];
    tag.textContent = st.t >= TOTAL ? 'Finished' : STEPS[si].tag + (STAGES[k][0] === 'polish' ? ' · polishing' : STAGES[k][0] === 'black' ? ` · coat ${Math.min(3, Math.floor(p.black * 3) + 1)} of many` : '');
    ticks.forEach((b, i) => b.classList.toggle('on', i === si));
    if (st.follow) steps.forEach((el, i) => el.classList.toggle('on', i === si));
    if (document.activeElement !== range) range.value = Math.round(st.t / TOTAL * 1000);
    bPlay.textContent = st.playing ? 'Pause' : (st.t >= TOTAL ? 'Play again' : 'Play');
  }
  function loop(now) {
    st.raf = 0;
    if (!st.playing || !st.visible || !st.shown) return;
    const dt = Math.min(0.05, (now - st.last) / 1000 || 0); st.last = now;
    st.t = Math.min(TOTAL, st.t + dt);
    if (st.t >= TOTAL) st.playing = false;
    draw();
    if (st.playing) st.raf = requestAnimationFrame(loop);
  }
  function kick() { if (st.playing && st.visible && st.shown && !st.raf && st.ready) { st.last = performance.now(); st.raf = requestAnimationFrame(loop); } }
  function play(from) {
    if (!st.ready) { st.pending = from === undefined ? true : from; return; }
    if (from !== undefined && from !== true) { st.t = from; st.snap = true; } else if (st.t >= TOTAL) { st.t = 0; st.snap = true; }
    st.playing = true; st.follow = true; big.classList.add('off'); draw(); kick();
  }
  function pause() { st.playing = false; draw(); }
  function seek(t) { st.t = Math.min(TOTAL, Math.max(0, t)); st.snap = true; st.follow = true; big.classList.add('off'); if (st.ready) draw(); }

  big.addEventListener('click', () => play(0));
  bPlay.addEventListener('click', () => (st.playing ? pause() : play()));
  bRe.addEventListener('click', () => play(0));
  range.addEventListener('input', () => { st.playing = false; seek(range.value / 1000 * TOTAL); });
  ticks.forEach((b, i) => b.addEventListener('click', () => { const k = STAGES.findIndex((s) => s[2] === i); play(STAGE_T0[k] + 0.001); }));
  steps.forEach((el, i) => el.querySelector('button').addEventListener('click', () => {
    const k = STAGES.findIndex((s) => s[2] === i);
    steps.forEach((e, j) => e.classList.toggle('on', j === i));
    if (MH.reducedMotion) { seek(STAGE_T0[k] + STAGES[k][1] * 0.999); st.follow = false; } else play(STAGE_T0[k] + 0.001);
  }));
  new ResizeObserver(() => { if (st.ready) { st.snap = true; draw(); } }).observe(canvas);
  MH.whenVisible(box, (v) => { st.visible = v; if (v) kick(); });

  const img = new Image();
  img.onload = () => {
    st.img = img;
    try { if (!initGL()) throw new Error('WebGL is not available'); } catch (e) {
      console.warn('Painting falls back to a simple fade:', e.message); st.gl = null;
      try { st.cx2d = canvas.getContext('2d'); } catch (e2) { st.cx2d = null; }
      if (!st.cx2d) { canvas.style.background = `#0f0d0a url(${IMG}door-paint.jpg) center/contain no-repeat`; }
    }
    st.ready = true; st.snap = true; draw();
    if (st.pending !== undefined) { const f = st.pending; st.pending = undefined; play(f === true ? undefined : f); }
  };
  img.onerror = () => { tag.textContent = 'The photograph could not load'; };
  img.src = IMG + 'door-paint.jpg';
  return { play, pause, seek, setShown(v) { st.shown = v; if (v) kick(); }, get state() { return st; } };
}

/* ───────────────────────── gilt stamps for the bench ───────────────────────── */
const STAMP = {
  pine: `<svg viewBox="0 0 80 80"><g fill="url(#ae-g)" stroke="#fff3c4" stroke-width=".6"><path d="M38 78c2-14-6-20-2-32 3-9 10-10 9-20l3 1c2 11-6 13-8 21-3 11 5 16 3 30z"/><path d="M8 30c2-8 12-11 20-8 6-5 16-4 19 2 5 0 8 3 8 6H8z"/><path d="M34 16c2-7 11-9 17-6 6-4 15-2 17 4 4 0 6 2 6 5H34z"/><path d="M42 46c2-6 9-8 15-6 5-3 12-2 14 3 3 0 5 2 5 4H42z"/><path d="M4 50c2-6 9-8 14-6 5-3 11-2 13 3 3 0 5 2 5 4H4z"/></g><g stroke="url(#ae-g)" stroke-width="1" fill="none"><path d="M12 31v6M20 31v8M28 31v6M36 31v7M46 31v5M40 20v6M50 20v7M60 20v6M48 48v6M58 48v7M68 48v5M10 52v5M20 52v6M30 52v5"/></g></svg>`,
  pagoda: `<svg viewBox="0 0 80 80"><g fill="url(#ae-g)" stroke="#fff3c4" stroke-width=".6"><path d="M40 2l2 8h-4z"/><path d="M22 22c8-2 12-6 18-12 6 6 10 10 18 12l-3 3H25z"/><path d="M29 25h22v10H29z"/><path d="M14 46c10-2 18-6 26-11 8 5 16 9 26 11l-4 4H18z"/><path d="M24 50h32v12H24z"/><path d="M6 74c14-2 24-6 34-12 10 6 20 10 34 12l-4 4H10z"/></g><g fill="#0f0d0a"><path d="M37 27h6v8h-6zM30 53h7v9h-7zM43 53h7v9h-7z"/></g></svg>`,
  crane: `<svg viewBox="0 0 80 80"><g fill="url(#ae-g)" stroke="#fff3c4" stroke-width=".6"><path d="M4 26c10-2 18 2 24 9 4-12 14-22 30-26-8 8-12 16-13 26 6 0 12 2 16 6l15 2-15 3c-4 5-11 8-19 7l-8 20-1-21c-12-3-22-12-29-26z"/></g><g stroke="#0f0d0a" stroke-width="1" fill="none"><path d="M12 30c6 2 11 6 15 11M36 30c3-7 8-12 14-16M40 34c2-5 5-9 9-12"/></g><circle cx="62" cy="41.500" r="1.200" fill="#0f0d0a"/></svg>`,
  peony: `<svg viewBox="0 0 80 80"><g fill="url(#ae-g)" stroke="#fff3c4" stroke-width=".6"><circle cx="40" cy="24" r="13"/><circle cx="24" cy="36" r="13"/><circle cx="56" cy="36" r="13"/><circle cx="30" cy="52" r="13"/><circle cx="50" cy="52" r="13"/><path d="M8 62c8-6 16-6 22 2-8 6-16 5-22-2zM72 62c-8-6-16-6-22 2 8 6 16 5 22-2z"/></g><g fill="#b4472d" stroke="#fff3c4" stroke-width=".5"><circle cx="40" cy="40" r="9"/></g><g stroke="#0f0d0a" stroke-width="1" fill="none"><path d="M40 13c-3 4-3 8 0 12 3-4 3-8 0-12M14 36c4-3 8-3 12 0M66 36c-4-3-8-3-12 0M26 60c1-4 3-7 7-9M54 60c-1-4-3-7-7-9"/></g></svg>`,
};
const GROUNDS = [['Black', '#0f0d0a'], ['Scarlet', '#9c2a1c'], ['Green', '#1f4a36'], ['Blue', '#1c3157'], ['Cream', '#e6dcbb']];

/* ───────────────────────── build ───────────────────────── */
let painter = null;

export async function init(root) {
  const total = Object.keys(M).length;
  root.innerHTML = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="ae-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a87512"/><stop offset=".35" stop-color="#e0ae35"/><stop offset=".5" stop-color="#fff3c4"/><stop offset=".68" stop-color="#e0ae35"/><stop offset="1" stop-color="#b98619"/></linearGradient></defs></svg>
<header class="mast"><div class="wrap">
  <p class="caps">Aesthetic · black japan and gold</p>
  <h1>A garden painted <em>in London</em></h1>
  <p class="lead">Pines, pagodas, a lady with a fan, a diving phoenix: Mai Higgins looks as if she came from the far side of the world. In fact every brushstroke was laid in England, about three hundred years ago, by craftsmen who had never seen China or Japan and were copying, guessing and inventing as they went. The craft was called <em>japanning</em>. Here is what they painted, what it meant where it came from, and how it was done.</p>
  <div class="ae-jump"><a class="btn gold" href="#aesthetic" data-go="ae-mapsec"><span class="gilt">Explore the decoration</span></a><a class="btn gold" href="#aesthetic" data-go="ae-makesec" data-play="1"><span class="gilt">Watch the door being painted</span></a></div>
</div></header>
<div class="rule"></div>

<section class="band dark" id="ae-mapsec"><div class="wrap">
  <p class="caps">The clock as a map</p>
  <h2 class="gilt auto" style="display:inline-block">Every motif, and what it meant</h2>
  <p class="lead" style="color:#e9dcb6">Choose a part of the clock, then touch a gold lozenge. Each one tells you three things: what you are looking at, what it meant in China or Japan, and what a London japanner of about 1715–25 probably thought it meant, which was often no more than “exotic”.</p>
  <div class="ae-map">
    <nav class="ae-nav" aria-label="Parts of the clock">
      <div class="ae-navclock"><img src="${IMG}whole.jpg" alt="The whole clock, front view" width="420" height="1493">
        <button class="ae-zone" data-z="hood" style="left:2%;top:1%;width:94%;height:30%"><span>Hood</span></button>
        <button class="ae-zone" data-z="door" style="left:22%;top:31.5%;width:53%;height:41.5%"><span>Trunk door</span></button>
        <button class="ae-zone" data-z="base" style="left:11%;top:75%;width:70%;height:22%"><span>Base</span></button>
      </div>
      <div class="ae-more">
        <button class="btn sm" data-z="border">Door surround</button>
        <button class="btn sm" data-z="hoodside">Round the side: hood</button>
        <button class="btn sm" data-z="side">Round the side: trunk</button>
      </div>
    </nav>
    <div class="ae-stagewrap">
      <div class="ae-stagehead"><h3 class="ae-ztitle"></h3><span class="ae-count" aria-live="polite"></span></div>
      <div class="ae-stage"></div>
      <p class="ae-cap"></p>
      <div class="ae-list" aria-label="Motifs in this view"></div>
    </div>
  </div>
  <p class="aside" style="color:#bfb089;margin-top:30px;max-width:70ch">A thing worth noticing as you go: the pine, the long-tailed birds and the chrysanthemums are all, in China, wishes for a long life${r(16, 17, 18)}. The painter almost certainly did not know. On a clock, bought to mark a retirement, it is a well-timed accident.</p>
</div></section>

<section class="band"><div class="wrap">
  <div class="ae-two">
    <div>
      <p class="caps">First, the honest label</p>
      <h2>Is it Japanese? Chinese? <em>Neither.</em></h2>
      <p class="lead">It is English, and that makes it more interesting, not less.</p>
      <p>From about 1600, ships of the English and Dutch East India Companies brought lacquer cabinets, screens and boxes to Europe: glossy black, painted in gold, like nothing made at home${r(2)}. The best came from Japan, the most from China. People wanted whole rooms of it and there was never enough. So London craftsmen learned to fake the look with what they had, shellac varnish and brass powder, and the trade was named after the place the best originals came from: <em>japanning</em>${r(2, 15)}.</p>
      <p>The pictures were faked too. A japanner copied imported lacquer and porcelain, and prints of them, and where his pattern ran out he made it up. The result is a place that never existed: Chinese roofs on classical columns, a Japanese pine beside an English brick wall, and on the base of this clock a windmill.</p>
      <details class="drill"><summary><span><span class="lvl one">Simply</span>What the japanners themselves said</span></summary><div>
        <p>The craft’s handbook is John Stalker and George Parker’s <em>A Treatise of Japaning and Varnishing</em>, printed at Oxford in 1688${r(1)}. They are perfectly frank that the work is an imitation:</p>
        ${SP('that Island not being able to furnish these parts with work of this kind, the English and Frenchmen have endeavoured to imitate them; that by these means the Nobility and Gentry might be compleatly furnisht with whole Setts of Japan-work', 'Epistle to the Reader')}
        <p>and they are in no doubt about how splendid the original was:</p>
        ${SP('The glory of one Country, Japan alone, has exceeded in beauty and magnificence all the pride of the Vatican at this time, and the Pantheon heretofore', 'Preface')}
      </div></details>
      <details class="drill"><summary><span><span class="lvl two">A little more</span>“Indian”, “Japan”, “Bantam”: one big muddle</span></summary><div>
        <p>Englishmen of 1700 did not sort Asia into the countries we know. Goods that came on East India Company ships were “India goods”, whatever port they started from. Stalker and Parker use “Japan” and “Indian” for the same thing, and explain another mix-up in passing:</p>
        ${SP('all work of this kind was by a general name called Indian; by use they so far confounded all together, that none but the skilful could rightly distinguish', 'ch. I')}
        <p>“Bantam work” was their name for Chinese incised lacquer, called after a trading port on Java it merely passed through${r(1, 15)}. So a London customer might buy a “Japan” clock case decorated with “Indian” figures copied from a Chinese screen shipped by the Dutch. That is the world this clock comes from.</p>
      </div></details>
      <details class="drill"><summary><span><span class="lvl three">A-level / art history</span>Why historians call it chinoiserie, and why that is not an insult</span></summary><div>
        <p><em>Chinoiserie</em> is the name given later to this whole European habit of dreaming up an imaginary East, in lacquer, porcelain, silver, wallpaper and garden buildings. It tells you very little about China or Japan and a great deal about Europe: what it found beautiful, what it could not make, and what it was prepared to pay for.</p>
        <p>Stalker and Parker give the game away when they describe their own pattern plates. They have, they say, copied the originals faithfully, except where they improved them:</p>
        ${SP('Perhaps we have helpt them a little in their proportions, where they were lame or defective, and made them more pleasant, yet altogether as Antick', 'Epistle to the Reader')}
        <p>“Antick” meant fantastic, grotesque, playful. They also say they left out perspective and shading on purpose, to keep the foreign look. The flatness of the scene on the door is a choice, not a failure.</p>
        <p class="cite">${BOOKS}</p>
      </div></details>
    </div>
    <div>
      <p class="small" style="margin-bottom:6px">Three of the twenty-four pattern plates in Stalker &amp; Parker’s book, 1688. Touch to enlarge.</p>
      <div class="ae-plates">
        ${[['sp-plate1.jpg', 'Plate 1: towers, rocks and birds for box lids'], ['sp-plate9.jpg', 'Plate 9: birds'], ['sp-plate11.jpg', 'Plate 11: a crane']].map(([f, t]) => `<figure class="plate" tabindex="0" role="button" data-plate="${f}" data-t="${t}"><img src="${IMG}${f}" alt="${t}, engraving from Stalker and Parker 1688" loading="lazy"></figure>`).join('')}
      </div>
      <p class="cap">Compare plate 9 with the birds in the frieze of the hood. Getty Research Institute copy, digitised by the Internet Archive; public domain${r(1)}.</p>
      <p class="honest">We are not saying this clock was painted from this book. The plates show the kind of pattern a japanner worked from; no source we know of links this case to a particular design.</p>
    </div>
  </div>
</div></section>

<section class="band dark" id="ae-makesec"><div class="wrap">
  <p class="caps">How it was made</p>
  <h2 class="gilt auto" style="display:inline-block">Eight steps, and many weeks</h2>
  <p class="lead" style="color:#e9dcb6">This follows the 1688 handbook step by step. Press play and the trunk door is made again in front of you: every fleck of gold in the animation is taken from the photograph of the real door.</p>
  <div class="ae-make">
    <div class="ae-steps">
      ${STEPS.map((s, i) => `<div class="ae-step${i === 0 ? ' on' : ''}"><button type="button"><b>${s.n}</b><span><strong>${s.t}</strong><br><em>${s.sub}</em></span><span class="lvl two" style="align-self:center;margin:0">show</span></button><div class="body">${s.body}</div></div>`).join('')}
    </div>
    <div class="ae-paint">
      <div class="ae-canvasbox">
        <canvas aria-label="Animation: the trunk door being japanned, from bare oak to finished gilding"></canvas>
        <svg class="ae-brush" viewBox="0 0 46 46" aria-hidden="true"><path d="M44 2 17 29" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M44 2 30 16" stroke="#c8a44e" stroke-width="5" stroke-linecap="round"/><path d="M19 27l-4 4" stroke="#e0ae35" stroke-width="6"/><path d="M15 31 5 41l4-12z" fill="#1b1712" stroke="#3a3126" stroke-width="1"/><circle cx="5.500" cy="40.500" r="2.200" fill="#ffe9a6"/></svg>
        <span class="ae-stagetag">Finished</span>
        <button class="ae-big" type="button"><span>Watch it painted</span></button>
      </div>
      <div class="ae-ctl"><button class="btn sm" data-a="play" type="button">Play</button><input type="range" min="0" max="1000" value="1000" aria-label="Scrub through the painting"><button class="btn sm" data-a="restart" type="button">Restart</button></div>
      <div class="ae-ticks">${STEPS.map((s) => `<button type="button" title="${s.t}">${s.n}</button>`).join('')}</div>
      <p class="small" style="color:#bfb089;margin-top:10px">Left: the whole door. Right: a close view that follows the brush. The order in which things appear is our reconstruction from the handbook; the real japanner’s order on this door is not recorded. The key tassel has been digitally lifted away.</p>
    </div>
  </div>
</div></section>

<section class="band wash"><div class="wrap">
  <p class="caps">Three lacquers compared</p>
  <h2>The real thing, twice, and <em>the English answer</em></h2>
  <p class="lead">Japanese and Chinese lacquer are made from the sap of a tree. English japan is made from the secretion of an insect, or the resin of a different tree, dissolved in alcohol. They look alike across a room, and are entirely different stuff.</p>
  <div class="ae-three">
    <div class="lacquer"><i class="spray tr"></i><p class="caps">Japan</p><h3><em>Urushi</em> and <em>maki-e</em></h3>
      <div class="pic" style="background-image:url(${IMG}makie-met.jpg)" role="img" aria-label="Japanese black lacquer writing box sprinkled with gold, with chrysanthemums and autumn grasses"></div>
      <p class="credit">Writing box with chrysanthemums and autumn grasses, Japan, later 17th century. <a href="https://www.metmuseum.org/art/collection/search/894317" target="_blank" rel="noopener">The Met, 2023.226a–g</a>, public domain${r(12)}.</p>
      <dl><dt>Made of</dt><dd>The sap of the lacquer tree, <em>Toxicodendron vernicifluum</em>; in Japanese, <em>urushi</em> (${zh('漆')}). It sets hard not by drying but by a chemical change in warm, damp air${r(14)}.</dd>
      <dt>Decorated by</dt><dd><em>Maki-e</em> (${zh('蒔絵')}), “sprinkled picture”: the design is drawn in wet lacquer and gold or silver powder is sprinkled into it. The name goes back to the Heian period${r(15)}. Raised versions, <em>takamaki-e</em>, are built up in relief, as on this box.</dd>
      <dt>Looks</dt><dd>Deep, soft-edged gold that seems to float in the black. Tough, waterproof, resistant to acids and heat${r(14)}.</dd>
      <dt>How it reached London</dt><dd>Through the Portuguese until the 1630s, then only through the Dutch, whose traders were confined to the tiny island of Dejima in Nagasaki harbour from 1641${r(2, 15)}. Rare, dear, and <q>regarded as superior in quality to all others</q>${r(2)}.</dd></dl></div>
    <div class="lacquer"><i class="spray tr"></i><p class="caps">China</p><h3>Lacquer and “Coromandel”</h3>
      <div class="pic" style="background-image:url(${IMG}coromandel-met.jpg)" role="img" aria-label="Chinese twelve-panel black lacquer screen with a palace scene in colours"></div>
      <p class="credit"><em>Palace Scene</em>, twelve-panel screen, China, 1689–90. <a href="https://www.metmuseum.org/art/collection/search/61665" target="_blank" rel="noopener">The Met, 09.6a–l</a>, public domain${r(13)}.</p>
      <dl><dt>Made of</dt><dd>The same tree sap, over wood.</dd>
      <dt>Decorated by</dt><dd>Many methods. The kind Europe saw most was <em>kuǎn cǎi</em> (${zh('款彩')}), “incised colours”: a picture cut into the black surface and filled with bright pigment, on huge folding screens${r(2, 15)}.</dd>
      <dt>Looks</dt><dd>Black with strong greens, reds, blues and white. Tiled roofs, courtyards, terraces and figures: the direct ancestors of the scene on this clock’s door.</dd>
      <dt>How it reached London</dt><dd>By the shipload. The English called it “Bantam work”, and later “Coromandel”, after ports it passed through${r(2, 15)}. Screens were sawn up and built into European furniture${r(15)}. Stalker and Parker rated it below Japan’s: <q>Japan is more rich, grave, and Majestick</q>${r(1)}.</dd></dl></div>
    <div class="lacquer"><i class="spray tr"></i><p class="caps">England</p><h3>Japanning</h3>
      <div class="pic" style="background-image:url(${IMG}door.jpg);background-size:150%;background-position:50% 16%" role="img" aria-label="Detail of the clock's trunk door: gilt pine and rock on black"></div>
      <p class="credit">Mai Higgins: the pine and rock on the trunk door.</p>
      <dl><dt>Made of</dt><dd>Spirit varnish: seed-lac or shellac, a resin secreted by the lac insect on trees in India, or tree resins such as sandarac, dissolved in alcohol and blackened with soot${r(1, 2, 15)}. Laid over a chalk-and-glue ground.</dd>
      <dt>Decorated by</dt><dd>Raised work in chalk paste, then brass, copper, tin or silver powders, sometimes gold leaf, stuck on with gold size; details in black and vermilion; clear varnish over all${r(1, 3)}.</dd>
      <dt>Looks</dt><dd>Brighter and harder-edged than maki-e, yellower with age. Softer than true lacquer, and prone to flake where the chalk ground lets go.</dd>
      <dt>How it reached London</dt><dd>It didn’t have to. In 1688 Stalker and Parker described its makers as “very numerous”${r(1)}.</dd></dl></div>
  </div>
  <details class="drill" style="margin-top:24px"><summary><span><span class="lvl two">A little more</span>Why didn’t Europe just import the real lacquer and use that?</span></summary><div>
    <p>Because it couldn’t be done. Raw lacquer sap is a living chemical mixture. On a voyage of many months it set solid in the cask: in the V&amp;A’s words, it <q>did not survive the long duration of the sea voyage without hardening beyond use</q>${r(2)}. And the lacquer tree would not grow in Europe.</p>
    <p>There is a grimmer reason nobody would have enjoyed working with it anyway. The active ingredient of the sap is <em>urushiol</em>, named from <em>urushi</em>. It is the same substance that makes poison ivy a misery: fresh lacquer gives most people a blistering rash${r(14)}. East Asian lacquerers lived with that. Europeans, mercifully spared the choice, reached for shellac.</p>
  </div></details>
  <details class="drill"><summary><span><span class="lvl three">A-level / chemistry</span>Two ways for a liquid to become a solid</span></summary><div>
    <p><strong>Shellac varnish dries.</strong> The resin is dissolved in alcohol; the alcohol evaporates; the resin is left behind as a film. Nothing has changed chemically, which is why fresh alcohol will dissolve it again, and why a restorer can remove it.</p>
    <p><strong>Urushi cures.</strong> Urushiol is a mixture of phenols suspended in water. An enzyme in the sap, laccase, uses oxygen to link those molecules into a giant network: polymerisation. Oddly, it needs warmth and <em>humidity</em> to do so, and lacquerers cure their work in damp cupboards${r(14)}. Once cured it is no longer soluble in anything a household contains.</p>
    <p class="formula">dry: resin in solution → solvent leaves → same resin, solid<br>cure: small molecules + O₂ (enzyme) → one cross-linked polymer</p>
  </div></details>
</div></section>

<section class="band"><div class="wrap">
  <p class="caps">The fashion</p>
  <h2>Why a London clock wears <em>a Chinese garden</em></h2>
  <p class="lead">A clock like this was a fashionable object in a fashionable finish. Six short stories explain the taste.</p>
  <div class="grid c3" style="margin-top:18px">
    ${[
      ['mary', 'A queen’s china', 'Mary II filled her palaces with porcelain and lacquer, and everyone copied her.'],
      ['india', '“India goods”', 'Tea, porcelain, silks, lacquer: the East India ships changed how the English furnished a room.'],
      ['ladies', 'Taught to young ladies', 'Japanning was a polite accomplishment as well as a trade.'],
      ['colours', 'Black, and rarer colours', 'Most japanned clocks are black. Some are red, green, blue or cream.'],
      ['who', 'Who japanned the case?', 'Not the clockmaker. Probably not the case-maker either.'],
      ['export', 'Clocks for abroad', 'London’s japanned clocks sold well in Spain and Scandinavia. This one has a note in Danish.'],
    ].map(([k, t, s]) => `<button class="card" type="button" data-f="${k}"><h4>${t}</h4><p class="small" style="margin:6px 0 0">${s}</p></button>`).join('')}
  </div>
  <div class="ae-two" style="margin-top:clamp(30px,5vw,56px)">
    <div>
      <p class="caps">An honest question</p>
      <h3>Is the decoration original?</h3>
      <p>We don’t know, and nobody can know from photographs.</p>
      <p>Japanned surfaces are fragile. The chalk ground moves with damp, the varnish darkens, the brass powders tarnish. For two centuries owners did the natural thing and had them “done up”. Museums are frank about it. The V&amp;A describes the gilt chinoiserie on one of its clocks, signed by the great Joseph Knibb, as <q>added later, probably in the early 20th century</q>${r(5)}. Conservators treating a japanned clock in Chicago found it had been <q>restored more than once</q>, under an overall coat of later shellac, with the decoration touched up in bronze paint that had since darkened${r(6)}.</p>
      <p>It can go the other way too: a London japanned clock analysed in Canada turned out to have <q>little previous restoration</q>, with much of its eighteenth-century surface intact${r(3)}.</p>
      <p class="honest">What we don’t know about Mai Higgins: how much of her surface is eighteenth-century, how much is later varnish or retouching, and whether the base panel (the one with the windmill) is by the same hand as the door. A furniture conservator could tell by looking at her under ultraviolet light and a microscope. We are making no claim either way.</p>
    </div>
    <div>
      <p class="caps">What a conservator looks for</p>
      <details class="drill" open><summary><span><span class="lvl two">A little more</span>Clues, none of them proof on its own</span></summary><div>
        <p><strong>Under ultraviolet light</strong> old and new varnishes glow differently, so retouching stands out as patches${r(3)}.</p>
        <p><strong>The “gold”.</strong> Old brass powder under old varnish is a deep, warm, slightly green-brown gold. Modern bronze paints start bright and brassy and oxidise darker than the original beside them${r(6)}.</p>
        <p><strong>The line.</strong> The Chicago conservators noted that none of the later line-work on their clock <q>matched the spontaneity and skill of the original</q>${r(6)}. Original japanners painted fast and sure.</p>
        <p><strong>The layers.</strong> A pin-head sample under the microscope shows the stack: wood, chalk ground, coloured coats, clear coats, size, metal, varnish. Extra layers on top tell their own story${r(3)}.</p>
        <p><strong>Wear in the right places.</strong> Three hundred years of hands wear the edge of the door by the lock and the mouldings at the base. Decoration that sails unbroken over old damage was put there afterwards.</p>
      </div></details>
      <p class="small">Later work is not a disgrace. It is part of the clock’s life, like the Danish note that travelled with her.</p>
    </div>
  </div>
</div></section>

<section class="band wash"><div class="wrap">
  <p class="caps">The japanner’s bench</p>
  <h2>Your turn</h2>
  <p>Choose a ground, pick up a motif, and touch the little door to lay it in gold. Stalker and Parker’s own advice on composition was relaxed: <q>every one may take their own fancy or humor</q>${r(1)}.</p>
  <div class="ae-bench">
    <div class="ae-door" role="img" aria-label="A miniature door to decorate"><span class="hint">Touch here to place a motif</span></div>
    <div>
      <p class="caps" style="margin-bottom:4px">Ground</p>
      <div class="ae-grounds">${GROUNDS.map(([n, c], i) => `<button type="button" title="${n}" aria-label="${n} ground" aria-pressed="${i === 0}" data-c="${c}" style="background:${c}"></button>`).join('')}</div>
      <p class="caps" style="margin-bottom:4px">Motif</p>
      <div class="ae-stamps">${Object.keys(STAMP).map((k, i) => `<button type="button" aria-label="${k}" title="${k}" aria-pressed="${i === 0}" data-s="${k}">${STAMP[k]}</button>`).join('')}</div>
      <div class="row"><button class="btn sm" type="button" data-b="undo">Undo</button><button class="btn sm" type="button" data-b="clear">Clean the door</button></div>
      <p class="small" style="margin-top:14px">Black was the usual ground. The 1688 handbook also gives recipes for red, blue, chestnut and olive japan${r(1)}.</p>
    </div>
  </div>
</div></section>

<section class="band"><div class="wrap narrow">
  <p class="caps">Sources</p>
  <h2>Where this comes from</h2>
  <p class="small">Numbers in square brackets on this page point here. Where a museum page was the best source available we have used it; Wikipedia is used for general background on materials and symbols and should be read as a starting point.</p>
  <ol class="sources">${SRC.map((s) => `<li>${s}</li>`).join('')}</ol>
  <p class="small">${BOOKS}</p>
  <p class="honest">Things on this page that are our own reading of the photographs, not established facts: the identification of each motif; “fan” for the object in the standing figure’s hand; “goat” for the animal on the base; the suggestion that the scalloped shape over the lower roof is an English shell; and the order of painting in the animation.</p>
</div></section>`;

  /* ── jump buttons ── */
  root.querySelectorAll('[data-go]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    root.querySelector('#' + a.dataset.go).scrollIntoView({ behavior: MH.reducedMotion ? 'auto' : 'smooth', block: 'start' });
    if (a.dataset.play && painter) setTimeout(() => painter.play(0), MH.reducedMotion ? 0 : 700);
  }));

  /* ── the map ── */
  const stage = root.querySelector('.ae-stage'), ztitle = root.querySelector('.ae-ztitle'), cap = root.querySelector('.ae-cap'), list = root.querySelector('.ae-list'), count = root.querySelector('.ae-count');
  const seen = new Set();
  const refsOf = (html) => { const out = new Set(); (html.match(/\[(\d+(?:, \d+)*)\]/g) || []).forEach((m) => m.slice(1, -1).split(', ').forEach((n) => out.add(+n))); return [...out].sort((a, b) => a - b); };
  function openMotif(id, zk, x, y, k) {
    const m = M[id], z = ZONES[zk];
    seen.add(id); count.textContent = `${seen.size} of ${total} found`;
    root.querySelectorAll(`.ae-spot[data-id="${id}"]`).forEach((b) => b.classList.add('seen'));
    const body = `<div class="ae-d">
      <div class="ae-crop" role="img" aria-label="${m.t}: detail of the photograph" style="background-image:url(${IMG}${z.img});background-size:${Math.round(k * 100)}% auto;background-position:${x}% ${y}%"></div>
      <h4>What you see</h4><p>${m.see}</p>
      ${m.east && m.east !== '—' ? `<h4>In China and Japan</h4><p>${m.east}</p>` : ''}
      <h4>In London, about 1715–25</h4><div><p>${m.london}</p></div>
      ${m.honest ? `<p class="honest">${m.honest}</p>` : ''}
      ${m.extra || ''}
      ${m.links ? `<div class="row">${m.links.map(([t, l]) => `<button class="btn sm" type="button" data-tab="${t}">${l}</button>`).join('')}</div>` : ''}
      ${(() => { const rs = refsOf(m.see + m.east + m.london + (m.honest || '')); return rs.length ? `<p class="cite">${rs.map((n) => `[${n}] ${SRC[n - 1]}`).join('<br>')}</p>` : ''; })()}
    </div>`;
    const node = document.createElement('div'); node.innerHTML = body;
    node.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => MH.go(b.dataset.tab)));
    MH.drawer(m.t, node, z.name);
  }
  function showZone(zk, instant) {
    const z = ZONES[zk];
    root.querySelectorAll('[data-z]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.z === zk));
    const fill = () => {
      ztitle.textContent = z.title; cap.textContent = z.cap;
      stage.style.maxWidth = z.max + 'px'; cap.style.maxWidth = Math.max(z.max, 420) + 'px';
      stage.innerHTML = `<img src="${IMG}${z.img}" width="${z.w}" height="${z.h}" alt="${z.title}: photograph of the clock">` +
        z.spots.map(([id, x, y, k]) => `<button class="ae-spot${seen.has(id) ? ' seen' : ''}" type="button" data-id="${id}" data-x="${x}" data-y="${y}" data-k="${k}" style="left:${x}%;top:${y}%" aria-label="${M[id].t}"><i></i></button>`).join('');
      const uniq = [...new Map(z.spots.map((s) => [s[0], s])).values()];
      list.innerHTML = uniq.map(([id]) => `<button type="button" data-id="${id}">${M[id].short}</button>`).join('');
      stage.querySelectorAll('.ae-spot').forEach((b) => {
        b.addEventListener('click', () => { MH.tip(null); openMotif(b.dataset.id, zk, +b.dataset.x, +b.dataset.y, +b.dataset.k); });
        b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') MH.tip(e, M[b.dataset.id].short, ''); hot(b.dataset.id, true); });
        b.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') MH.tip(e, M[b.dataset.id].short, ''); });
        b.addEventListener('pointerleave', () => { MH.tip(null); hot(b.dataset.id, false); });
      });
      list.querySelectorAll('button').forEach((b) => {
        const s = z.spots.find((q) => q[0] === b.dataset.id);
        b.addEventListener('click', () => openMotif(s[0], zk, s[1], s[2], s[3]));
        b.addEventListener('pointerenter', () => hot(b.dataset.id, true)); b.addEventListener('pointerleave', () => hot(b.dataset.id, false));
        b.addEventListener('focus', () => hot(b.dataset.id, true)); b.addEventListener('blur', () => hot(b.dataset.id, false));
      });
      stage.classList.remove('swap');
    };
    if (instant || MH.reducedMotion) fill(); else { stage.classList.add('swap'); setTimeout(fill, 260); }
  }
  function hot(id, on) {
    stage.querySelectorAll(`.ae-spot[data-id="${id}"]`).forEach((b) => b.classList.toggle('hot', on));
    list.querySelectorAll(`button[data-id="${id}"]`).forEach((b) => b.classList.toggle('hot', on));
  }
  root.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => {
    showZone(b.dataset.z);
    if (window.innerWidth <= 820) setTimeout(() => root.querySelector('.ae-stagehead').scrollIntoView({ behavior: MH.reducedMotion ? 'auto' : 'smooth', block: 'start' }), 280);
  }));
  count.textContent = `0 of ${total} found`;
  showZone('door', true);

  /* ── plates ── */
  root.querySelectorAll('[data-plate]').forEach((f) => {
    const open = () => MH.drawer(f.dataset.t, `<div class="ae-d"><figure><img src="${IMG}${f.dataset.plate}" alt="${f.dataset.t}"><figcaption>From John Stalker and George Parker, <em>A Treatise of Japaning and Varnishing</em> (Oxford, 1688). Getty Research Institute copy, digitised by the Internet Archive; public domain.</figcaption></figure><p>The plates were meant to be traced: rub chalk on the back, lay the print on the black varnish, and go over the lines with a blunt point. Then draw over the chalk in gold size and rub on the metal.</p><p class="cite">[1] ${SRC[0]}</p></div>`, 'Pattern plate, 1688');
    f.addEventListener('click', open); f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });

  /* ── fashion cards ── */
  const FASHION = {
    mary: ['A queen’s china', 'The fashion', `<p>Mary II grew up, as a married woman, in the Dutch Republic, where the East India Company’s cargoes had made rooms full of porcelain and lacquer the mark of a great house. When she came to the English throne in 1689 she brought the taste with her${r(11)}.</p><p>At Hampton Court her riverside Water Gallery had a gallery lined with Chinese and Japanese porcelain. Daniel Defoe saw it and remembered a <q>vast Stock of fine China Ware, the like whereof was not then to be seen in England</q>. At Kensington she had many hundreds more pieces, stacked on chimney-pieces, over doors and on carved stands${r(11)}.</p><p>Defoe, who disapproved, blamed her for what followed:</p><blockquote>“The queen brought in the custom or humour, as I may call it, of furnishing houses with china-ware, which increased to a strange degree afterwards, piling their china upon the tops of cabinets, scrutores, and every chymney-piece, to the tops of the ceilings”<cite>Daniel Defoe, <em>Tour</em>, 1724–27${r(10)}</cite></blockquote><p>A “scrutore” is a writing desk. Lacquer, real or japanned, was the natural companion to all that blue and white. A black-and-gold clock case belongs to the same room.</p>`, [10, 11]],
    india: ['“India goods”', 'The fashion', `<p>The English East India Company was founded in 1600 and the Dutch company in 1602. By the later seventeenth century their ships were landing tea, porcelain, printed cottons, silks and lacquer in quantities that changed ordinary life${r(2)}. Tea needed a tea-table; the tea-table might well be lacquer.</p><p>London’s furniture-makers were alarmed. In an undated petition to Parliament of about 1700–10, the Joiners’ Company complained that merchants were sending English furniture patterns out East to be copied and lacquered there, and listed what had come back <q>within these Four Years</q>${r(8)}:</p><blockquote>“Two Hundred forty four Cabinets, Six Thousand five hundred eighty two Tea-Tables, Four hundred twenty eight Chests, Seventy Trunks, Fifty two Screens, Five hundred eighty nine Looking-Glass Frames, Six hundred fifty five Tops for Stands, Eight hundred eighteen Lacquer’d Boards, Five hundred ninety seven Sconces, and Four thousand one hundred twenty Dressing, Comb, and Powder Boxes.”<cite>The Case of the Joyners Company${r(8)}</cite></blockquote><p>The japanners petitioned too, in a paper called <em>The Case of the Japaners of England</em> (1700)${r(9)}. Six and a half thousand tea-tables: that is the demand the London japanners were racing to meet.</p><p class="honest">Library catalogues disagree about the date of the Joiners’ broadside (some say about 1700, some about 1710). It is not dated on the sheet.</p>`, [2, 8, 9]],
    ladies: ['Taught to young ladies', 'The fashion', `<p>Japanning was two things at once: a workshop trade, and a genteel hobby. From the late seventeenth century it was thought a suitable accomplishment for young ladies, taught by visiting masters and from books${r(15)}.</p><p>Stalker and Parker’s book of 1688 is aimed at both markets, and they are scathing about the competition:</p>${SP('those whiffling, impotent fellows, who pretend to teach young Ladies that Art, in which they themselves have need to be instructed, and to the disgrace of the Title lurk and shelter themselves under the notion of Japanners, Painters, Guilders, &c.', 'Epistle to the Reader')}<p>They sign off their chapter on painted prints hoping it will be found exact <q>when the Ingenious Ladies shall put them into practice</q>${r(1)}.</p><p>A clock case, though, is professional work: large, raised, and gilded with a sure hand. Amateurs did boxes, trays and small cabinets.</p>`, [1, 15]],
    colours: ['Black, and rarer colours', 'The fashion', `<p>Black is the commonest ground by a long way, as it is on the real lacquer being imitated. But the 1688 handbook also gives recipes for red, blue, chestnut and olive japan${r(1)}, and surviving clock cases are found in black, red, green, blue and white or cream${r(3, 7)}.</p><div class="ae-swatches"><span style="background:#0f0d0a">Black</span><span style="background:#9c2a1c">Red</span><span style="background:#1f4a36">Green</span><span style="background:#1c3157">Blue</span><span style="background:#e6dcbb;color:#5a4a1c">Cream</span></div><p>Fashion moved. A furniture conservator writing about clock cases notes that black <q>remained dominant in early examples</q> and that green <q>became increasingly fashionable on longcase clock cases from the second quarter of the eighteenth century</q>${r(7)}. The colours also change with time: one blue-green clock that was analysed turned out to have been deep blue when new, its smalt pigment having altered${r(3)}.</p><p>Mai Higgins is black, the classic early choice.</p><p class="honest">The antiques trade treats red and cream as the rarest and most valuable grounds. That is widely said by dealers, but we have not found a museum or scholarly count to confirm it.</p>`, [1, 3, 7]],
    who: ['Who japanned the case?', 'Known about clocks like it', `<p>A London clock was the work of several trades. The clockmaker, here Simon De Charmes, made or finished the movement and dial and put his name on it. The wooden case came from a specialist case-maker. The V&amp;A says of a japanned clock by Joseph Davis of London that he would have made the movement and bought in the case from a cabinet-maker who specialised in such cases${r(4)}.</p><p>The japanning was a third skill again. Stalker and Parker in 1688 already speak of japanners as a numerous body of “Undertakers”, some excellent and some frauds${r(1)}, and by 1700 the japanners were organised enough to petition Parliament on their own account${r(9)}.</p><p class="honest">Our best guess is that this case was made by a London case-maker and decorated in a japanner’s workshop before De Charmes fitted his movement. No case-maker or japanner signed it, and we have found no record that names them.</p>`, [1, 4, 9]],
    export: ['Clocks for abroad', 'Known about clocks like it', `<p>London clocks were wanted all over Europe, and japanned ones especially. The V&amp;A’s record for a green japanned clock that was bought in Spain says:</p><blockquote>“japanned clocks were a major export from London in the middle of the 18th century and Spaniards were keen buyers, as were Scandinavians, with many such clocks surviving in those places.”<cite>V&amp;A, catalogue record W.29-1911${r(4)}</cite></blockquote><p>Japanned furniture travelled the same roads: in the 1730s the London maker Giles Grendey sent a very large suite of scarlet japanned furniture to a palace in northern Spain${r(22)}.</p><p>Which makes the handwritten note that came with Mai Higgins rather interesting. It ends in Danish or Norwegian: “Udd. fra” (<em>uddrag fra</em>, “extract from”) and “Vort Standur”, “our longcase clock”. So at some point she belonged to a Scandinavian family.</p><p class="honest">That is an inference from the note. We don’t know when she went abroad, whether she was exported new or taken later, or when she came back.</p><div class="row"><button class="btn sm" type="button" data-tab="history">The note, on the History page</button></div>`, [4, 22]],
  };
  root.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
    const [t, kick, html, refs] = FASHION[b.dataset.f];
    const node = document.createElement('div'); node.className = 'ae-d';
    node.innerHTML = html + `<p class="cite">${refs.map((n) => `[${n}] ${SRC[n - 1]}`).join('<br>')}</p>`;
    node.querySelectorAll('[data-tab]').forEach((x) => x.addEventListener('click', () => MH.go(x.dataset.tab)));
    MH.drawer(t, node, kick);
  }));

  /* ── the painter ── */
  painter = makePainter(root);

  /* ── the bench ── */
  const door = root.querySelector('.ae-door'); let stamp = 'pine'; const placed = [];
  root.querySelectorAll('.ae-grounds button').forEach((b) => b.addEventListener('click', () => {
    root.querySelectorAll('.ae-grounds button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    door.style.setProperty('--g', b.dataset.c);
  }));
  root.querySelectorAll('.ae-stamps button').forEach((b) => b.addEventListener('click', () => {
    root.querySelectorAll('.ae-stamps button').forEach((x) => x.setAttribute('aria-pressed', x === b)); stamp = b.dataset.s;
  }));
  door.addEventListener('click', (e) => {
    const rc = door.getBoundingClientRect(), x = (e.clientX - rc.left) / rc.width * 100, y = (e.clientY - rc.top) / rc.height * 100;
    const hint = door.querySelector('.hint'); if (hint) hint.remove();
    const w = { pine: 46, pagoda: 44, crane: 36, peony: 34 }[stamp];
    const t = document.createElement('template'); t.innerHTML = STAMP[stamp].trim(); const svg = t.content.firstChild;
    svg.style.cssText = `left:${x}%;top:${y}%;width:${w}%;transform:translate(-50%,-50%)`;
    door.append(svg); placed.push(svg);
    if (placed.length > 40) placed.shift().remove();
  });
  root.querySelector('[data-b=undo]').addEventListener('click', () => { const s = placed.pop(); if (s) s.remove(); });
  root.querySelector('[data-b=clear]').addEventListener('click', () => { placed.splice(0).forEach((s) => s.remove()); });
}

export function show() { if (painter) painter.setShown(true); }
export function hide() { if (painter) { painter.setShown(false); painter.pause(); } MH.tip(null); }
