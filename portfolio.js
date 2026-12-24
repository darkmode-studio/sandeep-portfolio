'use strict';

// The homepage and collection pages use the same project data.
const frames = [
  {
    "id": "courtyard",
    "title": "Courtyard in bloom",
    "category": "Streets",
    "path": "images/best-1.jpg",
    "alt": "Pink bougainvillea spilling over a tiled courtyard under a blue sky."
  },
  {
    "id": "after-rain",
    "title": "After the rain",
    "category": "Nature",
    "path": "images/about-1.jpg",
    "alt": "A spike of red flowers among rain-speckled green leaves."
  },
  {
    "id": "dusk",
    "title": "Last light",
    "category": "Streets",
    "path": "images/best-2.jpg",
    "alt": "An empty pavement lined with lamps under a peach evening sky."
  },
  {
    "id": "clover",
    "title": "Damp leaves",
    "category": "Nature",
    "path": "images/best-3.jpg",
    "alt": "Tiny droplets of water on a patch of heart-shaped leaves."
  },
  {
    "id": "platform",
    "title": "Between trains",
    "category": "Streets",
    "path": "images/cat-vector.jpg",
    "alt": "A quiet station platform beneath the steel roof opposite a red-tiled shelter."
  },
  {
    "id": "nine-skies",
    "title": "Nine skies",
    "category": "Nature",
    "path": "images/photo-cover.jpg",
    "alt": "A sequence of nine pink and purple skies above dark treetops."
  },
  {
    "id": "garden",
    "title": "In the garden",
    "category": "Nature",
    "path": "images/about-2.jpg",
    "alt": "A cluster of small coral flowers in the shade of a garden."
  },
  {
    "id": "18143484157724941",
    "date": "2026-12-07",
    "type": "Reel",
    "likes": 10,
    "caption": "Darkness outside, quiet lights within. A little December glow is all the night really needs.",
    "url": "https://www.instagram.com/reel/DgqIDmkPdeG/",
    "title": "December glow",
    "alt": "A single Christmas tree lit against the night.",
    "category": "Reels",
    "path": "images/ig/18143484157724941.jpg"
  },
  {
    "id": "18133129246841319",
    "date": "2026-12-05",
    "type": "Reel",
    "likes": 14,
    "caption": "December nights hit a little softer under the tree lights.",
    "url": "https://www.instagram.com/reel/DgjlJpXxrr4/",
    "title": "Under the lights",
    "alt": "White and red December lettering against a dark background.",
    "category": "Reels",
    "path": "images/ig/18133129246841319.jpg"
  },
  {
    "id": "18121863239020950",
    "date": "2026-11-30",
    "type": "Reel",
    "likes": 153278,
    "caption": "It is December again.",
    "url": "https://www.instagram.com/reel/DgYDVwwM5tY/",
    "title": "December again",
    "alt": "A snowy evergreen forest fading into mist.",
    "category": "Reels",
    "path": "images/ig/18121863239020950.jpg"
  },
  {
    "id": "17966997783237311",
    "date": "2026-11-26",
    "type": "Reel",
    "likes": 54,
    "caption": "Before November fades, one last quiet sunrise over the fields.",
    "url": "https://www.instagram.com/reel/DgN1IwyyFmN/",
    "title": "November fields",
    "alt": "The sun rising above mist on open fields.",
    "category": "Reels",
    "path": "images/ig/17966997783237311.jpg"
  },
  {
    "id": "18008325281793987",
    "date": "2026-11-22",
    "type": "Reel",
    "likes": 28,
    "caption": "Tired again, and still blooming anyway.",
    "url": "https://www.instagram.com/reel/DgCt10aS2oh/",
    "title": "Still blooming",
    "alt": "A single pink flower against dark foliage.",
    "category": "Reels",
    "path": "images/ig/18008325281793987.jpg"
  },
  {
    "id": "18262295629308521",
    "date": "2026-11-21",
    "type": "Carousel",
    "likes": 13,
    "caption": "Madhwa Sarovara reflections and layered frames from Udupi.",
    "url": "https://www.instagram.com/p/DgAfgY7EjmD/",
    "title": "Madhwa Sarovara",
    "alt": "Buildings and a shrine reflected in a green pond in Udupi.",
    "category": "Places",
    "path": "images/ig/18262295629308521.jpg"
  },
  {
    "id": "18117070021841195",
    "date": "2026-11-21",
    "type": "Reel",
    "likes": 71,
    "caption": "Warm shadows on old walls. Subtle, still, and unhurried.",
    "url": "https://www.instagram.com/reel/DgABUWxM6e6/",
    "title": "Old walls",
    "alt": "Warm light across a small patterned window.",
    "category": "Reels",
    "path": "images/ig/18117070021841195.jpg"
  },
  {
    "id": "18135985564743200",
    "date": "2026-11-19",
    "type": "Reel",
    "likes": 92,
    "caption": "One sunset at a time.",
    "url": "https://www.instagram.com/reel/Df7awVDyeju/",
    "title": "One sunset",
    "alt": "Orange sun sinking behind silhouetted trees.",
    "category": "Reels",
    "path": "images/ig/18135985564743200.jpg"
  },
  {
    "id": "18109634869981298",
    "date": "2026-11-17",
    "type": "Reel",
    "likes": 29,
    "caption": "Making space for the new dawn.",
    "url": "https://www.instagram.com/reel/Df1aEI3xptr/",
    "title": "A new dawn",
    "alt": "A sunlit green slope looking out onto hazy hills.",
    "category": "Reels",
    "path": "images/ig/18109634869981298.jpg"
  },
  {
    "id": "17912729823595657",
    "date": "2026-11-16",
    "type": "Carousel",
    "likes": 19,
    "caption": "The towering presence of Lord Shiva at Murudeshwar. Seeking blessings beneath the vast coastal sky.",
    "url": "https://www.instagram.com/p/DfzkX6LlE4j/",
    "title": "Murudeshwar",
    "alt": "A statue of Shiva beneath a bright coastal sky, with Malayalam lettering.",
    "category": "Places",
    "path": "images/cat-coastal.jpg"
  },
  {
    "id": "18007271718007249",
    "date": "2026-11-12",
    "type": "Reel",
    "likes": 26,
    "caption": "Quiet light, warm shadows, and a melody that stays.",
    "url": "https://www.instagram.com/reel/DfpGYCyRbR_/",
    "title": "Quiet light",
    "alt": "Late light touching a patterned opening in a wall.",
    "category": "Reels",
    "path": "images/ig/18007271718007249.jpg"
  },
  {
    "id": "17995730781058106",
    "date": "2026-11-05",
    "type": "Reel",
    "likes": 21,
    "caption": "At the end of the day, it's just you and your life. Enjoy it.",
    "url": "https://www.instagram.com/reel/DfXtx0sSBow/",
    "title": "At the harbour",
    "alt": "Ships and cranes beneath a teal sky with yellow lettering.",
    "category": "Reels",
    "path": "images/ig/17995730781058106.jpg"
  }
];
const projects = [
  {
    "id": "framedial",
    "name": "FrameDial",
    "group": "photo",
    "desc": "Pick a sharp still from a video, one frame at a time.",
    "features": [
      "Step through seconds or individual frames with two tactile dials.",
      "Pin several frames and export them together.",
      "Keep the original capture date on saved pictures."
    ],
    "tags": [
      "Kotlin",
      "Media3",
      "Jetpack Compose"
    ],
    "icon": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"m10 9 5 3-5 3ZM12 2v3M2 12h3m7 7v3m7-10h3\"/>",
    "color": "#d1e5fd",
    "url": "https://github.com/darkmode-studio/FrameDial"
  },
  {
    "id": "kitbox",
    "name": "KitBox",
    "group": "tools",
    "desc": "Everyday tools for PDFs, images and small data tasks.",
    "features": [
      "Merge and split PDFs, or turn a set of photos into one document.",
      "Edit images and work with small data files.",
      "Animate text and SVG artwork."
    ],
    "tags": [
      "Kotlin",
      "Compose",
      "PDF"
    ],
    "icon": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 7V4h8v3m-13 5h18m-9-2v4\"/>",
    "color": "#f9d374",
    "url": "https://github.com/darkmode-studio/KitBox"
  },
  {
    "id": "upscalestudio",
    "name": "Sharp Studio",
    "group": "photo",
    "desc": "Upscale a photo on your phone with an offline AI model.",
    "features": [
      "Choose an output scale up to 4×.",
      "Use GPU acceleration with Vulkan.",
      "Set an output limit to suit the device."
    ],
    "tags": [
      "Kotlin",
      "NCNN",
      "Real-ESRGAN"
    ],
    "icon": "<path d=\"M3 9V3h6m6 0h6v6m0 6v6h-6M3 15v6h6m3-14 1.4 3.6L17 12l-3.6 1.4L12 17l-1.4-3.6L7 12l3.6-1.4Z\"/>",
    "color": "#e8d8fc",
    "url": null
  },
  {
    "id": "typostudio",
    "name": "TypoStudio",
    "group": "type",
    "desc": "Design posters with Malayalam and English lettering on photos.",
    "features": [
      "Curve text and adjust its position over a photo.",
      "Import your own TTF and OTF fonts.",
      "Cut out a subject to layer lettering behind it."
    ],
    "tags": [
      "Kotlin",
      "Jetpack Compose",
      "Malayalam"
    ],
    "icon": "<path d=\"M3 8V5h12v3m-6-3v14m-3 0h6m6-10v8q0 3 3 2m-6-7h6\"/>",
    "color": "#c4ee71",
    "url": null
  },
  {
    "id": "sandlens",
    "name": "SandLens",
    "group": "photo",
    "desc": "Find images and share them directly from your phone.",
    "features": [
      "Browse visual search results in a lightweight gallery.",
      "Open a result to inspect it.",
      "Pass an image to another app through Android’s share sheet."
    ],
    "tags": [
      "Kotlin",
      "Material 3",
      "Vercel"
    ],
    "icon": "<circle cx=\"10\" cy=\"10\" r=\"7\"/><path d=\"M15 15l6 6M4 12l4-3 2 2 3-4 4 5\"/>",
    "color": "#ffceab",
    "url": "https://github.com/darkmode-studio/SandLens"
  },
  {
    "id": "mediadrop",
    "name": "MediaDrop",
    "group": "tools",
    "desc": "Save and organise media from the Android share sheet.",
    "features": [
      "Share a link into the app or paste it from the clipboard.",
      "Save media to the Downloads folder.",
      "Browse your download history on the device."
    ],
    "tags": [
      "Flutter",
      "Dart",
      "SQLite"
    ],
    "icon": "<path d=\"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5\"/>",
    "color": "#bceadf",
    "url": "https://github.com/darkmode-studio/MediaDrop"
  },
  {
    "id": "pixhunt",
    "name": "PixHunt",
    "group": "photo",
    "desc": "Search across several image sources from one place.",
    "features": [
      "Compare results from different providers.",
      "Inspect image details before saving.",
      "Check which sources are available."
    ],
    "tags": [
      "Kotlin",
      "Image search",
      "Android"
    ],
    "icon": "<rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"2\"/><circle cx=\"15\" cy=\"15\" r=\"5\"/><path d=\"m19 19 3 3M16 3h5v5M3 16v5h5\"/>",
    "color": "#c6c9ff",
    "url": null
  },
  {
    "id": "albumdrop",
    "name": "AlbumDrop",
    "group": "tools",
    "desc": "Queue gallery downloads and keep track of saved albums.",
    "features": [
      "Choose an album to save.",
      "Review the download queue and its progress.",
      "Access your history locally."
    ],
    "tags": [
      "Kotlin",
      "Android",
      "Gallery"
    ],
    "icon": "<rect x=\"4\" y=\"8\" width=\"16\" height=\"13\" rx=\"2\"/><path d=\"M6 5h12M9 2h6m-3 9v7m-3-3 3 3 3-3\"/>",
    "color": "#ffc7dd",
    "url": null
  },
  {
    "id": "typeframestudio",
    "name": "TypeFrame Studio",
    "group": "type",
    "desc": "Set Malayalam and English type on a blank canvas or a photo.",
    "features": [
      "Start with your own photo or an empty canvas.",
      "Arrange text and artwork in separate layers.",
      "Shape Malayalam letterforms with HarfBuzz."
    ],
    "tags": [
      "JavaScript",
      "HarfBuzz",
      "Malayalam"
    ],
    "icon": "<path d=\"M3 6V3h3m12 0h3v3M3 18v3h3m12 0h3v-3M7 9V7h10v2m-5-2v10m-2 0h4\"/>",
    "color": "#c4dee8",
    "url": null
  },
  {
    "id": "subjectlift",
    "name": "SubjectLift",
    "group": "photo",
    "desc": "Make a clean cutout of a person, object or text.",
    "features": [
      "Select a portrait, object or lettering.",
      "Refine edges around fine details such as hair.",
      "Undo changes without losing the original."
    ],
    "tags": [
      "Kotlin",
      "ONNX",
      "ML Kit"
    ],
    "icon": "<circle cx=\"12\" cy=\"12\" r=\"9\" stroke-dasharray=\"3 4\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7 17q5-6 10 0\"/>",
    "color": "#ffcfac",
    "url": null
  },
  {
    "id": "scrollgrid",
    "name": "ScrollGrid Studio",
    "group": "type",
    "desc": "Turn photographs into collages and seamless carousels.",
    "features": [
      "Combine photos and videos in a custom layout.",
      "Add lettering or draw on your composition.",
      "Split a wide image into connected carousel slides."
    ],
    "tags": [
      "Kotlin",
      "Compose",
      "Collage"
    ],
    "icon": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M10 3v18m0-8h11\"/>",
    "color": "#f4c2be",
    "url": "https://github.com/darkmode-studio/scrollgrid-studio"
  },
  {
    "id": "clipsmith",
    "name": "ClipSmith",
    "group": "tools",
    "desc": "Cut several short clips from a single video.",
    "features": [
      "Select up to five clips with timestamps.",
      "Reframe footage for vertical, square or landscape screens.",
      "Export clips using the phone’s hardware encoder."
    ],
    "tags": [
      "Kotlin",
      "Media3",
      "WorkManager"
    ],
    "icon": "<path d=\"M3 5h18v14H3zM8 5v14m8-14v14M3 10h5m8 4h5\"/>",
    "color": "#b4e2c4",
    "url": null
  }
];
const icons = {
  "play": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" stroke=\"none\" d=\"M5 4.4a1.5 1.5 0 0 1 2.3-1.3l13 7.6a1.5 1.5 0 0 1 0 2.6l-13 7.6A1.5 1.5 0 0 1 5 19.6Z\"/></svg>",
  "photo": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6\" y=\"3\" width=\"15\" height=\"15\" rx=\"2\"/><path d=\"M3 7v11a3 3 0 0 0 3 3h11M6 13l4-3 3 2 3-4 5 5\"/></svg>",
  "enlarge": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6\"/></svg>",
  "plus": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 4v16M4 12h16\"/></svg>",
  "ig": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.5\" cy=\"6.6\" r=\"1.2\" stroke=\"none\" fill=\"currentColor\"/></svg>",
  "gh": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 21v-2.5c-3.3 1-4.5-1-5.2-2.2M16 21v-3.6c0-1-.3-1.9-.9-2.4 3-.3 6-1.5 6-6a5 5 0 0 0-1.4-3.6c.2-1 .2-2-.4-3.2-1.5 0-2.9.8-3.8 1.5a13 13 0 0 0-7 0C7.6 3 6.2 2.2 4.7 2.2c-.6 1.2-.6 2.2-.4 3.2A5 5 0 0 0 2.9 9c0 4.5 3 5.7 6 6-.6.5-.9 1.4-.9 2.4V21\"/></svg>"
};

