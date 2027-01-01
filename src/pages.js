import { airbnbListing, bookingFor, bookingPanel } from './booking.js';
import { capacity, amenities, arrow, eyebrow, escapeHtml as h, lit, picture, pageIntro, photo, splitFeature, stayCard, stayPath } from './components.js';
import { guide, instagram, paymentSafety, reviewSnapshot } from '../data/editorial.js';

// Cut-outs that stand in front of type. Each matches its photograph pixel for pixel.
const layers = {
  dome: {alt:'Treehouse Serenity Dome glowing on its raised deck at dusk, string lights beneath it',
    back:'/images/serenity-1-wide-960.avif 960w, /images/serenity-1-wide-1280.avif 1280w, /images/serenity-1-wide-2560.avif 2560w',
    front:'/images/serenity-front-960.avif 960w, /images/serenity-front-1440.avif 1440w, /images/serenity-front-2560.avif 2560w'},
  moon: {back:'/images/lunar-night-720.avif 720w, /images/lunar-night-1440.avif 1440w',
    front:'/images/lunar-night-front-720.avif 720w, /images/lunar-night-front-1440.avif 1440w'}
};
export const heroLayers = layers.dome;
export const heroSizes = '(max-aspect-ratio: 1) 215vw, max(100vw, 125svh)';
const finaleSizes = 'max(100vw, 122svh)';
const first = srcset => srcset.split(' ')[0];

