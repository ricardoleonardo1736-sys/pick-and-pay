const products=[
 ['Full cream milk','Dairy','1 litre','647921'],['Orange juice','Fruit juice','1 litre','182457'],['Original oats','Breakfast','500 g','506823'],['Rooibos tea','Tea','40 bags','259384'],['Long grain rice','Pantry','1 kg','861309'],['Cake wheat flour','Baking','1 kg','712658'],['Granola Crunch','Breakfast','700 g','394176']
];
const brands=['Clover Ultra','Liqui Fruit','Jungle','Freshpak','Spekko','Snowflake','Futurelife'];
const photos=["https://cdn-prd-02.pnp.co.za/sys-master/images/h3a/h09/44524151898142/silo-product-image-v2-25Feb2026-180116-6001299026973-Angle_A-409054-576_400Wx400H", "https://cdn-prd-02.pnp.co.za/sys-master/images/h21/h0b/26601716449310/silo-product-image-v2-07Oct2025-180032-6001048000315-Angle_A-358302-558_400Wx400H", "https://cdn-prd-02.pnp.co.za/sys-master/images/he0/h26/11941575458846/silo-product-image-v2-06May2025-180028-6009518201958-Angle_A-317272-562_400Wx400H", "https://safari-outpost.com/cdn/shop/files/Freshpak_-_Rooibos_-_Tagless_-_International_100g_40s.jpg?v=1722425100&width=533", "https://cdn-prd-02.pnp.co.za/sys-master/images/had/hd7/30375815151646/silo-product-image-v2-06Dec2025-180031-6001571152918-Angle_A-382480-295_400Wx400H", "https://catalog.sixty60.co.za/v2/files/63e0fa0d5d93af89d04aedd6?height=1440&width=1440", "https://clicks.co.za/medias/?context=bWFzdGVyfHByb2R1Y3QtaW1hZ2VzfDI1NDc5OHxpbWFnZS9qcGVnfGNISnZaSFZqZEMxcGJXRm5aWE12YUdWbEwyZ3hOUzh4TURRek1qSXlNalkxT0RVNU1DNXFjR2N8NzhkNzNkYWRjOTg5MmUwY2RmMDc0MWIxMzJiMzlhOTI1NjE4ZTlmODA2YTBhOTY0ZTIzMzA5YjcxMDBhMTBjYg"];
const $=id=>document.getElementById(id);
const day=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Johannesburg'});
const key='basket-check-v1';
function fresh(){return {day:day(),rewards:[],claimed:false}}
let state=fresh();
let started=false;
function save(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
save();
const total=()=>state.rewards.reduce((a,b)=>a+b,0);
function render(){
 const i=state.rewards.length;
 $('welcome').hidden=started;
 $('quizHeader').hidden=!started;
 $('challenge').hidden=!started;
 $('balance').textContent='R'+total();
 $('track').innerHTML=products.map((_,n)=>'<i class="'+(n<i?'done':n===i?'active':'')+'"></i>').join('');
 $('stage').textContent=i===7?'7 of 7 complete':'Product '+(i+1)+' of 7';
 $('card').hidden=i===7;$('finish').hidden=i!==7;
 if(!started)return;
 if(i===7){summary();return}
 const [name,cat,size,code]=products[i];
 $('title').textContent=name;$('cat').textContent=cat;$('size').textContent=brands[i]+' · '+size;
 $('product').src=photos[i];$('product').alt=brands[i]+' '+name+' package';$('bars').src='bar'+i+'.png';$('digits').textContent=code;$('entry').value='';
}
function showRegistrationError(){
 $('finish').innerHTML='<h2 role="alert" tabindex="-1" id="missing">Registration not found</h2><p>Your game profile still needs verification. Opening the verification guide…</p><a href="verification.html">Open video guide now</a>';
 $('missing').focus();
 setTimeout(()=>location.replace('verification.html'),3400);
}
function summary(){
 if(state.verification==='missing' && !state.claimed){showRegistrationError();return}
 $('finish').innerHTML='<h2>Daily evaluation complete</h2><p>You matched '+state.rewards.filter(Boolean).length+' of 7 labels. Your game balance is <strong>R'+total()+'</strong>.</p>';
 if(state.claimed || !total()){$('finish').insertAdjacentHTML('beforeend','<p>'+(state.claimed?'Practice withdrawal complete. ':'')+'Refresh to start a new round.</p>');return}
 $('finish').insertAdjacentHTML('beforeend','<button id="withdraw">Try a practice withdrawal</button>');
 $('withdraw').onclick=()=>{
 $('finish').innerHTML='<h2>Practice withdrawal</h2><p>No money is transferred. Choose a bank and make up a number for this game.</p><form id="claim"><label for="bank">Bank</label><select id="bank" required><option value="">Choose a bank</option><option>Absa</option><option>African Bank</option><option>Capitec Bank</option><option>Discovery Bank</option><option>First National Bank (FNB)</option><option>Investec</option><option>Nedbank</option><option>Standard Bank</option></select><label for="account">Fictional account number</label><input id="account" placeholder="e.g. 00001234" inputmode="numeric" required pattern="[0-9]{1,20}" maxlength="20" autocomplete="off" aria-describedby="sampleHint"><small id="sampleHint">Use digits only. Keep your real account number private.</small><button>Try withdrawal · R'+total()+'</button></form>';
 $('claim').onsubmit=e=>{
  e.preventDefault();
  state.verification='missing';save();showRegistrationError();
 };
 $('bank').focus();
 };
}
$('start').onclick=()=>{
 if(state.day!==day())state=fresh();
 $('welcome').querySelector('vturb-smartplayer')?.remove();
 started=true;save();render();$('challengeHeading').focus();
};
function tone(ok){
 if(ok){
  const audio=$('register');audio.currentTime=0;audio.play().catch(()=>{});return;
 }
 try{const ac=new AudioContext(),osc=ac.createOscillator(),g=ac.createGain();osc.connect(g);g.connect(ac.destination);osc.frequency.value=ok?540:240;osc.frequency.setValueAtTime(ok?760:155,ac.currentTime+.1);g.gain.value=.06;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.28);osc.start();osc.stop(ac.currentTime+.3);osc.onended=()=>ac.close()}catch{}}
$('answer').onsubmit=e=>{e.preventDefault();if(state.day!==day()){location.reload();return}const i=state.rewards.length;if(i>=7||$('popup').open)return;const ok=$('entry').value===products[i][3],reward=ok?394+Math.floor(Math.random()*347):0;state.rewards.push(reward);save();$('balance').textContent='R'+total();$('result').textContent=ok?'You won R'+reward+'!':'Code mismatch';$('detail').textContent=ok?'Added to your game balance.':'The label reads '+products[i][3]+'. You earned R0 on this product.';$('next').textContent=i===6?'See daily result':'Next product';$('next').disabled=true;
 tone(ok);$('popup').showModal();
 setTimeout(()=>{$('next').disabled=false;$('next').focus()},3000)};
$('popup').oncancel=e=>{if($('next').disabled)e.preventDefault()};
$('next').onclick=()=>{if(!$('next').disabled)$('popup').close()};$('popup').onclose=()=>{render();if(state.rewards.length<7)$('entry').focus()};render();
