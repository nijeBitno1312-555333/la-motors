// Sve cijene su okvirne. Stavka: "Naziv:cijena:slika" (slika je opciona), stavke su odvojene sa |
const M={
serija5:['BMW Serija 5','slike/bmw-serija5.jpg','520d xDrive · 197 KS:66900|540i xDrive · 381 KS:78900|550e xDrive · 489 KS:85200|M550d xDrive · 400 KS:88500|M5 · 727 KS:143000',
'Espresso Bronze:0:bmw-serija5.jpg|Isle of Man Green:1950:serija5-boja-isle-of-man-green.jpg|Portimao Blue:1950:serija5-boja-portimao-blue.jpg','19" Star-Spoke Bi-Color:0:serija5-felne.jpg|20" M Star-Spoke Bi-Color:1850:felne-m-star-spoke.jpg|20" M Double-Spoke Black:2100:serija5-felne-20-m-double-spoke-black.jpg','Veganza Black:0:serija5-enterijer.jpg|Merino Ivory:3100:serija5-enterijer-merino-ivory.jpg|Merino Tartufo:3100:serija5-enterijer-merino-tartufo.jpg','Aluminij Rhombicle:0:dekor-aluminij-rhombicle.jpg|Karbon M:900:dekor-karbon-alcantara.jpg|Hrast otvorenih pora:650:dekor-hrast.jpg','M Sport Pro:4250:paket-m-sport-pro.jpg|Driving Assistant Pro:2800:paket-innovation.jpg|Bowers & Wilkins:4600:oprema-serija5-bowers-wilkins.jpg|Iconic Glow maska:600:oprema-serija5-iconic-glow.jpg'],
serija7:['BMW Serija 7','slike/bmw-serija7.jpg','740d xDrive · 299 KS:118000|750e xDrive · 489 KS:128000|M760e xDrive · 571 KS:163000|i7 M70 · 659 KS:185000',
'Black Sapphire:0:bmw-serija7.jpg|Alpine White:1400:serija7-boja-alpine-white.jpg|Tanzanite Blue:1950:serija7-boja-tanzanite-blue.jpg','20" M Aerodynamic:0:serija7-felne.jpg|21" M Bicolor:2900:serija7-felne-21-m-bicolor.jpg','Merino Smoke White:0:serija7-enterijer.jpg|Merino Cognac:3900:serija7-enterijer-merino-cognac.jpg','Fineline drvo:0:dekor-hrast.jpg|Kristalni detalji:850:dekor-kristal.jpg','Theatre Screen 31":5400:oprema-serija7-theatre-screen.jpg|Executive Lounge:7800:oprema-serija7-executive-lounge.jpg|Bowers & Wilkins Diamond:5900:oprema-serija7-bowers-wilkins-diamond.jpg'],
x7:['BMW X7','slike/bmw-x7.jpg','xDrive40i · 381 KS:112000|xDrive40d · 352 KS:115000|M60i · 530 KS:142000',
'Carbon Black:0:bmw-x7.jpg|Dravit Grey:3800:x7-boja-dravit-grey.jpg|Marina Bay Blue:1950:x7-boja-marina-bay-blue.jpg','21" V-Spoke:0:x7-felne.jpg|22" Y-Spoke Black:2400:x7-felne-22-y-spoke-black.jpg','Merino Ivory:0:x7-enterijer.jpg|Merino Black:2200:x7-enterijer-merino-black.jpg|Merino Cognac:2200:x7-enterijer-merino-cognac.jpg','Topolo drvo:0:dekor-hrast.jpg|CraftedClarity staklo:700:dekor-staklo.jpg','Treći red, 6 sjedišta:1900:oprema-x7-treci-red.jpg|Sky Lounge krov:2100:oprema-x7-sky-lounge.jpg|Zračni ovjes M Professional:3500:oprema-x7-zracni-ovjes.jpg'],
a5:['Audi A5','slike/audi-a5.jpg','A5 TDI quattro · 204 KS:56000|A5 TFSI quattro · 272 KS:62000|S5 · 367 KS:82000|RS5 · 639 KS:108000',
'Daytona Grey:0:audi-a5.jpg|Ascari Blue:1300:a5-boja-ascari-blue.jpg|Tango Red:1300:a5-boja-tango-red.jpg','19" Audi Sport Multispoke:0:a5-felne.jpg|20" RS Black Gloss:2900:a5-felne-20-rs-black-gloss.jpg','Nappa Black:0:a5-enterijer.jpg|Nappa Okapi Brown:2400:a5-enterijer-nappa-okapi-brown.jpg|Nappa Rock Grey:2400:a5-enterijer-nappa-rock-grey.jpg','Aluminij:0:dekor-aluminij.jpg|Karbon:1400:dekor-karbon-alcantara.jpg','Matrix LED:1900:oprema-a5-matrix-led.jpg|Bang & Olufsen 3D:1600:oprema-a5-bang-olufsen.jpg|Sportski diferencijal:1700:oprema-a5-sportski-diferencijal.jpg'],
etron:['Audi e-tron GT','slike/audi-rs-etron-gt.jpg','S e-tron GT · 680 KS:126000|RS e-tron GT · 856 KS:148000|RS performance · 925 KS:161000',
'Turbo Blue:0:audi-rs-etron-gt.jpg|Ascari Blue:1200:etron-boja-ascari-blue.jpg|Kemora Grey:1200:etron-boja-kemora-grey.jpg|Python Yellow:1800:etron-boja-python-yellow.jpg','20" Aero:0:etron-felne.jpg|21" RS Turbine Black:3100:etron-felne-21-rs-turbine-black.jpg','Nappa Black:0:etron-enterijer.jpg|Nappa Arctic Grey:3400:etron-enterijer-nappa-arctic-grey.jpg|Nappa crvena:3400:etron-enterijer-nappa-crvena.jpg','Karbon mat:0:dekor-karbon-alcantara.jpg|Drvo:600:dekor-hrast.jpg','Aktivni ovjes:5200:oprema-etron-aktivni-ovjes.jpg|Keramičke kočnice:7800:oprema-etron-keramicke-kocnice.jpg|Matrix LED laser:2300:oprema-etron-matrix-led-laser.jpg'],
'amg-gt':['Mercedes-AMG GT','slike/mercedes-amg-gt.jpg','GT 43 · 421 KS:118000|GT 55 · 476 KS:165000|GT 63 · 585 KS:188000|GT 63 S E Performance · 816 KS:215000',
'Obsidian Black:0:mercedes-amg-gt.jpg|Alpine Grey:1900:amg-gt-boja-alpine-grey.jpg|Hyper Blue:2100:amg-gt-boja-hyper-blue.jpg|Polar White:900:amg-gt-boja-polar-white.jpg','20" AMG Multispoke:0:amg-gt-felne.jpg|21" AMG kovane Bicolor:3400:amg-gt-felne-21-kovane-bicolor.jpg|21" AMG kovane Mat Crne:3600:amg-gt-felne-21-kovane-mat-crne.jpg','Nappa Black:0:amg-gt-enterijer.jpg|Nappa Macchiato:2500:amg-gt-enterijer-nappa-macchiato.jpg|Nappa Red Pepper:2800:amg-gt-enterijer-nappa-red-pepper.jpg','AMG karbon:0:dekor-karbon-alcantara.jpg|Chrome crni:900:dekor-chrome-crni.jpg','AMG Aerodynamic paket:4300:oprema-amg-gt-aerodynamic.jpg|Burmester High-End:5200:oprema-amg-gt-burmester.jpg|Keramičke kočnice:8900:oprema-amg-gt-keramicke-kocnice.jpg'],
'911':['Porsche 911','slike/porsche-911.jpg','Carrera · 394 KS:132000|Carrera GTS · 541 KS:175000|Turbo S · 711 KS:272000|GT3 · 510 KS:211000',
'GT Silver Metallic:0:porsche-911.jpg|Gentian Blue:1500:911-boja-gentian-blue.jpg|Python Green:3800:911-boja-python-green.jpg|Racing Yellow:1600:911-boja-racing-yellow.jpg','20/21" Carrera S:0:911-felne.jpg|20/21" Carrera Classic Black:1100:911-felne-carrera-classic-black.jpg','Crna koža:0:911-enterijer.jpg|Bordeaux Red:3400:911-enterijer-bordeaux-red.jpg|Race-Tex, crveni šavovi:2900:911-enterijer-race-tex-crvene-sivne.jpg','Aluminij:0:dekor-aluminij.jpg|Karbon mat:1900:dekor-karbon-alcantara.jpg','Sport Chrono:2600:oprema-911-sport-chrono.jpg|PASM sportski ovjes:1100:oprema-911-pasm.jpg|Podizanje prednje osovine:3000:oprema-911-podizanje-osovine.jpg'],
'range-rover':['Range Rover Autobiography','slike/range-rover.jpg','D350 · 350 KS:128000|P460e · 460 KS:141000|P530 · 530 KS:158000|SV P615 · 615 KS:215000',
'Aruba:0:range-rover.jpg|Charente Grey:1100:range-rover-boja-charente-grey.jpg|Portofino Blue:1100:range-rover-boja-portofino-blue.jpg','21" Style:0:range-rover-felne.jpg|22" Gloss Black:2100:range-rover-felne-22-gloss-black.jpg|23" Satin Dark Grey:4200:range-rover-felne-23-satin-dark-grey.jpg','Windsor koža Tan:0:range-rover-enterijer.jpg|Semi-anilin Caraway Tan:3800:range-rover-enterijer-caraway-tan.jpg|Semi-anilin Perlino/Ebony:3800:range-rover-enterijer-perlino-ebony.jpg','Hrast:0:dekor-hrast.jpg|SV keramika:2100:dekor-keramika.jpg','Executive Class zadnja sjedišta:7400:oprema-range-rover-executive-class.jpg|Meridian Signature:4900:oprema-range-rover-meridian.jpg|Terrain Response 2:600:oprema-range-rover-terrain-response.jpg'],
cullinan:['Rolls-Royce Cullinan','slike/rolls-royce-cullinan.jpg','Cullinan II 6.75 V12 · 571 KS:390000|Black Badge Cullinan II · 600 KS:460000',
'Diamond Black:0:rolls-royce-cullinan.jpg|English White:4500:cullinan-boja-english-white.jpg|Salamanca Blue:9800:cullinan-boja-salamanca-blue.jpg|Tempest Grey:9800:cullinan-boja-tempest-grey.jpg','22" Part Polished:0:cullinan-felne.jpg|22" Bicolor:6500:cullinan-felne-22-bicolor.jpg|23" Black Bespoke:8500:cullinan-felne-23-black-bespoke.jpg','Arctic White:0:cullinan-enterijer.jpg|Navy Blue:9800:cullinan-enterijer-navy-blue.jpg|Seashell:9800:cullinan-enterijer-seashell.jpg','Piano Black:0:dekor-piano-black.jpg|Open-pore drvo:5200:dekor-hrast.jpg','Starlight Headliner:16000:oprema-cullinan-starlight.jpg|Viewing Suite sjedišta:21000:oprema-cullinan-viewing-suite.jpg|Bespoke Audio:11000:oprema-cullinan-bespoke-audio.jpg']};