// Hill Country ridgelines in one hue, far to near. Drawn, so nobody mistakes them for a view from a stay.
const hills = `<div class="hills" aria-hidden="true">
    <svg class="stars" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMin slice"><g fill="#fff1dc"><circle cx="148" cy="420" r="1.3" opacity="0.31"/><circle cx="1193" cy="29" r="1.3" opacity="0.38"/><circle cx="185" cy="282" r="0.9" opacity="0.29"/><circle cx="1193" cy="31" r="1.3" opacity="0.60"/><circle cx="241" cy="292" r="0.9" opacity="0.59"/><circle cx="1458" cy="32" r="1.3" opacity="0.29"/><circle cx="421" cy="254" r="1.3" opacity="0.57"/><circle cx="368" cy="357" r="0.7" opacity="0.30"/><circle cx="614" cy="268" r="0.9" opacity="0.78"/><circle cx="863" cy="20" r="1.3" opacity="0.30"/><circle cx="1142" cy="293" r="0.9" opacity="0.45"/><circle cx="717" cy="304" r="0.9" opacity="0.60"/><circle cx="934" cy="35" r="0.7" opacity="0.82"/><circle cx="970" cy="356" r="1.3" opacity="0.29"/><circle cx="1497" cy="359" r="0.9" opacity="0.64"/><circle cx="1395" cy="420" r="0.9" opacity="0.42"/><circle cx="790" cy="342" r="0.9" opacity="0.26"/><circle cx="1011" cy="30" r="0.7" opacity="0.71"/><circle cx="264" cy="378" r="0.7" opacity="0.49"/><circle cx="1016" cy="41" r="0.7" opacity="0.52"/><circle cx="734" cy="349" r="0.9" opacity="0.82"/><circle cx="309" cy="42" r="0.7" opacity="0.34"/><circle cx="1055" cy="316" r="1.3" opacity="0.66"/><circle cx="986" cy="324" r="0.9" opacity="0.29"/><circle cx="696" cy="307" r="0.7" opacity="0.31"/><circle cx="744" cy="314" r="0.7" opacity="0.29"/><circle cx="425" cy="314" r="0.9" opacity="0.34"/><circle cx="954" cy="245" r="0.9" opacity="0.44"/><circle cx="542" cy="245" r="1.3" opacity="0.35"/><circle cx="1413" cy="278" r="0.7" opacity="0.70"/><circle cx="610" cy="329" r="0.7" opacity="0.67"/><circle cx="534" cy="265" r="0.9" opacity="0.79"/><circle cx="728" cy="395" r="0.7" opacity="0.57"/><circle cx="1595" cy="257" r="0.9" opacity="0.63"/><circle cx="1255" cy="415" r="0.7" opacity="0.73"/><circle cx="820" cy="378" r="0.7" opacity="0.37"/><circle cx="57" cy="404" r="0.9" opacity="0.53"/><circle cx="396" cy="354" r="1.3" opacity="0.82"/><circle cx="915" cy="413" r="1.3" opacity="0.84"/><circle cx="746" cy="41" r="0.7" opacity="0.31"/><circle cx="1278" cy="312" r="0.7" opacity="0.54"/></g></svg>
    <span class="moon"></span>
    <svg class="ridge" style="--d:0" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><path fill="#4d5a8c" d="M0 900 L0 241.4 20 240.6 40 240.5 60 239.8 80 238.8 100 238.6 120 239.6 140 240.9 160 241.2 180 240.3 200 239.8 220 241.4 240 244.8 260 248.5 280 251.1 300 252.7 320 254.6 340 257.2 360 259.6 380 260.3 400 259.3 420 258.3 440 259.1 460 261.8 480 265.2 500 267.9 520 270.1 540 273.2 560 277.4 580 281.7 600 284.4 620 285.3 640 285.8 660 287.5 680 290.8 700 294.2 720 296.6 740 298.1 760 299.9 780 302.4 800 304.5 820 304.4 840 301.9 860 298.4 880 295.7 900 294.2 920 293.1 940 291.3 960 289.3 980 288.4 1000 289.3 1020 290.9 1040 291.4 1060 290.4 1080 289.0 1100 289.0 1120 290.9 1140 293.5 1160 295.8 1180 298.1 1200 301.7 1220 307.3 1240 313.5 1260 318.5 1280 321.3 1300 323.0 1320 325.0 1340 328.0 1360 330.7 1380 332.4 1400 333.5 1420 335.5 1440 339.3 1460 343.9 1480 347.4 1500 348.9 1520 349.4 1540 350.3 1560 352.2 1580 354.0 1600 354.9 L1600 900Z"/></svg>
    <svg class="ridge" style="--d:1" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><path fill="#3b4677" d="M0 900 L0 392.5 20 392.1 40 392.1 60 393.3 80 394.6 100 394.2 120 392.1 140 390.5 160 391.4 180 394.5 200 397.7 220 399.3 240 399.4 260 399.5 280 400.3 300 400.5 320 398.4 340 394.0 360 389.4 380 386.9 400 387.0 420 387.7 440 387.5 460 386.7 480 387.0 500 389.0 520 391.4 540 392.2 560 391.0 580 389.9 600 391.1 620 394.9 640 399.5 660 403.2 680 406.1 700 409.7 720 414.5 740 418.8 760 420.5 780 418.9 800 415.9 820 413.7 840 412.8 860 411.9 880 409.4 900 406.0 920 403.3 940 402.0 960 400.9 980 397.7 1000 391.8 1020 384.8 1040 379.2 1060 375.6 1080 372.7 1100 369.2 1120 365.4 1140 363.2 1160 363.3 1180 364.3 1200 363.5 1220 359.9 1240 354.9 1260 350.5 1280 347.4 1300 344.3 1320 339.9 1340 334.8 1360 330.8 1380 329.2 1400 328.7 1420 326.8 1440 322.5 1460 317.0 1480 312.5 1500 309.8 1520 307.6 1540 304.8 1560 302.2 1580 301.7 1600 304.6 L1600 900Z"/></svg>
    <svg class="ridge" style="--d:2" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><path fill="#2b3460" d="M0 900 L0 433.8 20 432.2 40 429.2 60 426.9 80 427.7 100 431.1 120 434.1 140 434.5 160 432.3 180 429.6 200 427.4 220 424.6 240 419.1 260 411.1 280 403.1 300 397.8 320 395.4 340 393.5 360 389.8 380 384.8 400 380.5 420 378.1 440 376.3 460 373.0 480 368.0 500 364.0 520 363.7 540 367.2 560 372.2 580 376.3 600 379.6 620 383.8 640 389.7 660 395.6 680 399.0 700 399.4 720 399.1 740 401.0 760 405.5 780 410.6 800 414.2 820 416.6 840 419.6 860 424.3 880 429.2 900 431.6 920 431.1 940 429.9 960 431.0 980 435.2 1000 440.7 1020 445.4 1040 449.7 1060 455.4 1080 463.3 1100 471.6 1120 477.3 1140 479.4 1160 479.8 1180 481.1 1200 484.0 1220 487.1 1240 488.2 1260 487.9 1280 488.2 1300 490.1 1320 492.2 1340 491.5 1360 486.9 1380 480.3 1400 474.5 1420 470.8 1440 467.7 1460 463.7 1480 459.4 1500 457.3 1520 458.5 1540 461.6 1560 463.7 1580 463.0 1600 461.0 L1600 900Z"/></svg>
    <svg class="ridge" style="--d:3" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><path fill="#1b2244" d="M0 900 L0 481.9 20 478.7 40 476.4 60 478.0 80 483.3 100 490.1 120 496.0 140 501.2 160 507.6 180 515.9 200 524.0 220 529.5 240 532.0 260 534.0 280 538.0 300 544.5 320 551.1 340 555.7 360 558.5 380 561.7 400 565.8 420 569.3 440 569.5 460 566.1 480 561.5 500 558.9 520 559.0 540 559.9 560 559.8 580 559.1 600 560.1 620 563.4 640 567.3 660 568.7 680 566.9 700 563.8 720 562.3 740 563.0 760 564.1 780 563.7 800 562.2 820 561.8 840 563.4 860 565.0 880 563.7 900 558.5 920 551.1 940 544.7 960 540.1 980 535.8 1000 530.4 1020 524.6 1040 521.0 1060 520.8 1080 522.5 1100 522.9 1120 520.7 1140 517.4 1160 515.7 1180 516.4 1200 517.7 1220 518.0 1240 517.8 1260 519.7 1280 524.8 1300 531.5 1320 536.3 1340 537.7 1360 536.7 1380 535.7 1400 535.5 1420 534.5 1440 531.0 1460 526.0 1480 522.2 1500 521.5 1520 522.8 1540 522.9 1560 520.3 1580 516.1 1600 512.7 L1600 900Z"/></svg>
    <svg class="ridge" style="--d:4" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><path fill="#0c0e1a" d="M0 900 L0 593.7 20 593.5 40 595.2 60 597.6 80 598.6 100 597.8 120 597.7 140 600.2 160 604.7 180 607.8 200 607.2 220 603.9 240 601.1 260 600.8 280 601.9 300 602.3 320 601.8 340 602.8 360 607.5 380 615.1 400 622.0 420 625.6 440 626.0 460 626.2 480 627.6 500 629.2 520 628.6 540 625.7 560 623.2 580 623.6 600 626.4 620 628.7 640 627.6 660 623.6 680 619.4 700 616.8 720 614.8 740 611.3 760 606.3 780 602.6 800 603.3 820 608.1 840 614.1 860 618.4 880 620.9 900 623.8 920 628.6 940 633.7 960 636.5 980 636.8 1000 637.0 1020 640.2 1040 646.5 1060 652.9 1080 656.7 1100 657.7 1120 658.1 1140 659.3 1160 659.9 1180 657.5 1200 651.6 1220 645.2 1240 641.8 1260 641.9 1280 643.3 1300 643.4 1320 642.2 1340 641.7 1360 643.3 1380 645.4 1400 645.0 1420 641.3 1440 636.8 1460 634.7 1480 636.0 1500 638.2 1520 638.6 1540 637.3 1560 636.1 1580 636.2 1600 636.0 L1600 900Z"/></svg></div>`;

