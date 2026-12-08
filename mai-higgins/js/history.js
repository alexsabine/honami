// Mai Higgins — History tab. The note that came with the clock, decoded; then a timeline.
// Owns: js/history.js, css/history.css, img/history/*

const IMG = 'img/history/';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ───────────────────────── sources ───────────────────────── */
const SOURCES = [
  ['britten', `F. J. Britten, <i>Old Clocks and Watches &amp; Their Makers</i>, 2nd edition (London: B. T. Batsford, 1904), p. 592, entries for De Charmes; pp. 491–492 on lacquer cases. First edition 1899. Full scan: <a href="https://archive.org/details/oldclockswatches00brit" target="_blank" rel="noopener">archive.org/details/oldclockswatches00brit</a>`],
  ['vch', `‘Industries: Clock and watch-making’, in <i>A History of the County of Middlesex</i>, vol. 2, ed. William Page (London, 1911), pp. 158–165. <a href="https://www.british-history.ac.uk/vch/middx/vol2/pp158-165" target="_blank" rel="noopener">British History Online</a>`],
  ['lm', `London Museum, ‘Circular pair-cased verge watch with date indicator’, by Simon De Charmes, 1700–1725, object A13147. <a href="https://www.londonmuseum.org.uk/collections/v/object-54069/circular-pair-cased-verge-watch-with-date-indicator/" target="_blank" rel="noopener">londonmuseum.org.uk</a>`],
  ['smg', `Science Museum Group / Clockmakers’ Museum, ‘Gold half-quarter repeating watch by Simon Decharmes’, 1700–1725, object L2015-3146 (Clockmakers’ Museum No. 78). <a href="https://collection.sciencemuseumgroup.org.uk/objects/co8557685" target="_blank" rel="noopener">collection.sciencemuseumgroup.org.uk</a>`],
  ['fitz', `Fitzwilliam Museum, Cambridge, verge watch movements catalogued under ‘Decharmes’: <a href="https://data.fitzmuseum.cam.ac.uk/id/object/207309" target="_blank" rel="noopener">object 207309</a> and <a href="https://data.fitzmuseum.cam.ac.uk/id/object/207318" target="_blank" rel="noopener">object 207318</a>`],
  ['soth', `Sotheby’s London, 2007, <i>Fine Clocks, Watches, Barometers and Mechanical Music</i>, lot 81: ‘A fine, rare japanned musical table clock, Simon De Charmes, London, circa 1715’. <a href="https://www.sothebys.com/en/auctions/ecatalogue/2007/fine-clocks-watches-barometers-and-mechanical-music-l07880/lot.81.html" target="_blank" rel="noopener">sothebys.com</a>`],
  ['bon1', `Bonhams, sale 17866, lot 113: ‘A fine and rare late 17th century burr maple longcase clock, Simon de Charmes, London’. <a href="https://www.bonhams.com/auction/17866/lot/113/a-fine-and-rare-late-17th-century-burr-maple-longcase-clock-simon-de-charmes-london/" target="_blank" rel="noopener">bonhams.com</a>`],
  ['bon2', `Bonhams, sale 20747, lot 27: ‘Simon De Charmes. A rare early 18th century tortoiseshell pair case pocket watch, circa 1720’. <a href="https://www.bonhams.com/auctions/20747/lot/27/" target="_blank" rel="noopener">bonhams.com</a>`],
  ['wal', `Howard Walwyn Fine Antique Clocks, two table (bracket) clocks by Simon De Charmes: <a href="https://walwynantiqueclocks.com/archive/simon-de-charmes-detail" target="_blank" rel="noopener">green lacquer bracket clock</a> and <a href="https://walwynantiqueclocks.com/product/simon-de-charmes-a-superb-george-i-period-arched-dial-burr-walnut-table-clock/" target="_blank" rel="noopener">burr walnut arched-dial table clock, c. 1720</a>`],
  ['sol', `‘Site of Nos. 13–20, Cockspur Street’, in <i>Survey of London</i>, vol. 16, <i>St Martin-in-the-Fields I: Charing Cross</i>, ed. G. H. Gater and E. P. Wheeler (London, 1935), pp. 154–157. <a href="https://www.british-history.ac.uk/node/59128" target="_blank" rel="noopener">British History Online</a>`],
  ['rocque', `John Rocque, <i>A Plan of the Cities of London and Westminster, and Borough of Southwark</i> (1746), sheet 2b. <a href="https://commons.wikimedia.org/wiki/File:John_Rocque_1746_2b.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>`],
  ['hug', `London Museum, ‘The Huguenots in London’. <a href="https://www.londonmuseum.org.uk/collections/london-stories/the-huguenots-london/" target="_blank" rel="noopener">londonmuseum.org.uk</a>`],
  ['edict', `‘Edict of Fontainebleau’ (the Revocation, October 1685) and ‘Huguenots’, Wikipedia. <a href="https://en.wikipedia.org/wiki/Edict_of_Fontainebleau" target="_blank" rel="noopener">Edict of Fontainebleau</a> · <a href="https://en.wikipedia.org/wiki/Huguenots" target="_blank" rel="noopener">Huguenots</a>`],
  ['cc', `Worshipful Company of Clockmakers, history of the Company (charter of 1631). <a href="https://www.clockmakers.org/the-company/history" target="_blank" rel="noopener">clockmakers.org</a> · <a href="https://en.wikipedia.org/wiki/Worshipful_Company_of_Clockmakers" target="_blank" rel="noopener">Wikipedia</a>`],
  ['duch', `Garrick Club Collections, biography of Claude Duchesne, a Huguenot from Paris made ‘Free Brother’ of the Clockmakers’ Company in 1693. <a href="https://garrick.ssl.co.uk/names/ADU006" target="_blank" rel="noopener">garrick.ssl.co.uk</a>`],
  ['courant', `‘The Daily Courant’, Wikipedia (first issue 11 March 1702). <a href="https://en.wikipedia.org/wiki/The_Daily_Courant" target="_blank" rel="noopener">en.wikipedia.org</a>`],
  ['met', `Metropolitan Museum of Art, ‘European Clocks in the Seventeenth and Eighteenth Centuries’ (Heilbrunn Timeline essay), on Huygens, Coster and the Fromanteels. <a href="https://www.metmuseum.org/essays/european-clocks-in-the-seventeenth-and-eighteenth-century" target="_blank" rel="noopener">metmuseum.org</a>`],
  ['from', `‘Ahasuerus Fromanteel’, Wikipedia; and V&amp;A, longcase clock by Ahasuerus Fromanteel. <a href="https://en.wikipedia.org/wiki/Ahasuerus_Fromanteel" target="_blank" rel="noopener">Wikipedia</a> · <a href="https://collections.vam.ac.uk/item/O78936/longcase-clock-fromanteel-ahasuerus" target="_blank" rel="noopener">V&amp;A</a>`],
  ['pend', `‘Pendulum clock’, ‘Anchor escapement’ and ‘Longcase clock’, Wikipedia. <a href="https://en.wikipedia.org/wiki/Pendulum_clock" target="_blank" rel="noopener">Pendulum clock</a> · <a href="https://en.wikipedia.org/wiki/Anchor_escapement" target="_blank" rel="noopener">Anchor escapement</a> · <a href="https://en.wikipedia.org/wiki/Longcase_clock" target="_blank" rel="noopener">Longcase clock</a>`],
  ['tomp', `‘Thomas Tompion’, ‘George Graham (clockmaker)’ and ‘Daniel Quare’, Wikipedia. <a href="https://en.wikipedia.org/wiki/Thomas_Tompion" target="_blank" rel="noopener">Tompion</a> · <a href="https://en.wikipedia.org/wiki/George_Graham_(clockmaker)" target="_blank" rel="noopener">Graham</a> · <a href="https://en.wikipedia.org/wiki/Daniel_Quare" target="_blank" rel="noopener">Quare</a>`],
  ['stalker', `John Stalker and George Parker, <i>A Treatise of Japaning and Varnishing</i> (Oxford, 1688). Plate reproduced from the Metropolitan Museum of Art copy: <a href="https://commons.wikimedia.org/wiki/File:A_Treatise_of_Japanning_and_Varnishing..._MET_DP287414.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>. See also <a href="https://en.wikipedia.org/wiki/Japanning" target="_blank" rel="noopener">‘Japanning’, Wikipedia</a>`],
  ['japan', `‘Japanned furniture: global objects in provincial America’, <i>The Magazine Antiques</i> (on the London japanners’ petition of 1700–01 against imported lacquer). <a href="https://www.themagazineantiques.com/article/japanned-furniture/" target="_blank" rel="noopener">themagazineantiques.com</a>`],
  ['radage', `Dennis Radage, ‘Dating a longcase clock’, <i>Clocks Magazine</i>, September 2004. <a href="https://www.clocksmagazine.com/clock-information/horological-articles/how-to-date-a-grandfather-clock.htm" target="_blank" rel="noopener">clocksmagazine.com</a>`],
  ['vam', `V&amp;A collections, catalogue notes on early eighteenth-century longcase clocks (arched dial from about 1709–15; mismatched dials, movements and cases). <a href="https://collections.vam.ac.uk/item/O48868/longcase-clock-windmills-thomas" target="_blank" rel="noopener">Windmills longcase</a> · <a href="https://collections.vam.ac.uk/item/O299334/longcase-clock-william-halstead/" target="_blank" rel="noopener">Halstead longcase</a>`],
  ['long', `‘Longitude Act’ (1714) and ‘John Harrison’, Wikipedia. <a href="https://en.wikipedia.org/wiki/Longitude_Act" target="_blank" rel="noopener">Longitude Act</a> · <a href="https://en.wikipedia.org/wiki/John_Harrison" target="_blank" rel="noopener">John Harrison</a>`],
  ['cal', `‘Calendar (New Style) Act 1750’, Wikipedia. <a href="https://en.wikipedia.org/wiki/Calendar_(New_Style)_Act_1750" target="_blank" rel="noopener">en.wikipedia.org</a>`],
  ['noon', `William Hogarth, <i>Noon</i>, from <i>The Four Times of Day</i> (engraving, 1738), Metropolitan Museum of Art. <a href="https://commons.wikimedia.org/wiki/File:Noon-_The_Four_Times_of_Day_MET_DP827068.jpg" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="https://en.wikipedia.org/wiki/Four_Times_of_the_Day" target="_blank" rel="noopener">‘Four Times of the Day’, Wikipedia</a>`],
  ['hutch', `Pat Hutchins, <i>Clocks and More Clocks</i> (London: The Bodley Head; New York: Macmillan, 1970). Publisher’s page: <a href="https://www.simonandschuster.com/books/Clocks-and-More-Clocks/Pat-Hutchins/9780689717697" target="_blank" rel="noopener">simonandschuster.com</a> · <a href="https://en.wikipedia.org/wiki/Pat_Hutchins" target="_blank" rel="noopener">‘Pat Hutchins’, Wikipedia</a>`],
  ['huy', `Christiaan Huygens, <i>Horologium Oscillatorium</i> (Paris, 1673), figure of the pendulum clock. <a href="https://commons.wikimedia.org/wiki/File:Huygens_clock.png" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="https://en.wikipedia.org/wiki/Christiaan_Huygens" target="_blank" rel="noopener">‘Christiaan Huygens’, Wikipedia</a>`],
  ['eic', `‘East India Company’ and ‘Chinoiserie’, Wikipedia. <a href="https://en.wikipedia.org/wiki/East_India_Company" target="_blank" rel="noopener">East India Company</a> · <a href="https://en.wikipedia.org/wiki/Chinoiserie" target="_blank" rel="noopener">Chinoiserie</a>`],
];
const SN = Object.fromEntries(SOURCES.map((s, i) => [s[0], i + 1]));
const ref = (...keys) => keys.map((k) => `<a class="ref" role="button" tabindex="0" data-src="${k}" title="Source ${SN[k]}">[${SN[k]}]</a>`).join('');
const fig = (file, alt, cap, cls = '') => `<figure class="plate ${cls}"><img src="${IMG}${file}" alt="${alt}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;
const jump = (id, label) => `<button type="button" class="h-jump" data-to="${id}">${label}</button>`;

/* ───────────────────────── the note ───────────────────────── */
// Line breaks follow the photograph. {key|text} marks a phrase that can be decoded.
const NOTE = [
  { in: 6, t: '{simone|Simone de Charmes} {french|(French)}' },
  { t: '{warwick|Warwick St. Charing Cross}. came here' },
  { t: 'through {edict|the revocation of the Edict}' },
  { t: '{edict|of Nantes}. built {grove|Grove Hall Hammer=}' },
  { t: '{grove|smith in 1730}. his son David lived' },
  { t: 'there. {cc|admitted as a brother C.C. 1691.}' },
  { t: '{dates|1688–1730}. “Lost between {places|Covent}' },
  { t: '{places|Garden and Leicester field} on Wed=' },
  { t: 'nesday, Nov. 14th a silver Watch' },
  { t: 'with a silver Chain, a steel Chain' },
  { t: 'Diamont Cut &c. Whoever brings' },
  { t: 'the said Watch to Mr. S. de Charmes' },
  { t: 'Watchmaker, at his House the' },
  { t: '{sign|sign of the Clock}, the corner of' },
  { t: 'Warwick St., Charing Cross shall' },
  { t: 'have {guineas|2 guineas Reward}” ({courant|The Daily}' },
  { t: '{courant|Courant, Nov. 16, 1705}).' },
  { t: '' },
  { in: 10, t: '{udd|Udd. fra —}' },
  { in: 9, t: '{britten|„Britten’s”}' },
  { in: 5, t: '{britten|Old Clocks and Watches}' },
  { in: 5, t: '{britten|and their Makers.}' },
];

const DEC = {
  simone: {
    k: 'The first words', t: '“Simone de Charmes”',
    h: `<p><span class="lvl one">Simply</span> The clock’s maker. On the dial he signs himself <b>S. De Charmes, London</b>; the books call him <b>Simon</b>. Whoever wrote the note added an <i>e</i> — an easy slip when copying a foreign name by hand.</p>
    <p>His name turns up spelled half a dozen ways — De Charmes, DeCharmes, Decharmes, Des Charmes, even “Ducharmes” on one watch dial${ref('smg')} — which was normal for the period: spelling had not yet settled down, and a French name in English mouths least of all.</p>
    <p class="honest">No portrait of him is known to us. We looked, and found none in any museum or book; so there is no face on this page. What survives of him is his work, a few lines in guild records, and one newspaper advertisement.</p>
    <p>${jump('arrive', 'See him arrive, on the timeline')}</p>` },
  french: {
    k: 'One word in brackets', t: '“(French)”',
    h: `<p><span class="lvl one">Simply</span> He was a <b>Huguenot</b> — a French Protestant. In 1685 Louis XIV made Protestant worship illegal in France, and tens of thousands left, many of them skilled craftspeople. London took in more than anywhere else in England.${ref('hug', 'edict')}</p>
    <p><span class="lvl two">A little more</span> Britten’s book marks a whole run of makers “(French)” around this date — on the page facing De Charmes there is “Delafosse, Samuel (French), admitted as a brother C.C. 1692”.${ref('britten')} A wave of French watchmakers was arriving at the Clockmakers’ Company at once.</p>
    <p class="honest">Where in France he came from, we cannot say. One family-history post online names a town; we could not check it against any record, so we leave it out.</p>
    <p>${jump('revocation', '1685: why they left')}</p>` },
  warwick: {
    k: 'An address that has moved', t: '“Warwick St. Charing Cross”',
    h: `<p><span class="lvl one">Simply</span> His shop. Not the Warwick Street in Soho, but a short street that forked off <b>Cockspur Street</b>, a few steps west of the Charing Cross statue — today the south-west corner of Trafalgar Square. The street is still there, renamed <b>Warwick House Street</b>.${ref('sol')}</p>
    <figure class="h-fig"><div class="h-map"><img src="${IMG}rocque-warwick-street.jpg" alt="Engraved street map of 1746 showing Cockspur Street, the Haymarket and Warwick Street"><i style="left:78.5%;top:61.5%"></i></div>
    <figcaption>John Rocque’s map of London, 1746 (detail). The red lozenge marks where Warwick Street leaves Cockspur Street — “the corner of Warwick St., Charing Cross”. Note “Fr. Ch.”, a French church, just below. Public domain; <a href="https://commons.wikimedia.org/wiki/File:John_Rocque_1746_2b.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</figcaption></figure>
    <p><span class="lvl two">A little more</span> The Survey of London describes it in the 1600s as the “streete leading from Chareing crosse to Sr Phillip Warwicks house” — which is how it got its name. By 1713 the corner plot between it and Cockspur Street held four houses.${ref('sol')}</p>
    <p class="honest">We know he was <i>at the corner</i>. We do not know which of the corner houses was his, and Rocque’s map is from 1746, a generation after the advertisement.</p>` },
  edict: {
    k: 'Why he came', t: '“the revocation of the Edict of Nantes”',
    h: `<p><span class="lvl one">Simply</span> In 1598 the <b>Edict of Nantes</b> gave French Protestants the right to worship. In October 1685 Louis XIV took it away again — that is the “revocation”. Churches were pulled down, ministers expelled, and ordinary Protestants forbidden to leave. They left anyway.${ref('edict')}</p>
    <figure class="h-fig"><img src="${IMG}edict-fontainebleau.jpg" alt="First page of a seventeenth-century French royal edict on parchment with a green wax seal">
    <figcaption>The Edict of Fontainebleau, October 1685 — the document that revoked the Edict of Nantes. Archives nationales, Paris, AE/II/887. Public domain; <a href="https://commons.wikimedia.org/wiki/File:%C3%89dit_de_Fontainebleau._Page_1_-_Archives_Nationales_-_AE-II-887.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</figcaption></figure>
    <p><span class="lvl two">A little more</span> Estimates vary. A common figure is that 40,000–50,000 Huguenots settled in England; the London Museum counts about 25,000 coming to London over the longer period 1500–1800. A French committee in London recorded 13,050 refugees in the city in 1687 alone.${ref('hug', 'edict')} Silk-weavers gathered in Spitalfields; watchmakers, goldsmiths and gunmakers in Soho and around Charing Cross.</p>
    <p>The word <i>refugee</i> came into English with them.</p>
    <p>${jump('revocation', 'Open 1685 on the timeline')}</p>` },
  grove: {
    k: 'A house we could not find', t: '“built Grove Hall Hammersmith in 1730”',
    h: `<p><span class="lvl one">Simply</span> By 1730 the refugee watchmaker had done well enough to build himself a house in Hammersmith, then a riverside village a few miles west of London.</p>
    <p><span class="lvl two">A little more</span> The claim comes from Britten (1899/1904).${ref('britten')} The Victoria County History of Middlesex (1911) repeats it and adds that his son David “lived there till his death in 1783” and followed his father in the business.${ref('vch')} The London Museum says the same.${ref('lm')}</p>
    <p class="honest">That is as far as we could trace it. We searched British History Online, the Survey of London’s Hammersmith volume and an Edwardian history of Hammersmith for “Grove Hall” and found nothing: no drawing, no site, no date of demolition. Every modern mention seems to lead back to Britten’s one sentence. So: <b>reported, not proven</b>. Where it stood and what became of it, we do not know.</p>
    <p>${jump('grove', '1730 on the timeline')}</p>` },
  cc: {
    k: 'His licence to trade', t: '“admitted as a brother C.C. 1691”',
    h: `<p><span class="lvl one">Simply</span> <b>C.C.</b> is the <b>Clockmakers’ Company</b>, the London guild that has governed the trade since its royal charter of 1631.${ref('cc')} To make and sell clocks and watches in London, you were supposed to belong. In 1691 they let him in.</p>
    <p><span class="lvl two">A little more</span> The ordinary way in was to serve a seven-year apprenticeship under a member. A <b>brother</b> (or “free brother”) came in by the side door: a craftsman who had learned his trade somewhere else — abroad, in the provinces, or under another London guild — and was admitted as a working member all the same. That is exactly what you would expect for a man who trained in France. His fellow Huguenot Claude Du Chesne, from Paris, was made a free brother two years later.${ref('duch')} So was Thomas Tompion, the most famous English maker of all, in 1671 — he had started as a blacksmith’s son from Bedfordshire.${ref('tomp')}</p>
    <p class="honest">Sources give 1691 or 1692 for De Charmes. Britten, the London Museum, the Science Museum and Sotheby’s all say 1691; one dealer says 1692.${ref('britten', 'lm', 'smg', 'wal')} We have not seen the Company’s own register.</p>` },
  dates: {
    k: 'Two dates and a dash', t: '“1688–1730”',
    h: `<p><span class="lvl one">Simply</span> This is Britten’s shorthand for <b>the years a maker is known to have been at work</b> — not his birth and death. 1688 is when he is said to have reached London; 1730 is the last date Britten had for him.${ref('britten')}</p>
    <p class="honest">When he was born and when he died are not securely known. An auction-house note says he is thought to have died around 1730;${ref('soth')} other writers online say 1734. Nobody cites a burial record.</p>
    <p>Either way: this clock was made inside that dash.</p>` },
  places: {
    k: 'A walk across the West End', t: '“between Covent Garden and Leicester field”',
    h: `<p><span class="lvl one">Simply</span> Somebody lost a watch on a short walk. <b>Covent Garden</b> was then a smart piazza with a market; <b>Leicester Fields</b> is today’s Leicester Square. They are a few minutes apart on foot — and Charing Cross, where De Charmes kept shop, is just south of both.</p>
    <p><span class="lvl two">A little more</span> Britten’s printed text actually says “Con<b>v</b>ent Garden” — the old form of the name (it was once the garden of a convent). The note-writer quietly changed it to “Covent”, and “Leicester Fields” to “Leicester field”.${ref('britten')}</p>
    <p>The date checks out, incidentally: in the calendar England then used, 14 November 1705 really was a Wednesday, and the 16th a Friday. The advertisement ran two days after the loss.</p>` },
  sign: {
    k: 'Before house numbers', t: '“his House the sign of the Clock”',
    h: `<p><span class="lvl one">Simply</span> London streets had no house numbers in 1705 — they came in from the 1760s. You found a shop by the painted or carved <b>sign</b> hanging over its door, and gave your address as “at the sign of the…”.</p>
    <p>So his really was <i>the house with the clock hanging outside, on the corner</i>. He lived over the shop: “at his House”.</p>
    <p><span class="lvl two">A little more</span> You can see signs like this in Hogarth’s <i>Noon</i> (1738), set outside a Huguenot church: a tavern board swings over the street. ${jump('noon', 'See the print')}</p>` },
  guineas: {
    k: 'What a watch was worth', t: '“2 guineas Reward”',
    h: `<p><span class="lvl one">Simply</span> A <b>guinea</b> was a gold coin, worth a little over a pound in 1705 (its value was fixed at 21 shillings in 1717). Two guineas was real money — several weeks’ wages for a London labourer.</p>
    <p><span class="lvl two">A little more</span> Why is the reward payable at the watchmaker’s? Lost-watch notices of the period very often were: the maker could recognise his own work at a glance, his shop was a known address, and anyone trying to sell a found watch would probably take it to a watchmaker anyway. Britten quotes many such notices under many makers.${ref('britten')}</p>
    <p class="honest">It was almost certainly a watch he had made, lost by a customer — but the advertisement does not actually say so.</p>` },
  courant: {
    k: 'The newspaper', t: '“The Daily Courant, Nov. 16, 1705”',
    h: `<p><span class="lvl one">Simply</span> The <b>Daily Courant</b> was England’s first daily newspaper. Its first number came out on 11 March 1702 — three days after Queen Anne came to the throne. It was a single sheet: news on the front, advertisements on the back.${ref('courant')}</p>
    <figure class="h-fig"><img src="${IMG}daily-courant.jpg" alt="Front page of The Daily Courant, a single sheet in two columns of small type, dated Wednesday March 11 1702">
    <figcaption>The first issue of <i>The Daily Courant</i>, 11 March 1702. Public domain; <a href="https://commons.wikimedia.org/wiki/File:The_Daily_Courant.png" target="_blank" rel="noopener">Wikimedia Commons</a>. (This is the first issue, not the one with the De Charmes notice.)</figcaption></figure>
    <p><span class="lvl two">A little more</span> It was started by Elizabeth Mallet from premises by Fleet Bridge, and ran until 1735. So when the lost-watch notice appeared, the whole idea of a daily paper was three and a half years old.</p>
    <p class="honest">We have not seen the 16 November 1705 issue itself; we are trusting Britten’s transcription of it.</p>
    <p>${jump('lost', '1705 on the timeline')}</p>` },
  udd: {
    k: 'Two words that are not English', t: '“Udd. fra —”',
    h: `<p><span class="lvl one">Simply</span> Short for <b><i>Uddrag fra</i></b> — Danish for “<b>extract from</b>”. Whoever copied this out of Britten’s English book thought in Danish.</p>
    <p><span class="lvl two">A little more</span> Norwegian was written in almost the same way until the spelling reforms of the early twentieth century, so the writer could have been Norwegian. But the double-<i>d</i> spelling, the word <i>standur</i> below, and the low opening quotation mark in „Britten’s” (a Danish and German habit) all lean Danish.</p>
    <p class="honest">This is our inference from five words of handwriting. It is a good one, but it is not a record.</p>
    <p>${jump('danish', 'The Danish chapter')}</p>` },
  britten: {
    k: 'The book the note was copied from', t: '„Britten’s” Old Clocks and Watches and their Makers',
    h: `<p><span class="lvl one">Simply</span> The standard reference book for anyone with an old clock. <b>Frederick James Britten</b> published it in 1899, with a list of thousands of makers at the back; it has been revised and reprinted ever since. People still just call it “Britten’s”.</p>
    <p>We found the page. Here is the entry — set it beside the note:</p>
    <figure class="h-fig"><img src="${IMG}britten-entry.jpg" alt="Printed dictionary entry beginning De Charmes, Simon (French), Warwick St., Charing Cross">
    <figcaption>Britten, <i>Old Clocks and Watches &amp; Their Makers</i>, 2nd edition (1904), p. 592. Public domain; scan from the <a href="https://archive.org/details/oldclockswatches00brit" target="_blank" rel="noopener">Internet Archive</a>.</figcaption></figure>
    <p><span class="lvl two">A little more</span> The note is this entry, word for word, with three tiny changes: “Simon” became “Simone”, “Convent Garden” became “Covent Garden”, “Diamond” became “Diamont”. The entries just below show there was more family in the trade: a <b>David</b> De Charmes “admitted C.C. 1692… 1692–1740”, and a <b>J.</b> De Charmes, “bracket clock, 1740”.${ref('britten')}</p>
    <figure class="h-fig"><img src="${IMG}britten-title.jpg" alt="Title page: Old Clocks and Watches and Their Makers by F. J. Britten, second edition, London, B. T. Batsford, 1904">
    <figcaption>Title page of the 1904 edition. Public domain; Internet Archive.</figcaption></figure>
    <p class="honest">We checked the 1904 second edition. We have not compared other editions, so we cannot tell which one the note-writer had open. But it does give a floor: <b>the note cannot be older than 1899</b>.</p>` },
  standur: {
    k: 'The last line, in darker ink', t: '“Vort Standur.”',
    h: `<p><span class="lvl one">Simply</span> Danish: <b>“Our longcase clock.”</b> <i>Standur</i> is the everyday Danish word for a grandfather clock — literally a “standing clock”. <i>Vort</i> is “our”.</p>
    <p>It is written at an angle across the bottom of the sheet, larger, and seemingly with a different pen — like a label added afterwards, so that anyone finding the paper in a drawer would know which clock it belonged to.</p>
    <p><span class="lvl two">A little more</span> It is the only place in the whole note where the writer speaks for themselves. Everything else is Britten. These two words say: <i>this is ours</i>.</p>
    <p class="honest">Who they were, where they lived, and how the clock got to them and back, we do not know.</p>
    <p>${jump('danish', 'The Danish chapter')}</p>` },
};
const DEC_ORDER = ['french', 'warwick', 'edict', 'cc', 'grove', 'dates', 'sign', 'guineas', 'courant', 'britten', 'udd', 'standur'];
const DEC_LINE = {
  french: 'He was a Huguenot — a Protestant refugee.',
  warwick: 'Where the shop was. It is now the edge of Trafalgar Square.',
  edict: 'What happened in France in 1685.',
  cc: 'The guild, and its side door for foreigners.',
  grove: 'A house in Hammersmith that we could not find.',
  dates: 'Not his life. His working years.',
  sign: 'How you found a shop before house numbers.',
  guineas: 'Why the reward was paid at the watchmaker’s.',
  courant: 'England’s first daily paper, three years old.',
  britten: 'The book it was copied from — and the very page.',
  udd: '“Extract from” — in Danish.',
  standur: '“Our longcase clock.”',
};

/* ───────────────────────── timeline ───────────────────────── */
const STRANDS = { maker: 'The maker', clock: 'This clock', craft: 'Clockmaking', world: 'The wider world' };
const TL = [
  { era: 'Before her · how a clock learned to keep time' },
  { id: 'huygens', y: '1656', sub: 'The Hague', s: 'craft', t: 'A pendulum is put in charge of a clock',
    line: 'Christiaan Huygens makes clocks about a hundred times more accurate, almost overnight.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> Before this, the best clocks wandered by a quarter of an hour a day. On Christmas Day 1656 the Dutch scientist Christiaan Huygens worked out how to let a swinging <b>pendulum</b> set the pace instead. His clocks, built by Salomon Coster in The Hague from 1657, kept time to within about fifteen <i>seconds</i> a day.${ref('pend', 'huy')}</p>
      <p><span class="lvl two">A little more</span> A pendulum’s swing takes very nearly the same time whether it swings wide or narrow; its beat depends on its length. That makes it a far steadier referee than the old swinging bar (the foliot). Everything about Mai Higgins — the tall case, the slow tick, the bob you can see through the door — follows from this idea.</p>
      <p><span class="lvl three">A-level</span> For small swings the period is <i>T</i> ≈ 2π√(<i>L</i>/<i>g</i>). Huygens also proved that a pendulum is only truly isochronous if the bob follows a <i>cycloid</i>, not a circle, and published the mathematics in <i>Horologium Oscillatorium</i> (1673). The Workings tab plays with this.</p>
      </div>${fig('huygens-clock.jpg', 'Engraved diagram of a weight-driven clock movement seen from the side, with a long pendulum and bob', `Huygens’ pendulum clock, from <i>Horologium Oscillatorium</i>, 1673. Public domain; <a href="https://commons.wikimedia.org/wiki/File:Huygens_clock.png" target="_blank" rel="noopener">Wikimedia Commons</a>.`)}</div>`,
    mean: ['fromanteel', 'anchor'] },
  { id: 'fromanteel', y: '1658', sub: 'London', s: 'craft', t: 'The pendulum crosses to London',
    line: 'The Fromanteel family advertise the first pendulum clocks made in England.',
    body: `<p><span class="lvl one">Simply</span> A London clockmaking family of Dutch descent, the Fromanteels, sent young John Fromanteel to work in Coster’s workshop in The Hague from September 1657 to May 1658. He came home knowing the secret.${ref('met')}</p>
      <p><span class="lvl two">A little more</span> In October 1658 his father Ahasuerus advertised in the newsbook <i>Mercurius Politicus</i> a new kind of clock that kept far better time than any made without the pendulum “regulator”. That advertisement is the best evidence we have for the pendulum’s arrival in England.${ref('met', 'from')}</p>
      <p>Notice the pattern, because it repeats in this story: a new skill arrives in London in the hands of someone from across the Channel.</p>`,
    mean: ['huygens', 'arrive'] },
  { id: 'anchor', y: 'c. 1670', sub: 'London', s: 'craft', t: 'The long pendulum — and the long case',
    line: 'A new escapement lets a pendulum a yard long beat exact seconds. It needs a tall box.',
    body: `<p><span class="lvl one">Simply</span> Around 1670 London makers began using the <b>anchor escapement</b>, which needs only a small swing. That made a long, slow pendulum practical — the “royal” pendulum, about 39 inches (99 cm), which takes exactly one second per swing. To protect it, and to give the weights room to fall for eight days, the clock was put in a tall wooden case. The <b>longcase clock</b> was born.${ref('pend')}</p>
      <p><span class="lvl two">A little more</span> Who invented the anchor is an old argument. The clockmaker William Clement made a turret clock with one in 1671 and is often given the credit; the scientist Robert Hooke claimed it as his; Joseph Knibb used one in Oxford at about the same date. The evidence does not settle it.${ref('pend')}</p>
      <p><span class="lvl three">A-level</span> Put <i>T</i> = 2 s (one second each way) into <i>T</i> = 2π√(<i>L</i>/<i>g</i>) and you get <i>L</i> = <i>g</i>/π² ≈ 0.994 m. That number fixes the height of every grandfather clock, Mai Higgins included — and her seconds ring under the XII is counting those swings.</p>`,
    mean: ['tompion', 'made'] },
  { id: 'tompion', y: '1671', sub: 'to 1713', s: 'craft', t: 'London’s golden age begins',
    line: 'Tompion, Quare, Graham: for two generations the best clocks in the world are made within a mile of Fleet Street.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> <b>Thomas Tompion</b> (1639–1713), a blacksmith’s son from Bedfordshire, joined the Clockmakers’ Company as a brother in 1671 and became the most admired maker in Europe. He is buried in Westminster Abbey.${ref('tomp')}</p>
      <p><span class="lvl two">A little more</span> Around him: <b>Daniel Quare</b> (1649–1724), a Quaker who made repeating watches and portable barometers; and Tompion’s partner and successor <b>George Graham</b> (1673–1751), who invented the dead-beat escapement and the mercury pendulum and now shares Tompion’s grave.${ref('tomp')}</p>
      <p>This is the London Simon De Charmes walked into: the most demanding market for clocks and watches anywhere, with royal patrons, a scientific society asking hard questions, and customers who wanted the newest thing.</p>
      </div>${fig('tompion.jpg', 'Mezzotint portrait of a man in a long curled wig holding a watch movement', `Thomas Tompion, mezzotint by John Smith after Sir Godfrey Kneller, 1697. Public domain; <a href="https://commons.wikimedia.org/wiki/File:Tompion.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.`)}</div>`,
    mean: ['brother', 'longitude'] },

  { era: 'The maker · a refugee at Charing Cross' },
  { id: 'revocation', y: '1685', sub: 'France', s: 'world', t: 'The Edict of Nantes is revoked',
    line: 'Louis XIV outlaws Protestant worship. Tens of thousands of Huguenots leave, taking their skills with them.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> In October 1685 the king of France cancelled the law that had protected French Protestants for nearly ninety years. Their churches were demolished and they were forbidden to emigrate. Perhaps 200,000 slipped away regardless — to Holland, Prussia, Switzerland, Ireland and England.${ref('edict')}</p>
      <p><span class="lvl two">A little more</span> Perhaps 40,000–50,000 came to England, about half to London (the estimates differ; see the note on the Edict above). The silk-weavers went east to <b>Spitalfields</b>; the watchmakers, goldsmiths, engravers and gunmakers went west, to <b>Soho</b> and the streets around Charing Cross, close to the court and its money.${ref('hug', 'vch')}</p>
      <p>France’s loss was London’s gain, and Louis’s ministers knew it at the time.</p>
      </div>${fig('edict-fontainebleau.jpg', 'First page of a French royal edict on parchment with a wax seal', `The Edict of Fontainebleau, October 1685. Archives nationales, Paris. Public domain; <a href="https://commons.wikimedia.org/wiki/File:%C3%89dit_de_Fontainebleau._Page_1_-_Archives_Nationales_-_AE-II-887.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.`)}</div>`,
    mean: ['arrive', 'noon'] },
  { id: 'stalker', y: '1688', sub: 'Oxford', s: 'craft', t: 'A book teaches England to “japan”',
    line: 'Stalker and Parker publish patterns for imitating oriental lacquer. Their birds and pagodas are the ancestors of the ones on her door.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> Real East Asian lacquer was rare, costly and impossible to make in Europe — the tree whose sap it comes from does not grow here. So English craftsmen imitated it with layers of varnish and paint, and called the result <b>japanning</b>. In 1688 John Stalker and George Parker published <i>A Treatise of Japaning and Varnishing</i>, with recipes and pages of patterns to copy.${ref('stalker')}</p>
      <p><span class="lvl two">A little more</span> The patterns are a cheerful muddle: Chinese figures, Japanese-looking birds, Indian flowers, and buildings no one in Asia ever built. That is exactly the style of Mai Higgins’ case — which is why a European windmill can turn up on her base without anyone minding. The Aesthetic tab looks at this properly.</p>
      </div>${fig('stalker-a.jpg', 'Engraved plate of chinoiserie designs: birds, small buildings and figures arranged on the shapes of round boxes and brushes', `A plate from Stalker &amp; Parker’s <i>Treatise</i>, 1688: patterns “for Powder Boxes” and brushes. Metropolitan Museum of Art, CC0; <a href="https://commons.wikimedia.org/wiki/File:A_Treatise_of_Japanning_and_Varnishing..._MET_DP287414.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.`)}</div>`,
    mean: ['lacquer', 'made'] },
  { id: 'arrive', y: 'c. 1688', sub: 'London', s: 'maker', t: 'Simon De Charmes reaches London',
    line: 'A French watchmaker arrives, in the year England changes its king.',
    body: `<p><span class="lvl one">Simply</span> The Victoria County History says he was “driven over here by the persecution about the year 1688”.${ref('vch')} The London Museum agrees on “around 1688”.${ref('lm')} That is the first date in Britten’s “1688–1730”.</p>
      <p><span class="lvl two">A little more</span> It was a sharp year to arrive. In November 1688 the Protestant William of Orange landed in Devon and the Catholic James II fled — the “Glorious Revolution”. For a Huguenot, England had just become a much safer place to settle.</p>
      <p class="honest">We do not know his age, his home town, who taught him, or whether he came alone. A man admitted to the guild three years later as a trained maker was presumably already a grown craftsman when he landed, but that is a deduction. One dealer says he left France in 1685 itself.${ref('wal')}</p>`,
    mean: ['revocation', 'brother', 'stalker'] },
  { id: 'brother', y: '1691', sub: 'London', s: 'maker', t: 'Admitted a brother of the Clockmakers’ Company',
    line: 'The guild lets the foreigner in. He can now sign his work “London”.',
    body: `<p><span class="lvl one">Simply</span> Three years after arriving, he was admitted to the Clockmakers’ Company as a <b>brother</b> — the route for a skilled man who had not been apprenticed to one of its members.${ref('britten', 'smg')} From now on he could trade openly in London.</p>
      <p><span class="lvl two">A little more</span> He was one of a crowd. Britten’s list around these years is full of entries marked “(French)… brother C.C.”.${ref('britten')} The Company took in the Huguenots’ skills — thin, elegant French watch-work, fine engraving, repeating mechanisms — and London watchmaking was better for it.</p>
      <p>The words engraved either side of VI on her dial, <i>S. De Charmes — London</i>, are this moment made visible: a French name, and the city that took him in.</p>`,
    mean: ['tompion', 'lost'] },
  { id: 'lacquer', y: '1700', sub: 'London', s: 'world', t: 'The lacquer craze',
    line: 'East India Company ships bring tea, porcelain and lacquer; London’s japanners complain to Parliament about the competition.',
    body: `<p><span class="lvl one">Simply</span> The East India Company, founded in 1600, was by now landing shiploads of Chinese porcelain, silk, tea and lacquered screens and cabinets. Fashionable London could not get enough of anything that looked “Indian” — the catch-all word for the whole of Asia.${ref('eic')}</p>
      <p><span class="lvl two">A little more</span> English japanners had become good enough, and numerous enough, to feel threatened: in 1700–01 they petitioned Parliament to restrict imports of real lacquer, claiming their own work was as fine.${ref('japan')} Britten says clock cases in “black, red or green lacquer… decorated in the Chinese or Japanese style more or less in relief and gilded, were much in favour from about 1710 to 1750”.${ref('britten')}</p>
      <p>So a black-and-gold case was not an oddity. For a London household around 1715 it was the height of fashion — the clock as a piece of the fabulous East, standing in the hall.</p>`,
    mean: ['stalker', 'made'] },
  { id: 'anne', y: '1702', sub: 'March', s: 'world', t: 'A queen, and a newspaper',
    line: 'Anne is crowned; three days after her accession England gets its first daily paper.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> Queen Anne came to the throne on 8 March 1702. On 11 March the first number of <b>The Daily Courant</b> appeared in London — a single sheet, the first English newspaper to come out every day.${ref('courant')}</p>
      <p><span class="lvl two">A little more</span> In her reign England and Scotland became one kingdom (1707), Marlborough won at Blenheim (1704), Wren’s St Paul’s Cathedral was finished, and “Queen Anne” became the name of a whole style of plain, well-proportioned furniture. Mai Higgins’ flat-topped, straight-sided case belongs to that taste.</p>
      </div>${fig('daily-courant.jpg', 'Front page of The Daily Courant, Wednesday March 11 1702', `The first <i>Daily Courant</i>, 11 March 1702. Public domain; <a href="https://commons.wikimedia.org/wiki/File:The_Daily_Courant.png" target="_blank" rel="noopener">Wikimedia Commons</a>.`)}</div>`,
    mean: ['lost'] },
  { id: 'lost', y: '1705', sub: '16 November', s: 'maker', t: '“Lost… a silver Watch with a silver Chain”',
    line: 'The one moment we can hear him: an advertisement in the Daily Courant, from the house at the sign of the Clock.',
    body: `<div class="tl-cols wide"><div>
      <p><span class="lvl one">Simply</span> On Wednesday 14 November 1705 somebody lost a silver watch between Covent Garden and Leicester Fields. On the Friday, the Daily Courant carried a notice: bring it “to Mr. S. de Charmes, Watchmaker, at his House the Sign of the Clock, the corner of Warwick St., Charing Cross”, and have two guineas.${ref('britten')}</p>
      <p><span class="lvl two">A little more</span> It tells us four things at once. He called himself a <b>watchmaker</b> first — and it is for watches, especially repeating watches, that museums keep him. He had a <b>house with a shop sign</b>, so he was established. He was at <b>Charing Cross</b>, on the road between the City and the court at St James’s — a good pitch. And he was the sort of tradesman a customer turned to when something went wrong.</p>
      <p>This is the advertisement someone copied out, two centuries later, on to the lined paper that came with the clock.</p>
      </div><figure class="plate"><div class="h-map"><img src="${IMG}rocque-warwick-street.jpg" alt="Engraved map of 1746 showing Cockspur Street, the Haymarket and Warwick Street" loading="lazy"><i style="left:78.5%;top:61.5%"></i></div><figcaption>Rocque’s map, 1746. The lozenge marks the corner of Warwick Street and Cockspur Street; Charing Cross is just off the right-hand edge. Public domain; <a href="https://commons.wikimedia.org/wiki/File:John_Rocque_1746_2b.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</figcaption></figure></div>
      <p class="honest">We never learn whether the watch came back.</p>`,
    mean: ['anne', 'works'] },

  { era: 'The clock · made, and set going' },
  { id: 'made', y: 'c. 1715', sub: '1705–1725', s: 'clock', star: true, t: 'Mai Higgins is made',
    line: 'Somewhere in these twenty years, in a workshop by Charing Cross, an eight-day movement is fitted behind a square brass dial.',
    body: `<p><span class="lvl one">Simply</span> Nothing on the clock gives a year. We date her the way you date a photograph by the clothes: from the fashion of her dial and case, and from the years her maker was working. Together they point to <b>about 1705–1725</b>, most likely the 1710s.</p>
      <p><span class="lvl two">A little more</span> A clock like this was usually not one man’s work. The brass was cast by a founder, the dial engraved by a specialist, the case built by a joiner and decorated by a japanner; the maker whose name is on the dial designed, finished, assembled and answered for it. That is the usual pattern; how the work on Mai was shared out is not recorded. By about 1700 London makers increasingly bought in parts.${ref('radage')}</p>
      <p>She was an expensive thing to buy, and she was bought by someone who wanted the hall to say <i>we keep the right time here, and we know what is fashionable</i>.</p>
      <p class="honest">Who that first owner was, we have no idea. And one caution: over three centuries, movements and cases were sometimes swapped (“married”), and japanned cases were very often touched up or redecorated.${ref('vam')} Her dial and her case agree with each other on date, which is reassuring, but only an expert with the hood off could say for certain that they started life together.</p>
      <p><button type="button" class="btn sm" data-scroll="h-dating">See the clues, one by one</button></p>`,
    mean: ['anchor', 'lacquer', 'longitude'] },
  { id: 'works', y: '1700s', sub: 'to c. 1730', s: 'maker', t: 'What else came out of his workshop',
    line: 'Gold repeating watches, musical table clocks, walnut and lacquer cases. Some are in museums.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> He is best known for <b>watches</b>. A gold watch that chimes the time to the nearest seven and a half minutes when you press the pendant is in the Clockmakers’ Museum (now at the Science Museum, London); a gold pair-cased watch with a date is in the London Museum.${ref('smg', 'lm')}</p>
      <h4>Where to see or read about his work</h4>
      <ul>
        <li><b>Clockmakers’ Museum, Science Museum</b> — gold half-quarter repeating watch, 1700–25, given to the Company by B. L. Vulliamy in 1849.${ref('smg')}</li>
        <li><b>London Museum</b> — gold pair-cased verge watch with date, 1700–25.${ref('lm')}</li>
        <li><b>Fitzwilliam Museum, Cambridge</b> — verge watch movements catalogued under Decharmes.${ref('fitz')}</li>
        <li><b>Sotheby’s, 2007</b> — a <i>japanned</i> musical table clock, about 1715, playing tunes on eight bells; estimate £30,000–40,000. The catalogue notes how close his work is to that of his fellow Huguenot Claude Du Chesne.${ref('soth')}</li>
        <li><b>Bonhams</b> — a burr-maple longcase of the 1690s, and a tortoiseshell pair-cased watch of about 1720.${ref('bon1', 'bon2')}</li>
        <li><b>Dealers’ archives</b> — a green-lacquer bracket clock and a burr-walnut arched-dial table clock of about 1720.${ref('wal')}</li>
      </ul>
      <p><span class="lvl two">A little more</span> Two things stand out. He liked <b>complications</b> — repeating work, music, calendars — which was the Huguenot speciality. And he sold clocks in <b>lacquer cases</b> more than once: black-green for the musical clock, green for the bracket clock, black for Mai Higgins.</p>
      <p class="honest">We searched the online catalogues of the British Museum, the V&amp;A and the Metropolitan Museum and found nothing by him. That only means we did not find it.</p>
      </div>${fig('decharmes-watch.jpg', 'Gold pocket watch with a gold dial, Roman hours and Arabic minutes, in a pierced and engraved case', `Gold half-quarter repeating watch by Simon Decharmes, London, 1700–25. Clockmakers’ Museum No. 78, lent by the Worshipful Company of Clockmakers. © Science Museum Group, <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>; <a href="https://collection.sciencemuseumgroup.org.uk/objects/co8557685" target="_blank" rel="noopener">source</a>.`)}</div>`,
    mean: ['lost', 'made'] },
  { id: 'longitude', y: '1714', sub: 'Westminster', s: 'world', t: 'A new king, and a prize for a clock',
    line: 'George I succeeds Anne. Parliament offers £20,000 for a way to find longitude at sea — a clockmaker will win it.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> Queen Anne died on 1 August 1714 and the crown passed to her German cousin, George I. A few weeks earlier Parliament had passed the <b>Longitude Act</b>, offering up to £20,000 to anyone who could fix a ship’s east–west position at sea.${ref('long')}</p>
      <p><span class="lvl two">A little more</span> The answer turned out to be a clock. If you carry London time with you and compare it with local noon, the difference is your longitude: four minutes for every degree. <b>John Harrison</b>, a Yorkshire-born carpenter, had built his first longcase clock — with wooden wheels — in 1713. He spent the next forty-five years on the problem, and his fourth timekeeper, the watch H4 (1759), solved it.${ref('long')}</p>
      <p>So while Mai Higgins was new, the most important scientific question in Britain was: <i>how good can a clock be?</i></p>
      </div>${fig('harrison.jpg', 'Oil portrait of an elderly man in a brown coat and white wig, seated, holding a watch', `John Harrison, by Thomas King, 1767. Science Museum, London. Public domain; <a href="https://commons.wikimedia.org/wiki/File:John_Harrison_(Gem%C3%A4lde).jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.`)}</div>`,
    mean: ['tompion', 'made'] },
  { id: 'grove', y: '1730', sub: 'Hammersmith', s: 'maker', t: 'Grove Hall — and the end of his trail',
    line: 'The refugee is said to build a house in the country. After this the records go quiet.',
    body: `<p><span class="lvl one">Simply</span> Britten: “built Grove Hall, Hammersmith, in 1730. His son David lived there.”${ref('britten')} Forty-odd years after landing with his tools, he was — by this account — a man of property.</p>
      <p><span class="lvl two">A little more</span> The Victoria County History adds that David “lived there till his death in 1783” and succeeded his father in the business.${ref('vch')} If so, a De Charmes was still making or selling clocks in London ninety years after Simon arrived.</p>
      <p class="honest">Three honest problems. <b>One:</b> we could not find Grove Hall in any history of Hammersmith we could reach; the house rests on Britten’s word. <b>Two:</b> Britten’s own list has a David De Charmes “admitted C.C. 1692”, working until 1740 — who can hardly be a son who died in 1783. There may have been two Davids (a brother and a son?), or one of the dates is wrong. <b>Three:</b> nobody gives a firm date for Simon’s death: “about 1730” and “1734” both circulate.</p>`,
    mean: ['works', 'noon'] },
  { id: 'noon', y: '1738', sub: 'Soho', s: 'world', t: 'Hogarth draws the Huguenots',
    line: 'In “Noon”, a congregation in French fashions leaves church. Fifty years on, the refugees are part of the London scene.',
    body: `<div class="tl-cols wide"><div>
      <p><span class="lvl one">Simply</span> William Hogarth’s print <i>Noon</i> shows worshippers coming out of the French church in Hog Lane, Soho — elegant, a little over-dressed, and gently mocked — while across the gutter the English Londoners eat, kiss and spill their dinner.${ref('noon')}</p>
      <p><span class="lvl two">A little more</span> Look up: the spire is St Giles-in-the-Fields. Look at the tavern signs: that is what “the sign of the Clock” means. By 1738 the children and grandchildren of the 1685 refugees were Londoners — still with their own churches, on their way to disappearing into the city.</p>
      </div>${fig('hogarth-noon.jpg', 'Engraving of a London street: on the right a well-dressed crowd leaves a chapel, on the left a tavern with hanging signs; a church spire beyond', `William Hogarth, <i>Noon</i> (The Four Times of Day), 1738. Metropolitan Museum of Art, CC0; <a href="https://commons.wikimedia.org/wiki/File:Noon-_The_Four_Times_of_Day_MET_DP827068.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.`)}</div>`,
    mean: ['revocation', 'grove'] },

  { era: 'The long quiet · three centuries of being wound' },
  { id: 'eleven', y: '1752', sub: 'September', s: 'clock', t: 'She loses eleven days',
    line: 'Britain changes calendar. Wednesday 2 September is followed by Thursday 14 September — and somebody has to turn her date wheel.',
    body: `<p><span class="lvl one">Simply</span> Britain had been running eleven days behind most of Europe. To catch up, Parliament decreed that in 1752 the day after <b>Wednesday 2 September</b> would be <b>Thursday 14 September</b>.${ref('cal')}</p>
      <p>Mai Higgins was already a middle-aged clock by then, and she has a date window above the VI. It shows the day of the month and clicks on by one every midnight; it knows nothing of Parliament. On that Thursday morning her date said 3. Someone opened the hood and pushed the wheel round eleven places.</p>
      <p><span class="lvl two">A little more</span> The same Act moved New Year’s Day from 25 March to 1 January. (Her date wheel always assumes 31 days, so it needs a nudge five times a year anyway — at the end of every short month.) The famous riots with crowds shouting “Give us our eleven days!” are mostly legend.${ref('cal')}</p>
      <p class="honest">We know this happened to her because she existed and the calendar changed. We do not know whose hand it was.</p>`,
    mean: ['made', 'quiet'] },
  { id: 'quiet', y: '1760', sub: 'to 1900', s: 'clock', t: 'Owners we cannot name',
    line: 'Fashion moves to mahogany. She goes on standing in somebody’s hall, wound once a week, through seven reigns.',
    body: `<p><span class="lvl one">Simply</span> For about a century and a half we know nothing about her at all. No bill, no will, no label.</p>
      <p>What we can say is what she lived through, ticking: Harrison’s sea-watch; the American and French revolutions; Trafalgar and Waterloo; the railways, which in the 1840s forced every town in Britain on to the same “railway time”; the penny post; gas light, then electric.</p>
      <p><span class="lvl two">A little more</span> Lacquer cases fell out of fashion once mahogany arrived — Britten says they “rapidly declined as mahogany became more known”.${ref('britten')} Many were scrapped, stripped or left to flake in damp back halls. That hers survived, with its gilding legible, means that in every generation somebody thought she was worth keeping. Eight-day clocks are demanding like that: miss a week and they stop. She has been wound, give or take, some sixteen thousand times.</p>
      <p class="honest">Somewhere in these years she probably had her case restored, her lines replaced and her movement cleaned more than once. None of it is recorded.</p>`,
    mean: ['eleven', 'britten'] },
  { id: 'britten', y: '1899', sub: 'London', s: 'world', t: 'Britten publishes his book',
    line: 'A list of thousands of old makers goes into print. Now anyone can look up the name on a dial.',
    body: `<div class="tl-cols"><div>
      <p><span class="lvl one">Simply</span> Frederick James Britten, secretary of the British Horological Institute, published <i>Old Clocks and Watches &amp; Their Makers</i> in 1899; an enlarged second edition followed in 1904.${ref('britten')} For the first time an ordinary owner could look up “De Charmes” and find a paragraph.</p>
      <p><span class="lvl two">A little more</span> This is the moment old clocks became <i>antiques</i> — things with makers, dates and stories, rather than just old furniture. It is also the earliest that the note in her trunk can have been written.</p>
      <p>${jump('', 'Compare the note with Britten’s page').replace('data-to=""', 'data-dec="britten"')}</p>
      </div>${fig('britten-entry.jpg', 'Printed entry: De Charmes, Simon (French), Warwick St., Charing Cross; came here through the revocation of the Edict of Nantes', `The De Charmes entries in Britten, 2nd edition, 1904, p. 592. Public domain; <a href="https://archive.org/details/oldclockswatches00brit" target="_blank" rel="noopener">Internet Archive</a>.`)}</div>`,
    mean: ['danish', 'lost'] },
  { id: 'danish', y: '19—', sub: 'year unknown', s: 'clock', t: 'Vort Standur: the Danish chapter',
    line: 'At some point she belongs to people who write Danish. One of them looks her maker up, and copies the entry out by hand.',
    body: `<p><span class="lvl one">Simply</span> The note that came with her is in English down to the last full stop — and then says <i>Udd. fra</i> (“extract from”) and <i>Vort Standur</i> (“our longcase clock”). So for a time she stood in a Danish-speaking home, or possibly a Norwegian one.</p>
      <p><span class="lvl two">A little more</span> What the paper tells us: it is machine-ruled writing paper with punched holes, written in blue ink with a practised, old-fashioned hand; the last two words are in a darker ink. That, and Britten’s date, put it in the <b>twentieth century</b> — we would guess somewhere between the 1920s and the 1960s, but that is only a guess from the look of it.</p>
      <p>English longcase clocks were exported to Scandinavia when new, and bought there as antiques later; equally, a Danish family may simply have lived in England. Either story fits.</p>
      <p class="honest">All of this is inference from one sheet of paper. We do not know the family’s name, the country, the decade, or how she came back on to the market. If the seller knows more, it would be worth asking.</p>
      <p>What we do know is that somebody cared enough to go to a library, find the right page, copy out fourteen lines in a foreign language, and tuck them inside the door for whoever came next.</p>`,
    mean: ['britten', 'home'] },

  { era: 'Coming home' },
  { id: 'higgins', y: '1970', sub: 'a picture book', s: 'world', t: 'Mr Higgins buys a clock. And another.',
    line: 'Pat Hutchins publishes “Clocks and More Clocks” — the reason for her surname.',
    body: `<p><span class="lvl one">Simply</span> In Pat Hutchins’ picture book, Mr Higgins finds a clock in the attic and wonders whether it is right. So he buys another for the bedroom to check it against. But by the time he has run from one to the other, they disagree — by about a minute. So he buys another. And another.${ref('hutch')}</p>
      <p>In the end he fetches the Clockmaker, who walks from room to room with his pocket watch and finds every clock exactly right. Mr Higgins is so impressed that he buys the watch.</p>
      <p><span class="lvl two">A little more</span> It is a joke small children get before they can explain it: the clocks do not disagree; <i>time passed while he was on the stairs</i>. It is also, quietly, the longitude problem — you can only compare two clocks if you can carry the time between them. Harrison would have enjoyed it.</p>
      <p>Pat Hutchins (1942–2017) also wrote <i>Rosie’s Walk</i> and <i>Titch</i>. Anyone who has run a nursery has read her aloud more times than they could count.</p>`,
    mean: ['longitude', 'playroom'] },
  { id: 'playroom', y: '2001', sub: 'The Playroom', s: 'clock', t: 'The Playroom opens',
    line: 'Mum starts The Playroom Nursery and Pre-School — learning by playing, for a great many small people.',
    body: `<p>This entry is on the clock’s timeline because it is where her name comes from, and why she was bought.</p>
      <p>From 2001 Mum ran The Playroom Nursery and Pre-School. A nursery runs on time kept gently — arrivals, snack, story, going-home — and on books read until they fall apart. <i>Clocks and More Clocks</i> is that kind of book.</p>
      <p>The clock, meanwhile, was somewhere else, about two hundred and eighty-five years old, waiting.</p>`,
    mean: ['higgins', 'home'] },
  { id: 'home', y: 'Today', sub: '', s: 'clock', last: true, t: 'She comes home, and is given a name',
    line: 'Mum retires, and buys herself a clock.',
    body: `<p>As far as we can tell she has never had a name before. Clocks of her age are known by their maker’s: “the De Charmes”. A Danish family called her <i>vort standur</i>, our clock, which is closer.</p>
      <p>Now she is <b>Mai Higgins</b> — Higgins for the man who could not stop buying clocks, on the retirement of someone who has read his story to more children than anyone could count.</p>
      <p>She was made by a refugee who built a life in a new city out of patience and exact work. She has been kept going by people who never met, each of whom wound her for a while and then handed her on. Almost nothing else of them is left. She still keeps time.</p>
      <p>Once a week, both squares. It is Mum’s turn.</p>`,
    mean: ['made', 'danish'] },
];

