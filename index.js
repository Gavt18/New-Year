/* =========================================================
   НОВОГОДНЯЯ ОТКРЫТКА 2027 — ЛОГИКА
   ========================================================= */

/* ---------------------------------------------------------
   🖼 ФОНЫ — твои картинки (уже добавлены)
--------------------------------------------------------- */
const BACKGROUNDS = [
  { name: 'Фон 1', value: "url('images/winter.jpg')" },
  { name: 'Фон 2', value: "url('images/forest.jpg')" },
  { name: 'Фон 3', value: "url('images/night.jpg')" },
  { name: 'Фон 4', value: "url('images/house.jpg')" }
];

/* ---------------------------------------------------------
   ЭЛЕМЕНТЫ
--------------------------------------------------------- */
const bgLayer       = document.getElementById('bgLayer');
const bgSwitch      = document.getElementById('bgSwitch');
const snowCanvas    = document.getElementById('snowCanvas');
const snowBtn       = document.getElementById('snowBtn');
const garland       = document.getElementById('garland');
const santa         = document.getElementById('santa');
const titleYear     = document.getElementById('titleYear');

const gameOverlay   = document.getElementById('gameOverlay');
const gameField     = document.getElementById('gameField');
const gameBtn       = document.getElementById('gameBtn');
const gameClose     = document.getElementById('gameClose');
const gameScoreEl   = document.getElementById('gameScore');
const gameTimeEl    = document.getElementById('gameTime');
const gameResultEl  = document.getElementById('gameResult');

const daysEl    = document.getElementById('days');
const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

const secretModal = document.getElementById('secretModal');
const secretClose = document.getElementById('secretClose');
const secretHint  = document.getElementById('secretHint');

/* =========================================================
   1. ТАЙМЕР ДО НОВОГО 2027
   ========================================================= */
const NEW_YEAR = new Date(2027, 0, 1, 0, 0, 0, 0);

function pad(n) { return String(n).padStart(2, '0'); }

function setNum(el, value) {
  if (el.textContent === value) return;
  el.textContent = value;
  el.classList.remove('pulse');
  void el.offsetWidth;
  el.classList.add('pulse');
}

function updateTimer() {
  const diff = NEW_YEAR - new Date();
  if (diff <= 0) {
    daysEl.textContent = hoursEl.textContent = '00';
    minutesEl.textContent = secondsEl.textContent = '00';
    document.querySelector('.title').innerHTML = '🎉 С Новым 2027 годом! 🎉';
    document.querySelector('.subtitle').textContent = 'Праздник наступил!';
    return;
  }

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;

  setNum(daysEl, pad(days));
  setNum(hoursEl, pad(hours));
  setNum(minutesEl, pad(minutes));
  setNum(secondsEl, pad(seconds));
}

updateTimer();
setInterval(updateTimer, 1000);

/* =========================================================
   2. ФОНЫ
   ========================================================= */
let currentBg = 0;

function setBackground(index) {
  if (index === currentBg) return;
  currentBg = index;
  bgLayer.style.opacity = '0';
  setTimeout(() => {
    bgLayer.style.backgroundImage = BACKGROUNDS[index].value;
    bgLayer.style.opacity = '1';
  }, 260);
  [...bgSwitch.children].forEach((btn, i) =>
    btn.classList.toggle('active', i === index)
  );
}

BACKGROUNDS.forEach((bg, i) => {
  const btn = document.createElement('button');
  btn.className = 'bg-btn' + (i === 0 ? ' active' : '');
  btn.style.backgroundImage = bg.value;
  btn.title = bg.name;
  btn.setAttribute('aria-label', 'Фон: ' + bg.name);
  btn.addEventListener('click', () => setBackground(i));
  bgSwitch.appendChild(btn);
});

bgLayer.style.backgroundImage = BACKGROUNDS[0].value;

/* =========================================================
   3. ГИРЛЯНДА
   ========================================================= */
const BULB_COLORS = ['#ff4d6d', '#ffd166', '#4dff9d', '#4dc3ff', '#c77dff', '#ff9f1c'];

