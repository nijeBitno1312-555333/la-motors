// Sve cijene su okvirne. Stavka: "Naziv:cijena", odvojene sa |
const M={
serija5:['BMW Serija 5','slike/bmw-serija5.jpg','520d xDrive · 197 KS:66900|540i xDrive · 381 KS:78900|550e xDrive · 489 KS:85200|M550d xDrive (G30) · 400 KS:88500|M5 · 727 KS:143000',
'Alpine White:0|Sapphire Black:1150|Tanzanite Blue:1950|Frozen Deep Grey:3600','19" Aerodynamic:0|20" M Star-Spoke:1850|21" Individual Aero:3200','Veganza Black:0|Merino Cognac:3100','Karbon M:900|Hrast:650','M Sport Pro:4250|Driving Assistant Pro:2800|Bowers & Wilkins:4600|Iconic Glow maska:600'],
serija7:['BMW Serija 7','slike/bmw-serija7.jpg','740d xDrive · 299 KS:118000|750e xDrive · 489 KS:128000|M760e xDrive · 571 KS:163000|i7 M70 · 659 KS:185000',
'Sapphire Black:0|Oxide Grey:1400|Dvobojna Individual:12500','20" Aerodynamic:0|21" Individual:2900','Veganza:0|Merino Smoke White:3900|Kašmir i vuna:5200','Fineline drvo:0|Kristalni detalji:850','Theatre Screen 31":5400|Executive Lounge:7800|Bowers & Wilkins Diamond:5900|Automatska vrata:1200'],
x7:['BMW X7','slike/bmw-x7.jpg','xDrive40i · 381 KS:112000|xDrive40d · 352 KS:115000|M60i · 530 KS:142000',
'Alpine White:0|Carbon Black:1200|Frozen Grey:3800','21" V-Spoke:0|22" M:2400|23" M:4100','Merino Ivory:0|Merino Tartufo:2200','Topolo drvo:0|CraftedClarity staklo:700','Treći red, 6 sjedišta:1900|Sky Lounge krov:2100|Zračni ovjes M Professional:3500|M Sport Pro:4800'],
a5:['Audi A5 / S5 / RS5','slike/audi-a5.jpg','A5 TDI quattro · 204 KS:56000|A5 TFSI quattro · 272 KS:62000|S5 · 367 KS:82000|RS5 · 639 KS:108000',
'Glacier White:0|Daytona Grey:1100|Mythos Black:1100|District Green:1300','18" Audi Sport:0|19" S:1500|20" RS:2900','Tkanina i koža:0|Nappa Black:2400|RS koža sa crvenim šavom:3600','Aluminij:0|Karbon:1400','Matrix LED:1900|Bang & Olufsen 3D:1600|Sportski diferencijal:1700|RS sportski auspuh:2200'],
etron:['Audi e-tron GT','slike/audi-rs-etron-gt.jpg','S e-tron GT · 680 KS:126000|RS e-tron GT · 856 KS:148000|RS performance · 925 KS:161000',
'Ibis White:0|Daytona Grey:1200|Tango Red:1800','20" Aero:0|21" RS:3100','Bez kože Black:0|Nappa RS:3400','Karbon mat:0|Drvo:600','Aktivni ovjes:5200|Keramičke kočnice:7800|Matrix LED laser:2300'],
'amg-gt':['Mercedes-AMG GT','slike/mercedes-amg-gt.jpg','GT 43 · 421 KS:118000|GT 55 · 476 KS:165000|GT 63 · 585 KS:188000|GT 63 S E Performance · 816 KS:215000',
'Obsidian Black:0|Spectral Blue:2100|MANUFAKTUR Patagonia Red:3900','20" AMG:0|21" AMG kovane:3400','Nappa AMG:0|MANUFAKTUR Nappa:4200','AMG karbon:0|Chrome crni:900','AMG Aerodynamic paket:4300|Burmester High-End:5200|AMG Track Pace:500|Keramičke kočnice:8900'],
'911':['Porsche 911','slike/porsche-911.jpg','Carrera · 394 KS:132000|Carrera GTS · 541 KS:175000|Turbo S · 711 KS:272000|GT3 · 510 KS:211000',
'Guards Red:0|GT Silver:1500|Paint to Sample:12800','Carrera S 20/21":0|RS Spyder:2300|Exclusive Design:4100','Crna koža:0|Club Leather Truffle:5300','Aluminij:0|Karbon mat:1900','Sport Chrono:2600|PASM sportski ovjes:1100|Bose:1600|Podizanje prednje osovine:3000'],
'range-rover':['Range Rover','slike/range-rover.jpg','D350 · 350 KS:128000|P460e · 460 KS:141000|P530 · 530 KS:158000|SV P615 · 615 KS:215000',
'Fuji White:0|Santorini Black:1100|SV Belgravia Green:6800','21" Style:0|23" kovane:4200','Windsor koža:0|Semi-anilin:3800','Hrast:0|SV keramika:2100','Executive Class zadnja sjedišta:7400|Meridian Signature:4900|Terrain Response 2:600|Električne papučice:2300'],
cullinan:['Rolls-Royce Cullinan','slike/rolls-royce-cullinan.jpg','Cullinan II 6.75 V12 · 571 KS:390000|Black Badge Cullinan II · 600 KS:460000',
'Arctic White:0|Diamond Black:4500|Dvobojna Bespoke:18000','22" Part Polished:0|23" kovane:8500','Grace White:0|Mandarin Bespoke:9800|Duality Twill tekstil:14000','Piano Black:0|Open-pore drvo:5200','Starlight Headliner:16000|Viewing Suite sjedišta:21000|Rashladni pretinac za šampanjac:9000|Spirit of Ecstasy sa osvjetljenjem:6500|Bespoke Audio:11000|Suicide vrata sa električnim zatvaranjem:0']};