/* ───────────────────────── dating clues ───────────────────────── */
const AX = [1680, 1780];
const pct = (y) => ((y - AX[0]) / (AX[1] - AX[0])) * 100;
const CLUES = [
  { l: 'Her maker at work in London', n: '1691 – c. 1730', a: 1691, b: 1731, fr: 1,
    w: `The dial is signed <i>S. De Charmes, London</i>. He was admitted to the Clockmakers’ Company in 1691 and is last heard of about 1730.${ref('britten')} A signature is the <i>last</i> thing an expert trusts — names were sometimes added later — but here everything else agrees with it.${ref('radage')}` },
  { l: 'A square dial', n: 'London fashion until c. 1720', a: 1680, b: 1724, fr: 1,
    w: `Her dial is a plain square. From about 1709–15 fashionable London makers began adding an arch on top, and by the 1720s a new London clock nearly always had one.${ref('vam', 'radage')} A square dial from a West End maker suggests she is earlier than that — or a deliberately modest order.` },
  { l: 'Little marks at the half-quarters', n: 'unusual after c. 1725', a: 1680, b: 1726, fr: 1,
    w: `On the outer band, between the 5-minute numbers, there seem to be small ornaments at 7½, 22½, 37½ and 52½ minutes. These “half-quarter” marks become very unusual after about 1725.${ref('radage')} (We are reading them off a photograph; worth checking with a magnifying glass.)` },
  { l: 'An inner ring of quarter-hours', n: 'gone by c. 1740', a: 1680, b: 1741, fr: 1,
    w: `Inside the Roman numerals is a narrow track divided into quarters. It is a leftover from one-handed clocks, kept for people who had not yet learned to read a minute hand; it was phased out by about 1740.${ref('radage')}` },
  { l: 'Half-hour markers between the hours', n: 'rare after c. 1760', a: 1680, b: 1761, fr: 1,
    w: `The arrow-and-cross ornaments between each pair of Roman numerals mark the half-hours. They usually disappear before 1760.${ref('radage')} A weak clue on its own — it only says “not late”.` },
  { l: 'A japanned case', n: 'in favour c. 1710 – 1750', a: 1708, b: 1752, fl: 1, fr: 1,
    w: `Britten: lacquer cases “were much in favour from about 1710 to 1750”.${ref('britten')} The flat top, straight trunk and long door are the early form; later lacquer cases grow arched doors (from about 1725, he says) and pagoda tops. So the case sits at the <i>early</i> end of the lacquer fashion.` },
];
const WIN = [1705, 1725];

