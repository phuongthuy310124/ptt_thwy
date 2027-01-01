let lofiOn = false, audioCtx = null, lofiInterval = null, rainNode = null;

function toggleLofi() {
  lofiOn = !lofiOn;
  const btn = document.getElementById('sndBtn');
  if (lofiOn) {
    btn.innerText = '🎧 Lofi & Mưa: Bật';
    btn.classList.add('active');
    startAudioEngine();
    showToast('🎧 Đang phát nhạc nền Lofi Piano & tiếng mưa đêm...');
  } else {
    btn.innerText = '🎧 Lofi & Mưa: Tắt';
    btn.classList.remove('active');
    stopAudioEngine();
  }
}

function startAudioEngine() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const bufSize = audioCtx.sampleRate * 2;
  const buffer = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufSize; i++) {
    let white = Math.random() * 2 - 1;
    data[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = data[i];
    data[i] *= 0.18;
  }
  rainNode = audioCtx.createBufferSource();
  rainNode.buffer = buffer; rainNode.loop = true;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = 420;
  rainNode.connect(filter); filter.connect(audioCtx.destination);
  rainNode.start();

  const chords = [
    [261.63, 329.63, 392.00, 493.88],
    [220.00, 261.63, 329.63, 392.00],
    [174.61, 220.00, 261.63, 329.63],
    [196.00, 246.94, 293.66, 349.23]
  ];
  let step = 0;
  playChord(chords[0]);
  lofiInterval = setInterval(() => {
    step = (step + 1) % chords.length;
    playChord(chords[step]);
  }, 3200);
}

function playChord(notes) {
  if (!lofiOn || !audioCtx) return;
  notes.forEach((freq, idx) => {
    setTimeout(() => {
      if (!lofiOn) return;
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.035, audioCtx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.8);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + 2.9);
    }, idx * 140);
  });
}

function stopAudioEngine() {
  if (rainNode) { try { rainNode.stop(); } catch(e) {} rainNode = null; }
  if (lofiInterval) { clearInterval(lofiInterval); lofiInterval = null; }
}

function playPop(freq = 600) {
  if (!lofiOn || !audioCtx) return;
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine'; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.5);
}
