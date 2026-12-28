// Projects, newest first. Use `phones` (three images) in place of `img` for a mobile app.
// `b` is the panel colour, `f` the text and button colour, `pos` the part of the image to keep in view.
const projects = [
  {name:'Zirin', desc:'Look up any hanzi or kanji and compare its simplified, traditional and Japanese forms.', stack:'HTML, CSS, JavaScript', url:'https://zirink.netlify.app/', img:'img/works_images/zirin.webp', pos:'50% 0', b:'#a23f0a', f:'#ffe9d8'},
  {name:'Kotomekuri', desc:'An offline Japanese dictionary for Android, made for browsing words.', stack:'Flutter', url:'https://gitlab.com/drunkicecube/kotomekuri-jdictionary/-/releases', cta:'Get the app', phones:['img/works_images/kotomekuri-main.webp','img/works_images/kotomekuri-entry.webp','img/works_images/kotomekuri-lookup.webp'], b:'#e4eee5', f:'#1f6044'},
  {name:'Satsu Floss', desc:'An expense tracker with login and authentication.', stack:'Vue 3 frontend, Laravel backend', url:'https://satsufloss.koyeb.app/', img:'img/works_images/satsufloss.webp', pos:'50% 0', b:'#141c2e', f:'#8ff0b4'},
  {name:'Memo Grass', desc:'A notes app for quick everyday capture.', stack:'Vue 3, Firebase', url:'https://memo-grass.web.app/', img:'img/works_images/mmg-tile-bottom.jpg', pos:'50% 0', b:'#3f8f3a', f:'#ffffff'},
  {name:'Teyvat Playlists', desc:'A playlist manager for organizing game soundtracks.', stack:'Vue 3, Firebase', url:'https://teyvat-playlists.web.app/', img:'img/works_images/tp2.png', pos:'0 30%', b:'#e3cd9f', f:'#40351c'},
  {name:'Interactive cards', desc:'Expanding cards that open from a blur-loading intro.', stack:'HTML, CSS, JavaScript', url:'https://genshin-blur-cards.vercel.app/', img:'img/works_images/gbcc-tile-bottom.jpg', pos:'50% 40%', b:'#35174a', f:'#ffd873'}
];
const main = document.querySelector('main');
main.style.setProperty('--closed', projects.length - 1); // panel widths follow the number of projects
main.innerHTML = projects.map((p,i) => `<section class="p" style="--b:${p.b};--f:${p.f};--pos:${p.pos}">
  <button class="tab" aria-controls="b${i}"><span>${p.name}</span></button>
  <div class="body" id="b${i}"><div class="inner">
    <a class="shot${p.phones ? ' phones' : ''}" href="${p.url}" target="_blank" rel="noopener" tabindex="-1">${(p.phones || [p.img]).map(src => `<img src="${src}" alt="Screenshot of ${p.name}">`).join('')}</a>
    <div class="txt"><h2>${p.name}</h2><div><p>${p.desc}</p><p class="stack">${p.stack}</p></div><a class="go" href="${p.url}" target="_blank" rel="noopener">${p.cta || 'Open project'}</a></div>
  </div></div></section>`).join('');
const panels = [...main.children];
let now = 0;
function openPanel(i){
  now = (i + panels.length) % panels.length;
  panels.forEach((p,n) => { p.classList.toggle('on', n === now); p.firstElementChild.setAttribute('aria-expanded', n === now); });
}
panels.forEach((p,i) => p.firstElementChild.onclick = () => openPanel(i));
addEventListener('keydown', e => { if (e.key === 'ArrowRight') openPanel(now + 1); if (e.key === 'ArrowLeft') openPanel(now - 1); });
openPanel(0);

if (window.CARD_CONFIG?.name) document.title = `Projects by ${window.CARD_CONFIG.name}`;