/* ───────────────────────── build ───────────────────────── */
let state = { root: null, raf: 0, chars: [], idx: 0, next: 0, running: false, visible: false, active: false, done: false };

function noteHTML() {
  let n = 0;
  const line = (L) => {
    let out = '';
    const parts = L.t.split(/(\{[a-z]+\|[^}]+\})/);
    for (const p of parts) {
      const m = p.match(/^\{([a-z]+)\|([^}]+)\}$/);
      const txt = m ? m[2] : p;
      const spans = [...txt].map((c) => `<span class="ch" data-i="${n++}">${c === ' ' ? ' ' : esc(c)}</span>`).join('');
      out += m ? `<span class="ph" data-dec="${m[1]}" tabindex="-1">${spans}</span>` : spans;
    }
    return `<span class="ln" style="padding-left:${(L.in || 0) * 2.2}cqw">${out}<span class="ch brk" data-i="${n++}"></span></span>`;
  };
  const body = NOTE.map(line).join('');
  const st = [...'Vort Standur.'].map((c) => `<span class="ch" data-i="${n++}">${c === ' ' ? ' ' : c}</span>`).join('');
  return body + `<span class="standur ph" data-dec="standur" tabindex="-1">${st}</span>`;
}
const PLAIN = `Simone de Charmes (French) Warwick St. Charing Cross. came here through the revocation of the Edict of Nantes. built Grove Hall Hammersmith in 1730. his son David lived there. admitted as a brother C.C. 1691. 1688–1730. “Lost between Covent Garden and Leicester field on Wednesday, Nov. 14th a silver Watch with a silver Chain, a steel Chain Diamont Cut &amp;c. Whoever brings the said Watch to Mr. S. de Charmes Watchmaker, at his House the sign of the Clock, the corner of Warwick St., Charing Cross shall have 2 guineas Reward” (The Daily Courant, Nov. 16, 1705).<br><br>Udd. fra — „Britten’s” Old Clocks and Watches and their Makers.<br><br><i>Vort Standur.</i>`;

