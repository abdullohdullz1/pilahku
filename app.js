"use strict";

// PilahKu item database: bilingual keywords (English + Indonesian).
// bin: recycle | compost | hazard | residual
const ITEMS = [
  {name:"Plastic bottle", id:"Botol plastik", bin:"recycle", keys:["plastic bottle","botol plastik","pet bottle","aqua"],
   prep:"Empty, rinse lightly, crush flat, keep the cap on or separate per local rules.",
   why:"PET is one of the most valuable recyclables at a bank sampah and takes ~450 years to break down in landfill."},
  {name:"Plastic bag / kresek", id:"Kantong plastik", bin:"residual", keys:["plastic bag","kantong plastik","kresek","tas plastik"],
   prep:"Reuse as a bin liner first. Thin film is rarely accepted for recycling; keep it out of the recycle bin.",
   why:"Thin plastic film tangles sorting machines. Reducing single-use bags beats recycling them."},
  {name:"Cardboard box", id:"Kardus", bin:"recycle", keys:["cardboard","kardus","box","kotak karton"],
   prep:"Flatten it, remove tape and plastic labels, keep it dry.",
   why:"Dry cardboard is bought by weight at waste banks; wet cardboard loses most of its value."},
  {name:"Newspaper / paper", id:"Koran / kertas", bin:"recycle", keys:["newspaper","koran","paper","kertas","majalah","magazine","buku"],
   prep:"Keep dry and clean. Food-soiled paper goes to compost instead.",
   why:"Recycling 1 kg of paper saves roughly 0.9 kg CO₂e versus virgin paper."},
  {name:"Aluminium can", id:"Kaleng aluminium", bin:"recycle", keys:["can","kaleng","aluminium","aluminum","soda can"],
   prep:"Rinse and crush. Aluminium is infinitely recyclable.",
   why:"Recycling aluminium uses ~95% less energy than making it from ore."},
  {name:"Glass bottle / jar", id:"Botol kaca", bin:"recycle", keys:["glass","kaca","botol kaca","jar","toples"],
   prep:"Rinse, remove lids. Wrap broken glass and label it — never mix shards loose in a bag.",
   why:"Glass can be recycled endlessly without losing quality."},
  {name:"Banana peel", id:"Kulit pisang", bin:"compost", keys:["banana","pisang","kulit pisang","fruit peel","kulit buah"],
   prep:"Compost it, or put it in the organic (green) bin. Chop large peels to speed composting.",
   why:"Food waste in landfill produces methane, a potent greenhouse gas. Composted, it becomes fertiliser."},
  {name:"Food scraps / leftovers", id:"Sisa makanan", bin:"compost", keys:["food","makanan","sisa makanan","nasi","rice","leftovers","sayur"],
   prep:"Drain liquids, remove plastic packaging, then compost or use the organic bin.",
   why:"Organics are the largest share of Indonesian household waste — diverting them cuts landfill methane fast."},
  {name:"Leaves & garden waste", id:"Daun / sampah kebun", bin:"compost", keys:["leaves","daun","garden","ranting","rumput","grass"],
   prep:"Compost in a pile or green bin. Avoid burning — smoke harms neighbours and releases CO₂.",
   why:"Leaf compost returns nutrients to soil for free."},
  {name:"Battery", id:"Baterai", bin:"hazard", keys:["battery","baterai","batre","aa battery"],
   prep:"Never bin it. Tape the terminals and take it to a hazardous-waste (B3) drop point or e-waste collection.",
   why:"Batteries leak heavy metals that poison soil and groundwater."},
  {name:"Phone / electronics", id:"HP / elektronik", bin:"hazard", keys:["phone","hp","handphone","elektronik","electronic","charger","kabel","cable","laptop"],
   prep:"Take to an e-waste drop point. Remove personal data first.",
   why:"E-waste contains both toxic materials and valuable metals worth recovering safely."},
  {name:"Light bulb / lamp", id:"Lampu", bin:"hazard", keys:["bulb","lampu","neon","fluorescent","led"],
   prep:"Wrap to prevent breakage and hand to hazardous-waste collection. CFLs contain mercury.",
   why:"Broken fluorescent lamps release mercury vapour."},
  {name:"Medicine / expired drugs", id:"Obat kedaluwarsa", bin:"hazard", keys:["medicine","obat","drug","pill","tablet obat"],
   prep:"Return to a pharmacy take-back if available; otherwise seal and follow local B3 guidance. Never flush.",
   why:"Flushed medicine contaminates waterways and harms aquatic life."},
  {name:"Cooking oil (used)", id:"Minyak jelantah", bin:"recycle", keys:["cooking oil","minyak jelantah","jelantah","used oil","minyak goreng"],
   prep:"Cool it, pour into a sealed bottle, and sell/give it to a jelantah collector — many bank sampah accept it.",
   why:"Used cooking oil can become biodiesel; poured down drains it clogs pipes and pollutes water."},
  {name:"Styrofoam", id:"Styrofoam", bin:"residual", keys:["styrofoam","gabus","foam box"],
   prep:"Almost never recycled locally. Avoid it; choose reusable containers instead.",
   why:"Styrofoam breaks into microplastics and is mostly air, so collectors won't buy it."},
  {name:"Diaper", id:"Popok", bin:"residual", keys:["diaper","popok","pampers"],
   prep:"Seal in a bag and put in residual waste. Never compost or recycle.",
   why:"Diapers mix plastic with biological waste and cannot be processed safely at home."},
  {name:"Tissue / wet wipes", id:"Tisu basah", bin:"residual", keys:["tissue","tisu","wet wipe","tisu basah"],
   prep:"Residual bin. Wet wipes are plastic fabric — never flush them.",
   why:"Wipes clog sewers and persist as microplastic fibres."},
  {name:"Metal scrap / iron", id:"Besi / logam", bin:"recycle", keys:["iron","besi","metal","logam","steel","baja","paku"],
   prep:"Separate from other waste; scrap dealers and waste banks buy metal by weight.",
   why:"Metal recycling saves large amounts of mining energy."},
  {name:"Clothes / textile", id:"Pakaian", bin:"recycle", keys:["clothes","pakaian","baju","textile","tekstil","kain"],
   prep:"Donate wearable clothes. Worn-out fabric can become cleaning rags or textile-recycling feedstock.",
   why:"Textile waste is growing fast; reuse beats shredding."},
  {name:"Egg shells", id:"Cangkang telur", bin:"compost", keys:["egg","telur","cangkang"],
   prep:"Crush and compost — they add calcium to soil.",
   why:"A free soil amendment instead of landfill waste."},
  {name:"Coffee grounds", id:"Ampas kopi", bin:"compost", keys:["coffee","kopi","ampas"],
   prep:"Compost or sprinkle on garden soil in moderation.",
   why:"Rich in nitrogen; great for compost balance."},
  {name:"Coconut shell", id:"Tempurung kelapa", bin:"compost", keys:["coconut","kelapa","tempurung","sabut"],
   prep:"Compost slowly, or use as charcoal/planter material. Husk fibre is a useful mulch.",
   why:"A local material with many second lives — burning it wastes that value."},
  {name:"Plastic cup / straw", id:"Gelas plastik / sedotan", bin:"residual", keys:["plastic cup","gelas plastik","straw","sedotan","cup"],
   prep:"Rinse and check if your waste bank accepts PP cups; straws are residual. A reusable tumbler prevents both.",
   why:"Small single-use plastics are the hardest to collect and recycle."},
  {name:"Paint / chemicals", id:"Cat / bahan kimia", bin:"hazard", keys:["paint","cat","chemical","kimia","thinner","pestisida","pesticide"],
   prep:"Keep in original container, never pour down drains; hand to B3 hazardous-waste collection.",
   why:"Solvents and pesticides contaminate soil and water for years."},
];

