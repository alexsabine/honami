// The front page: Mai herself, the dedication, and four doors into the rest.
const DOORS = [
  ['history', 'History', 'Who made her', 'A Huguenot watchmaker at the sign of the Clock, Charing Cross; a handwritten note in Danish; and three hundred years of other people\'s mornings.', 'img/photos/dial.jpg', '50% 82%'],
  ['workings', 'Workings', 'How she goes', 'Turn her round, open her doors, take her to pieces and wind her up. Then play with the pendulum, the weights and the wheels.', 'img/photos/inside.jpg', '50% 30%'],
  ['aesthetic', 'Aesthetic', 'The gold garden', 'Pines, pavilions, peonies and one unexpected windmill. What a London japanner painted on her door, and what it meant.', 'img/photos/door.jpg', '50% 38%'],
  ['materials', 'Materials', 'Where she came from', 'Rewind her into oak trees, ore, lead, sheep\'s gut and the resin of an Indian insect, and follow each one home.', 'img/photos/side.jpg', '50% 22%'],
];
const CARE = [
  ['Finding her feet', 'A longcase clock that has moved house needs a little while to settle. She likes a firm, level floor, her back close to the wall, and a spot away from radiators, fires and strong sunlight, which dry out old wood and lacquer. If she stops in the first few weeks it is usually the floor and not her: check she is standing upright, start the pendulum with a gentle push, and listen.'],
  ['Winding', 'Once a week, on the same day. Open the hood door, fit the crank key on one of the two squares in the dial and turn it steadily the way it goes willingly, watching the weight rise through the trunk door. Stop while the top of the weight is still a hand\'s breadth below the wooden seat-board. Then do the other square. The right-hand square is the clock; the left-hand one is the bell.'],
  ['Setting the time', 'Move the long minute hand only, with a fingertip, and forwards. Pause at each hour and let her finish striking before you go on. The hour hand follows by itself.'],
  ['The date', 'The little window above VI shows the day of the month. She assumes every month has thirty-one days, so on the first of March, May, July, October and December she will be behind, and needs moving on. Do it in the daytime: for a few hours around midnight the wheels are busy changing it themselves.'],
  ['Fast or slow', 'Under the pendulum bob is a small nut. Screwing it up, which shortens the pendulum, makes her gain; letting it down makes her lose. A little at a time, then leave her for a week before judging.'],
  ['Her voice', 'Listen to the tick as she gets used to the room. It should be even: tick… tock… tick… tock. If it limps (tick-tock…… tick-tock) she is not standing quite upright, and a sliver of card under one side of the plinth usually cures it.'],
  ['And as the years go by', 'Every few years a clockmaker should clean and oil the movement and look at the gut lines. Oil dries, and a three-hundred-year-old pivot deserves fresh oil more than most things do.'],
];

export async function init(root) {
  root.innerHTML = `
  <section class="hero"><div class="wrap hero-grid">
    <div class="hero-text">
      <p class="caps">A longcase clock · London · about 1720</p>
      <h1><span class="gilt auto">Mai Higgins</span></h1>
      <p class="lead">She was made in London some three hundred years ago and signed on her dial by Simon De Charmes, a Huguenot refugee. Her case is black japan, painted with a gold garden. She keeps time with a falling weight and a swinging pendulum, and nothing else.</p>
      <p class="lead">This is a book about her, to wander about in.</p>
      <div class="row" style="margin-top:22px"><a class="btn gold" href="#workings">See how she goes</a><a class="btn" href="#history">Begin with her story</a></div>
      <p class="verse">For Mum.</p>
    </div>
    <figure class="hero-plate plate dark" id="mai-plate">
      <div class="shimmer-wrap">
        <img src="img/mai/whole.jpg" alt="Mai Higgins: a tall black japanned longcase clock with gilt chinoiserie decoration and a square brass dial, standing against a cream wall." width="720" height="1600">
        <div class="gold-sheen" aria-hidden="true"></div>
      </div>
      <figcaption>Mai, at home. Pass a hand across her and the gold will catch the light.</figcaption>
    </figure>
  </div></section>
  <div class="rule"></div>

  <section class="band"><div class="wrap">
    <p class="caps">Four doors</p>
    <h2>Where would you like to <em>look</em>?</h2>
    <div class="doors">
      ${DOORS.map(([tab, title, kicker, text, img, pos]) => `
      <a class="door lacquer" href="#${tab}">
        <i class="spray tl"></i><i class="spray br"></i>
        <span class="door-img" style="background-image:url(${img});background-position:${pos}"></span>
        <span class="caps">${kicker}</span>
        <h3 class="gilt gilt-on-hover">${title}</h3>
        <p>${text}</p>
        <span class="door-go">Open</span>
      </a>`).join('')}
    </div>
  </div></section>

  <section class="band wash"><div class="wrap split">
    <div>
      <p class="caps">The dedication</p>
      <h2>For <em>Mum</em></h2>
      <p class="lead" style="margin-top:14px">You opened The Playroom Nursery and Pre-School in 2001 and ran it for a quarter of a century. More children than anyone could count learned to play, and to be looked after, in your care.</p>
      <p>This clock is your retirement present to yourself. This book about her is mine to you. Everything in it is made to be poked, turned over and taken apart, which seemed right.</p>
    </div>
    <div class="lacquer name-card">
      <i class="spray tr"></i><i class="spray bl"></i>
      <p class="caps">Her name</p>
      <h3 class="gilt auto">Why Higgins?</h3>
      <p>After Mr Higgins, in Pat Hutchins's picture book <em>Clocks and More Clocks</em> (1970). He finds a clock in his attic and, to be sure it is right, buys another for the bedroom; then another, and another. Each seems to disagree with the last, because it takes him a minute to walk between them.</p>
      <p>One good clock is enough. This one is Mai.</p>
      <div class="row"><a class="btn sm" href="#workings">Mr Higgins's problem is a game on the Workings page</a></div>
    </div>
  </div></section>

  <section class="band"><div class="wrap split">
    <div>
      <p class="caps">Living with her</p>
      <h2>Helping Mai <em>settle in</em></h2>
      <p class="lead" style="margin-top:14px">She has lived in a good many rooms in three hundred years, and yours is her newest. Give her a steady place to stand and five minutes a week, and she will soon feel at home.</p>
      <p class="honest">These are the usual habits for an eight-day London longcase. A clockmaker who has seen Mai's own movement may add to them, and their word comes first.</p>
    </div>
    <div>${CARE.map(([t, x], i) => `<details class="drill" ${i ? '' : 'open'}><summary>${t}</summary><div><p>${x}</p></div></details>`).join('')}</div>
  </div></section>`;

  // gold that catches the light under the pointer
  const plate = root.querySelector('#mai-plate'), sheen = plate.querySelector('.gold-sheen');
  const move = (e) => { const r = sheen.getBoundingClientRect(); sheen.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%'); sheen.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%'); sheen.classList.add('lit'); };
  plate.addEventListener('pointermove', move); plate.addEventListener('pointerdown', move);
  plate.addEventListener('pointerleave', () => sheen.classList.remove('lit'));
}
