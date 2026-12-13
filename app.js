'use strict';
const paths={
folder:'M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v1H3v10m0 0 2-9h17l-2 9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
chev:'m6 9 6 6 6-6',plus:'M12 5v14M5 12h14',
download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
upload:'M12 16V3m-5 5 5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
shield:'M12 2C9 4 6 5 3 5v6q0 7 9 11 9-4 9-11V5q-5-1-9-3Zm-4 10 3 3 5-6',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.2 5.3L21 21',
filter:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm6 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-7 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
close:'m6 6 12 12M6 18 18 6',check:'m5 12 5 5L20 6',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5M12 7.5v.1',
chart:'M4 3v16q0 1 1 1h16M8 15v-4m5 4V5m5 10V8',
grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
print:'M6 9V3h12v6M6 17H2v-6q0-2 2-2h16q2 0 2 2v6h-4M6 14h12v7H6Zm12-2h.1',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2l-2 2v1m0 3v.1',
news2:'M2 12h5l3-9 4 18 3-9h5',
gcs:'M12 6a3 3 0 0 0-6 0 4 4 0 0 0-2 7 4 4 0 0 0 2 6 3 3 0 0 0 6-1V6a3 3 0 0 1 6 0 4 4 0 0 1 2 7 4 4 0 0 1-2 6 3 3 0 0 1-6-1M6 6l1 2m10 0 1-2M8 13q-2 0-2 3m10-3q2 0 2 3',
bmi:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm2 5 2 4h6l2-4Q12 5 7 8Zm5 4 1-3',
sheet:'M8 5H5v16h14V5h-3M9 3h6v4H9ZM9 11h6m-6 5h4',
heart:'M12 21S2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-10 13-10 13Z',
walk:'M15 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM5 13l1-4 6-1 3 4h4m-7-4-2 6 5 2 1 5M10 14l-2 5-4 2',
lung:'M12 2v9L7 15m5-4 5 4M9 7Q5 5 2 17q-1 6 8 2v-4M15 7q4-2 7 10 1 6-8 2v-4',
book:'M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
save:'M4 3h13l4 4v14H3V3h1ZM8 3v6h8V3M8 21v-7h8v7',
trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
edit:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',
pause:'M8 5v14m8-14v14',minus:'M5 12h14',
steth:'M4 3H2v6a5 5 0 0 0 10 0V3h-2M7 14v2a6 6 0 0 0 12 0v-3m3-3a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
cloud:'M6 18a5 5 0 0 1-.5-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-.5 9M8 15l3 3 5-6'
};
const kinds={pef:'chart',risks:'shield',exam:'steth',history:'book',spirometry:'chart',mmrc:'lung',cat:'lung',act:'sheet',gina:'news2',abe:'chart',resp:'lung',chest:'lung',borg:'heart',vas:'news2',rpe:'news2',mrc:'walk',barthel:'walk',nutrition:'heart',plan:'edit'};
function icon(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[kinds[k]||k]||paths.sheet)+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
const statuses={todo:'Chưa đánh giá',draft:'Đang nhập',done:'Đã hoàn tất',defer:'Trì hoãn',na:'Không áp dụng'};
const pfields=[
 {...txt('patientCode','Mã người bệnh'),placeholder:'VD: BN-001'},
 num('patientAge','Tuổi',1,120,1,false),
 sel('patientGender','Giới tính',choices('Nam','Nữ','Khác'),false),
 {id:'patientDate',type:'datetime-local',label:'Ngày giờ lượng giá (VN)'},
 num('patientHeight','Chiều cao (cm)',50,250,.1,false),num('patientWeight','Cân nặng (kg)',10,400,.1,false),
 sel('asthma','Chẩn đoán hen',choices('Đã xác nhận','Chưa xác nhận'),false),{...txt('patientDiagnosis','Bệnh kèm / ghi chú'),placeholder:'Nhập nếu có'}];