const one = selector => document.querySelector(selector);
const menu = one('.menu');
const nav = one('#nav');
const viewer = one('#viewer');
const details = one('.details');
const page = document.body.dataset.page;
const input = one('input[type=search]');
const order = one('select');
const filters = [...document.querySelectorAll('[data-filter]')];
const frame = id => frames.find(f => f.id === id);
const project = id => projects.find(p => p.id === id);
const categories = {photo: 'Photo & AI', type: 'Typography', tools: 'Utilities'};
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let filter = 'all';
let visible = [];
let slide = 0;

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.mast')) setMenu(false);
});
matchMedia('(min-width: 801px)').addEventListener('change', () => setMenu(false));

function photoTile(photo, ix) {
  const label = photo.type || photo.category;
  const icon = photo.type === 'Reel' ? 'play' : photo.type ? 'photo' : 'enlarge';
  const lazy = page === 'home' || ix > 3 ? 'lazy' : 'eager';
  return `<button type="button" class="tile" data-frame="${photo.id}" aria-label="View ${escapeText(photo.title)}, ${label}">
    <span class="exposure${photo.type === 'Reel' ? ' reel' : ''}">
      <img loading="${lazy}" decoding="async" src="/${photo.path}" alt="${escapeText(photo.alt)}">
      <span class="badge ${icon}">${icons[icon]}</span>
    </span>
    <span class="caption"><b>${escapeText(photo.title)}</b><span>${label}</span></span>
  </button>`;
}
function appIcon(app) {
  return `<span class="monogram" style="background:${app.color}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${app.icon}</svg></span>`;
}
function appTile(app) {
  return `<button type="button" data-project="${app.id}" class="card" aria-label="About ${app.name}">
    <span class="card-heading">${appIcon(app)}<span class="plus">${icons.plus}</span></span>
    <b>${app.name}</b><span class="summary">${escapeText(app.desc)}</span>
    <span class="card-foot">${categories[app.group]}${app.url ? '<span>'+icons.gh+' Public source</span>' : ''}</span>
  </button>`;
}
function render() {
  filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter)));
  if (page === 'home') {
    const picks = ['dusk', 'clover', 'platform'];
    visible = ['courtyard', 'after-rain', ...picks].map(frame);
    one('#highlights').innerHTML = picks.map(frame).map(photoTile).join('');
    one('#featured-apps').innerHTML = ['framedial', 'typostudio', 'scrollgrid'].map(project).map(appTile).join('');
  } else if (page === 'photography') {
    visible = frames.filter(f => filter === 'all' || f.category === filter || f.type === filter);
    order.parentElement.hidden = !visible.some(f => f.date);
    if (order.value === 'recent') visible.sort((a,b) => (b.date || '').localeCompare(a.date || ''));
    if (order.value === 'likes') visible.sort((a,b) => (b.likes ?? -1) - (a.likes ?? -1));
    one('#gallery').innerHTML = visible.map(photoTile).join('');
    one('#results').textContent = visible.length + ' works shown';
  } else {
    const query = input.value.toLowerCase().trim();
    const matches = projects.filter(app => {
      const text = [app.id, app.name, app.desc, categories[app.group], ...app.tags, ...app.features].join(' ').toLowerCase();
      return (filter === 'all' || filter === app.group) && query.split(/\s+/).every(term => text.includes(term));
    });
    one('#apps').innerHTML = matches.map(appTile).join('');
    one('#empty').hidden = matches.length > 0;
    one('#results').textContent = matches.length + ' apps shown';
  }
}
filters.forEach(btn => btn.addEventListener('click', () => {
  filter = btn.dataset.filter;
  render();
}));
input?.addEventListener('input', render);
order?.addEventListener('change', render);
one('#empty button')?.addEventListener('click', () => {
  input.value = '';
  filter = 'all';
  render();
  input.focus();
});