function hour(stay, image, {label, title, copy, href, link}) {
  return `<section class="hour" aria-label="${label}"><div class="hour-frame">${picture(image)}</div>
    <div class="hour-copy shell"><p class="hour-label">${label}</p><h2>${title}</h2><p class="hour-text">${copy}</p><a class="text-link" href="${href}">${link}</a></div>
    ${href === stayPath(stay) ? '' : `<a class="hour-place" href="${stayPath(stay)}">${stay.name}</a>`}</section>`;
}

function stayIndex(stays) {
  return `<section class="stage" id="featured" aria-labelledby="index-title"><div class="shell stage-inner">
    <div class="stage-head"><h2 id="index-title">Ten places to disappear</h2>
      <a class="text-link" href="/stays/#collection">See them side by side</a></div>
    <ul class="stay-index">${stays.map(stay => `<li><a class="index-link" href="${stayPath(stay)}" data-cursor="Enter">
      <span class="index-image stay-frame" style="view-transition-name:stay-${stay.slug}">
        ${picture(stay.photos[0],{sizes:'(max-width: 759px) 90vw, 58vw'})}</span>
      <span class="index-name">${stay.name}</span><span class="index-detail"><span class="index-feature">${h(stay.line)}</span><span class="index-meta">${stay.type}, ${capacity(stay)}</span></span></a></li>`).join('')}</ul></div></section>`;
}