const G=['Motor / verzija','Boja','Felne','Koža','Dekor','Paketi opreme'];
const $=id=>document.getElementById(id), eur=n=>n.toLocaleString('de-DE')+' €';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=new URLSearchParams(location.search);
let key=P.get('m'); if(!M[key]) key='serija5';
let editId=P.get('edit'), sel, view=0, lastPkg=null;
const items=i=>M[key][i+2].split('|').map(s=>{const a=s.split(':');return [a[0],+a[1],a[2]||'']});

// ---- pamćenje (localStorage, sve u try/catch) ----
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
const cart=()=>store.get('la_cart',[]);
const saveDraft=()=>store.set('la_draft2_'+key,sel.map(s=>[...s]));
function badge(){const n=cart().length, b=$('brojac'); if(b) b.textContent=n?`(${n})`:'';}

// ---- veliki prikaz: slika izabrane opcije ----
const POGLEDI=['Eksterijer','Felne','Enterijer','Oprema'];
const selItem=i=>{const j=[...sel[i]][0]; return j==null?null:items(i)[j]};
function viewData(v){
  if(v==0){const b=selItem(1); return {src:'slike/'+((b&&b[2])||M[key][1].replace('slike/','')),cap:'Boja: '+(b?b[0]:'')};}
  if(v==1||v==2){const b=selItem(v+1); return b&&b[2]?{src:'slike/'+b[2],cap:(v==1?'Felne: ':'Koža: ')+b[0]}:null;}
  if(v==3){
    const list=items(5); let j=(lastPkg!=null&&sel[5].has(lastPkg))?lastPkg:[...sel[5]].find(x=>list[x][2]);
    return j==null?null:{src:'slike/'+list[j][2],cap:'Oprema: '+list[j][0]};
  }
}
function photo(){
  if(!viewData(view)) view=0;
  const d=viewData(view), img=$('slika');
  $('nema').hidden=true; img.hidden=false; img.alt=M[key][0]+' — '+d.cap;
  img.onerror=()=>{img.hidden=true;$('nema').hidden=false;$('nema').textContent='Dodajte sliku: '+d.src};
  img.src=d.src;
  $('opis').textContent=M[key][0]+' · '+d.cap;
  const box=$('pogled'); box.innerHTML='';
  POGLEDI.forEach((t,i)=>{
    if(!viewData(i)) return;
    const b=document.createElement('button'); b.type='button'; b.textContent=t;
    b.className='px-3 py-1 rounded border-2 '+(i==view?'border-primary text-primary font-semibold':'border-outline-variant');
    b.onclick=()=>{view=i;photo()}; box.appendChild(b);
  });
}

