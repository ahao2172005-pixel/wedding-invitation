const config = window.weddingConfig;
const $ = (selector) => document.querySelector(selector);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const use = document.createElementNS(ns, 'use');
  svg.classList.add('icon');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', '#i-' + name);
  svg.append(use);
  return svg;
}

const groomName = config.groom.name.trim() || '〔新郎姓名〕';
const brideName = config.bride.name.trim() || '〔新娘姓名〕';
const wedding = config.wedding;
const venue = [wedding.venue.trim(), wedding.address.trim()].filter(Boolean).join(' · ');
const invitationFields = [
  [config.groom.role, groomName],
  [config.bride.role, brideName],
  ['婚礼日期', wedding.date.trim() || '待填写'],
  ['婚礼时间', wedding.time.trim() || '待填写'],
  ['婚礼地点', venue || '酒店名称及详细地址待填写'],
];

const values = {
  groomName,
  brideName,
  openingMessage: config.opening.message,
  date: wedding.date.trim() || '日期待填写',
  closing: wedding.closing,
};
for (const target of document.querySelectorAll('[data-config]')) {
  target.textContent = values[target.dataset.config];
}
if (config.groom.name.trim() && config.bride.name.trim()) {
  document.title = groomName + ' · ' + brideName + ' 的婚礼邀请函';
  $("meta[property='og:title']").content = document.title;
}
$('#cover-heading').replaceChildren(...config.opening.lines.map(line => element('span', '', line)));

const exampleCouple = 'assets/art/couple.webp';
const couple = $('#cover-couple');
const coupleSource = config.opening.coupleImage.trim() || exampleCouple;
function setCouple(source) {
  const example = source === exampleCouple;
  couple.alt = example ? '占位插画中的新人身着中式婚服，新郎拱手，新娘手持团扇' : config.opening.coupleAlt;
  couple.src = source;
  $('#art-tag').hidden = !example;
}
couple.onerror = () => {
  couple.onerror = null;
  setCouple(exampleCouple);
};
setCouple(coupleSource);

function addPortrait(person, name, position) {
  const item = element('article', 'person');
  const portrait = element('div', 'portrait');
  const image = element('img');
  const label = element('span', '', '单人照待补充');
  const fallback = () => {
    image.onerror = null;
    image.src = 'assets/art/' + position + '-fan.webp';
    image.alt = person.role + '单人照占位插画';
    label.hidden = false;
  };

  image.loading = 'lazy';
  image.decoding = 'async';
  image.width = 506;
  image.height = 506;
  if (person.photo.src.trim()) {
    label.hidden = true;
    image.onerror = fallback;
    image.alt = person.photo.alt;
    image.src = person.photo.src;
  } else {
    fallback();
  }
  portrait.append(image, label);
  item.append(portrait, element('p', 'person-role', person.role), element('h3', '', name), element('p', 'person-intro', person.introduction));
  $('#people').append(item);
}
addPortrait(config.groom, groomName, 'groom');
addPortrait(config.bride, brideName, 'bride');

for (const line of config.story) $('#story-copy').append(element('p', '', line));
for (const line of wedding.greeting) $('#invitation-greeting').append(element('p', '', line));
for (const [name, value] of invitationFields) {
  const row = element('div');
  row.append(element('dt', '', name), element('dd', '', value));
  $('#wedding-details').append(row);
}

for (const step of wedding.schedule) {
  const item = element('li');
  const content = element('div', 'timeline-content');
  const mark = element('span', 'timeline-mark');
  mark.setAttribute('aria-hidden', 'true');
  content.append(element('h3', '', step.title), element('p', '', step.description));
  item.append(element('p', 'timeline-time', step.time.trim() || '时间待填'), mark, content);
  $('#timeline').append(item);
}

let noticeTimer;
function notice(message) {
  const target = $('#notice');
  target.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { target.textContent = ''; }, 4200);
}

let mapUrl;
try {
  const configuredMap = new URL(wedding.mapUrl.trim());
  if (['https:', 'http:'].includes(configuredMap.protocol)) mapUrl = configuredMap.href;
} catch {
  // 配置留空或链接无效时，页面显示待补充提示。
}
const mapControl = element(mapUrl ? 'a' : 'button', 'button button-primary');
mapControl.append(icon('map'), '查看地图');
if (mapUrl) {
  mapControl.href = mapUrl;
  mapControl.target = '_blank';
  mapControl.rel = 'noopener noreferrer';
} else {
  mapControl.type = 'button';
  mapControl.addEventListener('click', () => notice('地图链接待补充，请向新人确认婚礼地点。'));
}
$('#map-control').append(mapControl);

const gallery = $('#gallery-dialog');
const fullPhoto = $('#photo-full');
const photoCount = $('#photo-count');
const placeholders = ['lanterns', 'magpies', 'bridge', 'cranes'];
const photos = config.album.map((photo, index) => ({
  ...photo,
  source: photo.src.trim(),
  fallback: 'assets/art/' + placeholders[index % placeholders.length],
}));
const photoCards = [];
let activePhoto = 0;
let galleryTrigger;

function photoCaption(photo, isPlaceholder) {
  return isPlaceholder ? photo.caption + ' · 占位插画' : photo.caption;
}

function showPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;
  const photo = photos[activePhoto];
  const setImage = (source, isPlaceholder) => {
    fullPhoto.alt = isPlaceholder ? photo.caption + '的占位插画' : photo.alt;
    $('#photo-caption').textContent = photoCaption(photo, isPlaceholder);
    fullPhoto.src = source;
  };
  fullPhoto.onerror = photo.source ? () => {
    fullPhoto.onerror = null;
    setImage(photo.fallback + '.webp', true);
  } : null;
  setImage(photo.source || photo.fallback + '.webp', !photo.source);
  photoCount.textContent = (activePhoto + 1) + ' / ' + photos.length;
}

