(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const fmt0 = value => new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0 }).format(value);
  const fmt1 = value => new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
  const fmt2 = value => new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  const money = value => `${fmt2(value)} zł`;
  const money0 = value => `${fmt0(value)} zł`;
  const compactMoney = value => value >= 1_000_000 ? `${fmt2(value/1_000_000)} mln zł` : `${fmt0(value/1000)} tys. zł`;
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[ch]));

  const DATA = {
    products: [
      {name:"Ekogroszek",volume:3000,price:690,cost:605},
      {name:"Orzech",volume:2800,price:680,cost:612},
      {name:"Kostka",volume:1700,price:710,cost:632},
      {name:"Miał",volume:1900,price:650,cost:590},
      {name:"Groszek",volume:1100,price:640,cost:585}
    ],
    lots: [
      {id:"P-2612-014",name:"Ekogroszek",date:"2026-12-05",qty:1450,cost:505,age:26},
      {id:"P-2611-082",name:"Orzech",date:"2026-11-18",qty:1180,cost:520,age:43},
      {id:"P-2610-061",name:"Kostka",date:"2026-10-25",qty:1040,cost:515,age:67},
      {id:"P-2609-029",name:"Miał",date:"2026-09-10",qty:984,cost:500,age:112},
      {id:"P-2610-017",name:"Groszek",date:"2026-10-03",qty:1250,cost:490,age:89},
      {id:"P-2612-006",name:"Ekogroszek",date:"2026-12-15",qty:2296,cost:498,age:16}
    ],
    routes: [
      {name:"Magazyn centralny → Północ",volume:2800,cost:31.5,onTime:98.1,load:91,carrier:"Przewoźnik A"},
      {name:"Magazyn centralny → Południe",volume:2500,cost:38.2,onTime:94.8,load:86,carrier:"Przewoźnik B"},
      {name:"Magazyn centralny → Zachód",volume:2100,cost:34.1,onTime:97.2,load:89,carrier:"Przewoźnik C"},
      {name:"Magazyn centralny → Wschód",volume:1900,cost:43.9,onTime:93.5,load:78,carrier:"Przewoźnik D"},
      {name:"Odbiory własne / inne",volume:1200,cost:24.0,onTime:99.0,load:96,carrier:"Różni"}
    ],
    customers: [
      {name:"Hurtownia Alfa",volume:1200,price:690,margin:85,terms:14,overdue:0,status:"OK"},
      {name:"Skład Beta",volume:980,price:680,margin:68,terms:21,overdue:0,status:"OK"},
      {name:"Dystrybucja Gamma",volume:850,price:660,margin:42,terms:30,overdue:24000,status:"Kontrola"},
      {name:"Hurtownia Delta",volume:720,price:650,margin:18,terms:45,overdue:79000,status:"Ryzyko"},
      {name:"Partner Epsilon",volume:640,price:685,margin:73,terms:14,overdue:0,status:"OK"},
      {name:"Skład Zeta",volume:530,price:662,margin:47,terms:30,overdue:83000,status:"Kontrola"},
      {name:"Hurtownia Eta",volume:410,price:675,margin:65,terms:21,overdue:0,status:"OK"}
    ],
    months: ["Sty","Lut","Mar","Kwi","Maj","Cze","Lip","Sie","Wrz","Paź","Lis","Gru"],
    volume: [8600,8750,8900,9100,9250,9500,9600,9800,10000,10100,10200,10500],
    contributionPerT: [58,59,61,62,64,65,66,67,68,69,70,71.67],
    revenue: [5.72,5.84,5.95,6.12,6.20,6.35,6.43,6.54,6.68,6.79,6.86,7.12],
    operating: [72,86,111,118,142,154,168,181,198,214,238,332.5]
  };

  const pages = {
    overview: {heading:"Dzień dobry. Oto sytuacja firmy.", subtitle:"Przegląd kluczowych wskaźników, ryzyk i tematów do decyzji."},
    finance: {heading:"Wynik finansowy pod kontrolą.", subtitle:"Struktura przychodów, kosztów bezpośrednich i wyniku operacyjnego."},
    forecast: {heading:"Sprawdź, co może wydarzyć się dalej.", subtitle:"Symuluj wpływ zmian wolumenu, cen zakupu, cen sprzedaży i transportu."},
    inventory: {heading:"Kapitał nie powinien zalegać na placu.", subtitle:"Widok zapasów według wartości, wieku, rotacji i ryzyka cenowego."},
    pricing: {heading:"Cena sprzedaży musi chronić marżę.", subtitle:"Kontroluj cenę minimalną, koszt odtworzenia i rentowność sortymentów."},
    logistics: {heading:"Każda trasa ma swoją ekonomię.", subtitle:"Porównuj koszt dostaw, terminowość i wykorzystanie ładowności."},
    customers: {heading:"Sprzedawaj z kontrolą ryzyka.", subtitle:"Oceniaj odbiorców po marży, wolumenie i dyscyplinie płatniczej."},
    decisions: {heading:"Najważniejsze tematy do rozstrzygnięcia.", subtitle:"Przypisuj działania, porządkuj priorytety i kontroluj status spraw."}
  };

  const decisionData = [
    {id:1,priority:"high",area:"Handel",owner:"Dyrektor handlowy",deadline:"Do 03.01.2027",title:"Zaktualizować ceny dwóch sortymentów poniżej celu marży",description:"Miał i groszek nie osiągają przykładowego progu 10% marży od ceny sprzedaży. Zweryfikować rabaty, koszty transportu przypisane do klientów i poziom cen ofertowych.",recommendation:"Przegląd cennika oraz zatwierdzenie nowych progów cenowych.",status:"open"},
    {id:2,priority:"high",area:"Magazyn / zakupy",owner:"Dyrektor operacyjny",deadline:"Do 05.01.2027",title:"Przygotować plan rotacji 984 ton zapasu powyżej 90 dni",description:"Starsze partie stanowią 12% przykładowego stanu. Sprawdzić jakość, popyt, koszty dalszego składowania i możliwe przesunięcia między odbiorcami.",recommendation:"Plan rotacji partii z terminem i odpowiedzialnym właścicielem.",status:"open"},
    {id:3,priority:"medium",area:"Logistyka",owner:"Kierownik transportu",deadline:"Do 07.01.2027",title:"Renegocjować warunki na relacji wschodniej",description:"Koszt 42,60 zł/t jest najwyższy w porównaniu tras, a wykorzystanie ładowności wynosi 78%. Zweryfikować oferty, przebieg tras i konsolidację kursów.",recommendation:"Porównanie trzech ofert przewoźników i propozycja optymalizacji.",status:"open"},
    {id:4,priority:"medium",area:"Finanse / sprzedaż",owner:"Dyrektor finansowy",deadline:"Do 08.01.2027",title:"Przejrzeć należności przeterminowane i limity kupieckie",description:"Przykładowa wartość należności przeterminowanych wynosi 186 tys. zł. Największe ekspozycje dotyczą dwóch odbiorców.",recommendation:"Lista działań windykacyjnych oraz aktualizacja limitów i warunków płatności.",status:"open"}
  ];

  let activeDecisionFilter = "all";
  let toastTimer;

  function statusPill(label, kind) {
    return `<span class="status-pill ${kind}">${escapeHtml(label)}</span>`;
  }
  function marginStatus(margin, price) {
    const pct = margin / price * 100;
    if (pct >= 10) return statusPill("W celu","good");
    if (pct >= 8.5) return statusPill("Do kontroli","warn");
    return statusPill("Poniżej celu","bad");
  }
  function renderOverviewTables() {
    $("#overviewProductTable").innerHTML = DATA.products.map(p => {
      const margin = p.price - p.cost;
      return `<tr>
        <td><div class="product-cell"><span class="product-mark">${escapeHtml(p.name.slice(0,1))}</span>${escapeHtml(p.name)}</div></td>
        <td class="right">${fmt0(p.volume)} t</td><td class="right">${fmt0(p.price)} zł</td>
        <td class="right"><strong>${fmt0(margin)} zł</strong></td><td>${marginStatus(margin,p.price)}</td>
      </tr>`;
    }).join("");
  }
  function renderOverviewAlerts() {
    const alerts = [
      {level:"high",icon:"!",title:"2 sortymenty poniżej celu marży",desc:"Miał i groszek wymagają weryfikacji cen lub kosztów." ,meta:"HANDEL"},
      {level:"medium",icon:"↘",title:"Koszt zapasu wyższy od odtworzenia",desc:"Różnica 50 zł/t przy 8 200 tonach zapasu." ,meta:"ZAPASY"},
      {level:"medium",icon:"⇢",title:"Jedna relacja powyżej 40 zł/t",desc:"Sprawdź wykorzystanie ładowności i warunki przewoźnika.",meta:"LOGISTYKA"},
      {level:"low",icon:"✓",title:"Wolumen powyżej planu",desc:"Przykładowa sprzedaż przekracza plan o 5%.",meta:"SPRZEDAŻ"}
    ];
    $("#overviewAlerts").innerHTML = alerts.map(a => `<div class="attention-item">
      <span class="attention-icon ${a.level}">${a.icon}</span><div><strong>${a.title}</strong><p>${a.desc}</p></div><span class="attention-meta">${a.meta}</span>
    </div>`).join("");
  }
  function renderDecisionTeaser() {
    const open = decisionData.filter(d => d.status === "open");
    $("#overviewDecisionCount").textContent = open.length;
    $("#decisionTeaser").innerHTML = open.slice(0,3).map(d => `<div class="teaser-item"><i class="teaser-dot"></i><div><strong>${escapeHtml(d.title)}</strong><small>${escapeHtml(d.owner)} · ${escapeHtml(d.deadline)}</small></div></div>`).join("") || `<div class="empty-state">Brak otwartych tematów.</div>`;
    $("#decisionCount").textContent = open.length;
  }

  function drawLineChart(canvas, series, opts={}) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const width = Math.max(280, rect.width);
    const height = Math.max(170, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const pad = {left:42,right:opts.rightAxis?40:12,top:14,bottom:29};
    const chartW = width-pad.left-pad.right;
    const chartH = height-pad.top-pad.bottom;
    const n = DATA.months.length;
    const allValues = series.filter(s=>!Number.isFinite(s.max)).flatMap(s=>s.values);
    const max = opts.max || Math.ceil(Math.max(...allValues)*1.12/50)*50;
    const min = opts.min ?? 0;
    ctx.clearRect(0,0,width,height);
    ctx.font = "8px DM Sans, sans-serif";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#ecebe4";
    ctx.lineWidth = 1;
    for(let i=0;i<4;i++){
      const y=pad.top+chartH*i/3;
      ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(width-pad.right,y);ctx.stroke();
      const value=max-(max-min)*i/3;
      ctx.fillStyle="#989f95";ctx.textAlign="right";
      ctx.fillText(opts.yFormat?opts.yFormat(value):fmt0(value),pad.left-8,y);
      if(opts.rightAxis){
        const rightValue=(opts.rightMax??1)-((opts.rightMax??1)-(opts.rightMin??0))*i/3;
        ctx.fillStyle="#a0a59b";ctx.textAlign="left";
        ctx.fillText(opts.rightFormat?opts.rightFormat(rightValue):fmt0(rightValue),width-pad.right+8,y);
      }
    }
    DATA.months.forEach((m,i)=>{
      const x=pad.left+chartW*(i+.5)/n;
      ctx.fillStyle="#92998f";ctx.textAlign="center";ctx.fillText(m,x,height-11);
    });
    series.forEach(s=>{
      const sMin=s.min??min, sMax=s.max??max;
      const points=s.values.map((v,i)=>({
        x:pad.left+chartW*(i+.5)/n,
        y:pad.top+chartH*(1-(v-sMin)/(sMax-sMin||1))
      }));
      if(s.type==="bar"){
        const bw=Math.min(11,chartW/n*.28);
        points.forEach(p=>{
          const y0=pad.top+chartH;
          ctx.fillStyle=s.color;ctx.globalAlpha=.78;
          ctx.fillRect(p.x-bw/2,p.y,bw,y0-p.y);ctx.globalAlpha=1;
        });
      }else{
        ctx.beginPath();
        points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
        ctx.strokeStyle=s.color;ctx.lineWidth=2.2;ctx.stroke();
        points.forEach((p,i)=>{
          if(i===points.length-1){ctx.beginPath();ctx.arc(p.x,p.y,3.2,0,Math.PI*2);ctx.fillStyle=s.color;ctx.fill();}
        });
      }
    });
  }
  function drawCharts() {
    drawLineChart($("#overviewChart"),[
      {values:DATA.volume.map(v=>v/1000),color:"#b67d50",type:"line"},
      {values:DATA.operating,color:"#8c9f8f",type:"line",min:0,max:400}
    ],{max:12,min:0,yFormat:v=>`${fmt0(v)}k`,rightAxis:true,rightMin:0,rightMax:400,rightFormat:v=>`${fmt0(v)}k`});
    drawLineChart($("#financeChart"),[
      {values:DATA.revenue,color:"#b67d50",type:"line"},
      {values:DATA.revenue.map((v,i)=>v-DATA.operating[i]/1000),color:"#8c9f8f",type:"line"},
      {values:DATA.operating,color:"#c4b598",type:"line",min:0,max:400}
    ],{max:8,min:0,yFormat:v=>`${fmt1(v)}`,rightAxis:true,rightMin:0,rightMax:400,rightFormat:v=>`${fmt0(v)}k`});
  }

  const pnlRows = [
    {label:"Przychód ze sprzedaży netto",value:7120,type:"strong"},
    {label:"Koszt zakupu sprzedanego towaru",value:-5850,type:"normal"},
    {label:"Transport do klientów",value:-367.5,type:"normal"},
    {label:"Pozostałe koszty zmienne obsługi",value:-150,type:"normal"},
    {label:"Marża kontrybucyjna",value:752.5,type:"subtotal"},
    {label:"Koszty stałe przypisane do działalności",value:-420,type:"normal"},
    {label:"Wynik zarządczy po kosztach stałych",value:332.5,type:"total"}
  ];
  function renderPnl() {
    $("#pnlTable").innerHTML = pnlRows.map(row=>`<div class="pnl-row ${row.type} ${row.value<0?"negative":""}"><span>${row.label}</span><strong>${row.value<0?"−":""}${fmt1(Math.abs(row.value))} tys. zł</strong></div>`).join("");
  }

  function renderStock() {
    $("#stockTable").innerHTML = DATA.lots.map(lot=>{
      const status = lot.age>90 ? statusPill("Wolna rotacja","bad") : lot.age>60 ? statusPill("Obserwuj","warn") : statusPill("Bieżący","good");
      return `<tr data-search="${escapeHtml((lot.id+" "+lot.name).toLowerCase())}">
        <td><strong>${escapeHtml(lot.id)}</strong></td><td>${escapeHtml(lot.name)}</td><td>${lot.date}</td>
        <td class="right">${fmt0(lot.qty)} t</td><td class="right">${fmt2(lot.cost)} zł</td>
        <td class="right">${fmt0(lot.qty*lot.cost)} zł</td><td>${lot.age} dni</td><td>${status}</td>
      </tr>`;
    }).join("");
  }
  function renderPricing() {
    $("#pricingTable").innerHTML = DATA.products.map(p=>{
      const m=p.price-p.cost, pct=m/p.price*100;
      return `<tr data-search="${escapeHtml(p.name.toLowerCase())}">
        <td><div class="product-cell"><span class="product-mark">${escapeHtml(p.name.slice(0,1))}</span>${escapeHtml(p.name)}</div></td>
        <td class="right">${fmt0(p.volume)} t</td><td class="right">${fmt0(p.price)} zł</td>
        <td class="right">${fmt0(p.cost)} zł</td><td class="right"><strong>${fmt0(m)} zł</strong></td>
        <td class="right">${fmt1(pct)}%</td><td>${marginStatus(m,p.price)}</td>
      </tr>`;
    }).join("");
  }
  function renderRoutes() {
    $("#routeTable").innerHTML = DATA.routes.map(r=>{
      const status = r.cost>40 || r.onTime<95 ? statusPill("Do poprawy","warn") : statusPill("W normie","good");
      return `<tr><td><strong>${escapeHtml(r.name)}</strong><div class="muted-mini">${escapeHtml(r.carrier)}</div></td>
        <td class="right">${fmt0(r.volume)} t</td><td class="right">${fmt2(r.cost)} zł</td>
        <td class="right">${fmt0(r.volume*r.cost)} zł</td><td class="right">${fmt1(r.onTime)}%</td>
        <td class="right">${fmt0(r.load)}%</td><td>${status}</td></tr>`;
    }).join("");
  }
  function renderCustomers(filter="") {
    const filtered = DATA.customers.filter(c=>c.name.toLowerCase().includes(filter.toLowerCase()));
    $("#customerTable").innerHTML = filtered.length ? filtered.map(c=>{
      const status = c.status==="OK" ? statusPill("OK","good") : c.status==="Kontrola" ? statusPill("Kontrola","warn") : statusPill("Ryzyko","bad");
      return `<tr data-search="${escapeHtml(c.name.toLowerCase())}">
        <td><strong>${escapeHtml(c.name)}</strong></td><td class="right">${fmt0(c.volume)} t</td>
        <td class="right">${fmt0(c.price)} zł</td><td class="right"><strong>${fmt0(c.margin)} zł</strong></td>
        <td class="right">${c.terms} dni</td><td class="right">${c.overdue?fmt0(c.overdue)+" zł":"—"}</td><td>${status}</td></tr>`;
    }).join("") : `<tr><td colspan="7" class="empty-state">Nie znaleziono odbiorcy.</td></tr>`;
  }

  function renderDecisions() {
    const list = decisionData.filter(d=>activeDecisionFilter==="all" || (activeDecisionFilter==="open" ? d.status==="open" : d.status==="done"));
    $("#decisionList").innerHTML = list.length ? list.map(d=>`
      <article class="decision-card">
        <div class="decision-index">${String(d.id).padStart(2,"0")}</div>
        <div>
          <h3>${escapeHtml(d.title)}</h3><p>${escapeHtml(d.description)}</p>
          <div class="decision-meta"><span>OBSZAR: ${escapeHtml(d.area.toUpperCase())}</span><span>WŁAŚCICIEL: ${escapeHtml(d.owner)}</span><span>TERMIN: ${escapeHtml(d.deadline)}</span></div>
          <div class="decision-meta"><span>REKOMENDACJA: ${escapeHtml(d.recommendation)}</span></div>
        </div>
        <div class="decision-card-actions">
          <span class="decision-status ${d.status==="done"?"done":""}">${d.status==="done"?"PRZEANALIZOWANE":"OTWARTE"} · ${d.priority==="high"?"WYSOKI":"ŚREDNI"}</span>
          <button class="small-button" data-decision="${d.id}">${d.status==="done"?"Cofnij status":"Oznacz jako przeanalizowane"}</button>
        </div>
      </article>`).join("") : `<div class="empty-state">Brak tematów w tym widoku.</div>`;
    $("#openDecisionCount").textContent = decisionData.filter(d=>d.status==="open").length;
    $("#decisionCount").textContent = decisionData.filter(d=>d.status==="open").length;
    $("#overviewDecisionCount").textContent = decisionData.filter(d=>d.status==="open").length;
  }

  function showPage(page) {
    if (!pages[page]) return;
    $$(".page-section").forEach(section=>section.classList.toggle("active",section.id===`page-${page}`));
    $$(".nav-item").forEach(item=>item.classList.toggle("active",item.dataset.page===page));
    $("#pageHeading").textContent=pages[page].heading;
    $("#pageSubtitle").textContent=pages[page].subtitle;
    $("#breadcrumbCurrent").textContent=$(`.nav-item[data-page="${page}"] span:nth-child(2)`)?.textContent || pages[page].heading;
    $("#sidebar").classList.remove("open");
    window.scrollTo({top:0,behavior:"smooth"});
    if(page==="overview" || page==="finance") requestAnimationFrame(drawCharts);
    if(page==="decisions") renderDecisions();
  }

  function showToast(message) {
    const toast=$("#toast");
    toast.textContent=message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);
  }

  function downloadCsv(filename, rows) {
    const csv=rows.map(row=>row.map(value=>`"${String(value ?? "").replaceAll('"','""')}"`).join(";")).join("\r\n");
    const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
    URL.revokeObjectURL(url);
    showToast(`Przygotowano plik: ${filename}`);
  }
  function exportCurrentPage() {
    const active=$(".page-section.active")?.id.replace("page-","");
    if(active==="finance") return exportFinance();
    if(active==="inventory") return exportStock();
    if(active==="pricing") return exportPrices();
    if(active==="logistics") return exportRoutes();
    if(active==="customers") return exportCustomers();
    if(active==="forecast") return exportForecast();
    if(active==="decisions") return exportDecisions();
    return exportOverview();
  }
  function exportOverview() {
    downloadCsv("coalcontrol-pulpit-demo.csv",[
      ["Wskaźnik","Wartość","Jednostka"],
      ["Sprzedaż wolumenowa",10500,"t"],["Przychód netto",7120000,"PLN"],
      ["Marża kontrybucyjna",752500,"PLN"],["Wynik po kosztach stałych",332500,"PLN"]
    ]);
  }
  function exportFinance() {
    downloadCsv("coalcontrol-finanse-demo.csv",[["Pozycja","Wartość (tys. PLN)"],...pnlRows.map(r=>[r.label,r.value])]);
  }
  function exportStock() {
    downloadCsv("coalcontrol-magazyn-demo.csv",[["Partia","Sortyment","Data","Pozostało (t)","Koszt pełny/t","Wartość zapasu","Wiek (dni)"],...DATA.lots.map(l=>[l.id,l.name,l.date,l.qty,l.cost,l.qty*l.cost,l.age])]);
  }
  function exportPrices() {
    downloadCsv("coalcontrol-cennik-demo.csv",[["Sortyment","Wolumen (t)","Cena netto/t","Koszt zmienny/t","Marża/t","Marża %"],...DATA.products.map(p=>[p.name,p.volume,p.price,p.cost,p.price-p.cost,((p.price-p.cost)/p.price*100).toFixed(2)])]);
  }
  function exportRoutes() {
    downloadCsv("coalcontrol-transport-demo.csv",[["Relacja","Przewoźnik","Wolumen (t)","Koszt/t","Koszt łączny","Terminowość %","Wykorzystanie ładowności %"],...DATA.routes.map(r=>[r.name,r.carrier,r.volume,r.cost,r.volume*r.cost,r.onTime,r.load])]);
  }
  function exportCustomers() {
    downloadCsv("coalcontrol-klienci-demo.csv",[["Odbiorca","Wolumen (t)","Cena netto/t","Marża/t","Termin (dni)","Należność przeterminowana"],...DATA.customers.map(c=>[c.name,c.volume,c.price,c.margin,c.terms,c.overdue])]);
  }
  function exportDecisions() {
    downloadCsv("coalcontrol-decyzje-demo.csv",[["Temat","Obszar","Właściciel","Termin","Status","Rekomendacja"],...decisionData.map(d=>[d.title,d.area,d.owner,d.deadline,d.status,d.recommendation])]);
  }
  function exportForecast() {
    const result=calculateForecast();
    downloadCsv("coalcontrol-scenariusz-demo.csv",[["Wskaźnik","Wartość"],["Wolumen (t)",result.volume],["Przychód netto (PLN)",result.revenue],["Marża kontrybucyjna (PLN)",result.contribution],["Wynik operacyjny (PLN)",result.operating]]);
  }

  const scenarioPresets = {
    base:{volume:2,selling:0,purchase:0,transport:0},
    optimistic:{volume:5,selling:5,purchase:-20,transport:-2},
    stress:{volume:-8,selling:-5,purchase:35,transport:6}
  };
  function setScenario(name) {
    const p=scenarioPresets[name];
    $("#volumeChange").value=p.volume;
    $("#sellingPriceChange").value=p.selling;
    $("#purchaseChange").value=p.purchase;
    $("#transportChange").value=p.transport;
    $$(".scenario-preset").forEach(b=>b.classList.toggle("active",b.dataset.scenario===name));
    calculateForecast();
  }
  function calculateForecast() {
    const volumeChange=Number($("#volumeChange").value);
    const sellingChange=Number($("#sellingPriceChange").value);
    const purchaseChange=Number($("#purchaseChange").value);
    const transportChange=Number($("#transportChange").value);
    const baseVolume=10800, basePrice=681, baseContributionPerT=73, fixedCost=430000;
    const volume=baseVolume*(1+volumeChange/100);
    const price=basePrice+sellingChange;
    const contributionPerT=baseContributionPerT+sellingChange-purchaseChange-transportChange;
    const revenue=volume*price;
    const contribution=volume*contributionPerT;
    const operating=contribution-fixedCost;
    const baseOperating=baseVolume*baseContributionPerT-fixedCost;
    const marginPct=revenue>0?contribution/revenue*100:0;
    $("#volumeChangeLabel").textContent=`${volumeChange>0?"+":""}${volumeChange}%`;
    $("#sellingPriceChangeLabel").textContent=`${sellingChange>0?"+":""}${sellingChange} zł/t`;
    $("#purchaseChangeLabel").textContent=`${purchaseChange>0?"+":""}${purchaseChange} zł/t`;
    $("#transportChangeLabel").textContent=`${transportChange>0?"+":""}${transportChange} zł/t`;
    $("#forecastOperating").textContent=money0(operating);
    const diff=operating-baseOperating;
    $("#forecastVsBase").textContent=`${diff>=0?"+":"−"}${money0(Math.abs(diff))} względem scenariusza bazowego`;
    $("#forecastVolume").textContent=`${fmt0(volume)} t`;
    $("#forecastRevenue").textContent=compactMoney(revenue);
    $("#forecastContribution").textContent=compactMoney(contribution);
    $("#forecastMargin").textContent=`${fmt1(marginPct)}%`;
    $("#breakEvenLabel").textContent=operating>=0?`+${compactMoney(operating)}`:`−${compactMoney(Math.abs(operating))}`;
    $("#breakEvenBar").style.width=`${Math.max(3,Math.min(100,(contribution/(fixedCost*2))*100))}%`;
    const warning=$("#scenarioWarning");
    if(operating<0){
      warning.className="scenario-warning danger";
      warning.innerHTML=`<span>!</span><div><strong>Scenariusz poniżej progu rentowności</strong><small>Marża kontrybucyjna nie pokrywa kosztów stałych. Wymagana korekta cen, kosztów lub wolumenu.</small></div>`;
    }else if(operating<100000){
      warning.className="scenario-warning warning";
      warning.innerHTML=`<span>!</span><div><strong>Niewielki bufor bezpieczeństwa</strong><small>Wynik jest dodatni, ale wrażliwy na odchylenia kosztów i wolumenu.</small></div>`;
    }else{
      warning.className="scenario-warning";
      warning.innerHTML=`<span>✓</span><div><strong>Scenariusz dodatni</strong><small>Prognozowany wynik pokrywa koszty stałe w przyjętych założeniach.</small></div>`;
    }
    return {volume,revenue,contribution,operating,marginPct};
  }

  function calculatePrice() {
    const v=id=>Math.max(0,Number($(id).value)||0);
    const stock=v("#priceStockCost"),purchase=v("#pricePurchaseCost"),inbound=v("#priceInbound"),handling=v("#priceHandling");
    const outbound=v("#priceOutbound"),variable=v("#priceVariable"),fixed=v("#priceFixed");
    const target=Math.min(90,v("#priceTargetMargin"))/100,offer=v("#priceOffer");
    const fullStock=stock+outbound+variable+fixed;
    const fullReplacement=purchase+inbound+handling+outbound+variable+fixed;
    const minStock=fullStock/(1-target),minReplacement=fullReplacement/(1-target);
    const recommended=Math.max(minStock,minReplacement);
    $("#priceMinStock").textContent=`${fmt2(minStock)} zł`;
    $("#priceMinReplacement").textContent=`${fmt2(minReplacement)} zł`;
    $("#priceRecommended").textContent=`${fmt2(recommended)} zł`;
    const check=$("#priceCheck");
    const contribution=offer-fullReplacement;
    const pct=offer>0?contribution/offer*100:0;
    if(offer>=recommended){
      check.className="price-check";
      check.innerHTML=`<span class="check-mark">✓</span><p><strong>Oferta powyżej rekomendacji.</strong> Marża na koszcie odtworzenia: ${fmt2(contribution)} zł/t (${fmt1(pct)}%).</p>`;
    }else if(offer>=fullReplacement){
      check.className="price-check warning";
      check.innerHTML=`<span class="check-mark">!</span><p><strong>Oferta poniżej celu marży.</strong> Brakuje ${fmt2(recommended-offer)} zł/t do ceny rekomendowanej.</p>`;
    }else{
      check.className="price-check danger";
      check.innerHTML=`<span class="check-mark">!</span><p><strong>Oferta poniżej pełnego kosztu odtworzenia.</strong> Szacowana strata wynosi ${fmt2(Math.abs(contribution))} zł/t przed dalszymi korektami.</p>`;
    }
  }

  // Events: navigation and page actions
  $$(".nav-item").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.page)));
  $$("[data-page-link]").forEach(link=>link.addEventListener("click",e=>{e.preventDefault();showPage(link.dataset.pageLink)}));
  $$("[data-navigate]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.navigate)));
  $("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
  $("#exportBtn").addEventListener("click",exportCurrentPage);
  $("#printBtn").addEventListener("click",()=>window.print());
  $("#demoInfo").addEventListener("click",()=>$("#infoModal").classList.add("show"));
  $("#closeInfo").addEventListener("click",()=>$("#infoModal").classList.remove("show"));
  $("#modalOk").addEventListener("click",()=>$("#infoModal").classList.remove("show"));
  $("#infoModal").addEventListener("click",e=>{if(e.target.id==="infoModal")$("#infoModal").classList.remove("show")});

  // Scenario controls
  $$(".scenario-preset").forEach(btn=>btn.addEventListener("click",()=>setScenario(btn.dataset.scenario)));
  ["#volumeChange","#sellingPriceChange","#purchaseChange","#transportChange"].forEach(sel=>$(sel).addEventListener("input",()=>{
    $$(".scenario-preset").forEach(b=>b.classList.remove("active"));
    calculateForecast();
  }));
  $("#resetScenario").addEventListener("click",()=>setScenario("base"));

  // Pricing controls
  ["#priceStockCost","#pricePurchaseCost","#priceInbound","#priceHandling","#priceOutbound","#priceVariable","#priceFixed","#priceTargetMargin","#priceOffer"].forEach(sel=>$(sel).addEventListener("input",calculatePrice));

  // Table filtering
  $("#stockSearch").addEventListener("input",e=>{
    const term=e.target.value.toLowerCase();
    $$("#stockTable tr").forEach(row=>row.style.display=row.dataset.search.includes(term)?"":"none");
  });
  $("#priceSearch").addEventListener("input",e=>{
    const term=e.target.value.toLowerCase();
    $$("#pricingTable tr").forEach(row=>row.style.display=row.dataset.search.includes(term)?"":"none");
  });
  $("#customerSearch").addEventListener("input",e=>renderCustomers(e.target.value));

  // Decisions: mark analysed / reopen; state is in-memory only.
  $("#decisionList").addEventListener("click",e=>{
    const button=e.target.closest("[data-decision]");
    if(!button)return;
    const item=decisionData.find(d=>d.id===Number(button.dataset.decision));
    if(!item)return;
    item.status=item.status==="open"?"done":"open";
    renderDecisions();renderDecisionTeaser();
    showToast(item.status==="done"?"Oznaczono temat jako przeanalizowany.":"Przywrócono temat do otwartych.");
  });
  $$(".filter-tab").forEach(btn=>btn.addEventListener("click",()=>{
    activeDecisionFilter=btn.dataset.filter;
    $$(".filter-tab").forEach(b=>b.classList.toggle("active",b===btn));
    renderDecisions();
  }));

  // CSV shortcuts
  $("#financeCsv").addEventListener("click",exportFinance);
  $("#routeCsv").addEventListener("click",exportRoutes);

  // Period selector updates the overview KPIs. It uses demo aggregates only.
  $("#periodSelect").addEventListener("change",e=>{
    const data={
      month:{volume:"10 500",revenue:"7,12",contribution:"752,5",operating:"332,5"},
      quarter:{volume:"30 800",revenue:"20,77",contribution:"2 180",operating:"784"},
      year:{volume:"112 300",revenue:"78,60",contribution:"7 420",operating:"1 980"}
    }[e.target.value];
    $("#kpiVolume").innerHTML=`${data.volume} <small>t</small>`;
    $("#kpiRevenue").innerHTML=`${data.revenue} <small>mln zł</small>`;
    $("#kpiContribution").innerHTML=`${data.contribution} <small>tys. zł</small>`;
    $("#kpiOperating").innerHTML=`${data.operating} <small>tys. zł</small>`;
    showToast("Zmieniono zakres danych demonstracyjnych.");
  });

  // Initial render
  renderOverviewTables();
  renderOverviewAlerts();
  renderDecisionTeaser();
  renderPnl();
  renderStock();
  renderPricing();
  renderRoutes();
  renderCustomers();
  renderDecisions();
  calculateForecast();
  calculatePrice();
  requestAnimationFrame(drawCharts);
  let resizeTimer;
  window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(drawCharts,120)});
})();