function tlHTML() {
  return TL.map((e) => {
    if (e.era) return `<div class="tl-era rv">${e.era}</div>`;
    const mean = (e.mean || []).map((id) => { const o = TL.find((x) => x.id === id); return `<button type="button" class="tl-jump" data-to="${id}"><b>${o.y}</b>${o.t}</button>`; }).join('');
    return `<article class="tl-e rv${e.star ? ' star' : ''}${e.last ? ' last' : ''}" data-strand="${e.s}" data-id="${e.id}">
      <div class="tl-year"><span class="gilt">${e.y}</span>${e.sub ? `<small>${e.sub}</small>` : ''}</div>
      <i class="tl-node" aria-hidden="true"></i>
      <div class="tl-card">
        <button type="button" class="tl-head" aria-expanded="false">
          <span class="tl-ym"><span class="gilt">${e.y}</span>${e.sub ? `<small>${e.sub}</small>` : ''}</span>
          <span class="tl-tag ${e.s}">${STRANDS[e.s]}</span>
          <h3>${e.t}</h3><p>${e.line}</p>
        </button>
        <div class="tl-body" hidden>${e.body}${mean ? `<div class="tl-mean"><span class="caps">Meanwhile</span>${mean}</div>` : ''}</div>
      </div></article>`;
  }).join('');
}