function newState(){
 const now=new Date();return {patient:{patientDate:new Date(now.getTime()+7*3600000).toISOString().slice(0,16)},records:{},active:'gina'}
}
const KEY='phcn.hen.luonggia.1';
const blank=id=>({status:'todo',note:'',updated:'',values:id==='walk'?{predMethod:'none'}:{}});
function normalize(s,legacy=false){
 const obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
 if(!obj(s)||!obj(s.patient)||!obj(s.records))throw Error('Thiếu thông tin hồ sơ.');
 const normal=newState();normal.active=def(s.active)?.id||'gina';
 const read=x=>{if(!['string','number'].includes(typeof x)||String(x).length>5000)throw Error('Kiểu dữ liệu không hợp lệ.');return String(x)};
 for(const f of pfields)if(has(s.patient,f.id))normal.patient[f.id]=read(s.patient[f.id]);
 for(const f of pfields){
  const x=normal.patient[f.id];if(!x)continue;
  if(f.options&&invalid(f,x))throw Error('Thông tin người bệnh không hợp lệ.');
  if(f.type==='datetime-local'&&(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(x)||!Number.isFinite(Date.parse(x))))throw Error('Thời điểm không hợp lệ.');
 }
 normal.patient.acute=s.patient.acute===true;
 for(const [id,r] of Object.entries(s.records)){
  const d=def(id);
  if(legacy&&['cat','abe'].includes(id))continue;
  if(!d||!obj(r)||!obj(r.values)||!Object.hasOwn(statuses,r.status))throw Error('Không nhận diện được phiếu hoặc trạng thái.');
  const out=normal.records[id]=blank(id);
  for(const f of d.fields){
   if(f.group||!has(r.values,f.id))continue;
   let x=r.values[f.id];
   if(f.type==='check'){out.values[f.id]=x===true;continue}
   if(legacy&&['legacy-unknown','byt2026'].includes(x)&&f.id==='predMethod'){out.values[f.id]='';continue}
   const z=read(x);
   if(f.options&&invalid(f,z))throw Error('Lựa chọn không đúng trong phiếu '+d.title+'.');
   out.values[f.id]=z;
  }
  if(legacy&&id==='walk'&&!r.values.predMethod)out.values.predMethod='';
  out.note=read(r.note??'');out.updated=read(r.updated??'');
  out.status=legacy&&r.status==='done'?'draft':r.status;
  if(out.status==='draft')out.updated='';
  if(id==='bmi')out.linked=r.linked===true;
  for(const f of d.fields)if(!f.group&&!visible(d,f,out.values))delete out.values[f.id];
 }
 return normal;
}
let state=newState(),readFailed=false;
try{const local=localStorage.getItem(KEY);if(local)state=normalize(JSON.parse(local))}catch(e){readFailed=true}
const rec=id=>state.records[id]??=blank(id), cur=()=>def(state.active);
function persist(){
 let ok=!readFailed;try{if(ok)localStorage.setItem(KEY,JSON.stringify(state))}catch{ok=false}
 $('saved').className=ok?'':'failed';
 $('saved').innerHTML=icon(ok?'cloud':'info')+'<span>'+(ok?'Đã lưu trên máy':'Chưa lưu · hãy sao lưu JSON')+'</span>';
}
let timer;
function toast(msg){clearTimeout(timer);$('toast').textContent=msg;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,3250)}
function draft(r){r.status='draft';r.updated=''}
function reconcile(){
 for(const d of list){
  const r=rec(d.id);
  if(r.status!==effective(d,r))draft(r);
 }
}
function clean(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')}
function setFilter(){for(const id of ['status','disease'])$(id).value='all';$('search').value='';$('filters').hidden=true;$('filter').setAttribute('aria-expanded',false);nav()}
function nav(){
 const query=clean($('search').value.trim()),status=$('status').value,mode=$('disease').value,filtered=status!=='all'||mode!=='all';
 const found=list.filter(d=>(status==='all'||status===effective(d,rec(d.id)))&&(mode==='all'||d.category===mode)&&clean([d.title,d.category,d.sub,d.id].join(' ')).includes(query));
 $('filter').classList.toggle('on',filtered);
 $('filtered').innerHTML=filtered?'<button class="link" id="cancelFilter">'+icon('close')+[$('disease'),$('status')].filter(a=>a.value!=='all').map(a=>a.selectedOptions[0].text).join(' · ')+'</button>':'';
 if($('cancelFilter'))$('cancelFilter').onclick=setFilter;
 $('number').textContent=found.length;
 let last='';
 $('nav').innerHTML=found.map(d=>{
  const r=rec(d.id),s=effective(d,r),active=d.id===state.active;
  const heading=last!==d.category?'<h3>'+d.category+'</h3>':'';last=d.category;
  return heading+'<button class="folder '+(active?'active':'')+'" data-go="'+d.id+'" aria-current="'+active+'">'+icon(d.id)+'<span>'+d.title+'<small>'+d.sub+'</small></span><i aria-label="'+statuses[s]+'" title="'+statuses[s]+'" class="dot '+s+'">'+(s==='todo'?'':icon(({draft:'edit',done:'check',defer:'pause',na:'minus'})[s]))+'</i></button>';
 }).join('')||'<div class="empty">Không có phiếu phù hợp.<button class="link" id="clearSearch">Đặt lại tìm kiếm</button></div>';
 if($('clearSearch'))$('clearSearch').onclick=setFilter;
 const count=k=>list.filter(d=>effective(d,rec(d.id))===k).length,n=count('done'),pending=count('draft'),pct=Math.round(100*n/list.length);
 $('pct').textContent=pct+'%';$('arc').setAttribute('stroke-dasharray',pct+' 100');
 $('progress').textContent=n+'/'+list.length;$('remaining').textContent=pending+' đang nhập · '+count('todo')+' chưa đánh giá';
}
function go(id){
 if(!def(id))return;
 $('modal').close();state.active=id;persist();nav();detail();
 const box=$('detail');if(box.getBoundingClientRect().top<65||box.getBoundingClientRect().top>innerHeight*.38)box.scrollIntoView({block:'start'});
 const el=$('nav').querySelector('.active');if(el&&innerWidth<=800){$('nav').scrollLeft+=el.getBoundingClientRect().left-$('nav').getBoundingClientRect().left-12}else if(el){const n=$('nav'),a=el.getBoundingClientRect(),b=n.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom)n.scrollTop+=a.top-b.top-45}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});


