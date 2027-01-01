let gameActive = false, score = 0, reflexState = 'idle', reflexStart = 0, reflexTimeout = null;
let memSeq = [], memUser = [], memLevel = 1, memLock = true;

function rollFortune() {
  playPop(784); closeAllPanels(); addDust(5);
  for (let i = 0; i < 6; i++) setTimeout(() => shoots.push({ x: Math.random()*w*0.8, y: 0, l: 120, s: 14, a: 1, color: '#fde047' }), i*150);
  document.getElementById('q').innerText = fortunes[Math.floor(Math.random()*fortunes.length)] + "\n(+5 Bụi sao ✨)";
  document.getElementById('msg').classList.add('show');
}

function resetReflex() {
  clearTimeout(reflexTimeout); reflexState = 'idle';
  const cEl = document.getElementById('reflexCircle');
  cEl.classList.remove('ready'); cEl.innerText = 'BẮT ĐẦU';
  document.getElementById('reflexStatus').innerText = 'Bấm vòng tròn, đợi chuyển XANH LÁ thì bấm ngay!';
}

function handleReflexClick() {
  const cEl = document.getElementById('reflexCircle'), st = document.getElementById('reflexStatus');
  if (reflexState === 'idle') {
    reflexState = 'waiting'; cEl.innerText = 'ĐỢI...'; st.innerText = 'Giữ tập trung... Đừng bấm vội!';
    reflexTimeout = setTimeout(() => { reflexState = 'ready'; reflexStart = performance.now(); cEl.classList.add('ready'); cEl.innerText = 'BẤM NGAY!'; playPop(880); }, 1500 + Math.random()*2000);
  } else if (reflexState === 'waiting') {
    clearTimeout(reflexTimeout); reflexState = 'idle'; cEl.innerText = 'SỚM RỒI!'; st.innerText = 'Bấm trước đèn xanh rồi 😅 Bấm lại để thử tiếp.';
  } else if (reflexState === 'ready') {
    const ms = Math.round(performance.now() - reflexStart); reflexState = 'idle'; cEl.classList.remove('ready'); cEl.innerText = `${ms} ms`;
    let best = localStorage.getItem('gocdem_reflex');
    if (!best || ms < Number(best)) { localStorage.setItem('gocdem_reflex', ms); document.getElementById('bestReflex').innerText = `${ms} ms`; }
    addDust(10); playPop(1046); st.innerText = `Tốc độ: ${ms} ms (+10 Bụi sao ✨) — Bấm để đua tiếp!`;
  }
}

function startCatchGame() {
  if (gameActive) return;
  gameActive = true; score = 0; closeAllPanels();
  const btn = document.getElementById('arcadeBtn'); btn.classList.add('active'); btn.innerText = '🌠 Điểm: 0 (30s)';
  showToast('🌠 Hứng Sao vàng (+1), Sao xanh (+3), né Bom đỏ (-2)!');
  let timeLeft = 30;
  const sp = setInterval(() => {
    let r = Math.random(), t = r < 0.2 ? { color: '#ef4444', pts: -2, s: 8 } : (r < 0.45 ? { color: '#38bdf8', pts: 3, s: 11 } : { color: '#fde047', pts: 1, s: 8 });
    shoots.push({ x: Math.random()*w*0.8, y: -10, l: 110, s: t.s, a: 1, color: t.color, pts: t.pts, catchable: true });
  }, 500);
  const tm = setInterval(() => {
    timeLeft--; btn.innerText = `🌠 Điểm: ${score} (${timeLeft}s)`;
    if (timeLeft <= 0) { clearInterval(sp); clearInterval(tm); gameActive = false; btn.classList.remove('active'); btn.innerText = '🎮 Gian trò chơi'; let e = Math.max(5, score*2); addDust(e); showToast(`⏱️ Hết giờ! Điểm: ${score} (+${e} Bụi sao ✨)`); }
  }, 1000);
}

function startMemoryGame() {
  const g = document.getElementById('memGrid'); g.innerHTML = '';
  for (let i = 0; i < 9; i++) { let cell = document.createElement('div'); cell.className = 'mem-cell'; cell.onclick = () => clickMemCell(i, cell); g.appendChild(cell); }
  memSeq = []; memLevel = 1; nextMemRound();
}

function nextMemRound() {
  memUser = []; memLock = true; document.getElementById('memStatus').innerText = `Cấp ${memLevel}: Quan sát thứ tự sao sáng...`;
  memSeq.push(Math.floor(Math.random()*9)); const cells = document.querySelectorAll('.mem-cell');
  memSeq.forEach((idx, i) => setTimeout(() => { cells[idx].classList.add('lit'); playPop(440+idx*45); setTimeout(() => cells[idx].classList.remove('lit'), 350); if (i === memSeq.length-1) setTimeout(() => { memLock = false; document.getElementById('memStatus').innerText = `Đến lượt bạn! Bấm lại ${memSeq.length} sao.`; }, 450); }, (i+1)*650));
}

function clickMemCell(idx, cell) {
  if (memLock) return;
  cell.classList.add('lit'); playPop(440+idx*45); setTimeout(() => cell.classList.remove('lit'), 200); memUser.push(idx);
  if (memUser[memUser.length-1] !== memSeq[memUser.length-1]) { memLock = true; document.getElementById('memStatus').innerText = `❌ Sai thứ tự! Bạn đạt Cấp ${memLevel}.`; return; }
  if (memUser.length === memSeq.length) { memLock = true; addDust(memLevel*5); document.getElementById('memStatus').innerText = `✅ Chuẩn! +${memLevel*5} Bụi sao ✨`; memLevel++; setTimeout(nextMemRound, 1000); }
}