function chartHTML() {
  const ticks = [1680, 1700, 1720, 1740, 1760, 1780];
  return `<div class="h-chart">
    <div class="h-axis">${ticks.map((t) => `<span style="left:${pct(t)}%">${t}</span>`).join('')}</div>
    <div class="h-rows">
      <div class="h-grid">${ticks.map((t) => `<i style="left:${pct(t)}%"></i>`).join('')}</div>
      <div class="h-win" style="left:${pct(WIN[0])}%;width:${pct(WIN[1]) - pct(WIN[0])}%"></div>
      ${CLUES.map((c, i) => `<button type="button" class="h-row${i === 0 ? ' sel' : ''}" data-clue="${i}"><span class="lab">${c.l}<small>${c.n}</small></span><span class="trk"><span class="bar${c.fl ? ' fl' : ''}${c.fr ? ' fr' : ''}" style="left:${pct(c.a)}%;width:${pct(c.b) - pct(c.a)}%"></span></span></button>`).join('')}
    </div>
  </div>
  <div class="h-why" aria-live="polite"></div>`;
}

export async function init(root) {
  state.root = root;
  root.innerHTML = `
<header class="mast"><div class="wrap">
  <p class="caps">History · the note in the trunk, and three hundred years</p>
  <h1>Who made her, <em>and when</em></h1>
  <p class="lead">A folded sheet of lined paper came with the clock. It is fourteen lines copied from an old book, and two words of Danish. Start there; then follow the gold line down from 1656 to this week.</p>
</div></header>
<div class="rule"></div>

<section class="band wash" id="h-note"><div class="wrap">
  <div class="h-letter">
    <div class="h-desk"><div class="h-sheet" aria-label="The handwritten note, writing itself out">
      <div class="h-ink" aria-hidden="true">${noteHTML()}</div>
      <svg class="h-nib" viewBox="0 0 90 90" aria-hidden="true"><g transform="translate(0,90) rotate(-52)"><path d="M0 0 L13 -5 L30 -6 L30 6 L13 5 Z" fill="#2c3a4a"/><path d="M0 0 L16 0" stroke="#0f0d0a" stroke-width="1"/><circle cx="17" cy="0" r="1.8" fill="#0f0d0a"/><rect x="30" y="-7.5" width="12" height="15" fill="#c8a44e"/><rect x="42" y="-7" width="70" height="14" fill="#0f0d0a"/><rect x="42" y="-7" width="70" height="3" fill="#3a3226"/><rect x="50" y="-7" width="3" height="14" fill="#e0ae35"/></g></svg>
    </div></div>
    <div class="h-letter-side">
      <p class="caps">The note that came with her</p>
      <h2>Somebody looked her up</h2>
      <p>Blue ink, a careful hand. Watch it being written — then touch any underlined phrase to find out what it means.</p>
      <div class="row">
        <button type="button" class="btn gold" data-act="replay">Write it again</button>
        <button type="button" class="btn" data-act="skip">Skip to the end</button>
        <button type="button" class="btn" data-act="photo" aria-pressed="false">Show the real note</button>
      </div>
      <p class="h-hint" aria-live="polite"></p>
      <figure class="plate h-photo" hidden><img src="img/photos/letter.jpg" alt="Photograph of the note: a creased sheet of lined paper covered in blue handwriting, with two torn punch-holes at the left edge" loading="lazy"><figcaption>The real thing, photographed on the table. Our sheet on the left follows it line for line.</figcaption></figure>
      <details class="drill h-plain"><summary>Read it in print</summary><div><blockquote>${PLAIN}</blockquote></div></details>
    </div>
  </div>

  <div class="h-decode">
    <div class="h-sec-head"><p class="caps">Reading the note</p><h2>Twelve phrases, <em>decoded</em></h2>
    <p>Each of these opens a page of its own. Start anywhere.</p></div>
    <div class="grid c4">${DEC_ORDER.map((k) => `<button type="button" class="card h-key rv" data-dec="${k}"><b>${DEC[k].t.replace(/^“|”$/g, '')}</b><span>${DEC_LINE[k]}</span></button>`).join('')}</div>
  </div>
</div></section>

<section class="band" id="h-time"><div class="wrap">
  <div class="h-sec-head"><p class="caps">The timeline</p><h2>From the first pendulum <em>to this week</em></h2>
  <p>A year and one line each. Open any card for the fuller story; “meanwhile” links jump sideways to what else was going on.</p></div>
  <div class="h-filter"><div class="chips" role="radiogroup" aria-label="Show which strand">
    <label><input type="radio" name="h-strand" value="all" checked><span>All</span></label>
    ${Object.entries(STRANDS).map(([k, v]) => `<label><input type="radio" name="h-strand" value="${k}"><span>${v}</span></label>`).join('')}
  </div><span class="small h-count"></span></div>
  <div class="h-tl">${tlHTML()}</div>
  <div class="row" style="margin-top:8px"><button type="button" class="btn sm" data-act="openall">Open every card</button><button type="button" class="btn sm" data-act="closeall">Close them all</button></div>
</div></section>

<section class="band dark h-date" id="h-dating"><div class="wrap">
  <div class="h-sec-head"><p class="caps" style="color:var(--leaf)">How old is she?</p><h2 class="gilt">Dating a clock <em>by her face</em></h2>
  <p style="color:#e9dcb6">No date is written on her. But fashions in dials changed quickly, and each detail was only in use for a while. Lay the spans on top of each other and see where they overlap. Touch a bar for the reasoning.</p></div>
  <div class="split">
    <div class="lacquer"><i class="spray tl"></i><i class="spray br"></i>${chartHTML()}
      <p class="small" style="margin-top:14px">The rose band, 1705–1725, is where everything agrees. Fading ends mean “roughly”.</p></div>
    <div>
      <figure class="plate"><img src="img/photos/dial.jpg" alt="Her dial: a square brass plate with a ring of Roman numerals, a small seconds dial under XII and a square date window above VI" loading="lazy"><figcaption>Her dial. The signature is on the ring either side of VI; the seconds dial is under XII; the date shows through the square window.</figcaption></figure>
      <p class="honest" style="margin-top:16px;color:#d5ddd3;background:rgba(125,154,148,.16)">Our best guess is <b>about 1715, give or take ten years</b>. Two things could move it: we have not measured the dial or matched the corner castings (spandrels) to a known pattern, and we cannot prove from photographs that dial, movement and case began life together. A specialist could narrow it in an afternoon.</p>
    </div>
  </div>
</div></section>

<section class="band wash h-know"><div class="wrap">
  <div class="h-sec-head"><p class="caps">Keeping ourselves honest</p><h2>What we know, <em>and what we don’t</em></h2></div>
  <div class="grid c3">
    <div class="card k1 rv"><p class="caps" style="color:var(--viridian)">Known · about this clock</p><h3>What she shows us herself</h3><ul>
      <li>Her dial is signed <i>S. De Charmes, London</i>.</li>
      <li>She is an eight-day, weight-driven longcase clock that strikes the hours, with seconds and date.</li>
      <li>Her case is English japanning — black, gilt and raised work — not Asian lacquer.</li>
      <li>A handwritten note came with her, copied from Britten’s book, ending in two phrases of Danish.</li>
      <li>She was bought by Mum on retiring, and named Mai Higgins.</li></ul></div>
    <div class="card k2 rv"><p class="caps">Known · about her maker and her kind</p><h3>What the records say</h3><ul>
      <li>Simon De Charmes was a French Protestant refugee; in London by about 1688; a brother of the Clockmakers’ Company from 1691.${ref('britten', 'vch', 'lm')}</li>
      <li>In November 1705 he was a watchmaker “at the Sign of the Clock, the corner of Warwick St., Charing Cross”.${ref('britten')}</li>
      <li>His watches are in the Clockmakers’ Museum and the London Museum.${ref('smg', 'lm')}</li>
      <li>Square dials, half-quarter marks and lacquer cases like hers were London fashion in the 1700s–1720s.${ref('radage', 'britten')}</li>
      <li>The note matches Britten’s printed entry almost word for word.${ref('britten')}</li></ul></div>
    <div class="card k3 rv"><p class="caps" style="color:var(--vermilion)">Guessed · or simply unknown</p><h3>Where we are inferring</h3><ul>
      <li><b>Her date:</b> about 1705–1725, from style. Not documented.</li>
      <li><b>Grove Hall:</b> reported by Britten and repeated since; we could not confirm the house independently.</li>
      <li><b>His birth, origin and death:</b> not securely known. No portrait is known.</li>
      <li><b>Her owners</b> from new until now: unknown.</li>
      <li><b>The Danish family:</b> inferred from the note alone — when, where and who are all unknown.</li>
      <li><b>Whether case and movement started together:</b> likely, unproven.</li></ul></div>
  </div>
</div></section>

<section class="band" id="h-sources"><div class="wrap">
  <div class="h-sec-head"><p class="caps">Sources</p><h2>Where this comes from</h2>
  <p class="small">Small gold numbers in the text point here. Museum and archive pages first where we could find them; Wikipedia as a general fallback. All links open in a new tab. Checked December 2026.</p></div>
  <ol class="sources">${SOURCES.map((s) => `<li data-src-li="${s[0]}">${s[1]}.</li>`).join('')}</ol>
  <p class="cite">Images are public domain or openly licensed and are credited in their captions. The watch photograph is © Science Museum Group, CC BY-NC-SA 4.0. Photographs of the clock and the note are the family’s own.</p>
</div></section>`;

  wire(root);
}

