const c = document.getElementById('sky'), ctx = c.getContext('2d');
let w, h, stars = [], shoots = [], parts = [], ripples = [];
let savedStars = JSON.parse(localStorage.getItem('gocdem_stars') || '[]');
let currentMood = 'auto', showLines = false, isDrawing = false, gameActive = false, score = 0;

const replies = {
  happy: [
    "“Năng lượng tích cực này vừa thắp sáng cả một góc trời đêm rồi. Giữ mãi nhé!”",
    "“Tuyệt vời quá, ngôi sao sáng nhất đêm nay dành để ăn mừng chuyện vui của bạn ✨”"
  ],
  sad: [
    "“Hôm nay mệt rồi, cứ để bầu trời đêm giữ hộ nỗi buồn này nhé. Nghỉ ngơi chút đi.”",
    "“Không sao cả nếu mọi thứ chưa như ý. Bạn đã cố gắng rất nhiều rồi.”"
  ],
  angry: [
    "“Đốt cháy hết bực dọc thành bụi sao rồi! Hít sâu một hơi, đừng để chuyện đó làm phiền bạn nữa.”",
    "“Buông xuống cho nhẹ đầu nhé, tâm trí bạn xứng đáng với những thứ chill hơn.”"
  ],
  wish: [
    "“Tín hiệu đã gửi thẳng tới sao băng! Cứ kiên trì từng chút một, điều bạn mong sẽ tới 🌠”",
    "“Vũ trụ đã lưu lại mục tiêu này của bạn rồi. Cố lên nhé!”"
  ]
};

function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
onresize = resize; resize();
document.getElementById('starCount').innerText = `⭐ ${savedStars.length} sao`;

for (let i = 0; i < 160; i++) {
  stars.push({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 1.6 + 0.3, a: Math.random(), s: Math.random() * 0.015 + 0.005
  });
}

function toggleWrite(forceOpen = false) {
  const card = document.getElementById('card');
  document.getElementById('msg').classList.remove('show');
  if (forceOpen || card.classList.contains('hidden')) card.classList.remove('hidden');
  else card.classList.add('hidden');
}

function closeMsg() {
  document.getElementById('msg').classList.remove('show');
  showToast('🌌 Vuốt tay để vẽ dải ngân hà hoặc bấm "✍️ Viết tâm sự" bất cứ lúc nào!');
}

function setMood(m, el) {
  currentMood = m;
  document.querySelectorAll('.m-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function detectMood(txt) {
  if (currentMood !== 'auto') return currentMood;
  const t = txt.toLowerCase();
  if (/vui|hạnh phúc|tuyệt|đỉnh|thích|cười|điểm cao|thành công|yêu|haha|hehe|đã/.test(t)) return 'happy';
  if (/tức|giận|bực|ghét|cay|điên|khó chịu|ức/.test(t)) return 'angry';
  if (/ước|mong|hy vọng|muốn|cầu|đỗ|thi tốt/.test(t)) return 'wish';
  return 'sad';
}

function startCatchGame() {
  if (gameActive) return;
  gameActive = true; score = 0;
  document.getElementById('card').classList.add('hidden');
  document.getElementById('msg').classList.remove('show');
  const btn = document.getElementById('gameBtn');
  btn.classList.add('active'); btn.innerText = '🌠 Điểm: 0 (20s)';
  showToast('🌠 Di chuột hoặc chạm tay vào sao băng đang rơi để hứng điểm!');
  let timeLeft = 20;
  const spawnInt = setInterval(() => {
    shoots.push({ x: Math.random()*w*0.8, y: -10, l: 110, s: 7 + Math.random()*4, a: 1, color: '#fde047', catchable: true });
  }, 550);
  const gameTimer = setInterval(() => {
    timeLeft--; btn.innerText = `🌠 Điểm: ${score} (${timeLeft}s)`;
    if (timeLeft <= 0) {
      clearInterval(spawnInt); clearInterval(gameTimer); gameActive = false;
      btn.classList.remove('active'); btn.innerText = '🌠 Hứng sao băng';
      let rank = score >= 15 ? 'Thợ Săn Sao Băng 👑' : (score >= 8 ? 'Người Gác Đêm ✨' : 'Kẻ Mộng Mơ 🌙');
      showToast(`⏱️ Hết giờ! Bạn hứng được ${score} sao — Danh hiệu: ${rank}`);
    }
  }, 1000);
}

function burst(x, y, color = '#bae6fd', count = 20, saveTxt = null) {
  for (let i = 0; i < count; i++) {
    let ang = Math.random()*Math.PI*2, sp = Math.random()*3.2+0.5;
    parts.push({ x, y, vx: Math.cos(ang)*sp, vy: Math.sin(ang)*sp, r: Math.random()*2.2+0.8, a: 1, color });
  }
  if (saveTxt) {
    savedStars.push({ x, y, r: 5.5, a: 1, s: 0.02, color, text: saveTxt });
    localStorage.setItem('gocdem_stars', JSON.stringify(savedStars));
    document.getElementById('starCount').innerText = `⭐ ${savedStars.length} sao`;
  }
}

c.addEventListener('pointerdown', (e) => {
  isDrawing = true;
  ripples.push({ x: e.clientX, y: e.clientY, r: 2, a: 0.7 });
  checkInteraction(e.clientX, e.clientY, true);
});
c.addEventListener('pointermove', (e) => { if (isDrawing || gameActive) checkInteraction(e.clientX, e.clientY, false); });
window.addEventListener('pointerup', () => isDrawing = false);

function checkInteraction(x, y, isClick) {
  if (gameActive) {
    for (let i = shoots.length - 1; i >= 0; i--) {
      if (shoots[i].catchable && Math.hypot(x - shoots[i].x, y - shoots[i].y) < 45) {
        score++; document.getElementById('gameBtn').innerText = `🌠 Điểm: ${score}`;
        playPop(880); burst(shoots[i].x, shoots[i].y, '#fde047', 25); shoots.splice(i, 1);
      }
    }
  }
  if (isClick) {
    for (let s of savedStars) {
      if (Math.hypot(x - s.x, y - s.y) < 22) { playPop(784); showToast(`⭐ Kỷ niệm đã lưu: "${s.text}"`); return; }
    }
  }
  if (isDrawing) {
    const col = ['#e0e7ff', '#bae6fd', '#f5d0fe', '#fef08a'][Math.floor(Math.random()*4)];
    burst(x, y, col, isClick ? 18 : 4);
  }
}

function connectStars() {
  if (savedStars.length < 2) { showToast('✨ Thả ít nhất 2 tâm sự lên trời để nối thành chòm sao!'); return; }
  showLines = !showLines; document.getElementById('constBtn').classList.toggle('active', showLines); playPop(659);
}

function clearSavedStars() {
  if (savedStars.length === 0) return;
  if (confirm('Bạn có muốn xóa toàn bộ các ngôi sao kỷ niệm đã lưu trên trời không?')) {
    savedStars = []; localStorage.removeItem('gocdem_stars');
    document.getElementById('starCount').innerText = '⭐ 0 sao';
    showToast('🗑️ Đã dọn sạch bầu trời sao.');
  }
}

function showToast(text) {
  const t = document.getElementById('toast'); t.innerText = text; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3800);
}

