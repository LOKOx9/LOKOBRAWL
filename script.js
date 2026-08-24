const brawlers=[
{name:"Shelly",rarity:"Starting",role:"Damage Dealer",icon:"🔫",tier:"A",hp:3900,damage:800},
{name:"Colt",rarity:"Rare",role:"Damage Dealer",icon:"🔴",tier:"A",hp:2800,damage:720},
{name:"Bull",rarity:"Rare",role:"Tank",icon:"🐂",tier:"B",hp:5200,damage:600},
{name:"Brock",rarity:"Rare",role:"Damage Dealer",icon:"🚀",tier:"A",hp:2800,damage:1200},
{name:"El Primo",rarity:"Rare",role:"Tank",icon:"🥊",tier:"B",hp:6000,damage:700},
{name:"Poco",rarity:"Rare",role:"Support",icon:"🎸",tier:"A",hp:3900,damage:700},
{name:"Jessie",rarity:"Super Rare",role:"Controller",icon:"⚡",tier:"B",hp:3200,damage:1000},
{name:"Dynamike",rarity:"Super Rare",role:"Thrower",icon:"💣",tier:"A",hp:2800,damage:1000},
{name:"Bo",rarity:"Epic",role:"Damage Dealer",icon:"🏹",tier:"B",hp:3600,damage:900},
{name:"Crow",rarity:"Legendary",role:"Assassin",icon:"🐦",tier:"S",hp:3000,damage:600},
{name:"Spike",rarity:"Legendary",role:"Damage Dealer",icon:"🌵",tier:"S",hp:3200,damage:900},
{name:"Leon",rarity:"Legendary",role:"Assassin",icon:"🦎",tier:"S",hp:3200,damage:800}
];

const modes=[
{name:"Gem Grab",icon:"💎",text:"السيطرة على منطقة الجواهر والحفاظ على أفضلية الفريق."},
{name:"Brawl Ball",icon:"⚽",text:"اصنع مساحة، تعاون مع الفريق وحاول تسجيل الأهداف بأمان."},
{name:"Bounty",icon:"⭐",text:"احصل على أفضلية وحافظ عليها وتجنب المواجهات غير الضرورية."},
{name:"Heist",icon:"🏦",text:"وازن بين الضغط على خزنة الخصم وحماية خزنتك."},
{name:"Showdown",icon:"👑",text:"إدارة الموارد والموقع والاشتباكات أهم من الاندفاع."},
{name:"Knockout",icon:"🎯",text:"الحياة مهمة؛ لا تدخل مواجهة خاسرة دون سبب."}
];

const guides=[
["01","اعرف شخصيتك","افهم الهجوم والـSuper والمدى والقدرات قبل اللعب."],
["02","اقرأ الخريطة","الجدران والعشب والمساحات المفتوحة تغير طريقة اللعب."],
["03","تحكم بالموارد","لا تهدر الـSuper أو الذخيرة في لحظة لا تحتاجها."],
["04","العب مع الفريق","التنسيق وتبادل الأدوار غالبًا أهم من اللعب الفردي."],
["05","اعرف متى تتراجع","الحفاظ على أفضلية الفريق قد يكون أفضل من مطاردة خصم."],
["06","تدرّب","تعلم من الأخطاء وجرّب استراتيجيات مختلفة."]
];

function displayBrawlers(list){
 const grid=document.getElementById("brawlerGrid"); grid.innerHTML="";
 if(!list.length){grid.innerHTML='<p style="grid-column:1/-1;text-align:center;color:#888">لم يتم العثور على نتيجة.</p>';return;}
 list.forEach(b=>{
  const card=document.createElement("div"); card.className="brawler-card";
  card.innerHTML=`<div class="brawler-avatar">${b.icon}</div><h3>${b.name}</h3><span class="rarity">${b.rarity}</span><br><span class="role">${b.role}</span>`;
  card.onclick=()=>openBrawler(b); grid.appendChild(card);
 });
}

function openBrawler(b){
 document.getElementById("modalBody").innerHTML=`
 <div style="text-align:center"><div class="brawler-avatar">${b.icon}</div><h2>${b.name}</h2>
 <p><strong>الندرة:</strong> ${b.rarity}</p><p><strong>الفئة:</strong> ${b.role}</p>
 <div class="stats"><div class="stat">HP: ${b.hp}</div><div class="stat">Damage: ${b.damage}</div><div class="stat">Tier: ${b.tier}</div><div class="stat">Mode: متعدد</div></div>
 <h2 style="margin-top:25px">🎯 طريقة اللعب</h2><p>استغل مدى الشخصية وموقعك، وحاول اختيار المواجهات التي تناسب نقاط قوتها.</p>
 <h2>🧠 نصيحة</h2><p>لا تستخدم قدراتك بشكل عشوائي؛ انتظر اللحظة التي تمنح فريقك أفضلية.</p></div>`;
 openModal();
}

function renderModes(){
 document.getElementById("modeGrid").innerHTML=modes.map(m=>`
 <div class="mode-card"><div class="mode-icon">${m.icon}</div><h3>${m.name}</h3><p>${m.text}</p><button onclick="showGuide('${m.name}')">الدليل</button></div>`).join("");
}
function renderGuides(){
 document.getElementById("guideGrid").innerHTML=guides.map(g=>`<article class="guide-card"><span>${g[0]}</span><h3>${g[1]}</h3><p>${g[2]}</p></article>`).join("");
}
function renderTier(filter="all"){
 const list=filter==="all"?brawlers:brawlers.filter(b=>b.tier===filter);
 document.getElementById("tierGrid").innerHTML=list.map(b=>`<div class="tier-card"><div class="tier-badge">${b.tier}-TIER</div><h3>${b.icon} ${b.name}</h3><p>${b.role}</p></div>`).join("");
}
function showGuide(mode){
 const m=modes.find(x=>x.name===mode);
 document.getElementById("modalBody").innerHTML=`<h2>${m?.icon||"🎮"} ${mode}</h2><p>${m?.text||""}</p><h2>🏆 أساسيات الفوز</h2><p>ركز على الهدف، حافظ على موقع آمن، تعاون مع الفريق، ولا تدخل اشتباكات غير ضرورية.</p>`;
 openModal();
}
function openModal(){const x=document.getElementById("modal");x.classList.add("active");x.setAttribute("aria-hidden","false")}
function closeModal(){const x=document.getElementById("modal");x.classList.remove("active");x.setAttribute("aria-hidden","true")}

document.getElementById("search").addEventListener("input",e=>{
 const v=e.target.value.toLowerCase().trim();
 displayBrawlers(brawlers.filter(b=>`${b.name} ${b.role} ${b.rarity}`.toLowerCase().includes(v)));
});
document.getElementById("tierFilter").addEventListener("change",e=>renderTier(e.target.value));
document.getElementById("themeBtn").onclick=()=>{
 document.body.classList.toggle("light-mode");
 document.getElementById("themeBtn").textContent=document.body.classList.contains("light-mode")?"🌙":"☀️";
};
window.addEventListener("click",e=>{if(e.target===document.getElementById("modal"))closeModal()});
displayBrawlers(brawlers);renderModes();renderGuides();renderTier();