function buildGarland() {
  garland.innerHTML = '';
  const width = garland.clientWidth || window.innerWidth;
  const count = Math.max(12, Math.min(30, Math.floor(width / 52)));

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'garland__wire');
  svg.setAttribute('viewBox', '0 0 100 10');
  svg.setAttribute('preserveAspectRatio', 'none');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M0,0 Q50,10 100,0');
  svg.appendChild(path);
  garland.appendChild(svg);

  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const bulb = document.createElement('div');
    bulb.className = 'bulb';
    bulb.style.left = (t * 100) + '%';
    bulb.style.top  = (200 * t * (1 - t)) + '%';
    bulb.style.setProperty('--c', BULB_COLORS[i % BULB_COLORS.length]);
    bulb.style.animationDelay    = (-Math.random() * 2) + 's';
    bulb.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';
    garland.appendChild(bulb);
  }
}

buildGarland();

/* =========================================================
   4. СНЕГ
   ========================================================= */
const snowCtx = snowCanvas.getContext('2d');

const SNOW_LEVELS = [
  { label: 'выкл',   count: 0   },
  { label: 'слабо',  count: 70  },
  { label: 'средне', count: 150 },
  { label: 'сильно', count: 300 }
];

let snowLevel = 2;
let flakes = [];

function resizeSnow() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  snowCanvas.width  = window.innerWidth  * dpr;
  snowCanvas.height = window.innerHeight * dpr;
  snowCanvas.style.width  = window.innerWidth  + 'px';
  snowCanvas.style.height = window.innerHeight + 'px';
  snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createFlake(randomY) {
  return {
    x: Math.random() * window.innerWidth,
    y: randomY ? Math.random() * window.innerHeight : -10,
    r: Math.random() * 2.6 + 0.8,
    speed: Math.random() * 1.1 + 0.45,
    drift: Math.random() * 0.5 - 0.25,
    phase: Math.random() * Math.PI * 2,
    swing: Math.random() * 0.02 + 0.005,
    opacity: Math.random() * 0.55 + 0.35
  };
}

function updateSnow() {
  const target = SNOW_LEVELS[snowLevel].count;
  while (flakes.length < target) flakes.push(createFlake(true));
  while (flakes.length > target) flakes.pop();

  snowCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const f of flakes) {
    f.phase += f.swing;
    f.y += f.speed;
    f.x += Math.sin(f.phase) * 0.7 + f.drift;

    if (f.y > window.innerHeight + 12) { f.y = -12; f.x = Math.random() * window.innerWidth; }
    if (f.x < -12) f.x = window.innerWidth + 12;
    if (f.x > window.innerWidth + 12) f.x = -12;

    snowCtx.beginPath();
    snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    snowCtx.fillStyle = `rgba(255,255,255,${f.opacity})`;
    snowCtx.fill();
  }

  requestAnimationFrame(updateSnow);
}

resizeSnow();
updateSnow();

snowBtn.addEventListener('click', () => {
  snowLevel = (snowLevel + 1) % SNOW_LEVELS.length;
  snowBtn.textContent = '❄ Снег: ' + SNOW_LEVELS[snowLevel].label;
});

/* =========================================================
   5. ДЕД МОРОЗ И ПОДАРКИ
   ========================================================= */
function spawnFallingGift(x, y) {
  const gift = document.createElement('div');
  gift.className = 'falling-gift';
  gift.textContent = Math.random() < 0.2 ? '💎' : '🎁';

  const dist = window.innerHeight - y + 80;
  gift.style.left = x + 'px';
  gift.style.top  = y + 'px';
  gift.style.setProperty('--fall-dist', dist + 'px');
  gift.style.animationDuration = (3 + Math.random() * 2.5) + 's';

  document.body.appendChild(gift);
  gift.addEventListener('animationend', () => gift.remove());
}

setInterval(() => {
  if (document.hidden) return;
  const rect = santa.getBoundingClientRect();
  if (rect.right < 0 || rect.left > window.innerWidth) return;

  const x = rect.left + rect.width / 2;
  const y = rect.bottom - 8;
  spawnFallingGift(x, y);
  if (Math.random() < 0.25) spawnFallingGift(x + 22, y - 10);
}, 1100);

/* =========================================================
   6. МИНИ-ИГРА
   ========================================================= */
let gameActive = false;
let gameScore  = 0;
let gameTimeLeft = 30;
let gameTimers = [];
let spawnTimeout = null;

function clearGameTimers() {
  gameTimers.forEach(t => { clearTimeout(t); clearInterval(t); });
  gameTimers = [];
  if (spawnTimeout) { clearTimeout(spawnTimeout); spawnTimeout = null; }
}

