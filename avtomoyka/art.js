/* Рисунок автомойки: машина, которую отмывает посетитель */
const ART = (() => {
  const BODY = 'M78 372Q68 326 98 304 140 284 262 272 306 264 346 236 424 170 524 164 642 160 716 214 754 244 804 252 892 262 918 292 936 320 930 372 928 396 902 398H838A78 78 0 0 0 682 398H328A78 78 0 0 0 172 398H104Q82 396 78 372Z';
  const WIN = 'M364 242Q434 186 522 182H528V244L356 249ZM542 182Q634 180 694 226 706 238 698 243L542 244Z';
  const wheel = (x, a, b, c) => `<g transform="translate(${x} 400)"><circle r="63" fill="${a}"/><circle r="45" fill="${b}"/><circle r="38" fill="${a}"/>${[...Array(10)].map((_, i) => `<path d="M-4-10L-7-41H7L4-10Z" fill="${b}" transform="rotate(${i * 36})"/>`).join('')}<circle r="13" fill="${b}"/><circle r="6" fill="${c}"/></g>`;
  const clean = `<path d="${BODY}" fill="url(#paint)"/><path d="M90 346Q300 330 520 334T928 340L930 372Q928 396 902 398H838A78 78 0 0 0 682 398H328A78 78 0 0 0 172 398H104Q82 396 78 372Z" fill="#3d0812" opacity=".55"/><path d="${WIN}" fill="url(#glass)"/><path d="M380 238Q440 194 500 188L460 242ZM560 188Q600 188 630 200L590 241H560Z" fill="#fff" opacity=".2"/>
   <path d="M104 314Q330 280 530 284T914 306" stroke="#ffb9bd" stroke-width="5" fill="none" opacity=".75" stroke-linecap="round"/><path d="M356 232Q430 172 524 168 640 166 708 214" stroke="#ffd3d3" stroke-width="4" fill="none" opacity=".8" stroke-linecap="round"/><path d="M130 296Q190 286 250 280" stroke="#fff" stroke-width="5" opacity=".65" stroke-linecap="round" fill="none"/>
   <path d="M534 250V384M350 256Q336 320 346 384M704 250Q712 300 684 352" stroke="#3d0812" stroke-width="2.5" fill="none" opacity=".8"/><path d="M490 292h30M650 290h30" stroke="#ffd3d3" stroke-width="6" stroke-linecap="round" opacity=".85"/>
   <path d="M88 322Q110 304 154 300 148 320 92 330Z" fill="#f4fbff"/><path d="M924 308Q904 296 878 296 884 318 928 326Z" fill="#ff6a5e"/><path d="M350 246q-18-16-34-8 0 14 30 18z" fill="#8e1a2b"/>
   ${wheel(250, '#0a0e13', '#c9d6de', '#0a0e13')}${wheel(760, '#0a0e13', '#c9d6de', '#0a0e13')}`;
  let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  const mud = [...Array(150)].map(() => `<circle cx="${(90 + rnd() * 830).toFixed(0)}" cy="${(398 - rnd() * rnd() * 150).toFixed(0)}" r="${(1.5 + rnd() * rnd() * 11).toFixed(1)}" fill="${rnd() < .5 ? '#4a3a2c' : '#7c6650'}" opacity="${(.35 + rnd() * .5).toFixed(2)}"/>`).join('');
  const dirty = `<path d="${BODY}" fill="#6f5750"/><path d="${BODY}" fill="url(#dust)"/><path d="${WIN}" fill="#4b4f50"/><path d="M364 242Q434 186 522 182H528V200Q440 210 380 246ZM542 182Q634 180 694 226L690 232Q620 200 542 204Z" fill="#8c7b68" opacity=".55"/>
   <path d="M534 250V384M350 256Q336 320 346 384M704 250Q712 300 684 352" stroke="#3a2c25" stroke-width="2.5" fill="none" opacity=".8"/><path d="M88 322Q110 304 154 300 148 320 92 330Z" fill="#a99f8e"/><path d="M924 308Q904 296 878 296 884 318 928 326Z" fill="#7d4a3f"/><path d="M350 246q-18-16-34-8 0 14 30 18z" fill="#5d4a42"/>
   <g clip-path="url(#onbody)">${mud}</g>${wheel(250, '#2a231d', '#6f6253', '#2a231d')}${wheel(760, '#2a231d', '#6f6253', '#2a231d')}`;
  const foam = [...Array(46)].map((_, i) => { const y = 120 + i * 7.4, s = 12 + rnd() * 22; return `<circle cx="${(rnd() * 56 - 28).toFixed(0)}" cy="${y.toFixed(0)}" r="${s.toFixed(1)}" fill="${i % 3 ? '#f4fbff' : '#d3e9f3'}"/>` }).join('')
    + [...Array(12)].map(() => { const x = rnd() * 50 - 25, y = 140 + rnd() * 310, s = 5 + rnd() * 7; return `<path d="M${(x - s).toFixed(0)} ${y.toFixed(0)}a${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${s.toFixed(1)}-${s.toFixed(1)}" stroke="#fff" stroke-width="3" fill="none"/>` }).join('');
  const hero = `<svg viewBox="0 60 1000 520" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Машина: слева чистая, справа грязная">
  <defs>
    <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef6a76"/><stop offset=".34" stop-color="#cf2f43"/><stop offset=".62" stop-color="#a51c2f"/><stop offset="1" stop-color="#5b0d1a"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f8ba3"/><stop offset=".5" stop-color="#16262f"/><stop offset="1" stop-color="#0a141a"/></linearGradient>
    <linearGradient id="dust" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#a08a70" stop-opacity=".55"/><stop offset="1" stop-color="#4a3a2c" stop-opacity=".95"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22394a"/><stop offset="1" stop-color="#0c1620" stop-opacity="0"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1620" stop-opacity=".25"/><stop offset=".8" stop-color="#0c1620"/></linearGradient>
    <radialGradient id="lamp"><stop offset="0" stop-color="#7cc3de" stop-opacity=".3"/><stop offset="1" stop-color="#7cc3de" stop-opacity="0"/></radialGradient>
    <clipPath id="wet"><rect x="-1500" y="463" width="4000" height="112"/></clipPath><clipPath id="onbody"><path d="${BODY}"/></clipPath><clipPath id="done"><rect id="edge" x="-600" y="0" width="1160" height="700"/></clipPath>
    <g id="car"><g>${dirty}</g><g clip-path="url(#done)">${clean}</g></g>
  </defs>
  <ellipse cx="500" cy="300" rx="620" ry="250" fill="url(#lamp)"/>
  <rect x="-1500" y="462" width="4000" height="130" fill="url(#floor)"/>
  <g clip-path="url(#wet)"><use href="#car" transform="translate(0 926) scale(1 -1)" opacity=".5"/></g><rect x="-1500" y="463" width="4000" height="140" fill="url(#fade)"/>
  <ellipse cx="505" cy="464" rx="440" ry="9" fill="#03070a" opacity=".8"/>
  <use href="#car"/><g id="foam">${foam}</g>
</svg>`;
  const play = (el, pic) => {
    el.innerHTML = '<label for="wash">Потяните и отмойте машину</label><input id="wash" type="range" min="0" max="100" value="56">';
    const i = el.querySelector('input'), set = () => { const x = 60 + i.value * 8.9; i.style.setProperty('--v', i.value + '%'); pic.querySelector('#edge').setAttribute('width', 600 + x);
      const f = pic.querySelector('#foam'); f.setAttribute('transform', `translate(${x} 0)`); f.style.display = i.value < 3 || i.value > 97 ? 'none' : '' };
    i.addEventListener('input', set); set() };
  return { hero, play };
})();
