const c = document.getElementById('sky'), ctx = c.getContext('2d');
let w, h, stars = [], shoots = [], parts = [], savedStars = [];
let currentMood = 'auto', soundOn = false, showLines = false, audioCtx = null;

const replies = {
  happy: [
    "“Năng lượng tích cực của bạn vừa thắp sáng cả một góc trời đêm! Chúc niềm vui này kéo dài thật lâu nhé 🎉”",
    "“Tuyệt vời quá! Ngôi sao rực rỡ nhất đêm nay chính là để ăn mừng khoảnh khắc hạnh phúc này của bạn ✨”",
    "“Hãy giữ mãi nụ cười này nhé, vũ trụ cũng đang mỉm cười chung vui với bạn đó 🥳”",
    "“Niềm vui của bạn đã biến thành một vệt sao băng rực rỡ trên bầu trời rồi!”"
  ],
  sad: [
    "“Không sao cả nếu hôm nay bạn thấy mệt. Bầu trời đêm đã ôm lấy nỗi buồn này giúp bạn rồi, nghỉ ngơi chút nhé 💙”",
    "“Bầu trời tối nhất cũng là nơi những vì sao sáng rõ nhất. Bạn đã cố gắng rất nhiều rồi, đừng tự trách mình nha.”",
    "“Mọi đám mây u ám rồi sẽ tan đi, để lại khoảng trời bình yên vốn thuộc về bạn 🌙”",
    "“Nếu hôm nay quá tải, cứ cho phép bản thân được nghỉ ngơi một chút. Ngày mai trời lại sáng!”"
  ],
  angry: [
    "“Cơn giận đã được đốt cháy thành bụi sao rồi! Hít một hơi thật sâu, đừng để chuyện không vui làm phiền bạn nữa 🔥”",
    "“Buông bỏ bực dọc xuống nhé, tâm trí bạn xứng đáng dành cho những điều dịu dàng hơn ✨”",
    "“Đừng giữ sự khó chịu trong lòng nữa, bầu trời đêm đã hóa giải nó thành ánh sáng rồi!”"
  ],
  wish: [
    "“Điều ước của bạn đã gửi thẳng tới ngôi sao băng vừa bay qua! Hãy kiên trì, điều tốt đẹp đang trên đường tới 🌠”",
    "“Vũ trụ đã ghi nhận mong muốn này của bạn. Cứ nỗ lực từng chút một, phép màu sẽ mỉm cười với bạn!”",
    "“Một ngôi sao ước nguyện mới vừa mọc lên dành riêng cho mục tiêu của bạn ✨”"
  ]
};

function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
onresize = resize; resize();

for (let i = 0; i < 150; i++) {
  stars.push({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.5+0.3, a: Math.random(), s: Math.random()*0.015+0.005 });
}

function playChime(freq = 523.25) {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.5);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + 1.5);
  } catch(e) {}
}

function toggleSound() {
  soundOn = !soundOn;
  document.getElementById('sndBtn').innerText = soundOn ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
  if (soundOn) playChime(659.25);
}

function connectStars() {
  if (savedStars.length < 2) {
    showToast('✨ Hãy thả ít nhất 2 tâm sự lên trời để nối thành chòm sao của riêng bạn!');
    return;
  }
  showLines = !showLines;
  playChime(783.99);
  showToast(showLines ? '🌌 Đã nối các ngôi sao kỷ niệm thành chòm sao!' : '✨ Đã ẩn đường nối chòm sao.');
}

function setMood(m, el) {
  currentMood = m;
  document.querySelectorAll('.m-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function detectMood(txt) {
  if (currentMood !== 'auto') return currentMood;
  const t = txt.toLowerCase();
  if (/vui|hạnh phúc|tuyệt|đỉnh|thích|cười|được điểm|thành công|yêu|haha|hehe|đã quá/.test(t)) return 'happy';
  if (/tức|giận|bực|ghét|cay|điên|khó chịu|ức chế/.test(t)) return 'angry';
  if (/ước|mong|hy vọng|muốn|cầu|đỗ|thi tốt|mục tiêu/.test(t)) return 'wish';
  return 'sad';
}

function shoot(x, y, color = '#fffadc') {
  shoots.push({ x: x || Math.random()*w*0.8, y: y || Math.random()*h*0.3, l: 120, s: 14, a: 1, color });
}

function meteorShower() {
  playChime(783.99);
  for (let i = 0; i < 10; i++) setTimeout(() => shoot(), i * 220);
}

function burst(x, y, color = '#fff3b0', saveTxt = null) {
  for (let i = 0; i < 45; i++) {
    let ang = Math.random()*Math.PI*2, sp = Math.random()*4+0.8;
    parts.push({ x, y, vx: Math.cos(ang)*sp, vy: Math.sin(ang)*sp, r: Math.random()*2.5+1, a: 1, color });
  }
  if (saveTxt) {
    savedStars.push({ x, y, r: 5, a: 1, s: 0.025, color, text: saveTxt });
    document.getElementById('starCount').innerText = `⭐ Đã lưu: ${savedStars.length} sao`;
  }
}

c.addEventListener('pointerdown', (e) => {
  for (let s of savedStars) {
    if (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 20) {
      playChime(880);
      showToast(`⭐ Kỷ niệm đã lưu: "${s.text}"`);
      return;
    }
  }
  playChime(400 + Math.random()*450);
  burst(e.clientX, e.clientY, '#a5f3fc');
});

function showToast(text) {
  const t = document.getElementById('toast');
  t.innerText = text; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3800);
}