function spawnGameGift() {
  if (!gameActive) return;
  const fieldRect = gameField.getBoundingClientRect();
  const isDiamond = Math.random() < 0.15;

  const gift = document.createElement('div');
  gift.className = 'game__gift';
  gift.textContent = isDiamond ? '💎' : '🎁';
  gift.dataset.points = isDiamond ? '5' : '1';
  gift.style.left = (10 + Math.random() * (fieldRect.width - 60)) + 'px';
  gift.style.setProperty('--fall', (fieldRect.height + 90) + 'px');
  gift.style.animationDuration = (2.1 + Math.random() * 1.9) + 's';

  gift.addEventListener('click', () => catchGift(gift));
  gift.addEventListener('animationend', () => {
    if (!gift.classList.contains('caught')) gift.remove();
  });
  gameField.appendChild(gift);
}

function catchGift(gift) {
  if (!gameActive || gift.classList.contains('caught')) return;
  const points = parseInt(gift.dataset.points, 10);
  gameScore += points;
  gameScoreEl.textContent = gameScore;

  const plus = document.createElement('div');
  plus.className = 'game__plus';
  plus.textContent = '+' + points;
  plus.style.left = gift.style.left;
  plus.style.top  = (gift.getBoundingClientRect().top - gameField.getBoundingClientRect().top) + 'px';
  gameField.appendChild(plus);
  plus.addEventListener('animationend', () => plus.remove());

  gift.classList.add('caught');
  setTimeout(() => gift.remove(), 320);
}

function startGame() {
  gameActive = true;
  gameScore = 0;
  gameTimeLeft = 30;
  gameScoreEl.textContent = '0';
  gameTimeEl.textContent  = '30';
  gameResultEl.textContent = '';
  gameResultEl.classList.remove('show');
  gameField.querySelectorAll('.game__gift, .game__plus').forEach(el => el.remove());
  gameOverlay.classList.add('open');

  function scheduleSpawn() {
    if (!gameActive) return;
    spawnGameGift();
    const delay = Math.max(180, 520 - (30 - gameTimeLeft) * 10) + Math.random() * 260;
    spawnTimeout = setTimeout(scheduleSpawn, delay);
    gameTimers.push(spawnTimeout);
  }
  scheduleSpawn();

  const tick = setInterval(() => {
    if (!gameActive) return;
    gameTimeLeft--;
    gameTimeEl.textContent = gameTimeLeft;
    if (gameTimeLeft <= 0) { clearInterval(tick); endGame(); }
  }, 1000);
  gameTimers.push(tick);
}

function endGame() {
  gameActive = false;
  clearGameTimers();
  gameField.querySelectorAll('.game__gift, .game__plus').forEach(el => el.remove());

  let verdict;
  if (gameScore >= 60)      verdict = '🏆 Легенда Нового года!';
  else if (gameScore >= 35) verdict = '🎉 Отличный результат!';
  else if (gameScore >= 15) verdict = '👍 Неплохо!';
  else                      verdict = '🙂 Попробуй ещё раз!';

  gameResultEl.textContent = `${verdict} Ты набрал ${gameScore} очков`;
  gameResultEl.classList.add('show');
}

gameBtn.addEventListener('click', () => { gameOverlay.classList.add('open'); startGame(); });

gameClose.addEventListener('click', () => {
  gameActive = false;
  clearGameTimers();
  gameOverlay.classList.remove('open');
  gameField.querySelectorAll('.game__gift, .game__plus').forEach(el => el.remove());
});

gameOverlay.addEventListener('click', (e) => {
  if (e.target === gameOverlay) {
    gameActive = false;
    clearGameTimers();
    gameOverlay.classList.remove('open');
    gameField.querySelectorAll('.game__gift, .game__plus').forEach(el => el.remove());
  }
});

/* =========================================================
   7. ЁЛКА-КЛИКЕР
   ========================================================= */
const tree       = document.getElementById('tree');
const treeWrap   = document.getElementById('treeWrap');
const treeText   = document.getElementById('treeText');

const ORNAMENT_EMOJIS = ['⭐', '🎁', '🔔', '🍬', '✨', '❤️', '🌟'];
const TREE_KEY = 'ny2027_tree';

let treeOrnaments = [];