// ---- kartice opcija ----
function card(i,j,n,p,f,on){
  const price=i==0?eur(p):p?'+ '+eur(p):'serijski';
  const b=document.createElement('button');
  b.type='button'; b.setAttribute('aria-pressed',on);
  const frame='rounded-md text-left border-2 transition-colors '+(on?'border-primary bg-surface-container-low':'border-outline-variant hover:border-primary');
  if(i==0){
    const [h,...r]=n.split(' · ');
    b.className=frame+' p-3 flex flex-col gap-1';
    b.innerHTML=`<span class="flex items-start justify-between gap-2"><span class="font-headline text-title-md">${esc(h)}</span><b class="text-primary">${on?'✓':''}</b></span>${r.length?`<span class="text-body-md text-on-surface-variant">${esc(r.join(' · '))}</span>`:''}<span class="font-mono text-mono-sm ${on?'text-primary':'text-on-surface-variant'}">${price}</span>`;
    return b;
  }
  b.className=frame+' overflow-hidden flex flex-col';
  const pic=f?`<img src="slike/${f}" alt="${esc(n)}" loading="lazy" class="w-full h-full object-cover" onerror="this.style.display='none'">`:'<span class="material-symbols-outlined text-[36px] text-outline">texture</span>';
  b.innerHTML=`<span class="relative block h-32 sm:h-36 bg-surface-container flex items-center justify-center">${pic}${on?'<span class="absolute top-2 right-2 w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-[15px] font-bold">✓</span>':''}</span><span class="p-3 flex flex-col gap-1"><span class="text-label-lg">${esc(n)}</span><span class="font-mono text-mono-sm ${on?'text-primary':'text-on-surface-variant'}">${price}</span></span>`;
  return b;
}
function draw(){
  $('opcije').innerHTML='';
  let total=0, names=[];
  G.forEach((g,i)=>{
    const sec=document.createElement('section'), vis=items(i).some(x=>x[2]);
    sec.innerHTML=`<h2 class="font-headline text-title-lg mb-2">${g}${i==5?' <span class="text-body-md text-on-surface-variant font-normal">(možete izabrati više)</span>':''}</h2><div class="grid ${vis?'grid-cols-2 lg:grid-cols-3 gap-3':'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2'}"></div>`;
    items(i).forEach(([n,p,f],j)=>{
      const on=sel[i].has(j), b=card(i,j,n,p,f,on);
      b.onclick=()=>{
        if(i==5){ if(on){sel[i].delete(j); if(lastPkg===j) lastPkg=null;} else {sel[i].add(j); lastPkg=j;} }
        else sel[i]=new Set([j]);
        if(i==0||i==4){} else if(i==1) view=0; else if(i==2) view=1; else if(i==3) view=2; else if(i==5&&!on) view=3;
        saveDraft(); photo(); draw();
      };
      sec.lastChild.appendChild(b);
      if(on){total+=p;names.push(n)}
    });
    $('opcije').appendChild(sec);
  });
  $('spisak').textContent=names.join(', ');
  $('ukupno').textContent='Ukupno: '+eur(total);
  window._total=total;
}
function snapshot(){
  const lines=[]; let total=0;
  G.forEach((g,i)=>items(i).forEach(([n,p,f],j)=>{ if(sel[i].has(j)){ lines.push([g,n,p,f]); total+=p; } }));
  return {key,model:M[key][0],img:(b=>b&&b[2]?'slike/'+b[2]:M[key][1])(selItem(1)),sel:sel.map(s=>[...s]),lines,total};
}
function addToOrder(){
  const c=cart(), s=snapshot(); let msg;
  const idx=editId?c.findIndex(x=>String(x.id)==editId):-1;
  if(idx>=0){ s.id=c[idx].id; c[idx]=s; msg='Izmjene su sačuvane u narudžbi.'; }
  else { s.id=Date.now(); c.push(s); msg='Dodato u narudžbu.'; }
  store.set('la_cart',c); editId=null; history.replaceState(null,'','?m='+key);
  $('dodaj').querySelector('span').textContent='Dodaj u narudžbu';
  badge();
  const t=$('toast'); t.innerHTML=`${msg} <a href="rezime.html" class="underline font-semibold">Pogledaj narudžbu (${c.length})</a>`;
  t.hidden=false; clearTimeout(window._tt); window._tt=setTimeout(()=>t.hidden=true,6000);
}
function load(){
  sel=G.map((_,i)=>new Set(i==5?[]:[0])); view=0; lastPkg=null;
  let src=null;
  if(editId){ const it=cart().find(x=>String(x.id)==editId&&x.key==key); if(it) src=it.sel; else editId=null; }
  if(!src) src=store.get('la_draft2_'+key,null);
  if(src&&src.length==G.length) sel=src.map((a,i)=>new Set(a.filter(j=>j<items(i).length)));
  if(editId) $('dodaj').querySelector('span').textContent='Sačuvaj izmjene';
  photo(); draw();
}
Object.entries(M).forEach(([k,v])=>$('model').add(new Option(v[0],k,false,k==key)));
$('model').onchange=e=>{key=e.target.value;editId=null;history.replaceState(null,'','?m='+key);$('dodaj').querySelector('span').textContent='Dodaj u narudžbu';load()};
$('dodaj').onclick=addToOrder;
$('reset').onclick=()=>{sel=G.map((_,i)=>new Set(i==5?[]:[0]));lastPkg=null;view=0;saveDraft();photo();draw()};
badge(); load();
