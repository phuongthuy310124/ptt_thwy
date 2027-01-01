const c = document.getElementById('sky'), ctx = c.getContext('2d');
let w, h, stars = [], shoots = [], parts = [], ripples = [], savedStars = JSON.parse(localStorage.getItem('gocdem_stars') || '[]');
let dust = localStorage.getItem('gocdem_dust') !== null ? Number(localStorage.getItem('gocdem_dust')) : 20;
let owned = JSON.parse(localStorage.getItem('gocdem_owned') || '["bg_default"]');
let activeBrush = localStorage.getItem('gocdem_brush') || 'default', currentShape = 'heart', currentMood = 'auto', showLines = true, isDrawing = false;

function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
onresize = resize; resize();
for (let i = 0; i < 160; i++) stars.push({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.6+0.3, a: Math.random(), s: Math.random()*0.015+0.005 });

function addDust(n) { dust += n; localStorage.setItem('gocdem_dust', dust); document.getElementById('dustCount').innerText = `✨ ${dust} Bụi sao`; }
addDust(0);
if (localStorage.getItem('gocdem_reflex')) document.getElementById('bestReflex').innerText = `${localStorage.getItem('gocdem_reflex')} ms`;

function triggerStarShow(type) {
  closeAllPanels(); playPop(880);
  if (type === 'fireworks') {
    showToast('🎇 Đang trình diễn Đại Tiệc Pháo Hoa Thiên Hà!');
    for (let i = 0; i < 12; i++) setTimeout(() => { playPop(500 + i*40); burst(w*(0.15+Math.random()*0.7), h*(0.15+Math.random()*0.45), `hsl(${Math.random()*360},95%,65%)`, 60); }, i * 380);
  } else {
    showToast('☄️ Đang trình diễn Cơn Bão Sao Băng Cực Quang!');
    for (let i = 0; i < 25; i++) setTimeout(() => shoots.push({ x: Math.random()*w*0.9, y: -10, l: 140, s: 12+Math.random()*5, a: 1, color: `hsl(${Math.random()*360},90%,75%)` }), i * 180);
  }
}

function renderShop() {
  const list = document.getElementById('shopList'); list.innerHTML = '';
  shopItems.forEach(item => {
    let isOwned = owned.includes(item.id) && item.type !== 'show';
    let div = document.createElement('div'); div.className = 's-item';
    div.innerHTML = `<div><b>${item.name}</b><br><small>${item.desc}</small></div><b>${isOwned ? 'Dùng' : item.price + ' ✨'}</b>`;
    div.onclick = () => {
      if (!isOwned) {
        if (dust < item.price) return showToast('❌ Chưa đủ Bụi sao! Hãy chơi game để kiếm thêm.');
        addDust(-item.price);
        if (item.type !== 'show') { owned.push(item.id); localStorage.setItem('gocdem_owned', JSON.stringify(owned)); }
      }
      if (item.type === 'bg') document.body.style.background = item.val;
      if (item.type === 'brush') { activeBrush = item.val; localStorage.setItem('gocdem_brush', item.val); }
      if (item.type === 'show') return triggerStarShow(item.val);
      playPop(880); renderShop();
    };
    list.appendChild(div);
  });
}

function openPanel(id) { closeAllPanels(); if (id === 'shop') renderShop(); document.getElementById(id).classList.remove('hidden'); }
function closeAllPanels() { ['card', 'arcade', 'shop', 'reflexBox', 'memoryBox', 'catchSetup', 'archerBox'].forEach(id => document.getElementById(id).classList.add('hidden')); document.getElementById('msg').classList.remove('show'); }
function setShape(s, el) { currentShape = s; document.querySelectorAll('#shapeList .m-btn').forEach(b => b.classList.remove('active')); el.classList.add('active'); }
function setMood(m, el) { currentMood = m; document.querySelectorAll('#moodList .m-btn').forEach(b => b.classList.remove('active')); el.classList.add('active'); }
function detectMood(txt) {
  if (currentMood !== 'auto') return currentMood;
  const t = txt.toLowerCase().trim();
  if (/^(hello|hi|hey|alo|xin chào|chào|test|oke|ok|yo)\b/.test(t)) return 'greet';
  if (/(ha){2,}|(he){2,}|(hi){2,}|(ka){2,}|k{3,}|vui|hạnh phúc|tuyệt|đỉnh|thích|cười|thành công|đã quá|sướng|hài|giỏi|đẹp|xịn|hay quá|xuất sắc|10 điểm|mười điểm|pro|vip|ngon/.test(t)) return 'happy';
  if (/ỉa|cứt|đái|vcl|vl|cc|đm|đéo|ngu|xàm|troll|lầy|bựa|skibidi|sigma/.test(t)) return 'troll';
  if (/học|thi|điểm|bài tập|kiểm tra|cô giáo|thầy|lớp|mệt|áp lực|chán/.test(t)) return 'school';
  if (/crush|yêu|nhớ|người ấy|tỏ tình|thất tình/.test(t)) return 'love';
  if (t.length < 2 || !/[aeiouyăâêôơưáàảãạ]/.test(t)) return 'gibberish';
  return 'sad';
}

