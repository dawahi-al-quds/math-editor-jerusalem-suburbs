/* خطّاط برو / Math Writer Pro — ملف مستقل لا يغيّر الميزات المجانية.
   تنبيه: التحقق يجري داخل المتصفح، ولا يوجد هنا أي سر. المفتاحان أدناه «عامّان» للتحقق من التوقيع فقط. */
(function(){
'use strict';
const CONFIG={
  /* الصق هنا المفتاح العام الذي تنشئه أداة إصدار الأكواد، مثل: {x:'...',y:'...'} */
  PROD_KEY:null,
  /* مفتاح الاختبار: أكواده تعمل فقط مع ?test=1 وحتى التاريخ أدناه. اجعله null قبل البيع. */
  TEST_KEY:{x:'deXo9_R2PAxDMHxBOZptcpwPt_vOQPui_iVM2tW30i0',y:'jho-X8YbeK0H3iQp8j2j9ZqilLUbbQux1283hMtgjuI'},
  TEST_UNTIL:'2027-01-31',
  WHATSAPP:'',   /* رقم دولي بلا + ولا أصفار بادئة، مثل 9705XXXXXXXX */
  EMAIL:'',
  FALLBACK_CONTACT:'https://github.com/dawahi-al-quds/math-editor-jerusalem-suburbs/issues'
};
const EN=window.kmLang==='en';
const t=(ar,en)=>EN?en:ar;
const num=v=>EN?String(v):String(v).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const $=id=>document.getElementById(id);
const h=(tag,attrs,...kids)=>{const e=document.createElement(tag);for(const k in attrs||{}){const v=attrs[k];if(k==='on')Object.assign(e,v);else if(k==='class')e.className=v;else if(v!==undefined&&v!==false)e.setAttribute(k,v)}kids.flat().forEach(c=>{if(c!==null&&c!==undefined&&c!==false)e.append(c)});return e};
const button=(label,fn,cls)=>h('button',{type:'button',class:cls,on:{onclick:fn}},label);
const load_=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save_=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const clone=x=>JSON.parse(JSON.stringify(x));

/* ═════════ الترخيص ═════════ */
let lic=null;
const testMode=/[?&]test=1(&|$)/.test(location.search);
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
async function verify(code){
  const p=String(code).replace(/\s+/g,'').split('.');
  if(p.length!==3||p[0]!=='KM1')return{err:'format'};
  if(!window.crypto||!crypto.subtle)return{err:'nocrypto'};
  const keys=[];if(CONFIG.PROD_KEY)keys.push([CONFIG.PROD_KEY,false]);
  if(CONFIG.TEST_KEY&&testMode&&today()<=CONFIG.TEST_UNTIL)keys.push([CONFIG.TEST_KEY,true]);
  if(!keys.length)return{err:'nokey'};
  try{
    for(const[k,test]of keys){
      const key=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:k.x,y:k.y},{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
      if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,unb64(p[2]),new TextEncoder().encode(p[1])))continue;
      const d=JSON.parse(new TextDecoder().decode(unb64(p[1])));
      if(!['t','s'].includes(d.p)||!/^\d{4}-\d{2}-\d{2}$/.test(d.e))return{err:'format'};
      if(today()>d.e)return{err:'expired',exp:d.e};
      return{plan:d.p,exp:d.e,id:d.id,test};
    }
    return{err:'sig'};
  }catch(e){return{err:'format'}}
}
const ERR={format:t('صيغة الكود غير صحيحة. انسخه كاملًا ثم الصقه.','The code is not in the right format. Copy and paste it in full.'),
 sig:t('هذا الكود غير صالح.','This code is not valid.'),
 expired:t('انتهت صلاحية هذا الكود.','This code has expired.'),
 nokey:t('التفعيل غير متاح بعد. تواصل مع البائع.','Activation is not available yet. Contact the seller.'),
 nocrypto:t('متصفحك لا يدعم التحقق. افتح التطبيق برابط https في متصفح حديث.','Your browser cannot verify codes. Open the app over https in a modern browser.'),
 clock:t('تاريخ الجهاز غير صحيح. اضبطه ثم أعد المحاولة.','The device date looks wrong. Fix it and try again.')};
async function refresh(){
  const code=load_('khattat_pro',null);lic=null;if(!code)return;
  const seen=load_('khattat_seen','');
  if(seen&&Date.parse(seen)-Date.parse(today())>2*864e5){lic={err:'clock'};return}
  if(today()>seen)save_('khattat_seen',today());
  lic=await verify(code);
}
const active=()=>!!(lic&&!lic.err);
const PLAN={t:t('المعلم','Teacher'),s:t('المدرسة','School')};
const date=s=>num(s.split('-').reverse().join('/'));

/* ═════════ بنك الأسئلة ═════════
   [السؤال، Question، المعادلة، الإجابة، Answer، معادلة الإجابة] */