export function home(stays) {
  const bySlug = slug => stays.find(stay => stay.slug === slug);
  const morning = bySlug('pecan-haven');
  const evening = bySlug('oak-retreat');
  const largest = Math.max(...stays.map(stay => stay.guests));
  return `<section class="hero" aria-labelledby="hero-title" data-hero>
    <div class="hero-scene">
      <img class="hero-back" src="${first(layers.dome.back)}" srcset="${layers.dome.back}" sizes="${heroSizes}" width="2560" height="1920" alt="${layers.dome.alt}" fetchpriority="high">
      <h1 id="hero-title"><span>Let it</span> <span>get dark</span></h1>
      <img class="hero-front" src="${first(layers.dome.front)}" srcset="${layers.dome.front}" sizes="${heroSizes}" width="2560" height="806" alt="Foreground of the same view" aria-hidden="true">
    </div>
    <div class="hero-body shell">
      <p>Ten private hideaways in the Texas Hill Country, made for the hours after sunset.</p>
      <form class="finder" action="/stays/#collection" method="get"><label for="finder-guests">Who’s coming?</label>
        <select id="finder-guests" name="guests"><option value="2">Just the two of us</option><option value="4">Up to four</option><option value="6">Up to six</option><option value="${largest}">Everyone, up to ${largest}</option></select>
        <button class="button" type="submit">Find our stay</button></form>
      <p class="finder-note">Near Fredericksburg. A private hot tub at every stay.</p>
    </div></section>
    <section class="manifesto">${hills}<p class="lit-text shell">${lit('Somewhere past the last streetlight, evening stops being the end of the day. The water is warm. The oaks go quiet. Nothing is expected of you.')}</p></section>
    ${stayIndex(stays)}
    <div class="hours">
    ${hour(morning, morning.photos[1], {label:'Morning',title:'Nothing until noon',copy:'Let the coffee go cold while the light moves across the floor. The vineyards and the old dance hall will still be there when you’re ready.',href:'/experiences/',link:'Open the field guide'})}
    ${hour(evening, evening.photos[2], {label:'Evening',title:'Stay for the last color',copy:'The hammock has slowed to almost nothing. The water is warm, the sky is doing something it will never do again, and supper can wait.',href:stayPath(evening),link:'Spend it at Oak Retreat'})}
    ${hour(morning, morning.photos[0], {label:'Night',title:'Then, the stars',copy:'Up in the branches, the whole world shrinks to lamplight and whoever you brought with you.',href:stayPath(morning),link:'Climb up to Pecan Haven'})}
    </div>
    <section class="proof" aria-label="Airbnb guest ratings"><div class="proof-inner shell">
      <p class="proof-number">${reviewSnapshot.hostReviews}</p>
      <div class="proof-copy"><h2>guest reviews, and counting</h2>
      <p>Averaging ${reviewSnapshot.hostRating} out of 5. Hosted by Victoria, an Airbnb Superhost, with ${stays.filter(stay => stay.favorite).length} of our ${stays.length} stays named Guest Favorites.</p>
      <p class="proof-source">Airbnb, ${reviewSnapshot.date}</p></div></div></section>
    <section class="doubts shell" aria-labelledby="doubts-title"><h2 id="doubts-title">Go on, ask</h2>
      <dl><div><dt>Will we hear the neighbors?</dt><dd>Once in a while, but it’s uncommon. The domes and tents sit about 150 to 300 feet apart, with no line of sight between them.</dd></div>
      <div><dt>Are we too far from everything?</dt><dd>Allow about 22 minutes from the domes and tents to downtown Fredericksburg.</dd></div>
      <div><dt>Can the dog come?</dt><dd>Yes, to ${new Intl.ListFormat('en-US').format(stays.filter(stay => stay.petsAllowed).map(stay => stay.name))}. Service animals are welcome everywhere.</dd></div></dl>
      <a class="text-link" href="/faq/">More answers</a></section>
    <section class="finale" aria-labelledby="finale-title"><div class="finale-scene">
      <img src="${first(layers.moon.back)}" srcset="${layers.moon.back}" sizes="${finaleSizes}" width="1440" height="1080" alt="${h(bySlug('lunar-dome').photos[3].alt)}" loading="lazy">
      <h2 id="finale-title">Stay</h2>
      <img class="finale-front" src="${first(layers.moon.front)}" srcset="${layers.moon.front}" sizes="${finaleSizes}" width="1440" height="1080" alt="Foreground of the same view" aria-hidden="true" loading="lazy"></div>
      <div class="finale-copy shell"><p>The light’s already on.</p><div><a class="button" href="/stays/#collection">Find your stay</a>
      <a class="text-link" href="/contact/">Ask your hosts</a></div></div></section>`;
}

