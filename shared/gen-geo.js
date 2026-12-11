/* 地理の問題づくり（全分野で共通）：知識／図・資料の読み取り／統計判定／見分け
   data.js の KNOW / CL / PY / PAIRS / MAPQ / SYM / STAT から自動で作る */
const T={
 know:{name:'知識の確認',desc:'用語・地名・仕組みを選ぶ',ic:'知'},
 read:{name:'図・資料の読み取り',desc:'雨温図・人口ピラミッド・等高線・地図記号',ic:'図'},
 stat:{name:'統計判定',desc:'国別の統計の表から国を選ぶ',ic:'統'},
 diff:{name:'見分け',desc:'まぎらわしい組を区別する',ic:'辨'}};
const Q=[],RED='#c2453a',info=(n,d)=>`<b>${n}</b>の特徴：${d}。`,fm=o=>Object.fromEntries(o);
const sv=(w,h,l,b)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}">${b}</svg>`;
const clSvg=(T,P)=>{const w=320,h=180,l=26,t=8,b=20,pw=w-l-6,ph=h-t-b,bw=pw/12,tm=Math.min(-10,Math.floor(Math.min(...T)/10)*10),yT=v=>t+ph*(1-(v-tm)/(40-tm)),pm=Math.max(500,Math.ceil(Math.max(...P)/100)*100),yP=v=>t+ph*(1-v/pm);let s='';
 P.forEach((p,i)=>s+=`<rect x="${l+i*bw+2}" y="${yP(p)}" width="${bw-4}" height="${t+ph-yP(p)}" fill="var(--acc)" opacity=".6"/>`);
 s+=`<line x1="${l}" x2="${w-6}" y1="${yT(0)}" y2="${yT(0)}" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/><text x="2" y="${yT(0)+3}" font-size="9" fill="currentColor">0℃</text><polyline fill="none" stroke="${RED}" stroke-width="2.2" points="${T.map((v,i)=>`${l+i*bw+bw/2},${yT(v)}`).join(' ')}"/>`;
 for(let i=0;i<12;i++)s+=`<text x="${l+i*bw+bw/2}" y="${h-6}" font-size="9" text-anchor="middle" fill="currentColor">${i+1}</text>`;
 return sv(w,h,'雨温図',s)+`<div class="sub">赤線：気温（月平均）／青棒：降水量（図の上端は${pm}mm）　年平均気温 ${Math.round(T.reduce((a,c)=>a+c,0)/12*10)/10}℃・年降水量 ${P.reduce((a,c)=>a+c,0)}mm</div>`};
const pySvg=Y=>{const w=320,rh=17;let s=`<text x="8" y="14" font-size="10" fill="currentColor">男</text><text x="${w-18}" y="14" font-size="10" fill="currentColor">女</text><text x="${w/2}" y="14" font-size="10" text-anchor="middle" fill="currentColor">高齢↑　若年↓</text>`;
 Y.forEach((v,i)=>{const y=20+(Y.length-1-i)*rh,x=v*8;s+=`<rect x="${w/2-x}" y="${y}" width="${x}" height="${rh-3}" fill="var(--acc)" opacity=".7"/><rect x="${w/2}" y="${y}" width="${x}" height="${rh-3}" fill="${RED}" opacity=".7"/>`});
 return sv(w,Y.length*rh+26,'人口ピラミッド',s)};
