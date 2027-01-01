let soundMode = 0, audioCtx = null, musicInt = null, noiseNode = null;
const modeNames = ['🔇 Nhạc: Tắt', '🌧️ Lofi & Mưa', '🎶 Hộp Nhạc Đêm', '🌊 Sóng & Gió'];

function toggleLofi() {
  soundMode = (soundMode + 1) % 4;
  const btn = document.getElementById('sndBtn');
  btn.innerText = modeNames[soundMode];
  stopAudio();
  if (soundMode > 0) { btn.classList.add('active'); startAudio(soundMode); showToast(`🎧 Đang phát: ${modeNames[soundMode]}`); }
  else btn.classList.remove('active');
}

function startAudio(mode) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const bufSize = audioCtx.sampleRate * 2, buffer = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate), data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < bufSize; i++) { let w = Math.random()*2-1; data[i] = (last + 0.02*w)/1.02; last = data[i]; data[i] *= (mode === 3 ? 0.28 : 0.16); }
  noiseNode = audioCtx.createBufferSource(); noiseNode.buffer = buffer; noiseNode.loop = true;
  const filter = audioCtx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = mode === 3 ? 280 : 420;
  noiseNode.connect(filter); filter.connect(audioCtx.destination); noiseNode.start();

  const chords = mode === 2 ? [[523.25,659.25,783.99],[493.88,587.33,783.99],[440,523.25,659.25],[392,493.88,587.33]] : [[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,349.23]];
  let step = 0;
  const playStep = () => {
    if (soundMode === 0) return;
    chords[step].forEach((f, idx) => setTimeout(() => {
      if (soundMode === 0) return;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = mode === 2 ? 'sine' : 'triangle'; o.frequency.setValueAtTime(f, audioCtx.currentTime);
      g.gain.setValueAtTime(0.001, audioCtx.currentTime); g.gain.linearRampToValueAtTime(0.035, audioCtx.currentTime + 0.2);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.4);
      o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 2.5);
    }, idx * (mode === 2 ? 220 : 140)));
    step = (step + 1) % chords.length;
  };
  playStep(); musicInt = setInterval(playStep, mode === 2 ? 2400 : 3200);
}

function stopAudio() {
  if (noiseNode) { try { noiseNode.stop(); } catch(e) {} noiseNode = null; }
  if (musicInt) { clearInterval(musicInt); musicInt = null; }
}

function playPop(freq = 600) {
  if (soundMode === 0 || !audioCtx) return;
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(freq, audioCtx.currentTime);
  g.gain.setValueAtTime(0.06, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.45);
  o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.45);
}