export function collection(stays) {
  const allHaveHotTubs = stays.every(stay => stay.hotTub);
  return `${pageIntro('Stay Eden · Fredericksburg','Ten ways to <em>slip away</em>','Two of you beneath the trees, or everyone you know around one fire.')}
    <section class="shell collection" id="collection" aria-label="Stay collection">
      ${allHaveHotTubs ? '<p class="collection-amenity">Every stay has a private hot tub.</p>' : ''}
      <form class="filters" hidden><label class="guest-filter">Guests <select name="guests">
      <option value="0">Any group size</option>${Array.from({length:16}, (_,i) => {
        const n = i + 1;
        return `<option value="${n}">${n} ${n === 1 ? "guest" : "guests"}</option>`;
      }).join("")}</select></label>
      ${allHaveHotTubs ? '' : '<label class="check"><input type="checkbox" name="tub"> Private hot tub</label>'}
      <label class="check"><input type="checkbox" name="pool"> Cowboy pool</label>
      <button class="reset" type="reset">Clear filters</button></form>
      <h2 class="result-count" aria-live="polite"><span data-count>${stays.length} stays</span></h2>
      <div class="card-grid">${stays.map((s, i) => stayCard(s,{filter:true,priority:i === 0})).join('')}</div>
      <div class="empty" hidden><p>There are no stays with this combination. Try another group size or clear your filters.</p><button class="button dark" data-clear>Show all stays</button></div>
    </section>`;
}