function field(f,v,d=null){
 if(f.group)return '<h3 class="group full">'+esc(f.group)+'</h3>';
 const id=f.id,x=v[id]??'',value=esc(x),label=esc(d?.id==='chest'&&v.mode==='1 mốc tùy chọn'&&/^(in|out)1/.test(id)?(v.site==='Khác'?v.customSite:v.site||'Mốc chọn')+' – '+f.label.split(' – ')[1]:f.label),req=d&&required(d,f,v)?' <em>*</em>':'',key='f-'+id;
 const attr=' id="'+key+'" data-k="'+id+'" aria-label="'+label+'" ';
 if(f.type==='check')return '<label class="check full"><input type="checkbox" '+attr+(x===true?'checked':'')+'><span>'+label+req+'</span></label>';
 if(f.type==='range'){
  const on=x!=='';
  return '<div class="full ruler"><div class="row"><label for="'+key+'">'+label+req+'</label><b id="rangeVal">'+(on?Math.round(+x*10)+' mm':'Chưa chọn')+'</b></div><input type="range" '+attr+' min="0" max="10" step="0.1" value="'+(on?value:'0')+'" class="'+(on?'':'untouched')+'"><div class="row"><small>Không đau</small><small>Đau tối đa</small></div></div>';
 }
 if(f.options&&d&&(f.presentation==='cards'||d.id==='mmrc'&&id==='score'||d.id==='mrc'&&id!=='icuContext'||d.id==='inhaler'&&/^q/.test(id))){
  const yn=['gina','risks','mrc','inhaler'].includes(d.id),compact=d.id==='mrc',guide=d.id==='barthel'?barthelItems.find(a=>a.id===id).guide:'';
  return '<div class="full question '+(yn?'horiz ':'')+(compact?'tiny ':'')+(d.id==='mmrc'?'vertical':'')+'" role="group" aria-labelledby="'+key+'"><div class="legend" id="'+key+'">'+label+req+(guide?'<small>'+guide+'</small>':'')+'</div><div class="choices">'+f.options.map(([k,l])=>'<button data-choose="'+id+'" data-v="'+esc(k)+'" aria-pressed="'+(x===k)+'" title="'+esc(l)+'">'+(!yn?'<i class="radio"></i>':'')+esc(compact?k:l)+'</button>').join('')+'</div></div>'
 }
 const defPlace=({patientAge:'Nhập tuổi',patientHeight:'VD: 165',patientWeight:'VD: 58',frequency:'VD: 1 lần mỗi tuần',prebp:'120/80',postbp:'120/80'})[id];
 const place=f.placeholder||defPlace||(req?'Nhập giá trị':'Không bắt buộc');
 let input=f.options?'<select '+attr+' class="'+(x===''?'placeholder':'')+'"><option value="">'+(id==='patientGender'?'Chọn giới tính':id==='asthma'?'Chọn tình trạng':'Chọn một mục')+'</option>'+f.options.map(([k,l])=>'<option value="'+esc(k)+'" '+(x===k?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select>':f.type==='textarea'?'<textarea rows="2" maxlength="5000" '+attr+' placeholder="Ghi nhận…">'+value+'</textarea>':'<input '+attr+' type="'+f.type+'" value="'+value+'" placeholder="'+esc(place)+'" '+(f.type==='number'?'min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" inputmode="'+(f.step===1?'numeric':'decimal')+'"':'maxlength="5000"')+' autocomplete="off">';
 return '<label class="input '+(f.type==='textarea'||f.id==='frequency'?'full':'')+'"><span>'+label+req+'</span>'+input+'</label>';
}
function drawPatient(){
 $('patient').innerHTML=pfields.map(f=>field(f,state.patient)).join('');$('acute').checked=!!state.patient.acute;
 $('alert').hidden=!state.patient.acute;patientMini()
}
function patientMini(){
 const p=state.patient;$('patientMini').textContent=[p.patientCode||'Chưa có mã',p.patientAge?p.patientAge+' tuổi':'',p.patientGender,p.asthma,formatDateTimeForDocx(p.patientDate)].filter(Boolean).join(' · ');
}
function drawForm(){
 const d=cur(),r=rec(d.id),v=r.values;
 const help={bmi:'<button class="link full" id="copy">'+icon('user')+'Lấy chiều cao và cân nặng từ hồ sơ</button>',mrc:'<details class="full"><summary>Hướng dẫn chấm sức cơ</summary>'+mrc.map(o=>'<p>'+esc(o[1])+'</p>').join('')+'</details>',inhaler:'<div id="how" class="full subtle"></div>'};
 let html=(help[d.id]||'');
 if(d.id==='pef'){
  html+=d.fields.slice(0,2).map(f=>field(f,v,d)).join('')+'<div id="pefGraph" class="full"></div><div class="full pef"><b>Ngày</b><b>Sáng</b><b>Tối</b><b>Dao động</b>'+range(1,14).map(i=>'<span id="date'+i+'">'+i+'</span>'+d.fields.slice(2*i,2*i+2).map(f=>field(f,v,d)).join('')+'<span id="rate'+i+'">—</span>').join('')+'</div>';
 }else html+=d.fields.filter(f=>f.group||visible(d,f,v)).map(f=>field(f,v,d)).join('');
 if(d.id==='walk')html+='<div class="full subtle" id="pred"></div>';
 $('fields').innerHTML=html;$('fields').disabled=!!(d.guard&&state.patient.acute);
 if($('copy'))$('copy').onclick=()=>{
  const p=state.patient;
  if(!p.patientHeight||!p.patientWeight)return showError('Cần nhập chiều cao và cân nặng ở phần thông tin người bệnh.');
  v.cm=p.patientHeight;v.kg=p.patientWeight;r.linked=true;draft(r);drawForm();refresh()
 };
}
function sources(d){return [d.source,...(d.sourceExtra||[])].filter(a=>a?.[0])}
function detail(){
 const d=cur(),r=rec(d.id),guard=!!(d.guard&&state.patient.acute);
 $('detail').innerHTML='<div class="row detailTop"><div class="ident"><i class="tile big">'+icon(d.id)+'</i><div><h2>'+d.title+'</h2><p>'+d.sub+'</p></div></div><span id="badge"></span></div>'+
 '<div class="hint">'+icon('info')+'<span>'+esc(d.hint)+'</span></div>'+
 (guard?'<div class="warning">Tạm khóa nghiệm pháp do tình trạng chưa ổn định. Có thể ghi lý do và chọn Trì hoãn.</div>':'')+
 '<div class="row measure"><h3>'+(({gina:'Trong 4 tuần qua',act:'Kết quả ACT trong 4 tuần',pef:'PEF sáng và tối (L/phút)',risks:'Yếu tố nguy cơ',news2:'Dấu hiệu sinh tồn'})[d.id]||'Nội dung lượng giá')+'</h3><span id="quantity"></span></div>'+
 '<fieldset id="fields" class="fields"></fieldset><div id="result" role="status"></div>'+
 '<label class="input note">Ghi chú lâm sàng / lý do trì hoãn hoặc không áp dụng<textarea maxlength="5000" rows="2" id="note" placeholder="Ghi nhận thêm…">'+esc(r.note)+'</textarea></label>'+
 '<div id="error" role="alert" hidden></div><div class="actionrow"><button class="primary" id="save" '+(guard?'disabled':'')+'>'+icon('check')+'Hoàn tất phiếu</button><button id="defer">'+icon('pause')+'Trì hoãn</button><button id="na">'+icon('minus')+'Không áp dụng</button></div>'+
 '<div class="row bottom"><button class="link" id="single">'+icon('download')+'Xuất Word phiếu này</button><button id="clear" class="plain">'+icon('trash')+'Xóa phiếu</button></div>'+
 '<details class="refs"><summary>'+icon('book')+'Nguồn và tài liệu đối chiếu</summary>'+sources(d).map(([t,u])=>u?'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>':'<p>'+esc(t)+'</p>').join('')+'</details>';
 drawForm();
 $('note').oninput=e=>{r.note=e.target.value;if(r.status==='todo'||r.status==='done')draft(r);refresh()};
 $('save').onclick=()=>{
  const err=validation(d,r);
  if(err){showError(err);const v=r.values,f=fields(d,v).find(f=>required(d,f,v)&&(!has(v,f.id)||!String(v[f.id]).trim()||v[f.id]===false)||has(v,f.id)&&invalid(f,v[f.id]));let target=f&&$('f-'+f.id);
   if(eligibility(d,v)&&['gina','act','news2'].includes(d.id)){if($('profile').hidden)$('fold').click();target=$(d.id!=='news2'&&state.patient.asthma!=='Đã xác nhận'?'f-asthma':'f-patientAge')}
   if(target){target.scrollIntoView({block:'center'});target.classList.add('attention');setTimeout(()=>target.classList.remove('attention'),2400)}
   toast(err);return
  }commit('done')
 };
 for(const k of ['defer','na'])$(k).onclick=()=>{if(!r.note.trim()){showError('Ghi lý do trước khi chọn “'+statuses[k]+'”.');$('note').focus();return}commit(k)};
 $('clear').onclick=()=>confirmBox('Xóa dữ liệu phiếu?', 'Chỉ xóa thông tin của phiếu '+d.title+' trong hồ sơ hiện tại.', 'Xóa phiếu',()=>{delete state.records[d.id];detail();refresh()});
 $('single').onclick=()=>exportWord([d]);resultUI();
}
function showError(msg){$('error').hidden=false;$('error').textContent=msg}
function commit(k){const r=rec(state.active);r.status=k;r.updated=new Date().toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});refresh();toast(cur().title+' · '+statuses[k]);$('result').scrollIntoView({block:'nearest'})}
function resultUI(){
 const d=cur(),r=rec(d.id),v=r.values,s=effective(d,r),a=getResult(d,r),valid=!validation(d,r);
 if(d.id==='walk'){
  for(const f of fields(d,v)){
   const head=$('f-'+f.id)?.closest('label.input')?.querySelector('span');
   if(head)head.innerHTML=esc(f.label)+(required(d,f,v)?' <em>*</em>':'');
  }
 }
 const items=fields(d,v).filter(f=>required(d,f,v)),count=items.filter(f=>has(v,f.id)&&String(v[f.id]).trim()&&!invalid(f,v[f.id])).length;
 $('quantity').innerHTML='<em>*</em> Bắt buộc · '+count+'/'+items.length;
 $('badge').className='badge '+s;$('badge').textContent=statuses[s];
 if($('how'))$('how').textContent=({pMDI:'pMDI · Phối hợp nhấn với hít chậm và sâu, kiểm tra buồng đệm nếu dùng.',DPI:'DPI · Thở ra xa dụng cụ, hít nhanh và sâu đủ lực.',SMI:'SMI · Phối hợp kích hoạt và hít chậm, sâu.'})[v.type]||'Kiểm tra theo đúng hướng dẫn thiết bị.';
 if(d.id==='pef')$('pefGraph').innerHTML=pefGraph(v);
 if(d.id==='pef')for(let i=1;i<=14;i++){
  const dt=new Date(v.start+'T12:00:00');dt.setDate(dt.getDate()+i-1);
  $('date'+i).textContent=Number.isFinite(dt.getTime())?dt.getDate()+'/'+(dt.getMonth()+1):i;
  $('rate'+i).textContent=['am','pm'].every(k=>has(v,k+i)&&!invalid(d.fields.find(f=>f.id===k+i),v[k+i]))?pctText(pefRate(v,i)):'—'
 }
 if($('pred')){const p=walkPrediction(v);$('pred').textContent=(p.value?'Dự đoán '+p.value.toFixed(1)+' m. ':'')+p.formula}
 $('result').className=a.danger?'danger':valid&&['draft','done'].includes(s)?'valid':'';
 $('result').innerHTML='<small>'+(s==='done'?'Kết quả đã hoàn tất':s==='draft'?'Kết quả tạm tính':'Kết quả')+'</small><strong>'+esc(a.text)+'</strong><p>'+esc(a.detail)+'</p>'+(r.updated?'<small>'+esc(r.updated)+'</small>':'');
 const warning=['news2','walk'].map(id=>[def(id),rec(id)]).filter(([d,r])=>['done','draft'].includes(r.status)&&getResult(d,r).danger);
 $('globalWarning').hidden=!warning.length;$('globalWarning').innerHTML=warning.map(([d,r])=>'<button data-go="'+d.id+'" class="plain">'+esc(d.title)+' · Xem cảnh báo</button> '+esc(getResult(d,r).detail)).join('<br>');
}
function refresh(){reconcile();persist();nav();resultUI();$('error').hidden=true}
function edit(k,x,rerender=false){
 const d=cur(),r=rec(d.id),v=r.values;v[k]=x;draft(r);
 if(d.id==='bmi')r.linked=false;
 for(const f of d.fields)if(!f.group&&!visible(d,f,v))delete v[f.id];
 if(rerender)drawForm();refresh()
}
$('detail').addEventListener('click',e=>{
 const b=e.target.closest('button[data-choose]');if(!b||b.disabled)return;
 const k=b.dataset.choose;
 b.parentElement.querySelectorAll('button').forEach(a=>a.setAttribute('aria-pressed',a===b));
 edit(k,b.dataset.v,['rescue','predMethod','e','v','m'].includes(k));
 if(!b.isConnected)$('fields').querySelector('[data-choose="'+k+'"][aria-pressed=true]')?.focus({preventScroll:true})
});
$('detail').addEventListener('input',e=>{
 const a=e.target,k=a.dataset.k;if(!k)return;
 a.classList.toggle('placeholder',a.value==='');
 if(a.type==='range'){a.classList.remove('untouched');$('rangeVal').textContent=Math.round(+a.value*10)+' mm'}
 edit(k,a.type==='checkbox'?a.checked:a.value,['mode','site','scale','oxy'].includes(k));
});
$('detail').addEventListener('click',e=>{
 if(e.target.type==='range'&&e.target.classList.contains('untouched'))e.target.dispatchEvent(new Event('input',{bubbles:true}))
});
$('patient').oninput=e=>{
 const a=e.target,k=a.dataset.k;if(!k)return;
 a.classList.toggle('placeholder',a.value==='');
 state.patient[k]=a.value;
 if(['patientAge','patientGender','patientHeight','patientWeight'].includes(k)){
  const b=rec('bmi'),w=rec('walk');
  if(b.linked&&['patientHeight','patientWeight'].includes(k)){
   b.values[k==='patientHeight'?'cm':'kg']=a.value;draft(b);if(state.active==='bmi')drawForm()
  }
  if(w.status==='done'&&w.values.predMethod==='enright1998')draft(w);
  if(k==='patientAge')for(const id of ['bmi','act','gina','pef','news2'])if(rec(id).status==='done')draft(rec(id))
 }
 patientMini();refresh()
};
$('acute').onchange=e=>{state.patient.acute=e.target.checked;$('alert').hidden=!state.patient.acute;reconcile();detail();refresh()};
$('fold').onclick=()=>{let opened=$('profile').hidden;$('profile').hidden=!opened;$('patientMini').hidden=opened;$('fold').setAttribute('aria-expanded',opened)};