const BANK=[
['5',['جمع الكسور','Adding fractions'],[
 ['احسب:','Calculate:','F[ ١ ; ٥ ] + F[ ٢ ; ٥ ] =','','','F[ ٣ ; ٥ ]'],
 ['احسب:','Calculate:','F[ ١ ; ٢ ] + F[ ١ ; ٤ ] =','','','F[ ٣ ; ٤ ]'],
 ['احسب:','Calculate:','F[ ٢ ; ٣ ] − F[ ١ ; ٦ ] =','','','F[ ١ ; ٢ ]'],
 ['قرأ طالب ثلث كتاب يوم السبت وربعه يوم الأحد. ما الكسر الذي قرأه؟','A student read one third of a book on Saturday and one quarter on Sunday. What fraction did he read?','','','','F[ ٧ ; ١٢ ]']]],
['5',['المساحة والمحيط','Area and perimeter'],[
 ['مستطيل طوله ٨ سم وعرضه ٥ سم. جد مساحته.','A rectangle is 8 cm long and 5 cm wide. Find its area.','','٤٠ سم²','40 cm²',''],
 ['مستطيل طوله ٨ سم وعرضه ٥ سم. جد محيطه.','A rectangle is 8 cm long and 5 cm wide. Find its perimeter.','','٢٦ سم','26 cm',''],
 ['مربع محيطه ٣٦ سم. جد مساحته.','A square has a perimeter of 36 cm. Find its area.','','٨١ سم²','81 cm²',''],
 ['مثلث قاعدته ١٠ سم وارتفاعه ٦ سم. جد مساحته.','A triangle has base 10 cm and height 6 cm. Find its area.','','٣٠ سم²','30 cm²','']]],
['6',['النسبة المئوية','Percentages'],[
 ['جد ٢٥٪ من ٨٠.','Find 25% of 80.','','٢٠','20',''],
 ['اكتب الكسر في صورة نسبة مئوية:','Write the fraction as a percentage:','F[ ٣ ; ٥ ]','٦٠٪','60%',''],
 ['ثمن حقيبة ١٢٠ شيكلًا، وعليها خصم ١٠٪. ما ثمنها بعد الخصم؟','A bag costs 120 shekels with a 10% discount. What is the new price?','','١٠٨ شواكل','108 shekels',''],
 ['نجح ١٨ طالبًا من أصل ٢٤. ما النسبة المئوية للناجحين؟','18 out of 24 students passed. What percentage passed?','','٧٥٪','75%','']]],
['6',['النسبة والتناسب','Ratio and proportion'],[
 ['اكتب النسبة ١٢ إلى ١٨ في أبسط صورة.','Write the ratio 12 to 18 in simplest form.','','٢ إلى ٣','2 to 3',''],
 ['جد قيمة س:','Find x:','F[ س ; ٨ ] = F[ ٣ ; ٤ ]','','','س = ٦'],
 ['ثمن ٤ دفاتر ١٠ شواكل. ما ثمن ١٠ دفاتر من النوع نفسه؟','4 notebooks cost 10 shekels. What do 10 such notebooks cost?','','٢٥ شيكلًا','25 shekels','']]],
['7',['الأعداد الصحيحة','Integers'],[
 ['احسب:','Calculate:','( − ٧ ) + ١٢ =','٥','5',''],
 ['احسب:','Calculate:','٤ − ٩ =','','','− ٥'],
 ['احسب:','Calculate:','( − ٦ ) × ( − ٣ ) =','١٨','18',''],
 ['احسب:','Calculate:','( − ٢٠ ) ÷ ٤ =','','','− ٥']]],
['7',['المعادلات الخطية','Linear equations'],[
 ['حل المعادلة:','Solve:','س + ٧ = ١٥','','','س = ٨'],
 ['حل المعادلة:','Solve:','٣ س − ٤ = ١١','','','س = ٥'],
 ['حل المعادلة:','Solve:','٢ ( س + ١ ) = ١٠','','','س = ٤'],
 ['عدد إذا ضُرب في ٥ ثم أُضيف إليه ٢ كان الناتج ٣٧. ما العدد؟','A number is multiplied by 5, then 2 is added, giving 37. What is the number?','','٧','7','']]],
['8',['القوى والجذور','Powers and roots'],[
 ['بسّط:','Simplify:','٢ ^[ ٣ ] × ٢ ^[ ٤ ]','','','٢ ^[ ٧ ] = ١٢٨'],
 ['جد قيمة:','Evaluate:','R[ ١٤٤ ]','١٢','12',''],
 ['جد قيمة:','Evaluate:','R[ ٩ + ١٦ ]','٥','5',''],
 ['بسّط:','Simplify:','F[ ٥ ^[ ٦ ] ; ٥ ^[ ٤ ] ]','','','٥ ^[ ٢ ] = ٢٥']]],
['8',['نظرية فيثاغورس','Pythagorean theorem'],[
 ['مثلث قائم الزاوية ضلعا القائمة فيه ٦ سم و٨ سم. جد طول الوتر.','A right triangle has legs 6 cm and 8 cm. Find the hypotenuse.','','١٠ سم','10 cm',''],
 ['مثلث قائم الزاوية طول وتره ١٣ سم وأحد ضلعي القائمة ٥ سم. جد طول الضلع الآخر.','A right triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.','','١٢ سم','12 cm',''],
 ['هل الأطوال ٨، ١٥، ١٧ تصلح أضلاعًا لمثلث قائم الزاوية؟','Can 8, 15, 17 be the sides of a right triangle?','','نعم','Yes','']]],
['9',['المعادلات التربيعية','Quadratic equations'],[
 ['حل المعادلة:','Solve:','س ^[ ٢ ] − ٩ = ٠','','','س = ± ٣'],
 ['حل المعادلة:','Solve:','س ^[ ٢ ] − ٥ س + ٦ = ٠','','','س = ٢ ، س = ٣'],
 ['جد مميز المعادلة:','Find the discriminant:','س ^[ ٢ ] + ٢ س + ٥ = ٠','','','− ١٦'],
 ['حل المعادلة:','Solve:','س ^[ ٢ ] + ٤ س = ٠','','','س = ٠ ، س = − ٤']]],
['9',['نظام معادلتين خطيتين','Systems of linear equations'],[
 ['حل النظام: س + ص = ١٠، س − ص = ٤','Solve the system: x + y = 10, x − y = 4','','س = ٧، ص = ٣','x = 7, y = 3',''],
 ['حل النظام: ص = ٢س، س + ص = ١٢','Solve the system: y = 2x, x + y = 12','','س = ٤، ص = ٨','x = 4, y = 8',''],
 ['حل النظام: ٢س + ص = ٧، س − ص = ٢','Solve the system: 2x + y = 7, x − y = 2','','س = ٣، ص = ١','x = 3, y = 1','']]]
];
const nodes=src=>{if(!src)return null;const a=parse(src);return EN?window.kmLatin(a):a};
const fromBank=r=>({t:EN?r[1]:r[0],m:nodes(r[2]),a:EN?r[4]:r[3],am:nodes(r[5]),marks:2});

