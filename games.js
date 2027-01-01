let gameMode = null, score = 0, catcherIcon = '🥅', mouseX = innerWidth/2, mouseY = innerHeight/2;
let reflexState = 'idle', reflexStart = 0, reflexTimeout = null, memSeq = [], memUser = [], memLevel = 1, memLock = true;
let archerActive = false, targetX = 0.5, targetDir = 0.012, arrows = [];

function setCatcher(icon, el) { catcherIcon = icon; document.querySelectorAll('#catcherList .m-btn').forEach(b => b.classList.remove('active')); el.classList.add('active'); }

function rollFortune() {
  playPop(784); closeAllPanels(); addDust(5);
  for (let i = 0; i < 6; i++) setTimeout(() => shoots.push({ x: Math.random()*w*0.8, y: 0, l: 120, s: 14, a: 1, color: '#fde047' }), i*150);
  document.getElementById('q').innerText = fortunes[Math.floor(Math.random()*fortunes.length)] + "\n(+5 Bụi sao ✨)";
  document.getElementById('msg').classList.add('show');
}

function startCatchGame() {
  if (gameMode) return;
  gameMode = 'catch'; score = 0; closeAllPanels();
  const btn = document.getElementById('arcadeBtn'); btn.classList.add('active'); btn.innerText = `${catcherIcon} 0đ (30s)`;
  showToast(`Di chuột cầm ${catcherIcon} để hứng các loại sao băng!`);
  let t = 30;
  const types = [
    { icon: '⭐', color: '#fde047', pts: 1, s: 7 }, { icon: '💠', color: '#38bdf8', pts: 3, s: 10 },
    { icon: '🌈', color: '#f472b6', pts: 5, s: 12 }, { icon: '🌙', color: '#fef9c3', pts: 2, s: 8 },
    { icon: '☄️', color: '#ef4444', pts: -2, s: 8.5 }
  ];
  const sp = setInterval(() => {
    let item = types[Math.floor(Math.random()*types.length)];
    shoots.push({ x: Math.random()*(w-80)+40, y: -20, l: 90, s: item.s, a: 1, color: item.color, pts: item.pts, icon: item.icon, catchable: true });
  }, 480);
  const tm = setInterval(() => {
    t--; btn.innerText = `${catcherIcon} ${score}đ (${t}s)`;
    if (t <= 0) { clearInterval(sp); clearInterval(tm); gameMode = null; btn.classList.remove('active'); btn.innerText = '🎮 Gian trò chơi'; let e = Math.max(5, score*2); addDust(e); showToast(`⏱️ Hết giờ! Điểm: ${score} (+${e} Bụi sao ✨)`); }
  }, 1000);
}

function startDodgeGame() {
  if (gameMode) return;
  gameMode = 'dodge'; score = 0; closeAllPanels();
  const btn = document.getElementById('arcadeBtn'); btn.classList.add('active');
  showToast('🛸 Di chuột lái phi thuyền né thiên thạch đang lao tới!');
  let t = 20;
  const sp = setInterval(() => shoots.push({ x: Math.random()*(w-60)+30, y: -20, l: 80, s: 9 + Math.random()*5, a: 1, color: '#ef4444', icon: '🪨', hazard: true }), 320);
  const tm = setInterval(() => {
    t--; score += 2; btn.innerText = `🛸 Né: ${score}đ (${t}s)`;
    if (t <= 0) { clearInterval(sp); clearInterval(tm); gameMode = null; btn.classList.remove('active'); btn.innerText = '🎮 Gian trò chơi'; addDust(25); showToast(`🎉 Sống sót thành công! +25 Bụi sao ✨`); }
  }, 1000);
}

function initArcher() { archerActive = true; score = 0; arrows = []; document.getElementById('archerStatus').innerText = 'Bấm BẮN MŨI TÊN khi bia sáng bay qua giữa!'; }
function stopArcher() { archerActive = false; arrows = []; }
function shootArrow() { if (!archerActive) return; playPop(600); arrows.push({ x: w/2, y: h*0.75, vy: -14 }); }

function resetReflex() { clearTimeout(reflexTimeout); reflexState = 'idle'; const cEl = document.getElementById('reflexCircle'); cEl.classList.remove('ready'); cEl.innerText = 'BẮT ĐẦU'; }
function handleReflexClick() {
  const cEl = document.getElementById('reflexCircle'), st = document.getElementById('reflexStatus');
  if (reflexState === 'idle') {
    reflexState = 'waiting'; cEl.innerText = 'ĐỢI...';
    reflexTimeout = setTimeout(() => { reflexState = 'ready'; reflexStart = performance.now(); cEl.classList.add('ready'); cEl.innerText = 'BẤM NGAY!'; playPop(880); }, 1500 + Math.random()*2000);
  } else if (reflexState === 'waiting') { clearTimeout(reflexTimeout); reflexState = 'idle'; cEl.innerText = 'SỚM RỒI!'; }
  else if (reflexState === 'ready') {
    const ms = Math.round(performance.now() - reflexStart); reflexState = 'idle'; cEl.classList.remove('ready'); cEl.innerText = `${ms} ms`;
    let best = localStorage.getItem('gocdem_reflex');
    if (!best || ms < Number(best)) { localStorage.setItem('gocdem_reflex', ms); document.getElementById('bestReflex').innerText = `${ms} ms`; }
    addDust(10); playPop(1046); st.innerText = `Tốc độ: ${ms} ms (+10 Bụi sao ✨)`;
  }
}

function startMemoryGame() {
  const g = document.getElementById('memGrid'); g.innerHTML = '';
  for (let i = 0; i < 9; i++) { let cell = document.createElement('div'); cell.className = 'mem-cell'; cell.onclick = () => clickMemCell(i, cell); g.appendChild(cell); }
  memSeq = []; memLevel = 1; nextMemRound();
}
function nextMemRound() {
  memUser = []; memLock = true; document.getElementById('memStatus').innerText = `Cấp ${memLevel}: Quan sát...`;
  memSeq.push(Math.floor(Math.random()*9)); const cells = document.querySelectorAll('.mem-cell');
  memSeq.forEach((idx, i) => setTimeout(() => { cells[idx].classList.add('lit'); playPop(440+idx*45); setTimeout(() => cells[idx].classList.remove('lit'), 350); if (i === memSeq.length-1) setTimeout(() => { memLock = false; document.getElementById('memStatus').innerText = `Lặp lại ${memSeq.length} sao!`; }, 450); }, (i+1)*650));
}
function clickMemCell(idx, cell) {
  if (memLock) return;
  cell.classList.add('lit'); playPop(440+idx*45); setTimeout(() => cell.classList.remove('lit'), 200); memUser.push(idx);
  if (memUser[memUser.length-1] !== memSeq[memUser.length-1]) { memLock = true; document.getElementById('memStatus').innerText = `❌ Sai rồi! Đạt Cấp ${memLevel}.`; return; }
  if (memUser.length === memSeq.length) { memLock = true; addDust(memLevel*5); document.getElementById('memStatus').innerText = `✅ Chuẩn! +${memLevel*5} Bụi sao ✨`; memLevel++; setTimeout(nextMemRound, 1000); }
}
