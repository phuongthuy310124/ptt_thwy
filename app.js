const c = document.getElementById('sky'), ctx = c.getContext('2d');
let w, h, stars = [], shoots = [], parts = [], ripples = [], savedStars = JSON.parse(localStorage.getItem('gocdem_stars') || '[]');
let dust = localStorage.getItem('gocdem_dust') !== null ? Number(localStorage.getItem('gocdem_dust')) : 20;
let owned = JSON.parse(localStorage.getItem('gocdem_owned') || '["bg_default"]');
let activeBrush = localStorage.getItem('gocdem_brush') || 'default', currentShape = 'heart', showLines = true, isDrawing = false;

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
function setShape(s, el) { currentShape = s; document.querySelectorAll('#card .m-btn').forEach(b => b.classList.remove('active')); el.classList.add('active'); }
