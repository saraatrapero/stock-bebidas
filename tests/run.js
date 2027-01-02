/* Pruebas automáticas: sintaxis, ESLint (errores reales) y la app en un navegador simulado (jsdom).
   Uso: npm install && npm test */
const fs=require('fs'),path=require('path'),cp=require('child_process'),http=require('http');
const {JSDOM}=require('jsdom');const {indexedDB}=require('fake-indexeddb');
const root=path.join(__dirname,'..');let fail=0;
const ok=(c,m)=>{console.log((c?'  ok  ':' FALLA ')+m);if(!c)fail++};
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=[...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).pop();
fs.writeFileSync(path.join(__dirname,'app.extract.js'),app);
console.log('1) Sintaxis');
for(const f of ['tests/app.extract.js','sw.js']){try{cp.execFileSync(process.execPath,['--check',path.join(root,f)],{stdio:'pipe'});ok(true,f)}catch(e){ok(false,f+' '+String(e.stderr||e).slice(0,300))}}
console.log('2) ESLint (variables sin definir, duplicados…)');
try{cp.execFileSync(path.join(root,'node_modules','.bin','eslint'),['-c',path.join(__dirname,'eslint.config.js'),path.join(__dirname,'app.extract.js')],{stdio:'pipe'});ok(true,'sin errores')}catch(e){ok(false,String(e.stdout||e).slice(0,1500))}
console.log('3) App en navegador simulado');
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'')||'index.html');fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;r.end()}else r.end(d)})}).listen(0,async()=>{
  const port=srv.address().port;
  const dom=new JSDOM(html.replace(/<script[\s\S]*?<\/script>/g,''),{url:`http://localhost:${port}/`,runScripts:'outside-only',pretendToBeVisual:true,beforeParse(w){w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open')};w.matchMedia=()=>({matches:false,addListener(){},addEventListener(){}});w.HTMLCanvasElement.prototype.getContext=()=>({});w.indexedDB=indexedDB}});
  const w=dom.window;w.eval(fs.readFileSync(path.join(root,'lib/xlsx.core.min.js'),'utf8'));
  const T=`;(async()=>{const d=document,R={};
   const P=[];for(let i=0;i<1824;i++)P.push({ean:i%3?('100'+i+' X'):String(8410000000000+i),ref:'100'+i,name:'Ginebra Test '+i,format:'70 cl',codes:[],cost:5,price:12,img:i%2?'':'https://x/y.png'});
   db.products=P;renderProds();
   R.filas=d.querySelectorAll('#plList li').length;R.mas=!!d.querySelector('#plMore');
   d.querySelector('#plFil [data-f=noean]').click();R.sinEan=d.querySelector('#plCount').textContent;
   d.querySelector('#plFil [data-f=all]').click();d.querySelector('#plMore').click();R.tras=d.querySelectorAll('#plList li').length;
   d.querySelector('#plEan').click();R.dlg=d.querySelector('#dlg').hasAttribute('open');d.querySelector('#dlg').close();
   const q0={name:'Beefeater London Dry Gin',format:'70 cl'};R.sim=simScore(q0,{name:'Ginebra Beefeater 70 cl.',format:'70 cl'})>simScore(q0,{name:'Ginebra Tanqueray 70 cl.',format:'70 cl'});
   R.bz=!!bScore({name:'Ginebra Beefeater 70 cl.',format:'70 cl'},{product_name:'London Dry Gin',brands:'Beefeater',quantity:'70 cl'}).strong&&bScore({name:'Cerveza E.G 0,0 33 cl',format:'33 cl'},{product_name:'Estrella Galicia',brands:'Estrella Galicia',quantity:'33 cl'})===null;
   const t=today();db.movements=[];const mv=(e,q,dt)=>db.movements.push({id:uid(),ts:dt+'T12:00:00Z',date:dt,type:'venta',ean:e,qty:q});
   mv(P[0].ean,100,addDay(t,-10));mv(P[3].ean,30,addDay(t,-5));mv(P[6].ean,2,addDay(t,-200));
   const ab=abcRows();R.abc=ab.R[0].cl+'/'+ab.R[1].cl+'/'+ab.R[2].cl+' dormido:'+ab.R.filter(r=>r.dorm).length;
   save();await new Promise(r=>setTimeout(r,50));await snapNow(true);await new Promise(r=>setTimeout(r,50));
   const all=await idbAll();R.snap=all.length+' '+all[0].k+' '+all[0].np;
   for(let i=1;i<=9;i++)await idbPut({k:'d-2020-01-0'+i,ts:'x',json:'{}',np:0,nm:0,ni:0});snapAt=0;await snapNow(true);
   R.podado=(await idbAll()).filter(x=>/^d-/.test(x.k)).length;
   const os=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('Quota')};saveLocal();Storage.prototype.setItem=os;await new Promise(r=>setTimeout(r,60));const lt=await idbGet('latest');R.over=!!lt&&lt.json.length>1000&&overflow===1;
   saveLocal();await new Promise(r=>setTimeout(r,60));R.limpia=overflow===0&&!(await idbGet('latest'));
   lookCache['5449000000996']={name:'Test',format:'',img:'https://x/img.jpg',src:'off'};const pt=db.products.find(p=>!p.img&&!p.off);pt.codes=[...(pt.codes||[]),'5449000000996'];prefs.mode='qty';handleRead(pt,false,'5449000000996');await new Promise(r=>setTimeout(r,80));R.img=pt.img==='https://x/img.jpg';padClose();
   lookCache['5449000000997']={name:'Otro',format:'',img:'https://x/u.jpg',src:'off'};handleRead({ean:'5449000000997',name:'Código nuevo',nu:1},false);await new Promise(r=>setTimeout(r,80));R.imgNu=cInfo('5449000000997').img==='https://x/u.jpg';padClose();prefs.mode='one';
   shrinkImg=async()=>'data:image/jpeg;base64,AAA';const pf=db.products.find(p=>!p.img&&!p.off);await takePhoto({},pf.ean);R.foto=pf.img==='data:image/jpeg;base64,AAA';
   await takePhoto({},'9999999999999');R.fotoNu=cInfo('9999999999999').img==='data:image/jpeg;base64,AAA';const pm=db.products.find(p=>!p.img&&!p.off);mergeCode('9999999999999',pm);R.fotoMerge=pm.img==='data:image/jpeg;base64,AAA'&&!codeInfo['9999999999999'];
   {const sv=db;db={products:[{ean:'100960 VHR',name:'Lilou (app)',codes:['8410000000016'],ed:{'8410000000016':'Lilou Gin 70 cl'},boxCode:'18410000000013',pack:6,palCode:'8410000000993',pallet:600},{ean:'8410000000023',ref:'101087 AA',name:'Dos',codes:[]},{ean:'1010',name:'Polo',codes:[]},{ean:'8410000000030',name:'Sin ref',codes:[]}],movements:[],inventories:[{id:'i1',name:'C',date:today(),start:nowIso(),counts:{'100960 VHR':130,'8410000000023':5,'8410000000030':2,'8499999999999':1},log:[],closed:nowIso()}],contacts:{},activeInv:null};
    const ws=XLSX.utils.aoa_to_sheet([['LISTADO'],[],['Cod.','Artículo','Stock Actual'],['100960     VHR','Ginebra  Lilou NY',133],['101087      AA','Dos NCS',5],['1010','Polo Urban',-140]]),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'L');const bf=XLSX.write(wb,{bookType:'xlsx',type:'array'});
    const L=await ncsRead({name:'n.xlsx',arrayBuffer:async()=>bf}),iv=db.inventories[0],c=ncsBuild(iv,L,'count','total'),df=ncsBuild(iv,L,'diff','dif'),al=ncsBuild(iv,L,'all','total'),so=ncsBuild(null,null,'count','total'),sl=ncsBuild(iv,null,'count','total');
    const S=JSON.stringify;R.ncs=[S(c.rows)===S([{'Cod.':'100960     VHR','Artículo':'Ginebra  Lilou NY','Stock Actual':130,'Código EAN':'8410000000016','Descripción EAN':'Lilou Gin 70 cl','EAN caja':'18410000000013','Uds caja':6,'EAN palé':'8410000000993','Uds palé':600},{'Cod.':'101087      AA','Artículo':'Dos NCS','Stock Actual':5,'Código EAN':'8410000000023','Descripción EAN':'','EAN caja':'','Uds caja':'','EAN palé':'','Uds palé':''}]),
      df.rows.length===1&&df.rows[0]['Diferencia']===-3,al.rows.length===3&&al.rows[2]['Stock Actual']===-140,c.out.length===2,c.neg.length===1&&c.dif.length===1,so.rows.length===3&&!('Stock Actual' in so.rows[0]),sl.rows[1]['Cod.']==='101087      AA',ncsWb(c).SheetNames.join()==='Listado,Diferencias,Fuera de NCS,Negativos en NCS'].map(x=>x?1:0).join('');
    $('#exNcs').onclick();R.ncsDlg=$('#ncSt').textContent;$('#dlg').close();
    lookCache['8410000000030']={name:'Marca X',format:'Lata 33 cl',img:'https://x/z.jpg'};const px=db.products[3];await readImg(px,'8410000000030');R.ed=px.ed['8410000000030']==='Marca X Lata 33 cl'&&px.name==='Sin ref';
    const sent=[],col=n=>({doc:id=>({n,id,collection:col})});const o={root,base,me,role,fs};root={collection:col};fs={batch:()=>({set:r=>sent.push(r.n+':'+r.id),update:r=>sent.push(r.n+':'+r.id),delete:r=>sent.push('del '+r.n),commit:async()=>{}})};base={products:{},movements:{},inventories:{},logLen:{},config:JSON.stringify(db.config||{}),contacts:'{}'};me={p:['x']};role='contador';
    for(const p of db.products)base.products[docId(p.ean)]='{}';db.inventories[0].counts['1010']=7;db.products.push({ean:'777',name:'Nuevo'});pushSync();R.sync=sent.includes('inventarios:i1')&&sent.filter(x=>/^productos/.test(x)).join()==='productos:'+docId('777');
    sent.length=0;role='admin';pushSync();R.syncAd=sent.filter(x=>/^productos/.test(x)).length===4;({root,base,me,role,fs}=o);db=sv}
   {const sv=db,pm=prefs.mode;prefs.mode='one';const A={ean:'100 X',name:'Agua 50 cl',codes:['8410000000016'],boxCode:'18410000000013',pack:24,palCode:'8410000000993',pallet:1440},B={ean:'200 X',name:'Ron',codes:['8410000000023'],pack:1};
    db={products:[A,B],movements:[],inventories:[{id:'z',name:'Z',date:today(),start:nowIso(),counts:{},log:[],closed:null}],contacts:{},activeInv:'z',config:{}};const C=db.inventories[0].counts,n=()=>C['100 X']||0,rd=c=>{lastCode='';const a=n();onCode(c,true);return n()-a};
    R.niv=[rd('8410000000016'),rd('18410000000013'),rd('8410000000993')].join();
    R.gs=[rd('0218410000000013'+'15270630'+'3760'),rd('011841000000001310L55'),rd('(01)08410000000016')].join();
    const k0=Object.keys(C).length;rd('00'+'38410000000000001'+gchk('38410000000000001'));R.sscc=Object.keys(C).length===k0&&/SSCC/.test($('#toast').textContent);
    onCode('18410000000020',true);onCode('18410000000020',true);onCode('18410000000020',true);R.sinAsig=C['18410000000020'];
    lookCache['8410000000023']=null;await suggestAssign('18410000000020');R.sg=$('#sgLv').value+'|'+$('#sgL .srow').textContent.includes('Ron');$('#sgL .srow').click();$('#pkN').value='6';$('#pkN').oninput();R.pkH=$('#pkH').textContent;$('#dlgForm').onsubmit({preventDefault(){},submitter:{value:'ok'}});
    R.asig=B.boxCode==='18410000000020'&&B.pack===6&&C['200 X']===18&&!('18410000000020' in C)&&db.inventories[0].log.filter(l=>l.ean==='200 X').reduce((x,l)=>x+l.d,0)===18;
    delete B.pack;onCode('18410000000020',true);R.need=!$('#pad').hidden&&$('#padVal').textContent==='?';padOk();R.need=R.need&&C['200 X']===18;padStr='12';padOk();R.need=R.need&&C['200 X']===30&&$('#pad').hidden;
    prefs.mode='qty';onCode('8410000000993',true);R.padPal=$('#padVal').textContent;padClose();prefs.mode=pm;
    /* jsdom no da form.campo como los navegadores */for(const k of ['name','ean','ref','img','img2','img3','desc','format','unit','cat','sub','loc','min','max','brand','sup','lead','moq','pallet','abv','life','ret','act','pack','boxCode','palCode','codes','cost','price','vat','iq','inote','icad','icq'])Object.defineProperty(HTMLFormElement.prototype,k,{configurable:true,get(){return this.querySelector('[name="'+k+'"]')}});
    const rl=role;role='admin';editProduct(A);const f=$('#dlgForm');R.ficha=f.palCode.value==='8410000000993'&&f.pallet.value==='1440';f.palCode.value='18410000000013';const sub=()=>f.onsubmit({preventDefault(){},submitter:{value:'ok'}});sub();const t1=/repetido/.test($('#toast').textContent)&&$('#dlg').open;f.palCode.value='8410000000986';sub();R.ficha=R.ficha&&t1&&byCode('8410000000986')?.pallet===1440;role=rl;
    {const rl=role;role='admin';db.products.push({ean:'300 VHR',name:'Interno'});const P=()=>db.products.find(x=>x.ean==='300 VHR'),f=$('#dlgForm'),go=o=>{editProduct(P());const v=[f.ean.value,f.ref.value,f.codes.value].join('|');for(const k in o)f[k].value=o[k];f.onsubmit({preventDefault(){},submitter:{value:'ok'}});return v};
      const v1=go({ean:'8410000000047'}),v2=go({codes:'8410000000054'}),v3=go({ean:'8410000000061'}),p3=JSON.stringify(P()?.codes),v4=go({ean:''});R.interno=v1==='|300 VHR|'&&v2==='8410000000047|300 VHR|'&&v3==='8410000000047|300 VHR|8410000000054'&&p3==='["8410000000061","8410000000054"]'&&v4==='8410000000061|300 VHR|8410000000054'&&JSON.stringify(P().codes)==='["8410000000054"]'&&ncsRef(P())==='300 VHR'&&!P().ref;role=rl}
    {const of=offLookup,wl=webLookup,wi=webImg,cf=db.config;db.config={tavKey:'tvly-x'};let w=0;offLookup=async()=>null;webLookup=async()=>w++?{name:'Ron Ejemplo 70 cl',format:'Botella 70 cl',src:'web',links:[]}:undefined;webImg=async()=>'https://x/ron.png';const wt=()=>new Promise(r=>setTimeout(r,40)),row=()=>[...document.querySelectorAll('#countBody tr')].find(x=>x.dataset.e==='8411111111112');
      onCode('8411111111112',true);await wt();const f1=row().textContent.includes('Código nuevo');onCode('8411111111112',true);await wt();R.ident=f1&&C['8411111111112']===2&&row().querySelector('.pn').textContent==='Ron Ejemplo 70 cl'&&row().querySelector('img').src==='https://x/ron.png'&&JSON.parse(localStorage.getItem('stockbeb_codes'))['8411111111112'].name==='Ron Ejemplo 70 cl';
      const kn=Object.keys(C).length;onCode('https://marca.test/x',true);onCode('https://id.gs1.org/01/08410000000016/10/L',true);R.qr=Object.keys(C).length===kn&&n()>0;offLookup=of;webLookup=wl;webImg=wi;db.config=cf}
    const rs=bApplyRows([{ref:'200 X',code:'',pal:'8410000000979',up:480,ub:6}]);R.imp=rs.ok===1&&B.palCode==='8410000000979'&&B.pallet===480&&B.pack===6;db=sv}
   return R})()`;
  try{
    const src=app.slice(0,app.lastIndexOf('}'))+'\nwindow.__T=(()=>'+T.slice(1)+')();\n}';
    w.eval(src);const R=await w.__T;
    ok(R.filas===151&&R.mas,'Productos: 150 filas + «Mostrar más» con 1.824 productos ('+R.filas+')');
    ok(R.sinEan==='1216 de 1824','Filtro Sin EAN: '+R.sinEan);
    ok(R.tras===451,'Mostrar más suma 300 filas ('+R.tras+')');
    ok(R.dlg,'Botón EAN e imágenes abre el diálogo');
    ok(R.sim,'Sugerencia por parecido ordena bien');
    ok(R.img,'Al leer un código sin foto, se trae y se guarda la imagen');
    ok(R.imgNu,'Código nuevo: la foto se muestra aunque no esté en el catálogo');
    ok(R.foto&&R.fotoNu&&R.fotoMerge,'Hacer foto a mano: producto, código nuevo y paso al asignarlo');
    ok(R.ncs==='11111111','Archivo NCS: código y nombre intactos, EAN, diferencias, lo no contado no va a 0 ('+R.ncs+')');
    ok(/^2 art/.test(R.ncsDlg),'Diálogo NCS: '+R.ncsDlg);
    ok(R.ed,'La descripción del EAN se guarda aparte, sin cambiar el nombre');
    ok(R.sync,'Quien solo cuenta: se envía lo contado y no la ficha del producto');
    ok(R.syncAd,'El administrador sí envía los cambios de fichas');
    ok(R.niv==='1,24,1440','EAN de botella, caja y palé suman 1, 24 y 1440 ('+R.niv+')');
    ok(R.gs==='1440,24,1','Etiqueta GS1-128: producto y cantidad ('+R.gs+')');
    ok(R.sscc,'El SSCC del palé no se cuenta y avisa');
    ok(R.sinAsig===3&&R.sg==='box|true','Código de caja nuevo: propone el artículo que lleva dentro ('+R.sg+')');
    ok(R.asig,'Al asignarlo como caja de 6, 3 lecturas pasan a 18 uds · '+R.pkH);
    ok(R.need,'Caja sin unidades definidas: las pide y no suma 1');
    ok(R.padPal==='+1 pl','Con cantidad: cuenta palés ('+R.padPal+')');
    ok(R.ficha,'Ficha: EAN del palé, y no deja repetirlo con el de la caja');
    ok(R.interno,'Ficha: poner o cambiar el EAN de la botella no toca el código interno');
    ok(R.ident,'Código nuevo: se busca en la web, sale nombre y foto en la lista y un fallo no impide reintentar');
    ok(R.qr,'QR: se lee el GS1 y se rechaza el que solo es una página web');
    ok(R.imp,'Importar EAN: también caja y palé');
    ok(R.bz,'Coincidencia automática: sí con marca y tamaño; no con 0,0 frente a normal');
    ok(/^A\/B\/C|^A\/A\/|^A\//.test(R.abc)&&/dormido:\d+/.test(R.abc),'Análisis ABC: '+R.abc);
    ok(/^1 d-/.test(R.snap),'Copia interna diaria: '+R.snap);
    ok(R.over,'Espacio lleno: se guarda la copia de emergencia');
    ok(R.limpia,'Al volver a haber espacio, se borra la copia de emergencia');
    ok(R.podado===7,'Solo se conservan 7 copias ('+R.podado+')');
  }catch(e){ok(false,'Error en la prueba: '+String(e.stack||e).slice(0,600))}
  srv.close();console.log(fail?`\n${fail} comprobaciones fallan`:'\nTodo correcto');process.exit(fail?1:0)});