/* ───────────────────────── behaviour ───────────────────────── */
function wire(root) {
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const sheet = $('.h-sheet'), nib = $('.h-nib'), hint = $('.h-hint');
  state.chars = $$('.h-ink .ch').sort((a, b) => a.dataset.i - b.dataset.i);
  state.sheet = sheet; state.nib = nib; state.hint = hint;

  // letter controls
  root.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]');
    if (act) {
      const a = act.dataset.act;
      if (a === 'replay') restart();
      if (a === 'skip') finish();
      if (a === 'photo') { const p = $('.h-photo'); const on = p.hidden; p.hidden = !on; act.setAttribute('aria-pressed', String(on)); act.textContent = on ? 'Hide the real note' : 'Show the real note'; }
      if (a === 'openall') $$('.tl-e:not([hidden])').forEach((el) => toggle(el, true));
      if (a === 'closeall') $$('.tl-e').forEach((el) => toggle(el, false));
      return;
    }
    const dec = e.target.closest('[data-dec]');
    if (dec && (!dec.classList.contains('ph') || state.done)) { openDec(dec.dataset.dec); return; }
    const head = e.target.closest('.tl-head');
    if (head) { toggle(head.closest('.tl-e')); return; }
    const j = e.target.closest('[data-to]');
    if (j) { goEntry(j.dataset.to); return; }
    const sc = e.target.closest('[data-scroll]');
    if (sc) { scrollToEl(root.querySelector('#' + sc.dataset.scroll)); return; }
    const r = e.target.closest('[data-src]');
    if (r) { goSource(r.dataset.src); return; }
    const row = e.target.closest('.h-row');
    if (row) selectClue(+row.dataset.clue);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target.closest('.ref[data-src], .ph[data-dec]');
    if (!t) return;
    e.preventDefault();
    if (t.dataset.src) goSource(t.dataset.src); else if (state.done) openDec(t.dataset.dec);
  });
  // links inside the shared drawer (jump to an entry, a source, or another decode page)
  const drawer = document.getElementById('drawer');
  if (drawer && !drawer.dataset.histWired) {
    drawer.dataset.histWired = '1';
    drawer.addEventListener('click', (e) => {
      if (!state.active) return;
      const j = e.target.closest('.h-jump[data-to]'), r = e.target.closest('[data-src]');
      if (j) { window.MH.closeDrawer(); goEntry(j.dataset.to); } else if (r) { window.MH.closeDrawer(); goSource(r.dataset.src); }
    });
  }

  // strand filter
  root.querySelectorAll('input[name="h-strand"]').forEach((inp) => inp.addEventListener('change', () => applyFilter(inp.value)));
  applyFilter('all');

  // reveal on scroll
  if (window.MH.reducedMotion || !('IntersectionObserver' in window)) $$('.rv').forEach((el) => el.classList.add('in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    $$('.rv').forEach((el) => io.observe(el));
  }

  selectClue(0);

  // the writing starts when the sheet is on screen, and pauses when it is not
  window.MH.whenVisible(sheet, (v) => { state.visible = v; sync(); });
  if (window.MH.reducedMotion) finish(); else restart(false);
}

