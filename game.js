/* Every playable object uses a crop from the illustrations you supplied. */
const items = [
  {name:'Onion skin',img:'assets/items/onion-skin.png',bin:'green'},
  {name:'Potato peel',img:'assets/items/potato-peel.png',bin:'green'},
  {name:'Watermelon rind',img:'assets/items/watermelon-rind.png',bin:'green'},
  {name:'Chicken & bone',img:'assets/items/chicken-bone.png',bin:'green'},
  {name:'Eggshell',img:'assets/items/eggshell.png',bin:'green'},
  {name:'Tea leaves / tea bag',img:'assets/items/tea-leaves.png',bin:'green'},
  {name:'Coffee grounds',img:'assets/items/coffee-grounds.png',bin:'green'},
  {name:'Dead flower',img:'assets/items/dead-flower.png',bin:'green'},
  {name:'Grass clippings',img:'assets/items/grass-clippings.png',bin:'green'},
  {name:'Sawdust',img:'assets/items/sawdust.png',bin:'green'},
  {name:'Soiled paper napkin',img:'assets/items/soiled-napkin.png',bin:'green'},
  {name:'Banana peel',img:'assets/items/banana-peel.png',bin:'green'},
  {name:'Apple core',img:'assets/items/apple-core.png',bin:'green'},
  {name:'Food waste',img:'assets/items/food-waste.png',bin:'green'},
  {name:'Leaves',img:'assets/items/leaves.png',bin:'green'},
  {name:'Shampoo bottle',img:'assets/items/shampoo-bottle.png',bin:'blue'},
  {name:'Detergent bottle',img:'assets/items/detergent-bottle.png',bin:'blue'},
  {name:'Food jar',img:'assets/items/food-jar.png',bin:'blue'},
  {name:'Milk pouch',img:'assets/items/milk-pouch.png',bin:'blue'},
  {name:'Bubble wrap',img:'assets/items/bubble-wrap.png',bin:'blue'},
  {name:'Broken plastic toy',img:'assets/items/plastic-toy.png',bin:'blue'},
  {name:'Old bucket',img:'assets/items/old-bucket.png',bin:'blue'},
  {name:'Plastic pen',img:'assets/items/plastic-pen.png',bin:'blue'},
  {name:'Plastic cup',img:'assets/items/plastic-cup.png',bin:'blue'},
  {name:'Bottle cap',img:'assets/items/bottle-cap.png',bin:'blue'},
  {name:'Plastic water bottle',img:'assets/items/plastic-water.png',bin:'blue'},
  {name:'Plastic carry bag',img:'assets/items/carry-bag.png',bin:'blue'},
  {name:'Snack packet',img:'assets/items/snack-packet.png',bin:'blue'},
  {name:'Bubble wrap sheet',img:'assets/items/bubble-wrap-sheet.png',bin:'blue'},
  {name:'Phone battery',img:'assets/items/phone-battery.png',bin:'yellow'},
  {name:'Broken charger',img:'assets/items/broken-charger.png',bin:'yellow'},
  {name:'Old earphones',img:'assets/items/earphones.png',bin:'yellow'},
  {name:'LED bulb',img:'assets/items/led-bulb.png',bin:'yellow'},
  {name:'Mosquito repellent refill',img:'assets/items/repellent-refill.png',bin:'yellow'},
  {name:'Circuit board',img:'assets/items/circuit-board.png',bin:'yellow'},
  {name:'Tangled cables',img:'assets/items/tangled-cables.png',bin:'yellow'},
  {name:'CFL bulb',img:'assets/items/cfl-bulb.png',bin:'yellow'},
  {name:'Empty paint can',img:'assets/items/paint-can.png',bin:'yellow'},
  {name:'Mosquito repellent coil',img:'assets/items/repellent-coil.png',bin:'yellow'},
  {name:'AA/AAA battery',img:'assets/items/aa-battery.png',bin:'yellow'},
  {name:'Tube light',img:'assets/items/tube-light.png',bin:'yellow'},
  {name:'Expired medicine',img:'assets/items/medicine.png',bin:'yellow'},
  {name:'Pill blister pack',img:'assets/items/pill-blister.png',bin:'yellow'},
  {name:'Jam jar',img:'assets/items/jam-jar.png',bin:'red'},
  {name:'Juice bottle',img:'assets/items/juice-bottle.png',bin:'red'},
  {name:'Broken mirror',img:'assets/items/broken-mirror.png',bin:'red'},
  {name:'Broken glass',img:'assets/items/broken-glass.png',bin:'red'},
  {name:'Soda can',img:'assets/items/soda-can.png',bin:'red'},
  {name:'Tin can',img:'assets/items/tin-can.png',bin:'red'},
  {name:'Deodorant spray',img:'assets/items/deodorant-spray.png',bin:'red'},
  {name:'Aerosol spray can',img:'assets/items/spray-can.png',bin:'red'},
  {name:'Metal can',img:'assets/items/metal-can.png',bin:'red'},
  {name:'Clean aluminum foil',img:'assets/items/aluminum-foil.png',bin:'red'},
  {name:'Foil scrap',img:'assets/items/foil-scrap.png',bin:'red'},
  {name:'Rusted nails',img:'assets/items/rusted-nails.png',bin:'red'},
  {name:'Keys',img:'assets/items/keys.png',bin:'red'},
  {name:'Small pot',img:'assets/items/small-pot.png',bin:'red'},
  {name:'Aluminum pot',img:'assets/items/aluminum-pot.png',bin:'red'},
  {name:'Glass bottle',img:'assets/items/glass-bottle.png',bin:'red'},
  {name:'Saucepan',img:'assets/items/saucepan.png',bin:'red'}
];
const bins = [
  {id:'green',name:'Green Bin',short:'BIO WASTE',sub:'Wet & organic',color:'#4f9b58',tint:'#eaf5e9',image:'assets/green-bin-items.png',description:'Food scraps, garden cuttings and other things that came from plants or animals.'},
  {id:'blue',name:'Blue Bin',short:'PLASTIC',sub:'Dry recyclables',color:'#4e99d7',tint:'#e8f3fb',image:'assets/blue-bin-items.png',description:'Plastic bottles, wrappers, bags and other dry plastic items.'},
  {id:'yellow',name:'Yellow Bin',short:'E-WASTE',sub:'Hazardous & e-waste',color:'#e9ad34',tint:'#fff4d9',image:'assets/yellow-bin-items.png',description:'Batteries, electronics, bulbs, medicines and household chemicals.'},
  {id:'red',name:'Red / White Bin',short:'GLASS + METAL',sub:'Glass & metal',color:'#e66a58',tint:'#fcebe7',image:'assets/red-white-bin-items.png',description:'Glass bottles and jars, metal cans, utensils, keys and foil.'}
];
const $ = id => document.getElementById(id);
const screens = [...document.querySelectorAll('.screen')];
let score=0,lives=3,level=1,timeLeft=60,timerId=null,slotCount=6,deck=[],mistakes=[],soundOn=true,audioCtx=null,toastTimer;