function treeRandomPos() {
  const angle = Math.random() * Math.PI * 2;
  const radius = 34 + Math.random() * 24;
  return {
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius * 0.9
  };
}

function renderOrnament(orn) {
  const el = document.createElement('span');
  el.className = 'tree__ornament';
  el.textContent = orn.emoji;
  el.style.left = orn.x + '%';
  el.style.top  = orn.y + '%';
  el.style.transform = 'translate(-50%, -50%)';
  treeWrap.appendChild(el);
}

function loadTree() {
  try { treeOrnaments = JSON.parse(localStorage.getItem(TREE_KEY)) || []; }
  catch { treeOrnaments = []; }
  treeOrnaments.forEach(renderOrnament);
  updateTreeText();
}

function saveTree() {
  try { localStorage.setItem(TREE_KEY, JSON.stringify(treeOrnaments)); } catch {}
}

function updateTreeText() {
  const n = treeOrnaments.length;
  if (n === 0)      treeText.textContent = 'Нажми на ёлку, чтобы нарядить её';
  else if (n < 3)   treeText.textContent = `Наряжено игрушек: ${n}`;
  else if (n < 7)   treeText.textContent = `Ёлка хорошеет! Игрушек: ${n} 🎀`;
  else if (n < 12)  treeText.textContent = `Уже почти как настоящая! Игрушек: ${n} ✨`;
  else if (n < 20)  treeText.textContent = `Ёлка-красавица! Игрушек: ${n} 🌟`;
  else              treeText.textContent = `Ёлка сияет! Ты нарядил ${n} игрушек 🎉`;
}

tree.addEventListener('click', () => {
  tree.classList.remove('shake');
  void tree.offsetWidth;
  tree.classList.add('shake');

  const orn = {
    emoji: ORNAMENT_EMOJIS[Math.floor(Math.random() * ORNAMENT_EMOJIS.length)],
    ...treeRandomPos()
  };
  treeOrnaments.push(orn);
  renderOrnament(orn);
  saveTree();
  updateTreeText();
});

loadTree();

/* =========================================================
   8. СПИСОК ЖЕЛАНИЙ
   ========================================================= */
const wishForm  = document.getElementById('wishForm');
const wishInput = document.getElementById('wishInput');
const wishList  = document.getElementById('wishList');
const WISH_KEY  = 'ny2027_wishes';

let wishes = [];

function loadWishes() {
  try { wishes = JSON.parse(localStorage.getItem(WISH_KEY)) || []; }
  catch { wishes = []; }
  renderWishes();
}

function saveWishes() {
  try { localStorage.setItem(WISH_KEY, JSON.stringify(wishes)); } catch {}
}

function renderWishes() {
  wishList.innerHTML = '';
  if (wishes.length === 0) {
    const li = document.createElement('li');
    li.className = 'wish-empty';
    li.textContent = 'Пока пусто. Загадай первое желание!';
    wishList.appendChild(li);
    return;
  }
  wishes.forEach((text, index) => {
    const li = document.createElement('li');
    li.className = 'wish-item';
    const span = document.createElement('span');
    span.textContent = text;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '✕';
    btn.setAttribute('aria-label', 'Удалить желание');
    btn.addEventListener('click', () => {
      wishes.splice(index, 1);
      saveWishes();
      renderWishes();
    });
    li.append(span, btn);
    wishList.appendChild(li);
  });
}

wishForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = wishInput.value.trim();
  if (!value) return;
  wishes.push(value);
  wishInput.value = '';
  saveWishes();
  renderWishes();
});

loadWishes();

/* =========================================================
   9. ПРЕДСКАЗАНИЕ
   ========================================================= */
const fortuneEl  = document.getElementById('fortune');
const fortuneBtn = document.getElementById('fortuneBtn');

const FORTUNES = [
  '🌟 Тебя ждёт грандиозный успех — не упусти момент!',
  '💫 В 2027 году сбудутся все твои мечты!',
  '🎉 Новый год принесёт много радости и смеха!',
  '💰 Финансовое благополучие уже на пороге!',
  '🤝 Тебя окружают верные друзья — цени их!',
  '✈️ Путешествие принесёт яркие впечатления!',
  '🎨 Творчество принесёт признание!',
  '💪 Здоровье будет крепким весь год!',
  '❤️ Любовь найдёт тебя там, где не ждёшь!',
  '📈 Карьера пойдёт в гору — дерзай!',
  '🎓 Новые знания откроют новые двери!',
  '🍀 Удача будет на твоей стороне!',
  '🏡 Дом будет полон тепла и уюта!',
  '🎵 Музыка и искусство принесут вдохновение!',
  '🌈 После дождя всегда появляется радуга!'
];