const BIN_INFO = {
  recycle:{label:"♻️ Recycle bin / Bank sampah", cls:"bin-recycle"},
  compost:{label:"🍌 Compost / Organic bin", cls:"bin-compost"},
  hazard:{label:"☠️ Hazardous (B3) — special drop-off", cls:"bin-hazard"},
  residual:{label:"🗑️ Residual waste", cls:"bin-residual"},
};

function findItem(q){
  q = q.trim().toLowerCase();
  if(!q) return null;
  let best = null, bestScore = 0;
  for(const item of ITEMS){
    for(const k of item.keys){
      let score = 0;
      if(q === k) score = 100;
      else if(q.includes(k)) score = 80 + k.length;
      else if(k.includes(q) && q.length >= 3) score = 50 + q.length;
      if(score > bestScore){ bestScore = score; best = item; }
    }
  }
  return bestScore > 0 ? best : null;
}

const resultEl = document.getElementById("result");
function showResult(item, query){
  resultEl.className = "result";
  if(!item){
    resultEl.classList.add("bin-unknown");
    resultEl.innerHTML = `<h3>🤔 Not in my list yet: “${escapeHtml(query)}”</h3>
      <p>Rule of thumb: clean &amp; dry plastic/paper/metal/glass → recycle. Food &amp; garden → compost.
      Batteries, electronics, chemicals, medicine → hazardous drop-off. Everything else → residual.
      When in doubt, ask your local bank sampah.</p>`;
    return;
  }
  const bin = BIN_INFO[item.bin];
  resultEl.classList.add(bin.cls);
  resultEl.innerHTML = `<h3>${item.name} <span style="color:#5b7261;font-weight:500">(${item.id})</span></h3>
    <p><strong>Goes to:</strong> ${bin.label}</p>
    <p><strong>How:</strong> ${item.prep}</p>
    <p><strong>Why:</strong> ${item.why}</p>`;
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

const searchEl = document.getElementById("search");
function doSearch(){ showResult(findItem(searchEl.value), searchEl.value); }
document.getElementById("searchBtn").addEventListener("click", doSearch);
searchEl.addEventListener("keydown", e => { if(e.key === "Enter") doSearch(); });

const QUICK = ["plastic bottle","kulit pisang","baterai","kardus","minyak jelantah","styrofoam","kaleng","sisa makanan"];
const chipsEl = document.getElementById("quickChips");
for(const q of QUICK){
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = q;
  b.addEventListener("click", () => { searchEl.value = q; doSearch(); });
  chipsEl.appendChild(b);
}

// Impact calculator. Educational estimates:
// CO2e avoided per kg recycled/composted; typical bank sampah price per kg (IDR, varies by city).
const FACTORS = {
  plastic:{co2:1.5, price:3000, label:"plastic"},
  paper:{co2:0.9, price:2000, label:"paper"},
  metal:{co2:4.0, price:8000, label:"metal"},
  glass:{co2:0.3, price:500, label:"glass"},
  organic:{co2:0.5, price:0, label:"organic (compost value not counted)"},
};
document.getElementById("calcBtn").addEventListener("click", () => {
  const vals = {
    plastic: parseFloat(document.getElementById("kgPlastic").value) || 0,
    paper: parseFloat(document.getElementById("kgPaper").value) || 0,
    metal: parseFloat(document.getElementById("kgMetal").value) || 0,
    glass: parseFloat(document.getElementById("kgGlass").value) || 0,
    organic: parseFloat(document.getElementById("kgOrganic").value) || 0,
  };
  let co2 = 0, money = 0, totalKg = 0;
  for(const k in vals){ co2 += vals[k]*FACTORS[k].co2; money += vals[k]*FACTORS[k].price; totalKg += vals[k]; }
  const trees = co2 / 21; // ~21 kg CO2 absorbed per tree per year
  const el = document.getElementById("impactResult");
  el.className = "result bin-recycle";
  el.innerHTML = `<p class="big">${co2.toFixed(1)} kg CO₂e avoided</p>
    <p>You diverted <strong>${totalKg.toFixed(1)} kg</strong> from landfill — like planting
    <strong>${trees.toFixed(2)} trees</strong> for a year. Estimated bank sampah value:
    <strong>Rp${Math.round(money).toLocaleString("id-ID")}</strong>.</p>
    <p style="color:#4b6350;font-size:13px">Estimates for education; real prices vary by city and waste bank.</p>`;
});

// Sorting log with localStorage.
const LOG_KEY = "pilahku-log-v1";
function loadLog(){ try { return JSON.parse(localStorage.getItem(LOG_KEY)) || []; } catch(e){ return []; } }
function saveLog(log){ localStorage.setItem(LOG_KEY, JSON.stringify(log)); }
function renderLog(){
  const log = loadLog();
  const ul = document.getElementById("logList");
  ul.innerHTML = "";
  document.getElementById("logEmpty").style.display = log.length ? "none" : "block";
  log.forEach((entry, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>📦 ${escapeHtml(entry.item)} — <strong>${escapeHtml(entry.day)}</strong></span>`;
    const del = document.createElement("button");
    del.textContent = "Remove";
    del.addEventListener("click", () => { const l = loadLog(); l.splice(i,1); saveLog(l); renderLog(); });
    li.appendChild(del);
    ul.appendChild(li);
  });
}
document.getElementById("logBtn").addEventListener("click", () => {
  const item = document.getElementById("logItem").value.trim();
  if(!item) return;
  const log = loadLog();
  log.push({item, day: document.getElementById("logDay").value});
  saveLog(log); renderLog();
  document.getElementById("logItem").value = "";
});
renderLog();