function showScreen(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.screen)));
function makeGuides(){
  $('guideGrid').innerHTML=bins.map(b=>`<article class="guide-card" tabindex="0" style="--card-color:${b.color};--tint:${b.tint}" data-bin="${b.id}"><div class="guide-card-head"><div><b>${b.name}</b><br><small>${b.short}</small></div><span class="bin-swatch"></span></div><img class="guide-image" src="${b.image}" alt="Illustrated examples for the ${b.name}" loading="lazy"><div class="guide-card-body"><strong>${b.sub}</strong><p>${b.description}</p></div></article>`).join('');
  document.querySelectorAll('.guide-card').forEach(card=>{const choose=()=>{document.querySelectorAll('.guide-card').forEach(c=>c.classList.remove('selected'));card.classList.add('selected');$('tipText').textContent=bins.find(b=>b.id===card.dataset.bin).description+' Keep it in the right place!';};card.addEventListener('click',choose);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}});});
}
function makeBins(){ $('binDock').innerHTML=bins.map(b=>`<button class="drop-bin" type="button" data-bin="${b.id}" aria-label="Drop in ${b.name}"></button>`).join(''); }
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function beginGame(){clearInterval(timerId);score=0;lives=3;level=1;timeLeft=60;mistakes=[];deck=shuffle([...items]);$('score').textContent='0';$('levelText').textContent='LEVEL 1';$('timer').textContent='60';updateLives();showScreen('game');startLevel();}
function startLevel(){clearInterval(timerId);timeLeft=60;slotCount=level===1?6:8;$('levelText').textContent=`LEVEL ${level}`;$('timer').textContent=timeLeft;$('gameMessage').innerHTML='<img class="mascot-small" src="assets/unni-kuttan-cutout.png" alt=""><span>Drag each illustrated item to the right bin!</span>';fillItems();timerId=setInterval(()=>{timeLeft--; $('timer').textContent=timeLeft;if(timeLeft<=0){clearInterval(timerId);if(level===1&&lives>0){$('introCopy').textContent=`You scored ${score} points so far. Level 2 is a little quicker!`;$('levelIntro').querySelector('.eyebrow').textContent='LEVEL 1 COMPLETE!';showScreen('levelIntro');}else endGame();}},1000);}
function nextItem(){if(!deck.length)deck=shuffle([...items]);return deck.pop();}
function fillItems(){const layer=$('itemsLayer');layer.innerHTML='';const field=layer.getBoundingClientRect();for(let i=0;i<slotCount;i++)spawnItem(i,field);}
function spawnItem(slot,field){const item=nextItem(),el=document.createElement('div');el.className='waste-item';el.dataset.bin=item.bin;el.dataset.name=item.name;el.dataset.slot=slot;el.setAttribute('aria-label',`${item.name}, drag to a bin`);el.innerHTML=`<img class="item-art" src="${item.img}" alt=""><span class="item-name">${item.name}</span>`;const maxX=Math.max(8,field.width-112),maxY=Math.max(12,field.height-124);el.style.left=`${14+Math.random()*maxX}px`;el.style.top=`${12+Math.random()*maxY}px`;el.style.animation=`drift ${3+Math.random()*3/(level===2?1.4:1)}s ease-in-out infinite alternate`;$('itemsLayer').appendChild(el);attachDrag(el);}
function attachDrag(el){let sx=0,sy=0,startL=0,startT=0,active=false,highlighted=null;el.addEventListener('pointerdown',e=>{if(e.button!==undefined&&e.button!==0)return;e.preventDefault();audio();active=true;el.classList.add('dragging');el.setPointerCapture(e.pointerId);const r=el.getBoundingClientRect(),p=$('itemsLayer').getBoundingClientRect();sx=e.clientX;sy=e.clientY;startL=r.left-p.left;startT=r.top-p.top;});el.addEventListener('pointermove',e=>{if(!active)return;const p=$('itemsLayer').getBoundingClientRect();el.style.left=`${startL+e.clientX-sx}px`;el.style.top=`${startT+e.clientY-sy}px`;const bin=binAt(e.clientX,e.clientY);if(bin!==highlighted){if(highlighted)highlighted.classList.remove('highlight');highlighted=bin;if(highlighted)highlighted.classList.add('highlight');}});el.addEventListener('pointerup',e=>{if(!active)return;active=false;el.classList.remove('dragging');if(highlighted)highlighted.classList.remove('highlight');highlighted=null;const bin=binAt(e.clientX,e.clientY);if(bin)sortItem(el,bin.dataset.bin);else bounceBack(el);});el.addEventListener('pointercancel',()=>{active=false;el.classList.remove('dragging');if(highlighted)highlighted.classList.remove('highlight');bounceBack(el);});}
function binAt(x,y){for(const b of document.querySelectorAll('.drop-bin')){const r=b.getBoundingClientRect();if(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)return b;}return null;}
function bounceBack(el){el.classList.remove('bounce');void el.offsetWidth;el.classList.add('bounce');el.addEventListener('animationend',()=>el.classList.remove('bounce'),{once:true});const field=$('itemsLayer').getBoundingClientRect();const maxX=Math.max(8,field.width-118),maxY=Math.max(12,field.height-145);el.style.left=`${14+Math.random()*maxX}px`;el.style.top=`${12+Math.random()*maxY}px`;}
function sortItem(el,binId){if(el.dataset.bin===binId){score+=10;$('score').textContent=score;feedback(true,el.dataset.name);el.remove();playTone(660,.12,'sine');setTimeout(()=>{if($('game').classList.contains('active'))spawnItem(Number(el.dataset.slot),$('itemsLayer').getBoundingClientRect());},220);}else{score=Math.max(0,score-5);lives--;mistakes.push({name:el.dataset.name,bin:bins.find(b=>b.id===el.dataset.bin).name});$('score').textContent=score;updateLives();feedback(false,el.dataset.name,el.dataset.bin);bounceBack(el);playTone(170,.2,'triangle');if(lives<=0){clearInterval(timerId);setTimeout(endGame,500);}}}
function feedback(ok,name,correct){const msg=$('gameMessage'),mascot='<img class="mascot-small" src="assets/unni-kuttan-cutout.png" alt="">';if(ok)msg.innerHTML=`${mascot}<span>Nice sorting! <b>+10</b> — ${name}</span>`;else{const bin=bins.find(b=>b.id===correct);msg.innerHTML=`${mascot}<span>Oops! ${name} belongs in the <b>${bin.name}</b>. −5</span>`;}msg.animate([{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:200});}
function updateLives(){$('hearts').textContent='♥ '.repeat(lives).trim()+'♡ '.repeat(3-lives).trim();}
function endGame(){clearInterval(timerId);$('finalScore').textContent=score;$('resultTitle').textContent=lives?'Planet hero!':'Great try, hero!';$('resultSubtitle').textContent=lives?'You helped sort the world a little better.':'You gave it your best sorting shot!';const stars=score>=300?3:score>=150?2:score>0?1:0;$('stars').textContent='★'.repeat(stars)+'☆'.repeat(3-stars);$('ratingCopy').textContent=['Every try helps our planet!','A lovely start—keep sorting!','Super sorter! You know your bins!','Bin Master champion! Amazing work!'][stars];$('mistakesList').innerHTML=mistakes.length?mistakes.map(m=>`<div class="mistake-row"><span>${m.name}</span><b>→ ${m.bin}</b></div>`).join(''):'<div class="mistake-row"><span>Perfect sorting — no mistakes!</span><b>★</b></div>';showScreen('result');playTone(stars>=2?750:430,.22,'sine');}
function audio(){if(!soundOn)return;if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();}
function playTone(freq,duration,type){if(!soundOn)return;audio();if(!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type=type;osc.frequency.value=freq;gain.gain.setValueAtTime(.075,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+duration);}
function showToast(text){const t=$('toast');t.textContent=text;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),1800);}
makeGuides();makeBins();
$('playNow').addEventListener('click',beginGame);$('readyButton').addEventListener('click',beginGame);$('againButton').addEventListener('click',beginGame);
$('levelTwoButton').addEventListener('click',()=>{level=2;showScreen('game');$('gameMessage').innerHTML='<img class="mascot-small" src="assets/unni-kuttan-cutout.png" alt=""><span>Faster now! Ready? Sort quickly!</span>';startLevel();});
$('quitButton').addEventListener('click',()=>{clearInterval(timerId);showScreen('home');});
$('soundToggle').addEventListener('click',e=>{soundOn=!soundOn;e.currentTarget.textContent=soundOn?'Sound on':'Sound off';showToast(soundOn?'Sound on':'Sound off');});