let lastFortune = -1;

fortuneBtn.addEventListener('click', () => {
  let idx;
  do { idx = Math.floor(Math.random() * FORTUNES.length); }
  while (idx === lastFortune && FORTUNES.length > 1);
  lastFortune = idx;

  fortuneEl.textContent = FORTUNES[idx];
  fortuneEl.classList.remove('reveal');
  void fortuneEl.offsetWidth;
  fortuneEl.classList.add('reveal');
});

/* =========================================================
   10. ХЛОПУШКА (КОНФЕТТИ)
   ========================================================= */
const confettiCanvas = document.getElementById('confettiCanvas');
const confettiCtx    = confettiCanvas.getContext('2d');
const firecrackerBtn = document.getElementById('firecracker');

function resizeConfetti() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width  = window.innerWidth  * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCanvas.style.width  = window.innerWidth  + 'px';
  confettiCanvas.style.height = window.innerHeight + 'px';
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeConfetti();

const CONFETTI_COLORS = ['#ff4d6d', '#ffd166', '#4dff9d', '#4dc3ff', '#c77dff', '#ff9f1c', '#ffffff'];
let confettiParticles = [];
let confettiRunning = false;

function launchConfetti(originX, originY) {
  const count = 90;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 9 + 4;
    confettiParticles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: Math.random() * 8 + 4,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.3,
      life: 1
    });
  }
  if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(updateConfetti); }
}

function updateConfetti() {
  confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = confettiParticles.length - 1; i >= 0; i--) {
    const p = confettiParticles[i];
    p.vy += 0.28;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    p.life -= 0.006;
    if (p.life <= 0 || p.y > window.innerHeight + 40) {
      confettiParticles.splice(i, 1);
      continue;
    }
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.globalAlpha = Math.max(0, p.life);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    confettiCtx.restore();
  }
  if (confettiParticles.length > 0) requestAnimationFrame(updateConfetti);
  else { confettiRunning = false; confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
}

firecrackerBtn.addEventListener('click', () => {
  firecrackerBtn.classList.remove('boom');
  void firecrackerBtn.offsetWidth;
  firecrackerBtn.classList.add('boom');
  const rect = firecrackerBtn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  launchConfetti(x, y);
  setTimeout(() => launchConfetti(x, y - 20), 140);
});

/* =========================================================
   11. ФАКТЫ
   ========================================================= */
const factEl = document.getElementById('fact');

const FACTS = [
  'В России Новый год начали отмечать 1 января с 1700 года — по указу Петра I.',
  'Дед Мороз из Великого Устюга — официальный российский Дед Мороз.',
  'Салат оливье придумали в XIX веке — и он стал главным блюдом новогоднего стола.',
  'Первая ёлочная гирлянда появилась в 1882 году — её создал Эдвард Джонсон.',
  'В Испании под бой курантов съедают 12 виноградин — по одной на каждый месяц.',
  'В Японии в Новый год звонят в колокола 108 раз — чтобы очиститься от грехов.',
  'В Италии в новогоднюю ночь выбрасывают старые вещи из окон — на счастье.',
  'В Дании в Новый год принято прыгать со стула — чтобы год был удачным.',
  'В Бразилии на Новый год принято дарить друг другу цветы и сладости.',
  'Самая высокая новогодняя ёлка в мире — в Мехико, её высота более 100 метров.',
  'В Австралии Новый год встречают летом — на пляже, с шампанским и барбекю.',
  'В Греции на Новый год разбивают гранат о порог — сколько семечек, столько и удачи.'
];

let factIndex = Math.floor(Math.random() * FACTS.length);
factEl.textContent = FACTS[factIndex];

function nextFact() {
  factEl.classList.add('fade');
  setTimeout(() => {
    factIndex = (factIndex + 1) % FACTS.length;
    factEl.textContent = FACTS[factIndex];
    factEl.classList.remove('fade');
  }, 500);
}
setInterval(nextFact, 6500);