for (const [index, photo] of photos.entries()) {
  const card = element('button', 'photo-card');
  const frame = element('span', 'photo-image');
  const image = element('img');
  const tag = element('span', 'photo-tag');
  const expand = element('span', 'photo-expand');
  const setThumbnail = (source, isPlaceholder) => {
    image.alt = isPlaceholder ? photo.caption + '的占位插画' : photo.alt;
    tag.textContent = photoCaption(photo, isPlaceholder);
    image.src = source;
  };

  image.loading = 'lazy';
  image.decoding = 'async';
  image.width = 506;
  image.height = 506;
  if (photo.source) {
    image.onerror = () => {
      if (image.getAttribute('src') !== photo.source) {
        image.src = photo.source;
        return;
      }
      image.onerror = null;
      setThumbnail(photo.fallback + '-small.webp', true);
    };
  }
  setThumbnail(photo.source ? photo.thumbnail.trim() || photo.source : photo.fallback + '-small.webp', !photo.source);
  expand.append(icon('expand'));
  card.setAttribute('aria-label', '放大查看：' + photo.caption);
  card.setAttribute('aria-haspopup', 'dialog');
  card.type = 'button';
  frame.append(image);
  card.append(frame, tag, expand);
  card.addEventListener('click', () => {
    galleryTrigger = card;
    showPhoto(index);
    gallery.showModal();
  });
  photoCards.push(card);
}
$('#album-grid').append(...photoCards);
if (!photos.length) $('#album-hint').textContent = '照片待补充';
$('#gallery-prev').disabled = photos.length < 2;
$('#gallery-next').disabled = photos.length < 2;
$('#gallery-close').addEventListener('click', () => gallery.close());
$('#gallery-prev').addEventListener('click', () => showPhoto(activePhoto - 1));
$('#gallery-next').addEventListener('click', () => showPhoto(activePhoto + 1));
gallery.addEventListener('close', () => galleryTrigger?.focus({ preventScroll: true }));
gallery.addEventListener('keydown', (event) => {
  if (photos.length < 2) return;
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (step) {
    event.preventDefault();
    showPhoto(activePhoto + step);
  }
});

let touchStart;
const lightboxImage = $('.lightbox-image');
lightboxImage.addEventListener('touchstart', (event) => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
lightboxImage.addEventListener('touchcancel', () => { touchStart = null; });
lightboxImage.addEventListener('touchend', (event) => {
  if (!touchStart || photos.length < 2) return;
  const end = event.changedTouches[0];
  const x = end.clientX - touchStart.clientX;
  const y = end.clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(x) >= 45 && Math.abs(x) > Math.abs(y) * 1.35) showPhoto(activePhoto + (x > 0 ? -1 : 1));
}, { passive: true });

const saveDialog = $('#save-dialog');
const saveButton = $('#save-invitation');
const invitationText = $('#invitation-text');

function plainInvitation() {
  return [
    '婚礼邀请函',
    '',
    ...wedding.greeting,
    '',
    ...invitationFields.map(([name, value]) => name + '：' + value),
    ...(mapUrl ? ['地图：' + mapUrl] : []),
    '',
    wedding.closing,
  ].join('\n');
}

saveButton.addEventListener('click', () => {
  $('#save-status').textContent = '';
  invitationText.value = plainInvitation();
  saveDialog.showModal();
});
$('#save-close').addEventListener('click', () => saveDialog.close());
saveDialog.addEventListener('close', () => saveButton.focus({ preventScroll: true }));

for (const dialog of [gallery, saveDialog]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

$('#copy-invitation').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(invitationText.value);
    $('#save-status').textContent = '已复制邀请信息。';
  } catch {
    invitationText.focus();
    invitationText.select();
    $('#save-status').textContent = '文字已选中，可使用系统菜单复制。';
  }
});
$('#download-invitation').addEventListener('click', () => {
  const file = new Blob([invitationText.value], { type: 'text/plain;charset=utf-8' });
  const href = URL.createObjectURL(file);
  const link = element('a');
  link.href = href;
  link.download = '婚礼邀请信息.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
  $('#save-status').textContent = '已生成邀请信息文本。';
});

const music = $('#music');
const musicButton = $('#music-toggle');
const musicPath = config.music.src.trim();
function updateMusicButton() {
  const playing = !music.paused;
  const name = config.music.demo ? '试听音乐' : '背景音乐';
  const label = playing ? '暂停背景音乐' : (musicPath ? '播放' + name : '背景音乐待补充');
  $('#music-label').textContent = playing ? '暂停音乐' : (musicPath ? name : '音乐待补充');
  musicButton.setAttribute('aria-pressed', String(playing));
  musicButton.setAttribute('aria-label', label);
  musicButton.querySelector('use').setAttribute('href', playing ? '#i-pause' : '#i-note');
}
musicButton.addEventListener('click', async () => {
  if (!musicPath) {
    notice('背景音乐待补充。');
    return;
  }
  if (!music.paused) {
    music.pause();
    return;
  }
  if (!music.getAttribute('src') || music.error) music.src = musicPath;
  try {
    await music.play();
  } catch (error) {
    if (error.name !== 'AbortError') notice('音乐暂时无法播放，请稍后重试。');
    updateMusicButton();
  }
});
music.addEventListener('play', updateMusicButton);
music.addEventListener('pause', updateMusicButton);
updateMusicButton();

for (const link of document.querySelectorAll('.jump, .skip')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = $(link.hash);
    const heading = target.matches('h1, h2') ? target : target.querySelector('h1, h2');
    if (!heading) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    heading.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: .09 });
  for (const block of document.querySelectorAll('.reveal')) observer.observe(block);
}
