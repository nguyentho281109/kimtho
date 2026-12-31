/* Giao diện mới: Treo Voice + khung chat bên phải. Chỉ thêm, không sửa code cũ. */
(() => {
const $ = s => document.querySelector(s);
const ic = d => `<svg class="ic" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const I = {
  spk:'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 010 6M19 6a8 8 0 010 12',
  mic:'M9 6a3 3 0 016 0v5a3 3 0 01-6 0zM5 11a7 7 0 0014 0M12 18v3',
  ear:'M4 15v-3a8 8 0 0116 0v3M4 14h3v6H4zM17 14h3v6h-3z',
  cam:'M3 7h12v10H3zM15 10l6-3v10l-6-3', live:'M3 5h18v12H3zM8 21h8M10 8l5 3-5 3z',
  back:'M19 12H5M11 6l-6 6 6 6', up:'M12 19V5M6 11l6-6 6 6', x:'M6 6l12 12M18 6L6 18'
};
const css = document.createElement('style');
css.textContent = `
#voice>.two{display:none!important}
.jv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;max-height:55vh;overflow:auto}
.jv button{font:inherit;color:#fff;background:none;border:1px solid transparent;border-radius:12px;cursor:pointer;padding:10px}
.jv button:hover{background:#1a1a1d;border-color:#333}
.jv-av{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#2b2b31 center/cover;margin:0 auto 8px;font-weight:700}
.jv input[type=search],.jv input.id{width:100%;background:#1f1f23;border:1px solid #333;border-radius:12px;color:#fff;padding:10px 14px;margin:0 0 10px;font:inherit}
.jv .jv-row{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border-color:#222;margin-bottom:6px}
.jv-row span{margin-right:auto}
.jv-two{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:16px;align-items:start}
.jv-dev{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.jv-dev label,.jv-top{display:flex;gap:10px;align-items:center;margin:0;color:#fff;font-size:13px}
.jv-dev label{background:#151518;border-radius:12px;padding:10px 12px}.jv-dev span,.jv-top b{margin-right:auto}
.jv-off{opacity:.35;cursor:not-allowed}
#jb-btn{right:0!important;top:50%!important;bottom:auto!important;width:28px!important;height:140px!important;border:0!important;border-radius:10px 0 0 10px!important;background:#151518!important;color:#fff;writing-mode:vertical-rl;transform:translateY(-50%);font:600 12px inherit;padding:0!important;box-shadow:none!important}
#jb-btn img{display:none}
#jb{inset:0 0 0 auto!important;width:min(360px,100%)!important;height:100dvh!important;max-height:none!important;border:0!important;border-radius:0!important;background:#000!important;display:flex;flex-direction:column;z-index:60!important}
#jb header{border:0!important;background:none!important}#jb header>img{display:none}
#jb-log{flex:1;max-height:none!important}
#jb:has(.mine) .jn-intro{display:none}#jb:not(:has(.mine)) #jb-log{display:none}
.jn-intro{flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding:0 18px 8px;overflow:auto}
.jn-intro h2{margin:8px 0 4px}.jn-intro p{color:#8d8d94;margin:0 0 auto;font-size:13px}
.jn-intro>svg{margin-top:auto}
.jn-intro button{display:flex;justify-content:space-between;text-align:left;background:none;border:0;color:#fff;padding:10px 0;font:inherit;font-size:13px;cursor:pointer}
#jb form{margin:10px!important;border:1px solid #333!important;border-radius:22px!important;padding:5px!important;display:flex;background:#111!important}
#jb form input{flex:1;background:none!important;border:0!important;color:#fff}
.jn-send{width:34px;height:34px;border-radius:50%;border:0;background:#55555c;color:#fff;display:grid;place-items:center}
.jn-x{background:#151518;border:0;border-radius:50%;width:32px;height:32px;color:#fff;margin-left:8px;display:grid;place-items:center}
.jn-veil{display:none;position:fixed;inset:0;background:#0008;backdrop-filter:blur(6px);z-index:55}
body:has(#jb:not([hidden])) .jn-veil{display:block}
@media(max-width:800px){.jv-two,.jv-dev{grid-template-columns:1fr}}`;
document.head.append(css);

/* ===== TREO VOICE ===== */
// Danh sách mẫu: sửa tên, thêm phòng, thêm icon:'link ảnh' tùy ý
const SERVERS = [
  {name:'Góc Nhỏ Mùa Đông', rooms:['୨୧・Tạo phòng','Chill With Tho','noi moi thu bat dau','mot minh','............']},
  ...['Bộ Tộc MixiGaming','Tall Team','CORN MC','CloudMoon','PacksMC','Launcher OS','Paper Rex','Myramc.vn'].map(name => ({name, rooms:['General','Chill','Gaming']}))
];
const old = k => $(`#voice [data-k="${k}"]`);
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const root = document.createElement('div'); root.className = 'jv'; $('#voice').append(root);
let pick = null, since = 0;
try { pick = JSON.parse(localStorage.getItem('jv-pick')); } catch {}
const av = s => `<div class="jv-av" ${s.icon ? `style="background-image:url('${esc(s.icon)}')"` : ''}>${s.icon ? '' : esc(s.name.slice(0,2))}</div>`;
const setOn = v => { const c = old('voiceOn'); if (c.checked !== v) c.click(); since = Date.now(); };
const filter = () => { const q = root.querySelector('[type=search]'); q.oninput = () => root.querySelectorAll('[data-n]').forEach(b => b.hidden = !b.dataset.n.toLowerCase().includes(q.value.toLowerCase())); };

function servers() {
  root.innerHTML = `<div class="box"><b>Chọn server</b><div class="note">${SERVERS.length} server · Chọn server có kênh thoại bạn muốn treo</div>
  <input type="search" placeholder="Tìm theo tên server"><div class="jv-grid">${SERVERS.map((s,i) => `<button data-i="${i}" data-n="${esc(s.name)}">${av(s)}<small>${esc(s.name)}</small></button>`).join('')}</div></div>`;
  root.querySelectorAll('[data-i]').forEach(b => b.onclick = () => rooms(SERVERS[b.dataset.i]));
  filter();
}
function rooms(s) {
  root.innerHTML = `<div class="box"><div class="jv-top"><button class="jv-back" aria-label="Quay lại">${ic(I.back)}</button><b>${esc(s.name)}</b></div>
  <input type="search" placeholder="Tìm kênh thoại">${s.rooms.map(r => `<button class="jv-row" data-n="${esc(r)}">${ic(I.spk)}<span>${esc(r)}</span>${pick?.room === r && pick.server === s.name ? '<small>Đang chọn</small>' : ''}</button>`).join('')}</div>`;
  root.querySelector('.jv-back').onclick = servers;
  root.querySelectorAll('.jv-row').forEach(b => b.onclick = () => {
    pick = {server:s.name, room:b.dataset.n};
    try { localStorage.setItem('jv-pick', JSON.stringify(pick)); } catch {}
    const c = old('channel'); c.value = pick.room; c.dispatchEvent(new Event('input', {bubbles:true}));
    setOn(true); panel();
  });
  filter();
}
function panel() {
  const dev = (k, d, t) => `<label>${ic(d)}<span>${t}</span><input type="checkbox" data-d="${k}"></label>`;
  const off = (d, t) => `<label class="jv-off" title="Gói hiện tại chưa có tính năng này">${ic(d)}<span>${t}</span><input type="checkbox" disabled></label>`;
  root.innerHTML = `<div class="jv-two"><div class="box">
  <div class="jv-top"><b>Kết nối Voice</b><small>1/1 server</small><input type="checkbox" data-d="voiceOn" aria-label="Kết nối"></div>
  <p class="note">Kênh thoại</p><div class="jv-row">${ic(I.spk)}<span>${esc(pick.room)}<br><small class="note">${esc(pick.server)}</small></span><button class="jv-change">Đổi kênh</button></div>
  <p class="note">Thiết bị</p><div class="jv-dev">${dev('mic',I.mic,'Mic')}${dev('ear',I.ear,'Tai nghe')}${off(I.cam,'Camera')}${off(I.live,'Live')}</div></div>
  <div class="box"><div class="jv-top"><b>Xem trước</b><small class="jv-st"></small></div><p class="jv-row">${ic(I.spk)}<span>${esc(pick.room)}</span><small class="jv-time"></small></p><div class="note">Trong server ${esc(pick.server)} (demo)</div></div></div>`;
  root.querySelector('.jv-change').onclick = servers;
  root.querySelectorAll('[data-d]').forEach(c => c.onchange = () => { if (c.dataset.d === 'voiceOn') setOn(c.checked); else old(c.dataset.d).click(); tick(); });
  tick();
}
function tick() {
  const st = root.querySelector('.jv-st'); if (!st) return;
  root.querySelectorAll('[data-d]').forEach(c => c.checked = old(c.dataset.d).checked);
  const on = old('voiceOn').checked; since ||= Date.now();
  const n = Math.floor((Date.now() - since) / 1000), p = x => String(x).padStart(2,'0');
  st.textContent = !on ? 'Chưa kết nối' : n < 2 ? 'Đang kết nối…' : 'Đã vào kênh';
  root.querySelector('.jv-time').textContent = on ? `${p(n/3600|0)}:${p(n/60%60|0)}:${p(n%60)}` : '';
}
setInterval(tick, 500);
addEventListener('hashchange', () => { if (location.hash === '#voice') servers(); });
document.querySelectorAll('a[href="#voice"]').forEach(a => a.addEventListener('click', servers));
pick ? panel() : servers();

/* ===== KHUNG CHAT ===== */
const box = $('#jb'), btn = $('#jb-btn'); if (!box) return;
const form = box.querySelector('form'), head = box.querySelector('header');
btn.append('July Intelligence'); btn.setAttribute('aria-label','July Intelligence');
[...head.childNodes].filter(n => n.nodeType === 3).forEach(n => n.textContent = 'July Intelligence');
head.insertAdjacentHTML('beforeend', `<button class="jn-x" aria-label="Đóng">${ic(I.x)}</button>`);
head.lastChild.onclick = () => btn.click();
form.insertAdjacentHTML('beforebegin', `<div class="jn-intro"><svg width="62" height="34" viewBox="0 0 62 34" fill="none" stroke="#ddd">${[0,3,6,9,12].map(d => `<path d="M${2+d} 30C${14+d} 0 ${24+d} 6 ${30+d} 20S${40+d} 20 ${46+d} 4"/>`).join('')}</svg><h2>Bạn cần giúp gì?</h2><p>Hỏi về tài khoản, kiểm tra lỗi hoặc tạo cấu hình ngay trong cuộc trò chuyện.</p>${['Cách bật treo voice','Vì sao treo voice chưa kết nối?','July có chức năng gì?'].map(q => `<button type="button">${q}<span>↗</span></button>`).join('')}</div>`);
box.querySelectorAll('.jn-intro button').forEach(b => b.onclick = () => { form.querySelector('input').value = b.firstChild.textContent; form.requestSubmit(); });
let send = form.querySelector('button');
if (!send) { send = document.createElement('button'); form.append(send); }
send.className = 'jn-send'; send.innerHTML = ic(I.up); send.setAttribute('aria-label','Gửi');
const veil = document.createElement('div'); veil.className = 'jn-veil'; veil.onclick = () => btn.click(); document.body.append(veil);
/* ===== ĐẢO ĐỘNG July Intelligence (thêm mới, ghi đè kiểu nút cũ) ===== */
const isl = document.createElement('style');
isl.textContent = `
#jb-btn{position:fixed!important;right:0!important;top:50%!important;bottom:auto!important;left:auto!important;margin:0!important;width:16px!important;height:68px!important;display:flex!important;align-items:center;gap:10px;overflow:hidden;white-space:nowrap;writing-mode:horizontal-tb!important;padding:0 0 0 5px!important;background:#000!important;border:1px solid #38383e!important;border-right:0!important;border-radius:22px 0 0 22px!important;box-shadow:0 8px 30px #000c!important;transform:translateY(-50%)!important;animation:none!important;z-index:50!important;cursor:pointer;transition:width .45s cubic-bezier(.34,1.5,.64,1),height .3s,opacity .2s}
#jb-btn::before{content:'';flex:none;width:4px;height:30px;border-radius:4px;background:linear-gradient(#a78bfa,#38bdf8)}
#jb-btn:hover,#jb-btn:focus-visible{width:198px!important;height:52px!important}
#jb-btn img{display:block!important;flex:none;width:32px!important;height:32px!important;border-radius:50%;object-fit:cover}
body:has(#jb:not([hidden])) #jb-btn{opacity:0;pointer-events:none}
#jb{inset:12px 12px 12px auto!important;height:auto!important;overflow:hidden;border:1px solid #2c2c31!important;border-radius:28px!important;box-shadow:0 20px 60px #000!important;animation:jn-open .45s cubic-bezier(.32,1.2,.5,1)!important}
#jb.out{animation:jn-open .22s ease-in reverse forwards!important}
@keyframes jn-open{from{opacity:0;transform:translateX(14px);clip-path:inset(43% 0 43% 90% round 28px)}to{opacity:1;transform:none;clip-path:inset(0 round 28px)}}
.jn-veil{background:#0009!important;backdrop-filter:blur(10px)!important}
@media(max-width:500px){#jb{inset:8px!important;width:auto!important}}
@media(prefers-reduced-motion:reduce){#jb,#jb.out{animation:none!important}#jb-btn{transition:none}}`;
document.head.append(isl);
addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) btn.click(); });
})();