/* =========================================================
   12. 🎆 КРУТАЯ ИНТЕРАКТИВНАЯ ШТУКА — САЛЮТ
   Кликни в любом месте — ракета взлетает и взрывается!
   ========================================================= */
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx    = fwCanvas.getContext('2d');

const FW_COLORS = ['#ff4d6d', '#ffd166', '#4dff9d', '#4dc3ff', '#c77dff', '#ff9f1c', '#ff6b9d', '#ffffff'];
const MAX_ROCKETS = 12;
const MAX_PARTICLES = 900;

let rockets = [];
let fwParticles = [];
let fwRunning = false;

function resizeFireworks() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fwCanvas.width  = window.innerWidth  * dpr;
  fwCanvas.height = window.innerHeight * dpr;
  fwCanvas.style.width  = window.innerWidth  + 'px';
  fwCanvas.style.height = window.innerHeight + 'px';
  fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeFireworks();

function launchFirework(targetX, targetY) {
  if (rockets.length >= MAX_ROCKETS) return;

  // Ракета стартует снизу (чуть ниже цели), летит к точке клика
  const startY = Math.min(window.innerHeight + 30, targetY + 220 + Math.random() * 100);
  const startX = targetX + (Math.random() - 0.5) * 60;

  const type = Math.random();
  let rocketType = 'normal';
  if (type < 0.15) rocketType = 'ring';
  else if (type < 0.3) rocketType = 'willow';
  else if (type < 0.42) rocketType = 'double';

  rockets.push({
    x: startX,
    y: startY,
    startX,
    startY,
    tx: targetX,
    ty: targetY,
    startTime: performance.now(),
    duration: Math.max(280, Math.min(700, Math.abs(startY - targetY) * 1.1)),
    color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
    rocketType,
    trail: []
  });

  if (!fwRunning) { fwRunning = true; requestAnimationFrame(updateFireworks); }
}

function explodeFirework(rocket) {
  const { x, y, color, rocketType } = rocket;
  const baseCount = 55 + Math.floor(Math.random() * 30);

  function addParticle(angle, speed, life, size, c) {
    if (fwParticles.length >= MAX_PARTICLES) return;
    fwParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: c,
      size: size || (1.5 + Math.random() * 2),
      life,
      decay: 0.011 + Math.random() * 0.009
    });
  }

  if (rocketType === 'ring') {
    const speed = 5 + Math.random() * 1.5;
    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48;
      addParticle(angle, speed, 1, 2, color);
    }
    // Внутренний слой
    for (let i = 0; i < 24; i++) {
      const angle = (Math.PI * 2 * i) / 24 + 0.1;
      addParticle(angle, speed * 0.55, 1, 1.6, '#ffffff');
    }
  } else if (rocketType === 'willow') {
    for (let i = 0; i < baseCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      if (fwParticles.length >= MAX_PARTICLES) break;
      fwParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        size: 1.2 + Math.random() * 1.5,
        life: 1.3,
        decay: 0.006 + Math.random() * 0.005
      });
    }
  } else if (rocketType === 'double') {
    const color2 = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
    for (let i = 0; i < 36; i++) {
      const angle = (Math.PI * 2 * i) / 36;
      addParticle(angle, 5.5, 1, 2, color);
      addParticle(angle + 0.1, 3, 1, 1.7, color2);
    }
  } else {
    for (let i = 0; i < baseCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      addParticle(angle, speed, 1, 1.6 + Math.random() * 2, color);
    }
  }

  // Яркая вспышка в центре
  for (let i = 0; i < 6; i++) {
    const angle = Math.random() * Math.PI * 2;
    addParticle(angle, 1 + Math.random() * 2, 1.2, 3, '#ffffff');
  }
}