export function unit(stay, bundle, next) {
  const booking = bookingFor(stay);
  const hero = stay.photos[0];
  const framed = hero.framed;
  const detail = stay.photos[1];
  const portrait = detail.height > detail.width;
  const stills = [...stay.photos.slice(2), ...stay.photos.slice(0, 2)];
  const facts = [capacity(stay), stay.type];
  if (stay.hotTub) facts.push(stay.amenities.includes('Two private hot tubs') ? 'Two private hot tubs' : 'Private hot tub');
  if (stay.cowboyPool) facts.push('Cowboy pool');
  return `<section class="unit-hero${framed ? ' framed' : ''}"><div class="unit-still stay-frame" style="view-transition-name:stay-${stay.slug}">
      ${picture(hero,{priority:true, sizes:framed ? '(min-width: 760px) min(54vw, 64rem), 89vw' : '100vw'}, !framed)}</div>
    <div class="unit-title shell">${eyebrow(stay.type + ' · ' + capacity(stay))}<h1>${stay.name}</h1><p class="unit-line">${h(stay.line)}</p>
      <a class="text-link" href="/stays/">All stays</a></div></section>
    <div class="booking-bar"><div class="shell"><span>${stay.name}</span><small><span class="sr-only">Rated </span>${stay.rating.toFixed(2)}<span class="sr-only"> out of five</span> <span aria-hidden="true">★</span></small>
      <a class="button dark" href="#availability">${booking.label}</a></div></div>
    <section class="unit-intro shell"><h2 class="sr-only">The feeling</h2><p class="lit-text">${lit(stay.story)}</p>
      <ul class="fact-row">${facts.map(fact => `<li>${h(fact)}</li>`).join('')}</ul></section>
    <figure class="unit-spread shell${portrait ? ' portrait' : ''}">${picture(detail,{sizes:portrait ? 'min(89vw, 34rem)' : 'min(89vw, 90rem)'})}<figcaption>${h(detail.caption)}</figcaption></figure>
    <div class="shell unit-body"><div><section class="unit-section"><h2>What’s here</h2><p class="unit-facts">${stay.description}</p><ul class="amenities">${amenities(stay).map(item => `<li>${h(item)}</li>`).join('')}</ul></section>
    <section class="unit-section"><h2>House rules</h2><p>Plan for up to ${stay.guests} overnight guests when booking. ${stay.petsAllowed ? 'Airbnb lists pets as welcome here.' : 'Airbnb lists this stay as pet-free.'} Service animals are welcome.</p>
      ${stay.disclosesUngatedWater ? '<p>The Airbnb listing notes a pool or hot tub without a gate or lock.</p>' : ''}
      <a class="text-link" href="${booking.url}">Read the Airbnb house rules</a></section>
    <section class="unit-section"><h2>Guest reviews</h2><p class="review"><span>${stay.rating.toFixed(2)}</span> / 5 · ${stay.reviews} Airbnb reviews</p>
    <p>${stay.favorite ? 'An Airbnb Guest Favorite. ' : ''}Ratings from ${reviewSnapshot.date}. <a href="${booking.url}">Read reviews on Airbnb</a>.</p></section>
    <section class="unit-extra"><img src="${bundle.src}" width="${bundle.width}" height="${bundle.height}" alt="${h(bundle.alt)}" loading="lazy">
      <div>${eyebrow('Arrival bundle')}<h2>Wine &amp; early check-in</h2><p>$75 per bundle, subject to availability.</p>
        <a class="text-link" href="/extras/">Bundle details</a></div></section></div>
    ${bookingPanel(stay)}</div>
    <section class="shell gallery-section"><div class="section-heading"><h2>Stills</h2>
      <div class="reel-controls" hidden><button data-reel="-1" aria-label="Scroll gallery back">${arrow('back')}</button><button data-reel="1" aria-label="Scroll gallery forward">${arrow('next')}</button></div></div>
    <div class="gallery">${stills.map((image, i) => `<figure style="--ratio:${(image.width / image.height).toFixed(3)}"><a href="${image.src}" data-photo="${i}" data-caption="${h(image.caption)}" data-cursor="Open" aria-label="Enlarge photo ${i+1}. ${h(image.alt)}">${photo(image,{sizes:'(min-width: 760px) 60vw, 82vw'})}</a><figcaption>${h(image.caption)}</figcaption></figure>`).join('')}</div>
    <dialog class="lightbox" aria-labelledby="gallery-name"><div class="lightbox-bar"><h3 id="gallery-name">${stay.name}</h3><button type="button" data-close>Close</button></div>
    <div class="lightbox-content"></div><div class="lightbox-controls"><button type="button" data-step="-1" aria-label="Previous photo">${arrow('back')}</button><p data-gallery-status aria-live="polite"></p><button type="button" data-step="1" aria-label="Next photo">${arrow('next')}</button></div></dialog>
    </section>
    <section class="next-stay"><a href="${stayPath(next)}" data-cursor="Enter">${photo(next.photos[0])}<span class="next-copy shell"><span>Or wander on to</span><strong>${next.name}</strong><em>${h(next.line)}</em></span></a></section>`;
}