function getNextStarPos() {
  if (currentShape !== 'random' && starShapes[currentShape]) {
    const pts = starShapes[currentShape], pt = pts[savedStars.length % pts.length];
    return { x: w * pt[0], y: h * pt[1] };
  }
  return { x: w*(0.2+Math.random()*0.6), y: h*(0.15+Math.random()*0.25) };
}

function burst(x, y, color = '#bae6fd', count = 20, saveTxt = null) {
  for (let i = 0; i < count; i++) { let ang = Math.random()*Math.PI*2, sp = Math.random()*3.2+0.5; parts.push({ x, y, vx: Math.cos(ang)*sp, vy: Math.sin(ang)*sp, r: Math.random()*2.2+0.8, a: 1, color }); }
  if (saveTxt) { savedStars.push({ x, y, r: 5.5, a: 1, s: 0.02, color, text: saveTxt }); localStorage.setItem('gocdem_stars', JSON.stringify(savedStars)); }
}

c.addEventListener('pointerdown', (e) => { mouseX = e.clientX; mouseY = e.clientY; isDrawing = true; ripples.push({ x: mouseX, y: mouseY, r: 2, a: 0.7 }); checkClickStar(mouseX, mouseY); });
c.addEventListener('pointermove', (e) => { mouseX = e.clientX; mouseY = e.clientY; if (isDrawing && !gameMode) { let col = activeBrush === 'gold' ? '#fde047' : (activeBrush === 'rainbow' ? `hsl(${Math.random()*360},90%,70%)` : '#bae6fd'); burst(mouseX, mouseY, col, 4); } });
window.addEventListener('pointerup', () => isDrawing = false);

function checkClickStar(x, y) {
  for (let s of savedStars) if (Math.hypot(x - s.x, y - s.y) < 22) { playPop(784); showToast(`⭐ Kỷ niệm: "${s.text}"`); return; }
}
function connectStars() { if (savedStars.length < 2) return showToast('✨ Thả ít nhất 2 tâm sự lên trời để nối sao!'); showLines = !showLines; document.getElementById('constBtn').classList.toggle('active', showLines); }
function clearSavedStars() { if (savedStars.length && confirm('Dọn sạch các ngôi sao cũ để xếp hình chòm sao mới?')) { savedStars = []; localStorage.removeItem('gocdem_stars'); showToast('🗑️ Đã dọn sạch bầu trời!'); } }
function showToast(text) { const t = document.getElementById('toast'); t.innerText = text; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3800); }