/* ═════════ الورقة ═════════ */
const PKEY='kp-paper-'+(EN?'en':'ar');
const TEMPLATES=[
 [t('اختبار قصير','Quiz'),{title:t('اختبار قصير في الرياضيات','Mathematics Quiz'),time:t('٢٠ دقيقة','20 minutes'),note:t('أجب عن جميع الأسئلة الآتية:','Answer all of the following questions:')}],
 [t('اختبار شهري','Monthly test'),{title:t('الاختبار الشهري في الرياضيات','Monthly Mathematics Test'),time:t('٤٥ دقيقة','45 minutes'),note:t('أجب عن جميع الأسئلة الآتية مبيّنًا خطوات الحل:','Answer all questions and show your work:')}],
 [t('اختبار نهاية الفصل','Term exam'),{title:t('اختبار نهاية الفصل في الرياضيات','End-of-Term Mathematics Exam'),time:t('ساعتان','2 hours'),note:t('اقرأ كل سؤال جيدًا، ثم أجب مبيّنًا خطوات الحل:','Read each question carefully and show your work:')}],
 [t('ورقة عمل','Worksheet'),{title:t('ورقة عمل في الرياضيات','Mathematics Worksheet'),time:'',note:t('تعاون مع زملائك في حل ما يأتي:','Work with your classmates to solve the following:')}]
];
let paper=load_(PKEY,null)||{head:{school:'',grade:'',...TEMPLATES[0][1]},qs:[]};
const persist=()=>{if(!save_(PKEY,paper))alert(t('امتلأت ذاكرة المتصفح، ولم تُحفظ الورقة.','Browser storage is full; the paper was not saved.'))};

function render(ns,size){
  const keep=root,z=$('size').value;root=ns;$('size').value=size||28;
  try{const c=paint(document.createElement('canvas'),false,0);return{src:c.toDataURL('image/png'),w:c.width/3,h:c.height/3}}
  finally{root=keep;$('size').value=z}
}
const image=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res({src,w:i.naturalWidth/3,h:i.naturalHeight/3});i.onerror=rej;i.src=src});
const marksText=m=>m?t('('+num(m)+' علامات)','('+m+' marks)').replace(t('(٢ علامات)','(2 marks)'),t('(علامتان)','(2 marks)')).replace(t('(١ علامات)','(1 marks)'),t('(علامة واحدة)','(1 mark)')):'';
const total=()=>paper.qs.reduce((s,q)=>s+(+q.marks||0),0);
const info=()=>[paper.head.school&&t('المدرسة: ','School: ')+paper.head.school,t('الصف: ','Grade: ')+(paper.head.grade||'........'),paper.head.time&&t('الزمن: ','Time: ')+paper.head.time,total()&&t('العلامة: ','Marks: ')+num(total())].filter(Boolean).join('     ');
const tableRows=tb=>[tb.h,...[1,2,3,4,5].map(i=>tb.h.map((_,j)=>!j?num(i):(tb.d[i+'_'+j]??tb.v[j]??'')))];

/* ───── PDF عبر الطباعة ───── */
async function printPaper(answers){
  if(!paper.qs.length)return alert(t('أضف أسئلة إلى الورقة أولًا.','Add questions to the paper first.'));
  const img=(o,cls)=>h('img',{src:o.src,class:cls,style:'width:'+o.w+'px;max-width:100%'});
  const box=h('div',{id:'kp-print',dir:EN?'ltr':'rtl'},
    h('h1',{},paper.head.title+(answers?t(' — نموذج الإجابة',' — Answer key'):'')),
    h('p',{class:'kp-info'},info()),h('p',{},t('اسم الطالب: ........................................','Student name: ........................................')),
    h('p',{class:'kp-note'},paper.head.note),
    paper.qs.map((q,i)=>h('div',{class:'kp-q'},
      h('p',{},h('b',{},t('السؤال ','Question ')+num(i+1)+': '),q.t+' '+marksText(q.marks)),
      q.m?img(render(q.m)):null,q.u?h('img',{src:q.u,style:'max-width:100%;zoom:.34'}):null,
      q.tb?h('table',{},tableRows(q.tb).map(r=>h('tr',{},r.map(c=>h('td',{},c))))):null,
      answers?h('div',{class:'kp-ans'},h('b',{},t('الإجابة: ','Answer: ')),q.a||'',q.am?img(render(q.am)):null,!q.a&&!q.am?'............':null):(q.tb?null:h('div',{class:'kp-space'})))),
    h('p',{class:'kp-end'},t('انتهت الأسئلة، مع تمنياتي لكم بالتوفيق','End of questions. Good luck!')));
  $('kp-print')?.remove();document.body.append(box);
  await Promise.all([...box.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));
  document.body.classList.add('kp-printing');
  window.print();
}
addEventListener('afterprint',()=>{document.body.classList.remove('kp-printing');$('kp-print')?.remove()});