export function experiences() {
  return `${pageIntro('Fredericksburg & beyond','The field <em>guide</em>','An afternoon among the vines, a little live music or a quiet hour on a trail. Four places to build a Hill Country day around.')}
    <section class="shell guide-list" aria-label="Destinations">${guide.map(item => `<article class="guide-entry">${eyebrow(item.place)}<div><h2>${item.name}</h2><p>${item.text}</p><a class="text-link" href="${item.url}">${item.label}</a></div></article>`).join('')}</section>`;
}

export function extras(stays) {
  return `${pageIntro('Stay extras','Begin before <em>the beginning</em>','Enjoy a glass of wine and an earlier arrival in the Hill Country.')}
    <section class="shell editorial-split"><div class="editorial-photo">${picture(stays.find(s => s.slug === 'cherry-cove').photos[3],{priority:true,sizes:'(min-width: 800px) 50vw, 100vw'})}</div>
    <div class="editorial-copy">${eyebrow('The arrival bundle')}<h2>Wine &amp;<br><em>early check-in</em></h2><p class="price">$75 <span>per bundle</span></p>
    <p>Pair wine with an earlier arrival. Once you’ve reserved your stay, ask for the bundle in your Airbnb message thread. Your host will confirm availability and the check-in time.</p><p>${paymentSafety}</p>
    <a class="button dark" href="/contact/">Contact your host</a></div></section>`;
}

export function about(stays) {
  return `${pageIntro('About Stay Eden','At home <em>among the oaks</em>','Stay Eden is a collection of ten private stays in the Texas Hill Country, hosted by Victoria and Henry.')}
    ${splitFeature({image:stays[5].photos[0], label:'The property', title:'Room enough <em>to forget the neighbors</em>', text:'At the glamping property, canvas tents and geodesic domes sit about 150 to 300 feet apart. Some decks look out into the branches. Others open to a cowboy pool or a hammock chair for two.',href:'/stays/',cta:'Explore the collection',priority:true})}
    <section class="narrow section"><h2>Your hosts</h2><p>Victoria is the Airbnb Superhost behind the collection, with Henry as co-host. Stay Eden is operated by Abenteuer Management (Alford &amp; Pruitt Investments LLC).</p>
    <p>Reach out with questions about a particular stay or help planning an arrival.</p><a class="text-link" href="/contact/">Get in touch</a></section>`;
}

export function contact(stays) {
  return `${pageIntro('Contact','Say <em>hello</em>','Victoria and Henry can help you choose a stay or plan an arrival.')}
    <div class="shell contact-layout"><section><h2>Before you book</h2><p>Choose your stay below, then use “Contact host” on its Airbnb listing to ask about dates, amenities or access.</p>
    <ul class="contact-list">${stays.map(s => `<li><a href="${airbnbListing(s)}">${s.name}</a></li>`).join('')}</ul></section>
    <aside class="contact-aside"><h2>Already booked?</h2><p>For arrival details or the $75 wine and early check-in bundle, message your host in your existing reservation thread.</p><p>${paymentSafety}</p>
    <a class="button dark" href="https://www.airbnb.com/trips">Open Airbnb trips</a><hr><p>Find us on Instagram</p><a class="text-link" href="${instagram}">@stayeden_fredericksburgtx</a></aside></div>`;
}

export function faqs(faq) {
  return `${pageIntro('Planning your stay','Before <em>you ask</em>','Details about the properties, reservations and getting here.')}
    <section class="shell faq-section" aria-label="Frequently asked questions">${faq.map(([question,answer]) => `<details><summary>${h(question)}<span aria-hidden="true"></span></summary><p>${h(answer)}</p></details>`).join('')}
    <p class="more-help">Have a question about a specific stay? <a href="/contact/">Ask the hosts</a>.</p></section>`;
}

export function missing(stays) {
  const image = stays.find(s => s.slug === 'lunar-dome').photos[0];
  return `<section class="unit-hero"><div class="unit-still">${picture(image,{priority:true},true)}</div>
    <div class="unit-title shell">${eyebrow('404 · Page not found')}<h1>Lost in <em>the hills</em></h1><a class="button light" href="/stays/">Find your stay</a></div></section>`;
}