function loop() {
  ctx.clearRect(0, 0, w, h);
  stars.forEach(s => {
    s.a += s.s; if (s.a > 1 || s.a < 0.15) s.s = -s.s;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${s.a})`; ctx.fill();
  });
  for (let i = ripples.length - 1; i >= 0; i--) {
    let rp = ripples[i]; rp.r += 1.8; rp.a -= 0.02;
    if (rp.a <= 0) { ripples.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI*2);
    ctx.strokeStyle = `rgba(254, 240, 138, ${rp.a})`; ctx.lineWidth = 1.5; ctx.stroke();
  }
  if (showLines && savedStars.length > 1) {
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.4)'; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(savedStars[0].x, savedStars[0].y);
    for (let i = 1; i < savedStars.length; i++) ctx.lineTo(savedStars[i].x, savedStars[i].y);
    ctx.stroke();
  }
  savedStars.forEach(s => {
    s.a += s.s; if (s.a > 1 || s.a < 0.5) s.s = -s.s;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = s.color; ctx.shadowBlur = 18; ctx.shadowColor = s.color; ctx.fill(); ctx.shadowBlur = 0;
  });
  for (let i = shoots.length - 1; i >= 0; i--) {
    let ss = shoots[i]; ss.x += ss.s*0.65; ss.y += ss.s*0.75;
    if (!ss.catchable) ss.a -= 0.018;
    if (ss.a <= 0 || ss.y > h + 50) { shoots.splice(i, 1); continue; }
    let g = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.l*0.65, ss.y - ss.l*0.75);
    g.addColorStop(0, ss.color); g.addColorStop(1, 'transparent');
    ctx.strokeStyle = g; ctx.lineWidth = ss.catchable ? 3.5 : 2.2; ctx.beginPath();
    ctx.moveTo(ss.x, ss.y); ctx.lineTo(ss.x - ss.l*0.65, ss.y - ss.l*0.75); ctx.stroke();
  }
  for (let i = parts.length - 1; i >= 0; i--) {
    let p = parts[i]; p.x += p.vx; p.y += p.vy; p.a -= 0.018;
    if (p.a <= 0) { parts.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = p.color; ctx.globalAlpha = p.a; ctx.fill(); ctx.globalAlpha = 1;
  }
  requestAnimationFrame(loop);
}
loop();

setInterval(() => {
  if (!gameActive && Math.random() < 0.45) {
    shoots.push({ x: Math.random()*w*0.8, y: Math.random()*h*0.25, l: 110, s: 13, a: 1, color: '#fef9c3' });
  }
}, 4000);

function send() {
  const txt = document.getElementById('inp').value.trim();
  if (!txt) return document.getElementById('inp').focus();
  const mood = detectMood(txt);
  const colors = { happy: '#fde047', sad: '#7dd3fc', angry: '#fca5a5', wish: '#f0abfc' };
  const bgMap = {
    happy: 'radial-gradient(circle at 75% 20%, #3b1d5e 0%, #0f172a 50%, #05070c 100%)',
    sad: 'radial-gradient(circle at 75% 20%, #1e3a5f 0%, #0f172a 50%, #05070c 100%)',
    angry: 'radial-gradient(circle at 75% 20%, #451a1a 0%, #0f172a 50%, #05070c 100%)',
    wish: 'radial-gradient(circle at 75% 20%, #312e81 0%, #0f172a 50%, #05070c 100%)'
  };
  document.body.style.background = bgMap[mood];
  document.getElementById('card').classList.add('hidden'); playPop(523);
  const f = document.getElementById('fly'); f.innerText = txt; f.style.color = colors[mood];
  f.classList.remove('anim'); void f.offsetWidth; f.classList.add('anim');
  setTimeout(() => {
    playPop(784); burst(w*(0.15+Math.random()*0.7), h*(0.15+Math.random()*0.3), colors[mood], 45, txt);
    shoots.push({ x: w*0.2, y: h*0.1, l: 120, s: 14, a: 1, color: colors[mood] });
  }, 1500);
  setTimeout(() => {
    const list = replies[mood];
    document.getElementById('q').innerText = list[Math.floor(Math.random()*list.length)];
    document.getElementById('msg').classList.add('show'); document.getElementById('inp').value = '';
  }, 2150);
}