/* ───── Word ───── */
const esc=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const R=(s,o={})=>'<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>'+(o.b?'<w:b/><w:bCs/>':'')+(o.color?'<w:color w:val="'+o.color+'"/>':'')+'<w:sz w:val="'+(o.sz||26)+'"/><w:szCs w:val="'+(o.sz||26)+'"/>'+(EN?'':'<w:rtl/>')+'</w:rPr><w:t xml:space="preserve">'+esc(s)+'</w:t></w:r>';
const Pp=(x,center)=>'<w:p><w:pPr>'+(EN?'':'<w:bidi/>')+(center?'<w:jc w:val="center"/>':'')+'</w:pPr>'+x+'</w:p>';
async function body(answers){
  const media=[];let x='';
  const drawing=o=>{const n=media.push(o),k=Math.min(1,600/o.w),cx=Math.round(o.w*k*9525),cy=Math.round(o.h*k*9525);
    return'<w:r><w:drawing><wp:inline><wp:extent cx="'+cx+'" cy="'+cy+'"/><wp:docPr id="'+n+'" name="img'+n+'"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+n+'" name="img'+n+'.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rImg'+n+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>'};
  /* معادلة Word قابلة للتعديل، أو صورة إن احتوت رسمًا */
  const math=ns=>{const keep=root;root=ns;try{return window.proExport.editable()?proExport.paragraph():Pp(drawing(render(ns)),true)}finally{root=keep}};
  x+=Pp(R(paper.head.title+(answers?t(' — نموذج الإجابة',' — Answer key'):''),{b:1,sz:34}),true)+Pp(R(info()),true)
    +Pp(R(t('اسم الطالب: ........................................','Student name: ........................................')))+Pp(R(paper.head.note,{b:1}));
  for(const[i,q]of paper.qs.entries()){
    x+=Pp(R(t('السؤال ','Question ')+num(i+1)+': ',{b:1})+R(q.t+' '+marksText(q.marks)));
    if(q.m)x+=math(q.m);
    if(q.u)x+=Pp(drawing(await image(q.u)),true);
    if(q.tb)x+='<w:tbl><w:tblPr>'+(EN?'':'<w:bidiVisual/>')+'<w:tblW w:w="5000" w:type="pct"/><w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(s=>'<w:'+s+' w:val="single" w:sz="4" w:color="888888"/>').join('')+'</w:tblBorders></w:tblPr>'+tableRows(q.tb).map(r=>'<w:tr>'+r.map(c=>'<w:tc><w:tcPr/>'+Pp(R(c),true)+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>'+Pp('');
    if(answers){x+=Pp(R(t('الإجابة: ','Answer: '),{b:1,color:'B3261E'})+R(q.a||(q.am?'':'............'),{color:'B3261E'}));if(q.am)x+=math(q.am)}
    else if(!q.tb)x+=Pp('')+Pp('')+Pp('');
  }
  x+=Pp(R(t('انتهت الأسئلة، مع تمنياتي لكم بالتوفيق','End of questions. Good luck!')),true);
  return{x,media};
}
const NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
const docXml=x=>'<w:document '+NS+'><w:body>'+x+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="1000" w:bottom="1000" w:left="1000" w:header="500" w:footer="500" w:gutter="0"/>'+(EN?'':'<w:bidi/>')+'</w:sectPr></w:body></w:document>';
const RELS='http://schemas.openxmlformats.org/package/2006/relationships',OD='http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
const rels=list=>'<Relationships xmlns="'+RELS+'">'+list.map(([id,type,target])=>'<Relationship Id="'+id+'" Type="'+OD+type+'" Target="'+target+'"/>').join('')+'</Relationships>';
const b64bytes=src=>Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0));
/* ملف ZIP بلا ضغط */
function zip(files){
  const T=new Uint32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
  const crc=b=>{let c=~0;for(const v of b)c=T[(c^v)&255]^(c>>>8);return~c>>>0};
  const le=(...f)=>{const a=[];f.forEach(([v,n])=>{for(let i=0;i<n;i++)a.push((v>>>(8*i))&255)});return new Uint8Array(a)};
  const out=[],dir=[];let off=0;
  for(const[name,data]of files){
    const n=new TextEncoder().encode(name),d=typeof data==='string'?new TextEncoder().encode(data):data,c=crc(d);
    const common=[[20,2],[0x800,2],[0,2],[0,2],[33,2],[c,4],[d.length,4],[d.length,4],[n.length,2],[0,2]];
    out.push(le([0x04034b50,4],...common),n,d);
    dir.push(le([0x02014b50,4],[20,2],...common,[0,2],[0,2],[0,2],[0,4],[off,4]),n);
    off+=30+n.length+d.length;
  }
  const size=dir.reduce((s,a)=>s+a.length,0);
  return new Blob([...out,...dir,le([0x06054b50,4],[0,2],[0,2],[files.length,2],[files.length,2],[size,4],[off,4],[0,2])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
async function docx(answers){
  const{x,media}=await body(answers);
  return zip([
    ['[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
    ['_rels/.rels',rels([['rId1','officeDocument','word/document.xml']])],
    ['word/document.xml',docXml(x)],
    ['word/_rels/document.xml.rels',rels(media.map((_,i)=>['rImg'+(i+1),'image','media/img'+(i+1)+'.png']))],
    ...media.map((m,i)=>['word/media/img'+(i+1)+'.png',b64bytes(m.src)])
  ]);
}
function download(blob,name){const a=h('a',{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function saveDocx(answers){
  if(!paper.qs.length)return alert(t('أضف أسئلة إلى الورقة أولًا.','Add questions to the paper first.'));
  try{download(await docx(answers),(answers?t('نموذج الإجابة','answer-key'):t('ورقة','paper'))+'.docx')}
  catch(e){alert(t('تعذّر إنشاء ملف Word.','Could not create the Word file.'))}
}
const inWord=()=>$('word-insert')&&$('word-insert').style.display!=='none';
async function insertWord(answers){
  if(!paper.qs.length)return alert(t('أضف أسئلة إلى الورقة أولًا.','Add questions to the paper first.'));
  try{
    const{x,media}=await body(answers);
    const part=(n,type,data,bin)=>'<pkg:part pkg:name="'+n+'" pkg:contentType="'+type+'"'+(bin?' pkg:compression="store"':'')+'><pkg:'+(bin?'binaryData':'xmlData')+'>'+data+'</pkg:'+(bin?'binaryData':'xmlData')+'></pkg:part>';
    const rt='application/vnd.openxmlformats-package.relationships+xml';
    const pkg='<pkg:package xmlns:pkg="http://schemas.microsoft.com/office/2006/xmlPackage">'+part('/_rels/.rels',rt,rels([['rId1','officeDocument','word/document.xml']]))
      +part('/word/_rels/document.xml.rels',rt,rels(media.map((_,i)=>['rImg'+(i+1),'image','media/img'+(i+1)+'.png'])))
      +part('/word/document.xml','application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml',docXml(x))
      +media.map((m,i)=>part('/word/media/img'+(i+1)+'.png','image/png',m.src.split(',')[1],true)).join('')+'</pkg:package>';
    await Word.run(async ctx=>{ctx.document.getSelection().insertOoxml(pkg,Word.InsertLocation.replace);await ctx.sync()});
    close();say(t('أُدرجت الورقة في مستند Word.','Paper inserted into the Word document.'));
  }catch(e){alert(t('تعذّر الإدراج في Word.','Could not insert into Word.'))}
}

/* ═════════ مكتبة برو (IndexedDB) ═════════ */
let dbp;
const db=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('khattat-pro',1);r.onupgradeneeded=()=>r.result.createObjectStore('lib',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const tx=async(mode,fn)=>{const d=await db();return new Promise((res,rej)=>{const x=d.transaction('lib',mode),q=fn(x.objectStore('lib'));x.oncomplete=()=>res(q&&q.result);x.onerror=x.onabort=()=>rej(x.error)})};
const validEq=a=>Array.isArray(a)&&a.every(n=>n&&typeof n.t==='string'&&(n.s===undefined||(Array.isArray(n.s)&&n.s.every(validEq))));

/* ═════════ الواجهة ═════════ */
document.head.insertAdjacentHTML('beforeend',`<style>
#kp-open{display:block;width:100%;margin:0 0 10px;min-height:48px;font:700 1.1rem Tajawal,"Segoe UI",sans-serif;background:linear-gradient(#e0c184,#c9a86a)!important;color:#0d2745!important;border:1px solid #9a7c42!important}
#kp-root{position:fixed;inset:0;z-index:100;background:#0d3b66b3;display:flex;align-items:center;justify-content:center;padding:8px;font-family:Tajawal,"Segoe UI",Tahoma,sans-serif}
#kp-root[hidden]{display:none}
#kp-root .kp-card{background:#fff;color:#14243a;border-radius:18px;width:min(760px,100%);max-height:96vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px #0006}
#kp-root header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px;background:#0d3b66;color:#fff;border-bottom:4px solid #c9a86a}
#kp-root header h2{margin:0;font-size:1.3rem}
#kp-root nav{display:flex;gap:6px;overflow-x:auto;padding:8px;background:#eef2f8;flex:none}
#kp-root main{overflow:auto;padding:14px;margin:0;max-width:none!important;width:auto;box-sizing:border-box;overscroll-behavior:contain}
#kp-root button{min-height:42px;padding:2px 14px;font-size:1rem;white-space:nowrap}
#kp-root nav button[aria-selected=true]{background:#0d3b66;color:#fff}
#kp-root .kp-gold{background:#c9a86a;font-weight:700}#kp-root .kp-go{background:#0f766e;color:#fff}
#kp-root label{display:flex;flex-direction:column;gap:3px;font-weight:700;color:#0d3b66;flex:1 1 200px}
#kp-root input,#kp-root select,#kp-root textarea{font:inherit;font-size:16px;padding:8px;border:2px solid #c5d2e3;border-radius:10px;background:#fff;color:#14243a;min-width:0;box-sizing:border-box}
#kp-root .kp-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;align-items:flex-end}
#kp-root .kp-item{border:1px solid #d5dfeb;border-radius:12px;padding:10px;margin:8px 0}#kp-root .kp-item img{max-width:100%;display:block;background:#fff}
#kp-root .kp-prices{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
#kp-root .kp-price{border:2px solid #c9a86a;border-radius:14px;padding:12px;text-align:center}#kp-root .kp-price b{display:block;font-size:1.7rem;color:#0d3b66}
#kp-print{display:none}
@media print{
 body.kp-printing>*:not(#kp-print){display:none!important}
 body.kp-printing{background:#fff!important;color:#000!important}
 body.kp-printing #kp-print{display:block;font-family:Amiri,serif;font-size:13pt;line-height:1.7}
 #kp-print h1{text-align:center;font-size:18pt;margin:0 0 6pt}#kp-print .kp-info{white-space:pre-wrap;text-align:center;border-bottom:2px solid #000;padding-bottom:6pt}
 #kp-print .kp-q{break-inside:avoid;margin:10pt 0}#kp-print img{display:block;margin:4pt 0}#kp-print .kp-space{height:60pt}
 #kp-print .kp-ans{color:#a00}#kp-print table{width:100%;border-collapse:collapse;text-align:center}#kp-print td{border:1px solid #555;padding:3pt}
 #kp-print .kp-end{text-align:center}#kp-print .kp-note{font-weight:700}
}
@page{margin:14mm}
</style>`);
const card=h('div',{class:'kp-card',role:'dialog','aria-modal':'true'}),ov=h('div',{id:'kp-root',class:'no',dir:EN?'ltr':'rtl',lang:EN?'en':'ar'},card);
ov.hidden=true;document.body.append(ov);
['keydown','click','pointerdown'].forEach(ev=>ov.addEventListener(ev,e=>{e.stopPropagation();if(ev==='keydown'&&e.key==='Escape')close();if(ev==='click'&&e.target===ov)close()}));
function close(){ov.hidden=true;document.documentElement.style.overflow=''}
const show=()=>{ov.hidden=false;document.documentElement.style.overflow='hidden'};
const openBtn=h('button',{type:'button',id:'kp-open',class:'no',on:{onclick:()=>panel('about')}},t('★ خطّاط برو','★ Math Writer Pro'));
openBtn.dataset.ar=openBtn.textContent;
document.querySelector('main h1').after(openBtn);

const FEATURES=[t('قوالب اختبارات وأوراق عمل جاهزة للطباعة','Ready-to-print exam and worksheet templates'),t('بنك أسئلة حسب الصف والدرس مع نموذج الإجابة','Question bank by grade and lesson, with answer key'),t('تصدير PDF وملف Word بمعادلات قابلة للتعديل','PDF export and Word files with editable equations'),t('مكتبة معادلات أكبر بمجلدات وبحث ونسخة احتياطية','A larger equation library with folders, search and backup')];
const featureList=()=>h('ul',{},FEATURES.map(f=>h('li',{style:'background:none;padding:2px;margin:2px 0'},f)));
const prices=()=>h('div',{class:'kp-prices'},[[PLAN.t,99],[PLAN.s,499]].map(([n,p])=>h('div',{class:'kp-price'},n,h('b',{},num(p)+t(' شيكل',' ILS')),t('سنويًا','per year'))));
function contact(){
  const msg=t('مرحبًا، أرغب في شراء «خطّاط برو».','Hello, I would like to buy Math Writer Pro.');
  const url=CONFIG.WHATSAPP?'https://wa.me/'+CONFIG.WHATSAPP+'?text='+encodeURIComponent(msg):CONFIG.EMAIL?'mailto:'+CONFIG.EMAIL+'?subject='+encodeURIComponent(msg):CONFIG.FALLBACK_CONTACT;
  window.open(url,'_blank','noopener');
}
function head(title){return h('header',{},h('h2',{},title),button('✕ '+t('إغلاق','Close'),close))}
function upsell(){
  show();card.replaceChildren(head(t('★ هذه ميزة في خطّاط برو','★ This is a Pro feature')),
    h('main',{},featureList(),prices(),h('div',{class:'kp-row'},button(t('تفعيل بكود','Activate with a code'),()=>panel('activate'),'kp-go'),button(t('تواصل للشراء','Contact to buy'),contact,'kp-gold'),button(t('لاحقًا','Later'),close))));
}
const TABS=[['about',t('الميزات والأسعار','Features and prices')],['paper',t('الاختبارات والأوراق','Exams and worksheets')],['bank',t('بنك الأسئلة','Question bank')],['lib',t('مكتبة برو','Pro library')],['activate',t('التفعيل','Activation')]];
let current='about';
async function panel(id){
  await refresh();
  const gated=id==='paper'||id==='bank'||(id==='lib'&&!(lic&&lic.err==='expired'));
  if(gated&&!active())return upsell();
  current=id;show();
  const main=h('main',{});
  card.replaceChildren(head(t('★ خطّاط برو','★ Math Writer Pro')+(active()&&lic.test?t(' (تجريبي)',' (test)'):'')),h('nav',{},TABS.map(([k,n])=>{const b=button(n,()=>panel(k));b.setAttribute('aria-selected',k===id);return b})),main);
  await VIEW[id](main);
}
const field=(label,value,on,tag)=>{const i=h(tag||'input',{});i.value=value;i.oninput=()=>on(i.value);return h('label',{},label,i)};
const select=(label,options,value,on)=>{const s=h('select',{},options.map(([v,n])=>h('option',{value:v},n)));s.value=value;s.onchange=()=>on(s.value);return h('label',{},label,s)};
const eqImg=ns=>{const r=render(ns,24);return h('img',{src:r.src,alt:t('المعادلة','Equation'),style:'width:'+r.w+'px'})};
let pick={g:'5',l:null};

const VIEW={
about(m){
  m.append(active()?h('p',{},t('اشتراكك مفعّل: ','Your subscription is active: ')+PLAN[lic.plan]+t('، حتى ',', until ')+date(lic.exp)):h('p',{},t('الكتابة والرموز والقوالب والنسخ وورقة العمل تبقى مجانية كما هي. وتضيف نسخة برو:','Writing, symbols, templates, copying and the worksheet stay free. Pro adds:')),
    featureList(),prices(),h('div',{class:'kp-row'},button(t('تواصل للشراء','Contact to buy'),contact,'kp-gold'),button(t('تفعيل بكود','Activate with a code'),()=>panel('activate'),'kp-go')));
},
activate(m){
  const code=h('textarea',{rows:4,dir:'ltr',placeholder:'KM1....',spellcheck:'false','aria-label':t('كود الترخيص','License code')}),out=h('p',{'aria-live':'polite'});
  if(lic)out.textContent=lic.err?ERR[lic.err]||'':t('مفعّل: ','Active: ')+PLAN[lic.plan]+t('، ينتهي في ',', expires ')+date(lic.exp);
  m.append(h('label',{},t('أدخل كود الترخيص','Enter your license code'),code),h('div',{class:'kp-row'},
    button(t('تفعيل','Activate'),async()=>{const r=await verify(code.value);if(r.err){out.textContent=ERR[r.err];return}save_('khattat_pro',code.value.replace(/\s+/g,''));save_('khattat_seen',today());await panel('about')},'kp-go'),
    button(t('تواصل للشراء','Contact to buy'),contact,'kp-gold'),
    lic?button(t('إزالة الكود من هذا الجهاز','Remove code from this device'),()=>{if(!confirm(t('هل تريد إزالة الكود؟','Remove the code?')))return;try{localStorage.removeItem('khattat_pro')}catch(e){}panel('activate')}):null),out,
    h('p',{},t('يُحفظ الكود على هذا الجهاز فقط. احتفظ بنسخة منه.','The code is stored only on this device. Keep a copy of it.')));
},
paper(m){
  const list=h('div');
  const draw_=()=>list.replaceChildren(...paper.qs.map((q,i)=>h('div',{class:'kp-item'},
    h('div',{class:'kp-row'},field(t('السؤال ','Question ')+num(i+1),q.t,v=>{q.t=v;persist()},'textarea'),),
    q.m?eqImg(q.m):null,q.u?h('img',{src:q.u,style:'zoom:.34'}):null,q.tb?h('p',{},t('(يتضمن جدولًا)','(includes a table)')):null,q.am?h('div',{},t('معادلة الإجابة:','Answer equation:'),eqImg(q.am)):null,
    h('div',{class:'kp-row'},field(t('الإجابة','Answer'),q.a||'',v=>{q.a=v;persist()}),field(t('العلامة','Marks'),q.marks||'',v=>{q.marks=Math.max(0,parseInt(v.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632))||0);persist()}),
      button('↑',()=>{if(i){[paper.qs[i-1],paper.qs[i]]=[q,paper.qs[i-1]];persist();draw_()}}),button(t('حذف','Delete'),()=>{paper.qs.splice(i,1);persist();draw_()})))),
    paper.qs.length?null:h('p',{},t('الورقة فارغة. أضف أسئلة من البنك أو من ورقة العمل.','The paper is empty. Add questions from the bank or the worksheet.')));
  const hd=paper.head,f=(k,l)=>field(l,hd[k],v=>{hd[k]=v;persist()});
  m.append(h('div',{class:'kp-row'},TEMPLATES.map(([n,v])=>button(n,()=>{Object.assign(hd,v);persist();panel('paper')},hd.title===v.title?'kp-gold':''))),
    h('div',{class:'kp-row'},f('title',t('العنوان','Title')),f('school',t('المدرسة','School')),f('grade',t('الصف','Grade')),f('time',t('الزمن','Time')),f('note',t('التعليمات','Instructions'))),
    h('div',{class:'kp-row'},button(t('إضافة من البنك','Add from bank'),()=>panel('bank'),'kp-go'),
      button(t('استيراد ورقة العمل','Import worksheet'),()=>{if(!items.length)return alert(t('ورقة العمل فارغة.','The worksheet is empty.'));items.forEach(it=>paper.qs.push({t:it.q,u:it.u||'',tb:it.tb?clone(it.tb):null,a:it.a&&!/\.{4}/.test(it.a)?it.a:'',marks:2}));persist();draw_()}),
      button(t('إفراغ الأسئلة','Clear questions'),()=>{if(confirm(t('هل تريد حذف جميع أسئلة هذه الورقة؟','Delete all questions in this paper?'))){paper.qs=[];persist();draw_()}})),
    list,
    h('div',{class:'kp-row'},inWord()?[button(t('إدراج الورقة في Word','Insert paper into Word'),()=>insertWord(false),'kp-go'),button(t('إدراج نموذج الإجابة','Insert answer key'),()=>insertWord(true))]
      :[button(t('PDF / طباعة','PDF / Print'),()=>printPaper(false),'kp-go'),button(t('PDF نموذج الإجابة','Answer key PDF'),()=>printPaper(true)),button(t('ملف Word','Word file'),()=>saveDocx(false),'kp-go'),button(t('Word نموذج الإجابة','Answer key Word'),()=>saveDocx(true))]),
    inWord()?null:h('p',{},t('لحفظ PDF: اختر «حفظ بتنسيق PDF» من نافذة الطباعة.','For PDF: choose “Save as PDF” in the print window.')));
  draw_();
},
bank(m){
  const mine=load_('kp-mybank',[]);
  const groups=[...BANK.map(([g,n,qs])=>({g,l:n[EN?1:0],qs:qs.map(fromBank)}))];
  mine.forEach((q,i)=>{if(q.lang!==(EN?'en':'ar'))return;let x=groups.find(y=>y.g===q.g&&y.l===q.l);if(!x)groups.push(x={g:q.g,l:q.l,qs:[]});x.qs.push({...q.q,mine:i})});
  const grades=[...new Set(groups.map(x=>x.g))].sort((a,b)=>a-b);
  if(!grades.includes(pick.g))pick.g=grades[0];
  const lessons=groups.filter(x=>x.g===pick.g);let cur=lessons.find(x=>x.l===pick.l)||lessons[0];pick.l=cur.l;
  const count=h('p',{'aria-live':'polite'});const upd=()=>count.textContent=t('في الورقة الآن: ','In the paper now: ')+num(paper.qs.length);upd();
  const add=q=>{const c=clone(q);delete c.mine;paper.qs.push(c);persist();upd()};
  m.append(h('div',{class:'kp-row'},select(t('الصف','Grade'),grades.map(g=>[g,num(g)]),pick.g,v=>{pick={g:v,l:null};panel('bank')}),select(t('الدرس','Lesson'),lessons.map(x=>[x.l,x.l]),pick.l,v=>{pick.l=v;panel('bank')})),
    h('div',{class:'kp-row'},button(t('أضف كل أسئلة الدرس','Add the whole lesson'),()=>cur.qs.forEach(add),'kp-go'),button(t('افتح الورقة','Open the paper'),()=>panel('paper'),'kp-gold')),count,
    ...cur.qs.map(q=>h('div',{class:'kp-item'},h('p',{},q.t),q.m?eqImg(q.m):null,h('details',{},h('summary',{},t('الإجابة','Answer')),q.a?h('p',{},q.a):null,q.am?eqImg(q.am):null),
      h('div',{class:'kp-row'},button(t('أضف إلى الورقة','Add to paper'),()=>add(q),'kp-go'),q.mine!==undefined?button(t('حذف من البنك','Delete from bank'),()=>{mine.splice(q.mine,1);save_('kp-mybank',mine);panel('bank')}):null))));
  const n={g:pick.g,l:pick.l,t:'',a:'',eq:false};
  m.append(h('details',{},h('summary',{},t('＋ أضف سؤالًا من إعدادك إلى البنك','＋ Add your own question to the bank')),
    h('div',{class:'kp-row'},field(t('الصف (رقم)','Grade (number)'),n.g,v=>n.g=v),field(t('الدرس','Lesson'),n.l,v=>n.l=v),field(t('نص السؤال','Question text'),'',v=>n.t=v,'textarea'),field(t('الإجابة','Answer'),'',v=>n.a=v)),
    root.length?h('label',{style:'flex-direction:row'},h('input',{type:'checkbox',on:{onchange:e=>n.eq=e.target.checked}}),t('أرفق المعادلة المكتوبة الآن في اللوح','Attach the equation now on the board')):null,
    button(t('حفظ في البنك','Save to bank'),()=>{const g=String(parseInt(n.g.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632))||'');if(!g||!n.l.trim()||!n.t.trim())return alert(t('أدخل الصف والدرس ونص السؤال.','Enter grade, lesson and question.'));
      mine.push({lang:EN?'en':'ar',g,l:n.l.trim(),q:{t:n.t.trim(),a:n.a.trim(),m:n.eq?clone(root):null,marks:2}});if(!save_('kp-mybank',mine))return alert(t('امتلأت ذاكرة المتصفح.','Browser storage is full.'));pick={g,l:n.l.trim()};panel('bank')},'kp-go')));
},
async lib(m){
  let all=[];try{all=await tx('readonly',s=>s.getAll())}catch(e){m.append(h('p',{},t('هذا المتصفح لا يسمح بالتخزين. جرّب خارج وضع التصفح الخاص.','This browser does not allow storage. Try outside private mode.')));return}
  const can=active(),n={name:'',folder:''},list=h('div');let q='';
  const draw_=()=>list.replaceChildren(...all.filter(x=>(x.name+' '+x.folder).includes(q)).sort((a,b)=>a.folder.localeCompare(b.folder)).map(x=>h('div',{class:'kp-item'},h('b',{},(x.folder?x.folder+' / ':'')+x.name),h('img',{src:x.u,style:'zoom:.34'}),
    h('div',{class:'kp-row'},can?button(t('فتح في اللوح','Open on board'),()=>{close();load(JSON.parse(x.j))},'kp-go'):null,button(t('حذف','Delete'),async()=>{if(!confirm(t('هل تريد الحذف؟','Delete?')))return;await tx('readwrite',s=>s.delete(x.id));panel('lib')})))));
  const file=h('input',{type:'file',accept:'.json,application/json',on:{onchange:async e=>{try{
    const data=JSON.parse(await e.target.files[0].text()),good=data.filter(x=>x&&typeof x.name==='string'&&typeof x.folder==='string'&&/^data:image\/png;base64,/.test(x.u)&&validEq(JSON.parse(x.j)));
    await tx('readwrite',s=>{good.forEach(x=>s.add({name:x.name,folder:x.folder,j:x.j,u:x.u}))});panel('lib')}catch(err){alert(t('الملف غير صالح.','Invalid file.'))}}}});
  if(can)m.append(h('div',{class:'kp-row'},field(t('اسم المعادلة','Equation name'),'',v=>n.name=v),field(t('المجلد (الصف أو الدرس)','Folder (grade or lesson)'),'',v=>n.folder=v),
    button(t('احفظ معادلة اللوح','Save board equation'),async()=>{if(!root.length)return alert(t('اللوح فارغ. اكتب معادلة أولًا.','The board is empty. Write an equation first.'));
      try{await tx('readwrite',s=>s.add({name:n.name.trim()||t('معادلة','Equation'),folder:n.folder.trim(),j:JSON.stringify(root),u:url()}));panel('lib')}catch(e){alert(t('تعذّر الحفظ.','Could not save.'))}},'kp-go')));
  else m.append(h('p',{},t('انتهى اشتراكك. يمكنك تنزيل نسخة احتياطية من مكتبتك، ويلزم التجديد لفتحها والإضافة إليها.','Your subscription ended. You can back up your library; renew to open and add.')));
  m.append(h('div',{class:'kp-row'},field(t('بحث','Search'),'',v=>{q=v;draw_()}),button(t('نسخة احتياطية','Back up'),()=>download(new Blob([JSON.stringify(all.map(({id,...x})=>x))],{type:'application/json'}),'khattat-library.json')),can?h('label',{},t('استرجاع نسخة','Restore a backup'),file):null),
    h('p',{},t('عدد المعادلات: ','Equations: ')+num(all.length)),list);
  draw_();
}
};
refresh();
})();