// Sličice opreme (ključ: model|naziv stavke → fajl u slike/). Dodajte nove redove kad dobijete slike.
const T={'serija5|M Sport Pro':'paket-m-sport-pro.jpg','serija5|20" M Star-Spoke':'felne-m-star-spoke.jpg','serija5|21" Individual Aero':'felne-individual-aero.jpg','serija5|Merino Cognac':'koza-merino-cognac.jpg','serija5|Karbon M':'dekor-karbon-alcantara.jpg','serija5|Hrast':'dekor-hrast.jpg'};
const G=['Motor / verzija','Boja','Felne','Koža','Dekor','Paketi opreme'];
const $=id=>document.getElementById(id), eur=n=>n.toLocaleString('de-DE')+' €';
let key=new URLSearchParams(location.search).get('m'); if(!M[key]) key='serija5';
let sel, view=0;
const items=i=>M[key][i+2].split('|').map(s=>{const c=s.lastIndexOf(':');return [s.slice(0,c),+s.slice(c+1)]});

function photo(){
  const src=[M[key][1],`slike/${key}-felne.jpg`,`slike/${key}-enterijer.jpg`][view], img=$('slika');
  img.hidden=false; $('nema').hidden=true; img.alt=M[key][0];
  img.onerror=()=>{img.hidden=true;$('nema').hidden=false;$('nema').textContent='Dodajte sliku: '+src};
  img.src=src;
}
function draw(){
  $('opcije').innerHTML='';
  let total=0, names=[];
  G.forEach((g,i)=>{
    const sec=document.createElement('section');
    sec.innerHTML=`<h2 class="font-headline text-title-lg mb-2">${g}</h2><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2"></div>`;
    items(i).forEach(([n,p],j)=>{
      const on=sel[i].has(j), b=document.createElement('button');
      b.type='button'; b.setAttribute('aria-pressed',on);
      b.className='p-3 rounded text-left border-2 flex justify-between gap-2 '+(on?'border-primary':'border-outline-variant');
      const price=i==0?eur(p):p?'+ '+eur(p):'serijski';
      const th=T[key+'|'+n]?`<img src="slike/${T[key+'|'+n]}" alt="" class="w-14 h-10 object-cover rounded shrink-0" onerror="this.remove()">`:'';
      b.innerHTML=`<span class="flex items-center gap-2">${th}<span>${n}<br><small>${price}</small></span></span><b class="text-primary">${on?'✓':''}</b>`;
      b.onclick=()=>{
        if(i==5) on?sel[i].delete(j):sel[i].add(j); else sel[i]=new Set([j]);
        draw();
      };
      sec.lastChild.appendChild(b);
      if(on){total+=p;names.push(n)}
    });
    $('opcije').appendChild(sec);
  });
  $('spisak').textContent=names.join(', ');
  $('ukupno').textContent='Ukupno: '+eur(total);
}
function load(){ sel=G.map((_,i)=>new Set(i==5?[]:[0])); view=0; photo(); draw(); }
Object.entries(M).forEach(([k,v])=>$('model').add(new Option(v[0],k,false,k==key)));
$('model').onchange=e=>{key=e.target.value;history.replaceState(null,'','?m='+key);load()};
['Eksterijer','Felne','Enterijer'].forEach((t,i)=>{
  const b=document.createElement('button'); b.textContent=t; b.className='px-3 py-1 rounded border border-outline-variant';
  b.onclick=()=>{view=i;photo()}; $('pogled').appendChild(b);
});
load();
