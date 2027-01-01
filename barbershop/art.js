/* Рисунки барбершопа: вращающийся столб и стрижки */
const ART = (() => {
  const band = (y, c) => `<path d="M220 ${y}L380 ${y - 130}V${y - 80}L220 ${y + 50}Z" fill="${c}"/>`;
  let bands = '';
  for (let i = 0; i < 7; i++) bands += band(120 + i * 200, '#a92f38') + band(220 + i * 200, '#2a4563');
  const hero = `<svg viewBox="40 0 520 820" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Столб барбершопа">
  <defs>
    <clipPath id="tube"><rect x="222" y="150" width="156" height="500"/></clipPath>
    <linearGradient id="gl"><stop offset="0" stop-color="#0c0807" stop-opacity=".82"/><stop offset=".2" stop-color="#0c0807" stop-opacity=".12"/><stop offset=".3" stop-color="#fff" stop-opacity=".5"/><stop offset=".38" stop-color="#fff" stop-opacity=".04"/><stop offset=".68" stop-color="#0c0807" stop-opacity=".16"/><stop offset="1" stop-color="#0c0807" stop-opacity=".88"/></linearGradient>
    <linearGradient id="br"><stop offset="0" stop-color="#3a2415"/><stop offset=".26" stop-color="#e9c795"/><stop offset=".4" stop-color="#b98650"/><stop offset=".72" stop-color="#7a5230"/><stop offset="1" stop-color="#2a190e"/></linearGradient>
    <radialGradient id="lit"><stop offset="0" stop-color="#dca36a" stop-opacity=".34"/><stop offset="1" stop-color="#dca36a" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="300" cy="400" rx="290" ry="400" fill="url(#lit)"/>
  <path d="M378 218h70q16 0 16 16v332q0 16-16 16h-70v-20h62q4 0 4-4V242q0-4-4-4h-62z" fill="#5d3f27"/><rect x="452" y="188" width="34" height="424" rx="6" fill="url(#br)"/>
  <rect x="222" y="150" width="156" height="500" fill="#f1e6d8"/>
  <g clip-path="url(#tube)"><g class="roll">${bands}</g></g>
  <rect x="222" y="150" width="156" height="500" fill="url(#gl)"/>
  <path d="M204 118h192v34H204z" fill="url(#br)"/><path d="M216 90h168v28H216z" fill="url(#br)"/><path d="M230 90q6-52 70-52t70 52z" fill="url(#br)"/><circle cx="300" cy="26" r="17" fill="url(#br)"/>
  <path d="M204 648h192v34H204z" fill="url(#br)"/><path d="M216 682h168v28H216z" fill="url(#br)"/><path d="M230 710q8 50 70 62 62-12 70-62z" fill="url(#br)"/><circle cx="300" cy="784" r="13" fill="url(#br)"/>
</svg>`;
  /* Голова анфас: волосы сверху, виски с переходом, борода */
  let n = 0;
  const head = (top, o = {}) => { const h = o.h || '#2b1b13', s = o.s || '#d9a583', d = o.d || '#b98463', k = 'h' + n++;
    return `<svg viewBox="0 0 300 300" role="img"><defs><linearGradient id="${k}" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="${h}"/><stop offset="${o.f || .9}" stop-color="${h}" stop-opacity="0"/></linearGradient></defs>
    <rect width="300" height="300" fill="${o.b || '#2b211b'}"/>
    <path d="M14 300Q30 240 112 228h76q82 12 98 72z" fill="#14100d"/><path d="M118 172h64v62q-32 24-64 0z" fill="${d}"/><path d="M110 226q40 30 80 0l6 12q-46 34-92 0z" fill="#efe4d6"/>
    <ellipse cx="94" cy="134" rx="11" ry="18" fill="${d}"/><ellipse cx="206" cy="134" rx="11" ry="18" fill="${d}"/>
    <path d="M97 104q-2 62 18 84 16 20 35 20t35-20q20-22 18-84-4-46-53-46t-53 46z" fill="${s}"/><path d="M150 58q49 0 53 46 2 62-18 84-16 20-35 20 30-40 28-90-2-44-28-60z" fill="${d}" opacity=".38"/>
    ${top ? `<path d="M94 88q-4 40 4 66l8-4q-2-34 4-58zM206 88q4 40-4 66l-8-4q2-34-4-58z" fill="url(#${k})"/>` : '<path d="M118 78q14-14 34-15" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35" fill="none"/>'}
    <path d="M114 122q12-7 24-1M162 121q12-6 24 1" stroke="${h}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M150 126v26q0 6-7 6" stroke="${d}" stroke-width="4" stroke-linecap="round" fill="none"/>
    ${o.beard ? `<path d="M97 138q-1 42 19 60 16 22 34 22t34-22q20-18 19-60-6 26-24 28-14-6-29-6t-29 6q-18-2-24-28z" fill="${h}"/><path d="M136 184q14 5 28 0" stroke="${d}" stroke-width="5" stroke-linecap="round"/>` : `<path d="M136 182q14 7 28 0" stroke="#8f5b45" stroke-width="4" stroke-linecap="round" fill="none"/>`}
    <g fill="${h}">${top}</g></svg>` };
  const works = [
    [head('<path d="M91 110Q84 50 150 44q66 6 59 66l-7-16-9 8-8-10-10 9-9-10-10 9-9-10-9 10-10-9-9 10-8-9-9 8z"/>'), 'Кроп'],
    [head('<path d="M90 102Q74 30 142 20q84-6 68 82-10-30-60-30-38 0-60 30z"/><path d="M104 74Q120 36 176 36M120 72q20-26 70-22" stroke="#6b4a36" stroke-width="3" fill="none"/>', { s: '#e2b08d', d: '#c18b68' }), 'Помпадур'],
    [head('<path d="M93 108Q90 54 150 50t57 58q-8-24-57-26-49 2-57 26z" opacity=".82"/>', { h: '#1d1512', s: '#a8714f', d: '#835237', f: .6, b: '#33261e' }), 'Короткий фейд'],
    [head('<path d="M92 102Q84 40 166 32q56 8 42 72-14-36-76-34-28 8-40 32z"/><path d="M118 62q34-22 78 2M110 74q40-20 88 8" stroke="#8a6040" stroke-width="3" fill="none"/>', { h: '#4a2f1d', beard: 1 }), 'Набок и борода'],
    [head([[98,84,18],[112,62,20],[134,48,21],[158,44,22],[182,52,21],[198,70,19],[205,90,15],[124,76,18],[150,68,20],[176,76,18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') + [[112,58,9],[136,44,10],[160,40,10],[184,50,9],[150,66,9]].map(([x, y, r]) => `<path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0" stroke="#5f4231" stroke-width="3" fill="none"/>`).join(''), { h: '#241811', s: '#c48c68', d: '#9c6747', b: '#33261e' }), 'Кудри'],
    [head('', { s: '#dda987', d: '#bb8563', h: '#6b3a1f', f: .2, beard: 1 }), 'Бритая голова и борода']
  ];
  return { hero, works };
})();