function applyFilter(v) {
  const root = state.root; let n = 0;
  root.querySelectorAll('.tl-e').forEach((el) => { const on = v === 'all' || el.dataset.strand === v; el.hidden = !on; if (on) { n++; el.classList.add('in'); } });
  root.querySelectorAll('.tl-era').forEach((el) => { el.style.display = v === 'all' ? '' : 'none'; });
  const c = root.querySelector('.h-count'); if (c) c.textContent = v === 'all' ? `${n} moments` : `${n} of ${TL.filter((e) => e.id).length} moments`;
  state.filter = v;
}
function toggle(el, force) {
  const open = force === undefined ? !el.classList.contains('open') : force;
  el.classList.toggle('open', open);
  el.querySelector('.tl-head').setAttribute('aria-expanded', String(open));
  el.querySelector('.tl-body').hidden = !open;
}
function scrollToEl(el, block = 'start') {
  if (!el) return;
  el.scrollIntoView({ behavior: window.MH.reducedMotion ? 'auto' : 'smooth', block });
}
function goEntry(id) {
  const root = state.root, el = root.querySelector(`.tl-e[data-id="${id}"]`);
  if (!el) return;
  if (el.hidden) { root.querySelector('input[name="h-strand"][value="all"]').checked = true; applyFilter('all'); }
  toggle(el, true); el.classList.add('in');
  requestAnimationFrame(() => {
    const y = el.getBoundingClientRect().top + window.scrollY - 130;
    window.scrollTo({ top: y, behavior: window.MH.reducedMotion ? 'auto' : 'smooth' });
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  });
}
function goSource(k) {
  const li = state.root.querySelector(`[data-src-li="${k}"]`);
  if (!li) return;
  scrollToEl(li, 'center');
  state.root.querySelectorAll('.sources .hit').forEach((x) => x.classList.remove('hit'));
  li.classList.add('hit'); setTimeout(() => li.classList.remove('hit'), 2600);
}
function openDec(k) {
  const d = DEC[k]; if (!d) return;
  window.MH.drawer(d.t, d.h, d.k);
}
function selectClue(i) {
  const root = state.root, c = CLUES[i];
  root.querySelectorAll('.h-row').forEach((r, n) => r.classList.toggle('sel', n === i));
  root.querySelector('.h-why').innerHTML = `<p class="caps">${c.l} · ${c.n}</p><p>${c.w}</p>`;
}