function popup(id,html,buttons=[]){
 $('mt').textContent=id;$('body').innerHTML=html;$('actions').innerHTML='';
 for(const [name,cls,cb] of buttons){
  const b=document.createElement('button');b.className=cls;b.textContent=name;
  b.onclick=()=>{$('modal').close();cb?.()};$('actions').append(b);
 }
 if(!$('modal').open)$('modal').showModal();$('body').scrollTop=0;
}
function confirmBox(title,body,label,fn){popup(title,'<p>'+esc(body)+'</p>',[['Hủy',''],[label,'primary',fn]])}
$('close').onclick=()=>$('modal').close();
$('modal').onclick=e=>{if(e.target===$('modal')&&e.clientX<$('modal').getBoundingClientRect().left)$('modal').close()};
const privacy='Dữ liệu được lưu trong trình duyệt trên thiết bị hiện tại, không đồng bộ giữa các thiết bị. Hãy dùng mã ẩn danh. Tệp sao lưu và Word không được mã hóa. Hãy bảo vệ tệp tải xuống và xóa hồ sơ sau khi dùng trên máy chung.';
$('privacy').onclick=()=>popup('Bảo vệ thông tin','<p>'+privacy+'</p>');
$('guide').onclick=()=>popup('Hướng dẫn sử dụng','<p>Nhập tuổi, tình trạng chẩn đoán hen và mã ẩn danh. Nếu có cơn hen cấp, ưu tiên xử trí theo quy trình cấp cứu. Thời gian mặc định theo giờ Việt Nam.</p><p>Chọn những phiếu phù hợp với người bệnh. Kết quả cập nhật khi nhập đủ dữ liệu. Nhấn <b>Hoàn tất phiếu</b> để xác nhận. Khi chỉnh sửa, phiếu sẽ trở về trạng thái đang nhập.</p><p>Không bắt buộc thực hiện đủ 23 phiếu. Khi trì hoãn hoặc không áp dụng, hãy ghi lý do. GINA và ACT đánh giá kiểm soát gần đây, không dùng để kết luận mức độ nặng của cơn hen cấp.</p><p>Phiếu tự điền như ACT cần bản hợp lệ của cơ sở. Các biểu mẫu hỗ trợ học tập và ghi nhận, chưa thay thế quy trình chuyên môn.</p><p>'+privacy+'</p>');
for(const [b,p] of [['manage','ops'],['filter','filters']]){
 $(b).onclick=()=>{$(p).hidden=!$(p).hidden;$(b).setAttribute('aria-expanded',!$(p).hidden)};
 const hide=()=>{$(p).hidden=true;$(b).setAttribute('aria-expanded','false')};
 document.addEventListener('click',e=>{if(!$(b).contains(e.target)&&(!$(p).contains(e.target)||p==='ops'))hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
}
$('disease').innerHTML+=groups.map(([name])=>'<option>'+name+'</option>').join('');
$('status').onchange=$('disease').onchange=$('search').oninput=nav;$('all').onclick=setFilter;
$('mobileNav').onclick=()=>$('aside').scrollIntoView({block:'start'});
function replaceState(s){
 state=s;readFailed=false;reconcile();drawPatient();if($('profile').hidden)$('fold').click();
 setFilter();detail();persist();window.scrollTo(0,0);
}
$('reset').onclick=()=>confirmBox('Tạo hồ sơ mới?','Hồ sơ hiện tại sẽ bị xóa khỏi trình duyệt. Nếu cần giữ lại, hãy hủy và chọn Quản lý hồ sơ để sao lưu JSON trước.','Tạo hồ sơ mới',()=>replaceState(newState()));
function tag(){return 'Hen_'+safePatientCode(state.patient.patientCode)+'_'+dateTag(state.patient.patientDate)}
$('backup').onclick=()=>downloadLocalFile(new Blob([JSON.stringify({format:'PHCN_HEN',version:1,state},null,2)],{type:'application/json'}),tag()+'.json');
$('restore').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{
  if(f.size>5*1024*1024)throw Error('Tệp vượt quá 5 MB.');
  const data=JSON.parse(await f.text()),old=data.format==='PHCN_HO_HAP_BACKUP';
  if((!old&&data.format!=='PHCN_HEN')||data.version!==1)throw Error('Sai định dạng bản sao lưu.');
  const incoming=normalize(data.state,old);
  confirmBox('Nhập hồ sơ từ JSON?',(old?'Chuyển phiếu từ mẫu hô hấp sang bản nháp để rà soát. Bỏ CAT, GOLD và phương trình dự đoán chưa hỗ trợ. ':'')+'Thao tác này thay thế hồ sơ hiện tại. Mã sắp nhập là '+(incoming.patient.patientCode||'chưa ghi')+'.','Nhập hồ sơ',()=>replaceState(incoming))
 }catch(err){popup('Không thể nhập hồ sơ','<p>'+esc(err.message)+'</p><p>Hồ sơ hiện tại vẫn được giữ nguyên.</p>')}
};
function patientRows(){
 return Object.fromEntries([...pfields.map(f=>[f.label,f.id==='patientDate'?formatDateTimeForDocx(state.patient[f.id]):state.patient[f.id]||'Chưa ghi']),['Cảnh báo tình trạng cấp',state.patient.acute?'Có – tạm hoãn gắng sức':'Chưa đánh dấu']])
}
function labelValue(f,x){
 if(x===undefined||x==='')return 'Chưa ghi';
 if(f.type==='check')return x?'Đã xác nhận':'Chưa xác nhận';
 if(f.type==='range')return Math.round(x*10)+' mm / 100 mm';
 return f.options?.find(o=>o[0]===x)?.[1]??String(x)
}
function section(d){
 const r=rec(d.id),s=effective(d,r),v=r.values,a=getResult(d,r);
 const rows=fields(d,v).filter(f=>has(v,f.id)||required(d,f,v)).map(f=>[d.id==='chest'&&v.mode==='1 mốc tùy chọn'?f.label.replace(/^Nách – /,'Mốc đã chọn – '):f.label,labelValue(f,v[f.id])]);
 if(d.id==='pef'&&s==='done'){
   rows.length=0;rows.push(['Ngày bắt đầu',v.start],['Dụng cụ / điều kiện đo',v.meter||'Chưa ghi']);
   for(let i=1;i<=14;i++)rows.push(['Ngày '+i,v['am'+i]+' / '+v['pm'+i]+' L/phút (sáng / tối) · '+pctText(pefRate(v,i))]);
 }
 return {title:d.title+' · '+d.sub,status:statuses[s],result:s==='todo'?'Chưa đánh giá':s==='draft'?'BẢN NHÁP · '+a.text+' — '+a.detail:a.text+(a.detail&&s==='done'?' — '+a.detail:''),rows:s==='todo'?d.fields.filter(f=>!f.group).map(f=>[f.label,'']):['done','draft'].includes(s)?rows:[],note:r.note+(r.updated?'  ('+r.updated+')':''),source:sources(d).map(a=>a[0]).join(' · ')}
}
const used=()=>list.filter(d=>rec(d.id).status!=='todo');
function exportWord(ds){
 if(pfields.some(f=>has(state.patient,f.id)&&invalid(f,state.patient[f.id]))){
  if($('profile').hidden)$('fold').click();
  $('patient').scrollIntoView({block:'center'});toast('Kiểm tra lại các trường thông tin người bệnh trước khi xuất báo cáo.');return;
 }
 const report={patient:patientRows(),filename:tag()+(ds.length===1?'_'+ds[0].id:'_Tong_hop'),sections:ds.map(section)};
 downloadDocx(report)
}
function summary(){
 let category='';
 popup('Tổng hợp lượng giá','<p>'+esc($('patientMini').textContent)+'</p>'+list.map(d=>{
  const r=rec(d.id),s=effective(d,r),a=getResult(d,r);
  const head=category!==d.category?'<h3>'+d.category+'</h3>':'';category=d.category;
  return head+'<button class="summaryRow" data-go="'+d.id+'"><span><b>'+d.title+'</b><small>'+esc(s==='todo'?d.sub:a.text)+'</small></span><span class="badge '+s+'">'+statuses[s]+'</span></button>'
 }).join(''),[['In / PDF','',()=>window.print()],['Xuất Word','primary',wordChoice]])
}
$('summary').onclick=summary;
function wordChoice(){
 const ds=used(),n=ds.filter(d=>rec(d.id).status==='draft').length;
 const btn=[['Tất cả '+list.length+' phiếu','',()=>exportWord(list)]];
 if(ds.length)btn.push(['Xuất '+ds.length+' phiếu đã nhập','primary',()=>exportWord(ds)]);
 popup('Xuất báo cáo Word','<p>Tệp .docx bao gồm thông tin lần khám, từng mục đã chọn, kết quả, diễn giải và ghi chú.</p><p>'+ (ds.length?ds.length+' phiếu có dữ liệu, gồm '+n+' bản nháp. Mỗi phiếu được ghi rõ trạng thái.':'Chưa có phiếu nào được nhập. Bạn có thể tải bộ phiếu hoặc tiếp tục lượng giá.')+'</p>',btn)
}
$('word').onclick=wordChoice;
$('print').onclick=()=>window.print();
window.onbeforeprint=()=>{
 const table=rows=>'<table>'+rows.map(([l,x])=>'<tr><th>'+esc(l)+'</th><td>'+esc(x)+'</td></tr>').join('')+'</table>';
 $('printout').innerHTML='<h1>PHCN · Lượng giá hen phế quản</h1>'+table(Object.entries(patientRows()))+(used().length?used():[cur()]).map(d=>{
 const a=section(d);return '<h2>'+esc(a.title)+'</h2><b>'+esc(a.status)+'</b><p>'+esc(a.result)+'</p>'+table(a.rows)+'<p>'+esc(a.note)+'</p><small>'+esc(a.source)+'</small>'
 }).join('')
};
window.onafterprint=()=>$('printout').replaceChildren();
reconcile();drawPatient();nav();detail();persist();
function pefGraph(v){
 const all=range(1,14),valid=(k,i)=>has(v,k+i)&&!invalid(def('pef').fields.find(f=>f.id===k+i),v[k+i]);
 const samples=all.flatMap(i=>['am','pm'].map(k=>valid(k,i)?+v[k+i]:null)).filter(x=>x!==null);
 const full=all.filter(i=>valid('am',i)&&valid('pm',i)).length;
 const lo=Math.max(0,Math.floor((Math.min(...samples)-15)/50)*50),hi=Math.ceil((Math.max(...samples)+15)/50)*50;
 const x=i=>50+(i-1)*37,y=n=>151-(n-lo)*126/(hi-lo);
 const keys=[['am','#1264dd','Sáng'],['pm','#078672','Tối']];
 const path=([k,c,name])=>all.map(i=>{
  if(!valid(k,i))return '';
  const a=+v[k+i],pt=x(i),py=y(a);
  const line=i>1&&valid(k,i-1)?'<path d="M'+x(i-1)+' '+y(+v[k+(i-1)])+'L'+pt+' '+py+'" stroke="'+c+'" stroke-width="2.3"/>':'';
  return line+'<circle cx="'+pt+'" cy="'+py+'" r="4" fill="'+c+'" stroke="white" stroke-width="1"><title>Ngày '+i+' · '+name+' · '+a+' L/phút</title></circle>'
 }).join('');
 let chart='<div class="row"><b>Lưu lượng đỉnh</b><span>'+full+'/14 ngày đủ hai số đo</span></div>';
 if(samples.length===0)return chart+'<small>Biểu đồ cập nhật theo số đo sáng và tối.</small>';
 return chart+'<div class="keys">'+keys.map(([,c,l])=>'<span style="color:'+c+'">● '+l+'</span>').join('')+'<small>L/phút</small></div><svg viewBox="0 0 546 186" role="img" aria-label="Lưu lượng đỉnh sáng và tối trong 14 ngày. Số liệu chi tiết ở bảng dưới.">'+range(0,3).map(j=>{const value=lo+(hi-lo)*j/3;return '<path d="M45 '+y(value)+'h496" stroke="#d9e4f1" stroke-dasharray="4 3"/><text x="36" y="'+(y(value)+5)+'">'+Math.round(value)+'</text>'}).join('')+all.map(i=>'<text x="'+(x(i)+4)+'" y="177">'+i+'</text>').join('')+keys.map(path).join('')+'</svg>'
}