function loop() {
  ctx.clearRect(0, 0, w, h);
  stars.forEach(s => { s.a += s.s; if (s.a > 1 || s.a < 0.15) s.s = -s.s; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fillStyle = `rgba(255,255,255,${s.a})`; ctx.fill(); });
  for (let i = ripples.length - 1; i >= 0; i--) { let rp = ripples[i]; rp.r += 1.8; rp.a -= 0.02; if (rp.a <= 0) { ripples.splice(i, 1); continue; } ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI*2); ctx.strokeStyle = `rgba(254,240,138,${rp.a})`; ctx.stroke(); }
  if (showLines && savedStars.length > 1) { ctx.strokeStyle = 'rgba(254,240,138,0.5)'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(savedStars[0].x, savedStars[0].y); for (let i = 1; i < savedStars.length; i++) ctx.lineTo(savedStars[i].x, savedStars[i].y); ctx.stroke(); }
  savedStars.forEach(s => { s.a += s.s; if (s.a > 1 || s.a < 0.5) s.s = -s.s; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fillStyle = s.color; ctx.shadowBlur = 16; ctx.shadowColor = s.color; ctx.fill(); ctx.shadowBlur = 0; });

  if (gameMode === 'catch' || gameMode === 'dodge') { ctx.font = '38px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(gameMode === 'catch' ? catcherIcon : '🛸', mouseX, mouseY + 12); }
  if (archerActive) {
    targetX += targetDir; if (targetX > 0.85 || targetX < 0.15) targetDir = -targetDir;
    ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('🎯', w * targetX, h * 0.22);
    for (let i = arrows.length - 1; i >= 0; i--) {
      arrows[i].y += arrows[i].vy; ctx.fillText('🏹', arrows[i].x, arrows[i].y);
      if (Math.hypot(arrows[i].x - w*targetX, arrows[i].y - h*0.22) < 35) { score += 10; addDust(10); playPop(987); burst(w*targetX, h*0.22, '#fde047', 35); document.getElementById('archerStatus').innerText = `🎯 TRÚNG HỒNG TÂM! Điểm: ${score} (+10 Bụi sao ✨)`; arrows.splice(i, 1); continue; }
      if (arrows[i].y < 0) arrows.splice(i, 1);
    }
  }

  for (let i = shoots.length - 1; i >= 0; i--) {
    let ss = shoots[i];
    if (ss.catchable || ss.hazard) { ss.y += ss.s; ctx.font = '28px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ss.icon, ss.x, ss.y); }
    else { ss.x += ss.s*0.65; ss.y += ss.s*0.75; ss.a -= 0.018; let g = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.l*0.65, ss.y - ss.l*0.75); g.addColorStop(0, ss.color); g.addColorStop(1, 'transparent'); ctx.strokeStyle = g; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(ss.x, ss.y); ctx.lineTo(ss.x - ss.l*0.65, ss.y - ss.l*0.75); ctx.stroke(); }
    if (ss.catchable && Math.hypot(mouseX - ss.x, mouseY - ss.y) < 42) { score = Math.max(0, score + ss.pts); playPop(ss.pts > 0 ? 880 : 220); burst(ss.x, ss.y, ss.color, 20); shoots.splice(i, 1); continue; }
    if (ss.hazard && Math.hypot(mouseX - ss.x, mouseY - ss.y) < 36) { score = Math.max(0, score - 5); playPop(180); burst(ss.x, ss.y, '#ef4444', 30); showToast('💥 Va trúng thiên thạch! -5 điểm'); shoots.splice(i, 1); continue; }
    if (ss.a <= 0 || ss.y > h + 50) shoots.splice(i, 1);
  }
  for (let i = parts.length - 1; i >= 0; i--) { let p = parts[i]; p.x += p.vx; p.y += p.vy; p.a -= 0.018; if (p.a <= 0) { parts.splice(i, 1); continue; } ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fillStyle = p.color; ctx.globalAlpha = p.a; ctx.fill(); ctx.globalAlpha = 1; }
  requestAnimationFrame(loop);
}
loop();

function send() {
  const txt = document.getElementById('inp').value.trim();
  if (!txt) return document.getElementById('inp').focus();
  const mood = detectMood(txt), colors = { greet: '#38bdf8', happy: '#fde047', sad: '#7dd3fc', school: '#a78bfa', love: '#f472b6', troll: '#fb923c', gibberish: '#94a3b8' };
  const pos = getNextStarPos(); closeAllPanels(); playPop(523); addDust(15);
  const f = document.getElementById('fly'); f.innerText = txt; f.style.color = colors[mood]; f.classList.remove('anim'); void f.offsetWidth; f.classList.add('anim');
  setTimeout(() => { playPop(784); burst(pos.x, pos.y, colors[mood], 45, txt); }, 1500);
  setTimeout(() => { const list = replies[mood]; document.getElementById('q').innerText = list[Math.floor(Math.random()*list.length)] + "\n(+15 Bụi sao ✨)"; document.getElementById('msg').classList.add('show'); document.getElementById('inp').value = ''; }, 2150);
}