function updateFireworks() {
  const now = performance.now();
  fwCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  // Ракеты
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    const elapsed = now - r.startTime;
    const t = Math.min(1, elapsed / r.duration);
    // Плавное замедление (ease-out)
    const eased = 1 - Math.pow(1 - t, 2);

    r.x = r.startX + (r.tx - r.startX) * eased;
    r.y = r.startY + (r.ty - r.startY) * eased;

    // Трейл
    r.trail.push({ x: r.x, y: r.y });
    if (r.trail.length > 10) r.trail.shift();

    // Рисуем трейл
    for (let j = 0; j < r.trail.length; j++) {
      const tr = r.trail[j];
      const alpha = (j / r.trail.length) * 0.85;
      fwCtx.fillStyle = `rgba(255, 255, 220, ${alpha})`;
      fwCtx.beginPath();
      fwCtx.arc(tr.x, tr.y, 2.4 * (j / r.trail.length) + 0.6, 0, Math.PI * 2);
      fwCtx.fill();
    }

    // Голова ракеты
    fwCtx.fillStyle = '#ffffff';
    fwCtx.beginPath();
    fwCtx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
    fwCtx.fill();

    if (t >= 1) {
      explodeFirework(r);
      rockets.splice(i, 1);
    }
  }

  // Частицы
  for (let i = fwParticles.length - 1; i >= 0; i--) {
    const p = fwParticles[i];
    p.vx *= 0.97;
    p.vy *= 0.97;
    p.vy += 0.06;
    p.x += p.vx;
    p.y += p.vy;
    p.life -= p.decay;

    if (p.life <= 0) {
      fwParticles.splice(i, 1);
      continue;
    }

    // Свечение: побольше полупрозрачный круг, потом яркое ядро
    fwCtx.globalAlpha = p.life * 0.35;
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
    fwCtx.fill();

    fwCtx.globalAlpha = Math.min(1, p.life * 1.1);
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
    fwCtx.fill();

    // Белое ядро
    fwCtx.globalAlpha = Math.min(0.8, p.life);
    fwCtx.fillStyle = '#ffffff';
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size * p.life * 0.35, 0, Math.PI * 2);
    fwCtx.fill();
  }

  fwCtx.globalAlpha = 1;

  if (rockets.length > 0 || fwParticles.length > 0) {
    requestAnimationFrame(updateFireworks);
  } else {
    fwRunning = false;
    fwCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* Клик по странице → запуск салюта */
function shouldSkipFirework(e) {
  return e.target.closest(
    'button, input, a, textarea, select, [role="button"], ' +
    '.game-overlay, .secret-modal, .toast, .wish-item, .wish-form'
  );
}

document.addEventListener('click', (e) => {
  if (shouldSkipFirework(e)) return;
  launchFirework(e.clientX, e.clientY);
});

/* =========================================================
   13. 🤫 СЕКРЕТКА — КОД KONAMI ИЛИ 7 ТАПОВ ПО ГОДУ
   ========================================================= */
let secretActive = false;

function triggerSecret() {
  if (secretActive) return;
  secretActive = true;

  // Показать модалку
  secretModal.classList.add('open');

  // Мега-салют: 30 залпов за 6 секунд
  let count = 0;
  const interval = setInterval(() => {
    const x = 100 + Math.random() * (window.innerWidth - 200);
    const y = 100 + Math.random() * (window.innerHeight * 0.45);
    launchFirework(x, y);
    count++;
    if (count >= 30) clearInterval(interval);
  }, 200);

  setTimeout(() => {
    secretActive = false;
  }, 8000);
}

secretClose.addEventListener('click', () => {
  secretModal.classList.remove('open');
  secretActive = false;
});

secretModal.addEventListener('click', (e) => {
  if (e.target === secretModal) {
    secretModal.classList.remove('open');
    secretActive = false;
  }
});

/* --- Konami code --- */
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiPos = 0;

document.addEventListener('keydown', (e) => {
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (key === KONAMI[konamiPos].toLowerCase()) {
    konamiPos++;
    if (konamiPos === KONAMI.length) {
      triggerSecret();
      konamiPos = 0;
    }
  } else {
    konamiPos = 0;
  }
});

/* --- 7 тапов по году --- */
let yearTaps = 0;
let yearTapTimer = null;

titleYear.addEventListener('click', () => {
  yearTaps++;
  clearTimeout(yearTapTimer);
  yearTapTimer = setTimeout(() => { yearTaps = 0; }, 2000);

  if (yearTaps >= 7) {
    triggerSecret();
    yearTaps = 0;
  }
});

/* --- Подсказка 🤫 --- */
function showToast(text) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

secretHint.addEventListener('click', () => {
  showToast('🤫 Введи на клавиатуре: ↑↑↓↓←→←→BA — или тапни «2027» 7 раз');
});

/* =========================================================
   14. РЕСАЙЗ
   ========================================================= */
let resizeTimer = null;

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    resizeSnow();
    resizeConfetti();
    resizeFireworks();
    buildGarland();
  }, 180);
});