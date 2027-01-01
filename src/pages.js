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
        ${picture(stay.photos[0],{sizes:'(max-width: 759px) 78vw, 64vw'})}</span>
      <span class="index-name">${stay.name}</span><span class="index-detail"><span class="index-feature">${h(stay.line)}</span><span class="index-meta">${stay.type}, ${capacity(stay)}</span></span></a></li>`).join('')}</ul>
    <div class="index-controls reel-controls" hidden><button data-index-step="-1" aria-label="Previous stay">${arrow('back')}</button>
      <button data-index-step="1" aria-label="Next stay">${arrow('next')}</button></div></div></section>`;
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
    <section class="manifesto shell"><p class="lit-text">${lit('Somewhere past the last streetlight, evening stops being the end of the day. The water is warm. The oaks go quiet. Nothing is expected of you.')}</p></section>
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
