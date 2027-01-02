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
   lookCache['5449000000997']={name:'Otro',format:'',img:'https://x/u.jpg',src:'off'};handleRead({ean:'5449000000997',name:'Código nuevo',nu:1},false);await new Promise(r=>setTimeout(r,80));R.imgNu=codeImg['5449000000997']==='https://x/u.jpg';padClose();prefs.mode='one';
   shrinkImg=async()=>'data:image/jpeg;base64,AAA';const pf=db.products.find(p=>!p.img&&!p.off);await takePhoto({},pf.ean);R.foto=pf.img==='data:image/jpeg;base64,AAA';
   await takePhoto({},'9999999999999');R.fotoNu=codeImg['9999999999999']==='data:image/jpeg;base64,AAA';const pm=db.products.find(p=>!p.img&&!p.off);mergeCode('9999999999999',pm);R.fotoMerge=pm.img==='data:image/jpeg;base64,AAA'&&!codeImg['9999999999999'];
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
    ok(R.bz,'Coincidencia automática: sí con marca y tamaño; no con 0,0 frente a normal');
    ok(/^A\/B\/C|^A\/A\/|^A\//.test(R.abc)&&/dormido:\d+/.test(R.abc),'Análisis ABC: '+R.abc);
    ok(/^1 d-/.test(R.snap),'Copia interna diaria: '+R.snap);
    ok(R.over,'Espacio lleno: se guarda la copia de emergencia');
    ok(R.limpia,'Al volver a haber espacio, se borra la copia de emergencia');
    ok(R.podado===7,'Solo se conservan 7 copias ('+R.podado+')');
  }catch(e){ok(false,'Error en la prueba: '+String(e.stack||e).slice(0,600))}
  srv.close();console.log(fail?`\n${fail} comprobaciones fallan`:'\nTodo correcto');process.exit(fail?1:0)});
