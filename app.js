const c = document.getElementById('sky'), ctx = c.getContext('2d');
let w, h, stars = [], shoots = [], parts = [], ripples = [];
let savedStars = JSON.parse(localStorage.getItem('gocdem_stars') || '[]');
let dust = localStorage.getItem('gocdem_dust') !== null ? Number(localStorage.getItem('gocdem_dust')) : 20;
let owned = JSON.parse(localStorage.getItem('gocdem_owned') || '["bg_default"]');
let activeBrush = localStorage.getItem('gocdem_brush') || 'default';
let currentMood = 'auto', showLines = false, isDrawing = false;

function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
onresize = resize; resize();
for (let i = 0; i < 160; i++) stars.push({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.6+0.3, a: Math.random(), s: Math.random()*0.015+0.005 });

function addDust(n) {
  dust += n; localStorage.setItem('gocdem_dust', dust);
  document.getElementById('dustCount').innerText = `✨ ${dust} Bụi sao`;
}
addDust(0);
if (localStorage.getItem('gocdem_reflex')) document.getElementById('bestReflex').innerText = `${localStorage.getItem('gocdem_reflex')} ms`;

function renderShop() {
  const list = document.getElementById('shopList'); list.innerHTML = '';
  shopItems.forEach(item => {
    let isOwned = owned.includes(item.id);
    let div = document.createElement('div'); div.className = 's-item';
    div.innerHTML = `<div><b>${item.name}</b><br><small>${item.desc}</small></div><b>${isOwned ? 'Dùng' : item.price + ' ✨'}</b>`;
    div.onclick = () => {
      if (!isOwned) {
        if (dust < item.price) return showToast('❌ Chưa đủ Bụi sao! Hãy chơi game hoặc viết tâm sự để kiếm thêm.');
        addDust(-item.price); owned.push(item.id); localStorage.setItem('gocdem_owned', JSON.stringify(owned));
        showToast(`🎉 Đã mở khóa ${item.name}!`);
      }
      if (item.type === 'bg') document.body.style.background = item.val;
      if (item.type === 'brush') { activeBrush = item.val; localStorage.setItem('gocdem_brush', item.val); }
      playPop(880); renderShop();
    };
    list.appendChild(div);
  });
}

function openPanel(id) { closeAllPanels(); if (id === 'shop') renderShop(); document.getElementById(id).classList.remove('hidden'); }
function closeAllPanels() { ['card', 'arcade', 'shop', 'reflexBox', 'memoryBox'].forEach(id => document.getElementById(id).classList.add('hidden')); document.getElementById('msg').classList.remove('show'); }
function setMood(m, el) { currentMood = m; document.querySelectorAll('.m-btn').forEach(b => b.classList.remove('active')); el.classList.add('active'); }
function detectMood(txt) {
  if (currentMood !== 'auto') return currentMood;
  const t = txt.toLowerCase();
  if (txt.length < 3 || !/[aeiouyăâêôơưáàảãạ]/.test(t)) return 'gibberish';
  if (/ỉa|cứt|đái|vcl|vl|cc|đm|ngu|xàm|haha|hehe|troll|lầy|bựa|skibidi|sigma/.test(t)) return 'troll';
  if (/học|thi|điểm|bài tập|kiểm tra|cô giáo|thầy|lớp|mệt mỏi/.test(t)) return 'school';
  if (/crush|thích|yêu|nhớ|người ấy|tỏ tình|thất tình/.test(t)) return 'love';
  if (/vui|hạnh phúc|tuyệt|đỉnh|cười|thành công|đã quá/.test(t)) return 'happy';
  return 'sad';
}

function burst(x, y, color = '#bae6fd', count = 20, saveTxt = null) {
  for (let i = 0; i < count; i++) { let ang = Math.random()*Math.PI*2, sp = Math.random()*3.2+0.5; parts.push({ x, y, vx: Math.cos(ang)*sp, vy: Math.sin(ang)*sp, r: Math.random()*2.2+0.8, a: 1, color }); }
  if (saveTxt) { savedStars.push({ x, y, r: 5.5, a: 1, s: 0.02, color, text: saveTxt }); localStorage.setItem('gocdem_stars', JSON.stringify(savedStars)); }
}

c.addEventListener('pointerdown', (e) => { isDrawing = true; ripples.push({ x: e.clientX, y: e.clientY, r: 2, a: 0.7 }); checkInteraction(e.clientX, e.clientY, true); });
c.addEventListener('pointermove', (e) => { if (isDrawing || gameActive) checkInteraction(e.clientX, e.clientY, false); });
window.addEventListener('pointerup', () => isDrawing = false);