function loop() {
  ctx.clearRect(0, 0, w, h);
  stars.forEach(s => {
    s.a += s.s; if (s.a > 1 || s.a < 0.15) s.s = -s.s;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${s.a})`; ctx.fill();
  });

  if (showLines && savedStars.length > 1) {
    ctx.strokeStyle = 'rgba(255, 243, 176, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(savedStars[0].x, savedStars[0].y);
    for (let i = 1; i < savedStars.length; i++) ctx.lineTo(savedStars[i].x, savedStars[i].y);
    ctx.stroke();
  }

  savedStars.forEach(s => {
    s.a += s.s; if (s.a > 1 || s.a < 0.5) s.s = -s.s;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = s.color; ctx.shadowBlur = 16; ctx.shadowColor = s.color;
    ctx.fill(); ctx.shadowBlur = 0;
  });

  for (let i = shoots.length - 1; i >= 0; i--) {
    let ss = shoots[i]; ss.x += ss.s*0.7; ss.y += ss.s*0.7; ss.a -= 0.018;
    if (ss.a <= 0) { shoots.splice(i, 1); continue; }
    let g = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.l*0.7, ss.y - ss.l*0.7);
    g.addColorStop(0, ss.color); g.addColorStop(1, 'transparent');
    ctx.strokeStyle = g; ctx.lineWidth = 2.4; ctx.beginPath();
    ctx.moveTo(ss.x, ss.y); ctx.lineTo(ss.x - ss.l*0.7, ss.y - ss.l*0.7); ctx.stroke();
  }

  for (let i = parts.length - 1; i >= 0; i--) {
    let p = parts[i]; p.x += p.vx; p.y += p.vy; p.a -= 0.015;
    if (p.a <= 0) { parts.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = p.color; ctx.globalAlpha = p.a; ctx.fill(); ctx.globalAlpha = 1;
  }
  requestAnimationFrame(loop);
}
loop();

function send() {
  const txt = document.getElementById('inp').value.trim();
  if (!txt) return document.getElementById('inp').focus();
  const mood = detectMood(txt);
  const colors = { happy: '#fde047', sad: '#7dd3fc', angry: '#fca5a5', wish: '#f0abfc' };
  const bgMap = {
    happy: 'radial-gradient(ellipse at bottom, #3b1d5e 0%, #090A0F 100%)',
    sad: 'radial-gradient(ellipse at bottom, #132a4a 0%, #070b14 100%)',
    angry: 'radial-gradient(ellipse at bottom, #451a1a 0%, #090A0F 100%)',
    wish: 'radial-gradient(ellipse at bottom, #1e293b 0%, #090A0F 100%)'
  };
  document.body.style.background = bgMap[mood];
  document.getElementById('card').classList.add('hidden');
  playChime(523.25);

  const f = document.getElementById('fly');
  f.innerText = txt; f.style.color = colors[mood];
  f.classList.remove('anim'); void f.offsetWidth; f.classList.add('anim');

  const starX = w * (0.18 + Math.random() * 0.64);
  const starY = h * (0.14 + Math.random() * 0.28);

  setTimeout(() => {
    playChime(783.99);
    burst(starX, starY, colors[mood], txt);
    shoot(w*0.2, h*0.1, colors[mood]);
    if (mood === 'happy') { shoot(w*0.5, h*0.08, '#fde047'); shoot(w*0.7, h*0.15, '#f472b6'); }
  }, 1500);

  setTimeout(() => {
    const list = replies[mood];
    document.getElementById('q').innerText = list[Math.floor(Math.random()*list.length)];
    document.getElementById('msg').classList.add('show');
  }, 2200);
}

function again() {
  document.getElementById('inp').value = '';
  document.getElementById('msg').classList.remove('show');
  setTimeout(() => document.getElementById('card').classList.remove('hidden'), 350);
}

function viewSky() {
  document.getElementById('msg').classList.remove('show');
  showToast('✨ Chạm vào các ngôi sao lớn trên trời để đọc lại kỷ niệm, hoặc chạm chỗ trống để bắn pháo hoa!');
}