function showPhoto(ix) {
  slide = (ix + visible.length) % visible.length;
  const p = visible[slide];
  viewer.className = 'lightbox';
  viewer.querySelector('.turn').hidden = visible.length <= 1;
  const action = p.type === 'Reel' ? 'Watch reel' : 'View carousel';
  const date = p.date ? new Date(p.date + 'T00:00:00Z').toLocaleDateString('en-GB', {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}) : '';
  details.innerHTML = `<div class="screen"><img src="/${p.path}" alt="${escapeText(p.alt)}"></div>
    <div class="legend"><div aria-live="polite" aria-atomic="true">
      <h2 id="view-title">${escapeText(p.title)}</h2>
      ${p.caption ? '<p>'+escapeText(p.caption)+'</p>' : ''}
      <span>${p.type || p.category}${date ? ' · '+date : ''} &nbsp; · &nbsp; ${slide+1} / ${visible.length}</span>
    </div>${p.url ? '<a class="btn" target="_blank" rel="noopener" href="'+p.url+'">'+icons.ig+action+'</a>' : ''}</div>`;
  if (!viewer.open) viewer.showModal();
}
function showProject(app) {
  viewer.className = 'project';
  viewer.querySelector('.turn').hidden = true;
  details.innerHTML = `${appIcon(app)}<p class="eyebrow">DarkMode Studio · ${categories[app.group]}</p>
    <h2 id="view-title">${app.name}</h2><p>${escapeText(app.desc)}</p>
    <ul>${app.features.map(f => '<li>'+escapeText(f)+'</li>').join('')}</ul>
    <p class="tech">${app.tags.map(escapeText).join(' · ')}</p>
    ${app.url ? '<a class="btn solid" target="_blank" rel="noopener" href="'+app.url+'">'+icons.gh+'View on GitHub</a>' : '<p class="private">Private project · Source code is not public.</p>'}`;
  viewer.showModal();
  viewer.scrollTop = 0;
}
document.addEventListener('click', e => {
  const tile = e.target.closest('[data-frame], [data-project]');
  if (!tile) return;
  if (tile.dataset.frame) showPhoto(visible.findIndex(f => f.id === tile.dataset.frame));
  else showProject(project(tile.dataset.project));
});
one('.dismiss').addEventListener('click', () => viewer.close());
one('.prev').addEventListener('click', () => showPhoto(slide-1));
one('.next').addEventListener('click', () => showPhoto(slide+1));
viewer.addEventListener('click', e => {
  if (e.target === viewer || e.target.classList.contains('screen')) viewer.close();
});
viewer.addEventListener('close', () => details.replaceChildren());
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
  if (!viewer.open || !viewer.classList.contains('lightbox')) return;
  if (e.key === 'ArrowLeft') showPhoto(slide-1);
  if (e.key === 'ArrowRight') showPhoto(slide+1);
});
let start = null;
viewer.addEventListener('touchstart', e => {
  start = e.touches.length === 1 && e.target.closest('.screen') ? e.touches[0] : null;
}, {passive:true});
viewer.addEventListener('touchend', e => {
  if (!start || !viewer.open || e.touches.length) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx)>48 && Math.abs(dx)>1.5*Math.abs(dy)) showPhoto(slide + (dx<0 ? 1 : -1));
}, {passive:true});
render();