function checkInteraction(x, y, isClick) {
  if (gameActive) {
    for (let i = shoots.length - 1; i >= 0; i--) {
      if (shoots[i].catchable && Math.hypot(x - shoots[i].x, y - shoots[i].y) < 48) {
        score = Math.max(0, score + shoots[i].pts); document.getElementById('arcadeBtn').innerText = `🌠 Điểm: ${score}`;
        playPop(shoots[i].pts > 0 ? 880 : 220); burst(shoots[i].x, shoots[i].y, shoots[i].color, 25); shoots.splice(i, 1);
      }
    }
  }
  if (isClick) { for (let s of savedStars) { if (Math.hypot(x - s.x, y - s.y) < 22) { playPop(784); showToast(`⭐ Kỷ niệm đã lưu: "${s.text}"`); return; } } }
  if (isDrawing) {
    let col = activeBrush === 'gold' ? '#fde047' : (activeBrush === 'rainbow' ? `hsl(${Math.random()*360}, 90%, 70%)` : '#bae6fd');
    burst(x, y, col, isClick ? 18 : 4);
  }
}

function connectStars() { if (savedStars.length < 2) return showToast('✨ Thả ít nhất 2 tâm sự lên trời để nối sao!'); showLines = !showLines; document.getElementById('constBtn').classList.toggle('active', showLines); }
function showToast(text) { const t = document.getElementById('toast'); t.innerText = text; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3800); }

function loop() {
  ctx.clearRect(0, 0, w, h);
  stars.forEach(s => { s.a += s.s; if (s.a > 1 || s.a < 0.15) s.s = -s.s; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fillStyle = `rgba(255,255,255,${s.a})`; ctx.fill(); });
  for (let i = ripples.length - 1; i >= 0; i--) { let rp = ripples[i]; rp.r += 1.8; rp.a -= 0.02; if (rp.a <= 0) { ripples.splice(i, 1); continue; } ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI*2); ctx.strokeStyle = `rgba(254, 240, 138, ${rp.a})`; ctx.stroke(); }
  if (showLines && savedStars.length > 1) { ctx.strokeStyle = 'rgba(254, 240, 138, 0.4)'; ctx.beginPath(); ctx.moveTo(savedStars[0].x, savedStars[0].y); for (let i = 1; i < savedStars.length; i++) ctx.lineTo(savedStars[i].x, savedStars[i].y); ctx.stroke(); }
  savedStars.forEach(s => { s.a += s.s; if (s.a > 1 || s.a < 0.5) s.s = -s.s; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fillStyle = s.color; ctx.shadowBlur = 16; ctx.shadowColor = s.color; ctx.fill(); ctx.shadowBlur = 0; });
  for (let i = shoots.length - 1; i >= 0; i--) { let ss = shoots[i]; ss.x += ss.s*0.65; ss.y += ss.s*0.75; if (!ss.catchable) ss.a -= 0.018; if (ss.a <= 0 || ss.y > h + 50) { shoots.splice(i, 1); continue; } let g = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.l*0.65, ss.y - ss.l*0.75); g.addColorStop(0, ss.color); g.addColorStop(1, 'transparent'); ctx.strokeStyle = g; ctx.lineWidth = ss.catchable ? 4 : 2.2; ctx.beginPath(); ctx.moveTo(ss.x, ss.y); ctx.lineTo(ss.x - ss.l*0.65, ss.y - ss.l*0.75); ctx.stroke(); }
  for (let i = parts.length - 1; i >= 0; i--) { let p = parts[i]; p.x += p.vx; p.y += p.vy; p.a -= 0.018; if (p.a <= 0) { parts.splice(i, 1); continue; } ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fillStyle = p.color; ctx.globalAlpha = p.a; ctx.fill(); ctx.globalAlpha = 1; }
  requestAnimationFrame(loop);
}
loop();

setInterval(() => { if (!gameActive && Math.random() < 0.45) shoots.push({ x: Math.random()*w*0.8, y: Math.random()*h*0.25, l: 110, s: 13, a: 1, color: '#fef9c3' }); }, 4000);

function send() {
  const txt = document.getElementById('inp').value.trim();
  if (!txt) return document.getElementById('inp').focus();
  const mood = detectMood(txt), colors = { happy: '#fde047', sad: '#7dd3fc', school: '#a78bfa', love: '#f472b6', troll: '#fb923c', gibberish: '#94a3b8' };
  closeAllPanels(); playPop(523); addDust(15);
  const f = document.getElementById('fly'); f.innerText = txt; f.style.color = colors[mood]; f.classList.remove('anim'); void f.offsetWidth; f.classList.add('anim');
  setTimeout(() => { playPop(784); burst(w*(0.15+Math.random()*0.7), h*(0.15+Math.random()*0.3), colors[mood], 45, txt); }, 1500);
  setTimeout(() => { const list = replies[mood]; document.getElementById('q').innerText = list[Math.floor(Math.random()*list.length)] + "\n(+15 Bụi sao ✨)"; document.getElementById('msg').classList.add('show'); document.getElementById('inp').value = ''; }, 2150);
}