const LM={
fj:`<rect x="0" y="0" width="30" height="180" fill="var(--acc)" opacity=".35"/><text x="7" y="95" font-size="11" fill="currentColor">海</text><g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="30" y="68" width="236" height="44" rx="6"/><rect x="30" y="58" width="246" height="64" rx="8"/><rect x="30" y="46" width="258" height="88" rx="10"/></g><rect x="30" y="82" width="222" height="16" rx="5" fill="var(--acc)" opacity=".6"/>`,
at:`<ellipse cx="160" cy="90" rx="85" ry="48" fill="var(--acc)" opacity=".25"/><ellipse cx="160" cy="90" rx="85" ry="48" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="30 8" opacity=".85"/><text x="160" y="95" font-size="12" text-anchor="middle" fill="currentColor">？</text>`,
mr:`<path d="M0 80 C50 10 100 150 160 85 S260 20 320 85" fill="none" stroke="var(--acc)" stroke-width="6" opacity=".8"/><path d="M235 150 C200 135 200 112 235 100 C222 118 222 135 235 150Z" fill="var(--acc)" opacity=".7"/><text x="245" y="130" font-size="13" font-weight="700" fill="currentColor">A</text>`,
ka:[[70,60],[130,110],[190,55],[240,120],[110,40],[210,100],[60,125],[270,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/>`).join(''),
pv:[0,1,2].flatMap(i=>[0,1].map(j=>`<rect x="${30+i*95}" y="${15+j*80}" width="80" height="70" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="${70+i*95}" cy="${50+j*80}" r="34" fill="var(--acc)" opacity=".45" stroke="currentColor"/>`)).join(''),
dl:`<rect x="0" y="160" width="320" height="20" fill="var(--acc)" opacity=".3"/><text x="290" y="174" font-size="10" fill="currentColor">海</text><path d="M130 60 Q40 105 60 160 M190 60 Q280 105 260 160" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><g fill="none" stroke="var(--acc)" stroke-width="4"><path d="M160 8L160 70M160 70L75 158M160 70L118 164M160 70L160 168M160 70L202 164M160 70L245 158"/></g>`};
const ell=(cx,cy,r)=>r.map(([rx,ry,v])=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="${cx}" y="${cy-ry-2}" font-size="9" text-anchor="middle" fill="currentColor">${v}m</text>`).join('');
const pt=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${RED}"/><text x="${x+5}" y="${y+14}" font-size="12" font-weight="700" fill="currentColor">${l}</text>`;
const lb=(x,y,t)=>`<text x="${x}" y="${y}" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">${t}</text>`;
const rv=d=>{let s='';const v=d>0?[130,120,110,100]:[100,110,120,130];[100,150,200,250].forEach((x,i)=>{s+=`<path d="M${x+14*d} 22 Q${x-30*d} 92 ${x+14*d} 162" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="${x+14*d}" y="14" font-size="9" text-anchor="middle" fill="currentColor">${v[i]}m</text>`});return s+`<path d="M12 92L308 92" fill="none" stroke="var(--acc)" stroke-width="3.5"/>`+lb(10,112,'A')+lb(306,112,'B')};
const H3=[[110,70,20],[80,50,30],[50,30,40]];
Object.assign(LM,{p1:ell(160,92,H3),p5:ell(160,92,H3)+pt(65,92,'X')+pt(95,92,'Y'),p2:rv(1),p3:rv(-1),p8:ell(90,92,[[60,50,100],[42,36,110],[24,20,120]])+ell(230,92,[[64,54,100],[48,40,110],[32,26,120],[16,12,130]])+lb(90,172,'A山')+lb(230,172,'B山')});
const ln=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="5 3"/>`;
Object.assign(LM,{x1:ell(160,92,H3)+ln(45,92,275,92)+lb(45,112,'X')+lb(275,112,'Y'),x2:LM.p8+ln(20,92,300,92)+lb(14,112,'P')+lb(306,112,'Q'),x3:[1,2,3,4].map(k=>[92-14*k,92+14*k].map(y=>`<path d="M20 ${y}L300 ${y}" fill="none" stroke="currentColor" stroke-width="1.3"/>`).join('')+`<text x="262" y="${92-14*k-3}" font-size="9" fill="currentColor">${100+10*k}m</text>`).join('')+`<path d="M20 92L300 92" fill="none" stroke="var(--acc)" stroke-width="3.5"/>`+ln(160,20,160,164)+lb(160,14,'X')+lb(160,176,'Y')});
const mapSvg=m=>{const w=320,h=180,tx=(x,y,t,a)=>`<text x="${x}" y="${y}" font-size="${a||9}" ${a?'font-weight="700" ':''}fill="currentColor">${t}</text>`;let s='';
 if(m==='h'){[[60,280,70,100],[75,230,52,200],[90,180,34,300],[105,130,16,400]].forEach(([a,b,ry,v])=>{const cx=(a+b)/2;s+=`<ellipse cx="${cx}" cy="95" rx="${(b-a)/2}" ry="${ry}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${cx}" y="${93-ry}" font-size="9" text-anchor="middle" fill="currentColor">${v}m</text>`});
  s+=`<line x1="67" y1="95" x2="255" y2="95" stroke="${RED}" stroke-dasharray="4 3"/><circle cx="67" cy="95" r="3.5" fill="${RED}"/>${tx(58,112,'A',12)}<circle cx="255" cy="95" r="3.5" fill="${RED}"/>${tx(259,112,'B',12)}`}
 else if(m==='v'||m==='r'){const c=m==='v'?-40:40;[[140,100],[90,200],[40,300]].forEach(([y,v])=>{s+=`<path d="M30 ${y} Q175 ${y+c} 320 ${y}" fill="none" stroke="currentColor" stroke-width="1.5"/>${tx(2,y+3,v+'m')}`});
  s+=`<circle cx="175" cy="${90+c/2}" r="3.5" fill="${RED}"/>${tx(183,90+c/2+14,'P',12)}`}
 else s+=(LM[m]||'');
 return sv(w,h,'等高線の模式図',s)};
const symSvg=g=>sv(320,80,'地図記号',`<text x="160" y="62" font-size="56" text-anchor="middle" fill="currentColor">${g}</text>`);
const tbl=(R,H)=>`<table class="mx"><thead><tr><th></th>${H.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${R.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const op=s=>s[0]==='@'?`<svg viewBox="0 0 120 50" style="width:100px;height:42px"><path d="${s.slice(1)}" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`:s;
/* 知識 */
if(typeof KNOW!=='undefined')KNOW.forEach((r,i)=>Q.push({id:'k'+i,t:'know',f:r[4]||'*',p:r[0],a:r[1][0],d:r[1].slice(1),x:fm(r[1].slice(1).map((w,j)=>[w,r[3][j]])),why:r[2]}));
/* 雨温図・人口ピラミッド */
const kinds=(L,pre,id,p,fig,txt)=>L.forEach((c,i)=>{const o=pre.map(j=>L[(i+j)%L.length]).slice(1);Q.push({id:id+i,t:'read',f:'*',p,pf:fig(c),a:c[0],d:o.map(x=>x[0]),x:fm(o.map(x=>[x[0],info(x[0],x[txt])])),why:info(c[0],c[txt])})});
if(typeof CL!=='undefined')kinds(CL,[0,2,3,5],'c',typeof CLQ!=='undefined'?CLQ:'この雨温図が表す気候区分は？',c=>clSvg(c[1],c[2]),3);
if(typeof PY!=='undefined')kinds(PY,[0,1,2,3],'y','この人口ピラミッドの型は？',c=>pySvg(c[1]),2);
/* 等高線・断面図・地図記号 */
if(typeof MAPQ!=='undefined')MAPQ.forEach((r,i)=>Q.push({id:'m'+i,t:'read',f:'*',p:r[0],pf:mapSvg(r[1]),a:op(r[2]),d:r[3].map(op),x:fm(r[3].map((w,j)=>[op(w),r[4][j]])),why:r[5]}));
if(typeof SYM!=='undefined')SYM.forEach((y,i)=>{const o=[1,2,3].map(j=>SYM[(i+j)%SYM.length]);Q.push({id:'g'+i,t:'read',f:'*',p:'この地形図の記号が表すものは何か。',pf:symSvg(y[0]),a:y[1],d:o.map(x=>x[1]),x:fm(o.map(x=>[x[1],`<b>${x[1]}</b>の地図記号は「${x[0]}」です。`])),why:`「${y[0]}」は<b>${y[1]}</b>の地図記号です。`})});
/* 見分け（組の2つから選ぶ） */
if(typeof PAIRS!=='undefined')PAIRS.forEach((pr,pi)=>{const[a,b,sa,sb,f]=pr,n=[a,b],s=[sa,sb];f.forEach(([t,w],fi)=>Q.push({id:'d'+pi+'_'+fi,t:'diff',f:'*',p:`「${t}」にあてはまるのは？`,a:n[w],d:[n[1-w]],x:{[n[1-w]]:info(n[1-w],s[1-w])},why:info(a,sa)+'<br>'+info(b,sb)}))});
/* 統計判定：表のA〜Dから国を選ぶ */
if(typeof STAT!=='undefined')STAT.forEach(([H,C,jobs,pre],si)=>jobs.forEach(([t,p],ji)=>{const L='ABCD',c=p.map(i=>C[i]);Q.push({id:'s'+si+'_'+ji,t:'stat',f:'*',fixed:1,o:c.map((_,i)=>L[i]),p:`${pre}<b>${C[t][0]}</b>にあたるものはどれ？`,pf:tbl(c.map((r,i)=>[L[i],...r[1]]),H),a:L[c.findIndex(r=>r[0]===C[t][0])],d:[],x:fm(c.map((r,i)=>[L[i],`<b>${L[i]}</b>は<b>${r[0]}</b>。${r[2]}。`])),why:`<b>${C[t][0]}</b>は、${C[t][2]}。`})}));
/* 用語・特徴の一覧 */
const tl=()=>[...(typeof PAIRS!=='undefined'?PAIRS.flatMap(p=>[[p[0],p[2]],[p[1],p[3]]]):[]),...(typeof CL!=='undefined'?CL.map(c=>[c[0],c[3]]):[]),...(typeof PY!=='undefined'?PY.map(c=>[c[0],c[2]]):[]),...(typeof KNOW!=='undefined'?KNOW.map(k=>[k[1][0],k[2]]):[])].map(([n,d])=>({t:n+d,h:`<div class="wh"><b>${n}</b></div><div class="wm"><span>${d}</span></div>`}));
