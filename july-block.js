(() => {
// NHẠC: chép file mp3 lên web rồi ghi đường dẫn vào đây (thêm bao nhiêu bài cũng được)
const TRACKS = ['music/nhac1.mp3', 'music/nhac2.mp3', 'music/nhac3.mp3'];
const N = 8, COLORS = ['#ff5d73', '#ffb020', '#31c48d', '#3fa7ff', '#a77bff'];
const SHAPES = ['1', '11', '111', '1111', '11111', '1|1', '1|1|1', '1|1|1|1', '1|1|1|1|1', '11|11', '111|111', '11|11|11', '111|111|111',
  '10|11', '01|11', '11|10', '11|01', '100|100|111', '001|001|111', '111|100|100', '111|001|001', '111|010', '010|111', '10|11|10', '01|11|01',
  '110|011', '011|110', '10|11|01', '01|11|10', '10|10|11', '01|01|11'].map(s => s.split('|'));

const css = document.createElement('style');
css.textContent = `
.jb-open{white-space:nowrap;background:#3fa7ff;color:#000;border:0;font-weight:700;font-size:13px;flex:none;border-radius:30px;padding:7px 14px}
aside nav{min-width:0}
@media(max-width:700px){.jb-open{font-size:11px;padding:6px 9px}}
#jb{width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;margin:0;border:0;padding:12px;background:#101a3a;color:#fff;overflow:auto}
#jb .wrap{max-width:820px;margin:auto;display:flex;gap:24px;flex-wrap:wrap;justify-content:center}
#jb .play{width:min(420px,100%,58dvh + 40px)}
#jb .bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}
#jb .score{font-size:40px;font-weight:800;text-align:center;margin:0}
#jb .sub{text-align:center;min-height:22px;color:#ffd35c;font-weight:700}
#jb .grid8{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;background:#0a1128;padding:5px;border-radius:12px;touch-action:none}
#jb .c{aspect-ratio:1;border-radius:5px;background:#1b2752}
#jb .c.on,.jb-drag i.on{box-shadow:inset 0 -4px #0004,inset 0 3px #fff5}
#jb .tray{display:grid;grid-template-columns:repeat(4,1fr);height:110px;margin-top:12px}
#jb .slot{display:grid;place-content:center;touch-action:none;cursor:grab}
#jb .mini,.jb-drag{display:grid;gap:2px}
#jb .mini i{width:14px;height:14px;border-radius:4px}
.jb-drag{position:fixed;pointer-events:none;z-index:9}.jb-drag i{border-radius:5px}
#jb .top{width:min(340px,100%)}
#jb li{display:flex;gap:10px;padding:8px 10px;border-radius:8px}
#jb li.me{background:#3fa7ff33}#jb li span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#jb ol{padding:0;list-style:none}
#jb .over{text-align:center;margin-top:10px}#jb [hidden]{display:none}`;
document.head.append(css);

const dlg = document.createElement('dialog');
dlg.id = 'jb';
dlg.setAttribute('aria-label', 'July Block');
dlg.innerHTML = `<div class="wrap"><div class="play">
<div class="bar"><button data-a="close">Thoát</button><b class="who"></b><button data-a="mute">Tắt nhạc</button></div>
<p class="score">0</p><div class="sub" role="status"></div><div class="grid8"></div><div class="tray"></div>
<div class="over" hidden><b>Hết chỗ đặt rồi!</b> <button data-a="new">Chơi ván mới</button></div></div>
<div class="top"><h2>Bảng xếp hạng</h2><div class="state"></div><ol></ol></div></div>`;
document.body.append(dlg);
const q = s => dlg.querySelector(s);
const grid = q('.grid8'), tray = q('.tray');
const cells = Array.from({ length: N * N }, () => grid.appendChild(Object.assign(document.createElement('div'), { className: 'c' })));

const btn = Object.assign(document.createElement('button'), { className: 'jb-open', textContent: 'July Block' });
const island = document.querySelector('aside');
if (island) island.insertBefore(btn, island.querySelector('.back')); // nằm thẳng trên thanh Dynamic, trước nút Trang chính
else document.body.append(btn);

// ---- Nhạc ----
const audio = new Audio();
let last = -1, fails = 0;
function music() {
  let i;
  do i = Math.random() * TRACKS.length | 0; while (TRACKS.length > 1 && i === last);
  last = i; audio.src = TRACKS[i]; audio.play().catch(() => {});
}
audio.onended = music;
audio.onplaying = () => fails = 0;
audio.onerror = () => { if (dlg.open && ++fails < TRACKS.length * 2) music(); };

// ---- Trạng thái ván chơi ----
let g, user = null, timer, queue = Promise.resolve();
const key = () => 'july_block4_' + (user?.id || 'guest');
const rnd = n => Math.random() * n | 0;
const fits = (s, r, c) => SHAPES[s].every((row, y) => [...row].every((v, x) =>
  v === '0' || (r + y >= 0 && c + x >= 0 && r + y < N && c + x < N && g.board[(r + y) * N + c + x] === null)));
const canPlace = p => g.board.some((_, i) => fits(p.s, i / N | 0, i % N));
const isOver = () => !g.pieces.some(p => p && canPlace(p));

// Phát 4 hình: xếp thử từng hình lên bản sao của bàn, nên luôn tồn tại ít nhất một cách đặt hết cả bộ
function deal(board) {
  let sim = [...board];
  const set = [0, 1, 2, 3].map(() => {
    const options = [];
    SHAPES.forEach((shp, s) => {
      const spots = [];
      for (let r = 0; r <= N - shp.length; r++) for (let c = 0; c <= N - shp[0].length; c++)
        if (shp.every((row, y) => [...row].every((v, x) => v === '0' || sim[(r + y) * N + c + x] === null))) spots.push([r, c]);
      if (spots.length) options.push({ s, spots });
    });
    const { s, spots } = options[rnd(options.length)], [r, c] = spots[rnd(spots.length)];
    SHAPES[s].forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') sim[(r + y) * N + c + x] = 0; }));
    const full = new Set();
    for (let a = 0; a < N; a++) {
      const row = [...Array(N)].map((_, b) => a * N + b), col = [...Array(N)].map((_, b) => b * N + a);
      for (const line of [row, col]) if (line.every(k => sim[k] !== null)) line.forEach(k => full.add(k));
    }
    full.forEach(k => sim[k] = null);
    return { s, c: rnd(COLORS.length) };
  });
  return set.sort(() => Math.random() - .5);
}

function newGame() {
  g = { id: crypto.randomUUID(), board: Array(64).fill(null), pieces: deal(Array(64).fill(null)), score: 0, lines: 0, combo: 0, best: 0, start: Date.now() };
  q('.sub').textContent = '';
  draw();
}

function draw() {
  cells.forEach((el, i) => {
    const v = g.board[i];
    el.className = v === null ? 'c' : 'c on';
    el.style.background = v === null ? '' : COLORS[v];
    el.style.opacity = '';
  });
  q('.score').textContent = g.score;
  tray.replaceChildren(...g.pieces.map((p, i) => {
    const slot = document.createElement('div');
    slot.className = 'slot';
    if (p) {
      slot.append(shape(p, 'mini'));
      slot.style.opacity = canPlace(p) ? 1 : .35;
      slot.onpointerdown = e => drag(e, i, slot);
    }
    return slot;
  }));
  q('.over').hidden = !isOver();
}

function shape(p, cls, size) {
  const box = document.createElement('div');
  box.className = cls;
  box.style.gridTemplateColumns = `repeat(${SHAPES[p.s][0].length},${size ? size + 'px' : 'auto'})`;
  for (const v of SHAPES[p.s].join('')) {
    const i = document.createElement('i');
    if (size) i.style.height = size + 'px';
    if (v === '1') { i.style.background = COLORS[p.c]; i.className = 'on'; }
    box.append(i);
  }
  return box;
}

// ---- Kéo thả ----
function drag(e, i, slot) {
  e.preventDefault();
  const p = g.pieces[i], size = cells[0].getBoundingClientRect().width, step = size + 2;
  const ghost = dlg.appendChild(shape(p, 'jb-drag', size));
  const w = SHAPES[p.s][0].length * step, h = SHAPES[p.s].length * step;
  const lift = e.pointerType === 'touch' ? 60 : 0;
  let spot = null;
  slot.style.visibility = 'hidden';
  const move = ev => {
    const x = ev.clientX - w / 2, y = ev.clientY - h / 2 - lift, o = cells[0].getBoundingClientRect();
    ghost.style.left = x + 'px'; ghost.style.top = y + 'px';
    const r = Math.round((y - o.top) / step), c = Math.round((x - o.left) / step);
    draw.preview?.();
    spot = fits(p.s, r, c) ? [r, c] : null;
    if (!spot) return;
    SHAPES[p.s].forEach((row, dy) => [...row].forEach((v, dx) => {
      if (v !== '1') return;
      const el = cells[(r + dy) * N + c + dx];
      el.style.background = COLORS[p.c]; el.style.opacity = .45;
    }));
  };
  draw.preview = () => cells.forEach((el, k) => { if (g.board[k] === null) el.style.background = el.style.opacity = ''; });
  const end = ev => {
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', end);
    removeEventListener('pointercancel', end);
    ghost.remove();
    if (spot && ev.type === 'pointerup') place(i, ...spot); else draw();
  };
  addEventListener('pointermove', move);
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
  move(e);
}

function place(i, r, c) {
  const p = g.pieces[i];
  SHAPES[p.s].forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') { g.board[(r + y) * N + c + x] = p.c; g.score++; } }));
  const clear = new Set();
  let n = 0;
  for (let a = 0; a < N; a++) {
    const row = [...Array(N)].map((_, b) => a * N + b), col = [...Array(N)].map((_, b) => b * N + a);
    for (const line of [row, col]) if (line.every(k => g.board[k] !== null)) { n++; line.forEach(k => clear.add(k)); }
  }
  clear.forEach(k => g.board[k] = null);
  g.combo = n ? g.combo + 1 : 0;
  g.best = Math.max(g.best, g.combo);
  g.lines += n;
  const bonus = n * n * 10 * Math.max(1, g.combo);
  g.score += bonus;
  q('.sub').textContent = n ? `+${bonus}` + (g.combo > 1 ? `  Combo x${g.combo}` : '') : '';
  g.pieces[i] = null;
  if (g.pieces.every(x => !x)) g.pieces = deal(g.board);
  draw();
  try { isOver() ? localStorage.removeItem(key()) : localStorage.setItem(key(), JSON.stringify(g)); } catch (e) {}
  clearTimeout(timer);
  timer = setTimeout(save, isOver() ? 0 : 1500);
}

// ---- Supabase ----
const playerName = () => (document.querySelector('aside .an')?.textContent || 'Khách').slice(0, 40);

function save() {
  clearTimeout(timer);
  if (!window.sb || !user || !g?.score) return queue;
  const row = { id: g.id, user_id: user.id, name: playerName(), score: g.score, lines: g.lines, max_combo: g.best,
    seconds: Math.round((Date.now() - g.start) / 1000), finished: isOver(), updated_at: new Date().toISOString() };
  return queue = queue.then(async () => {
    const { error } = await window.sb.from('july_block_games').upsert(row);
    if (error) q('.state').textContent = 'Chưa lưu được điểm: ' + error.message;
    else await board();
  }).catch(() => { q('.state').textContent = 'Mất mạng, chưa lưu được điểm.'; });
}

async function board() {
  if (!window.sb || !user) { q('.state').textContent = 'Đăng nhập ở Trang chính để lưu điểm và đua top.'; q('ol').replaceChildren(); return; }
  const { data, error } = await window.sb.from('july_block_leaderboard').select('*').order('best', { ascending: false }).limit(20);
  q('.state').textContent = error ? 'Không tải được bảng xếp hạng: ' + error.message : data.length ? '' : 'Chưa ai có điểm. Bạn mở hàng nhé!';
  q('ol').replaceChildren(...(data || []).map((x, i) => {
    const li = document.createElement('li');
    if (x.is_me) li.className = 'me';
    li.append(Object.assign(document.createElement('b'), { textContent: i + 1 }),
      Object.assign(document.createElement('span'), { textContent: x.name }),
      Object.assign(document.createElement('b'), { textContent: x.best }));
    return li;
  }));
}

btn.onclick = async () => {
  dlg.showModal();
  fails = 0; music(); // gọi ngay trong cú bấm để trình duyệt cho phát
  user = window.sb ? (await window.sb.auth.getSession()).data.session?.user || null : null;
  q('.who').textContent = playerName();
  let old = null;
  try { old = JSON.parse(localStorage.getItem(key())); } catch (e) {}
  if (old?.board) { g = old; q('.sub').textContent = ''; draw(); } else newGame();
  board();
};
dlg.onclick = e => {
  const a = e.target.dataset.a;
  if (a === 'close') dlg.close();
  if (a === 'new') { save(); newGame(); }
  if (a === 'mute') { audio.muted = !audio.muted; e.target.textContent = audio.muted ? 'Bật nhạc' : 'Tắt nhạc'; }
};
dlg.onclose = () => { audio.pause(); save(); };
})();