/* ── the pen ── */
function delayFor(el) {
  const c = el.textContent, r = 0.6 + Math.random() * 0.8;
  if (el.classList.contains('brk')) return 260 + Math.random() * 160;
  if (c === '.' || c === ')') return 300 * r;
  if (c === ',' || c === '—' || c === '“' || c === '”') return 170 * r;
  if (c === ' ' || c === ' ') return 70 * r;
  return 34 * r;
}
function placeNib(el) {
  const s = state.sheet.getBoundingClientRect(), r = el.getBoundingClientRect();
  if (!s.width) return;
  const nibH = state.nib.getBoundingClientRect().height || s.width * 0.09;
  const x = r.right - s.left, y = r.top - s.top + r.height * 0.62 - nibH + (Math.random() * 2 - 1);
  state.nib.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
}
function step(now) {
  state.raf = 0;
  if (!state.running) return;
  let guard = 0;
  while (state.idx < state.chars.length && now >= state.next && guard++ < 6) {
    const el = state.chars[state.idx++];
    el.classList.add('on', 'wet');
    const old = state.chars[state.idx - 7]; if (old) old.classList.remove('wet');
    if (!el.classList.contains('brk')) placeNib(el);
    state.next = Math.max(state.next, now - 120) + delayFor(el);
  }
  if (state.idx >= state.chars.length) { finish(); return; }
  state.raf = requestAnimationFrame(step);
}
function sync() {
  const should = state.active && state.visible && !state.done && !window.MH.reducedMotion;
  if (should && !state.running) { state.running = true; state.next = performance.now() + 250; state.nib.classList.add('on'); if (!state.raf) state.raf = requestAnimationFrame(step); }
  if (!should && state.running) { state.running = false; if (state.raf) cancelAnimationFrame(state.raf); state.raf = 0; }
}
function restart(scroll = true) {
  if (window.MH.reducedMotion) { finish(); return; }
  state.done = false; state.idx = 0; state.running = false;
  if (state.raf) cancelAnimationFrame(state.raf); state.raf = 0;
  state.chars.forEach((c) => c.classList.remove('on', 'wet'));
  state.sheet.classList.remove('done');
  state.sheet.querySelectorAll('.ph').forEach((p) => { p.tabIndex = -1; p.removeAttribute('role'); });
  state.hint.textContent = '';
  state.nib.style.transform = `translate(${state.sheet.clientWidth * 0.2}px,0px)`;
  if (scroll) scrollToEl(state.sheet, 'center');
  sync();
}
function finish() {
  state.done = true; state.running = false;
  if (state.raf) cancelAnimationFrame(state.raf); state.raf = 0;
  state.chars.forEach((c) => { c.classList.add('on'); c.classList.remove('wet'); });
  state.idx = state.chars.length;
  state.nib.classList.remove('on');
  state.sheet.classList.add('done');
  state.sheet.querySelectorAll('.ph').forEach((p) => { p.tabIndex = 0; p.setAttribute('role', 'button'); });
  state.hint.textContent = 'Now touch any underlined phrase on the sheet.';
}

export function show() { state.active = true; if (state.root) sync(); }
export function hide() { state.active = false; if (state.root) sync(); }
