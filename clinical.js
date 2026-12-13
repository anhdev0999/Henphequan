'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opt=(values,labels={})=>values.map(v=>[String(v),labels[v]!==undefined?`${v} — ${labels[v]}`:String(v)]), range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i), sel=(id,label,options,required=true)=>({id,label,options,required}), selCards=(id,label,options,required=true)=>({id,label,options,required,presentation:'cards'}), num=(id,label,min,max,step=1,required=true)=>({id,label,min,max,step,required,type:'number'}), slider=(id,label,min,max,step=1,required=true,unit='',ends={})=>({id,label,min,max,step,required,type:'range',unit,ends}), txt=(id,label,required=false)=>({id,label,required,type:'text'}), group=label=>({group:label}), choices=(...a)=>a.map(x=>[x,x]), sum=(v,keys)=>keys.reduce((s,k)=>s+Number(v[k]),0), has=(v,k)=>v[k]!==undefined&&v[k]!=='';
const borgRows=[
 {v:'10',score:'10',desc:'Quá sức chịu đựng',tone:'borg-10',face:10},
 {v:'9',score:'9',desc:'Rất rất nhiều',tone:'borg-9',face:9},
 {v:'8',score:'8',desc:'',tone:'borg-8',face:8},
 {v:'7',score:'7',desc:'Rất nhiều',tone:'borg-7',face:7},
 {v:'6',score:'6',desc:'',tone:'borg-6',face:6},
 {v:'5',score:'5',desc:'Nhiều',tone:'borg-5',face:5},
 {v:'4',score:'4',desc:'Hơi nhiều',tone:'borg-4',face:4},
 {v:'3',score:'3',desc:'Mức độ trung bình',tone:'borg-3',face:3},
 {v:'2',score:'2',desc:'Ít',tone:'borg-2',face:2},
 {v:'1',score:'1',desc:'Rất ít',tone:'borg-1',face:1},
 {v:'0.5',score:'0,5',desc:'Rất rất ít',tone:'borg-half'},
 {v:'0',score:'0',desc:'Không cảm thấy khó thở / mệt',tone:'borg-zero'},
];
const cr=borgRows.map(row=>[row.v,row.desc?row.score+' — '+row.desc:row.score]);
const mrc=opt(range(0,5),{0:'Không co cơ',1:'Co cơ thoáng qua / co cơ rất nhẹ, chưa tạo vận động khớp',2:'Vận động hết tầm khi loại bỏ trọng lực',3:'Vận động hết tầm chống lại trọng lực, không thắng được lực cản',4:'Vận động chống trọng lực và một phần lực cản, yếu hơn bình thường',5:'Sức cơ bình thường, thắng được lực cản tối đa'});
const fim=opt(range(1,7),{1:'Trợ giúp hoàn toàn',2:'Trợ giúp tối đa',3:'Trợ giúp trung bình',4:'Trợ giúp tối thiểu',5:'Giám sát/chuẩn bị',6:'Độc lập có điều chỉnh',7:'Độc lập hoàn toàn'});
const actLabels=['Hạn chế hoạt động','Tần suất khó thở','Triệu chứng về đêm / sáng sớm','Sử dụng thuốc cắt cơn','Tự nhận định kiểm soát hen'];
const actOptions=[['Suốt thời gian','Phần lớn thời gian','Một phần thời gian','Ít thời gian','Không bị hạn chế'],['Nhiều hơn 1 lần/ngày','1 lần/ngày','3–6 lần/tuần','1–2 lần/tuần','Không'],['≥4 đêm/tuần','2–3 đêm/tuần','1 đêm/tuần','1–2 lần trong 4 tuần','Không'],['≥3 lần/ngày','1–2 lần/ngày','2–3 lần/tuần','≤1 lần/tuần','Không'],['Không kiểm soát','Kém','Một phần','Tốt','Hoàn toàn']];
const fimLabels=['Ăn uống','Vệ sinh cá nhân','Tắm rửa','Mặc áo','Mặc quần','Vệ sinh khi đi đại tiểu tiện','Kiểm soát bàng quang','Kiểm soát trực tràng','Chuyển giường – ghế – xe lăn','Chuyển tới bồn cầu','Chuyển tới bồn tắm / buồng tắm','Đi bộ / xe lăn','Cầu thang','Hiểu','Diễn đạt','Tương tác xã hội','Giải quyết vấn đề','Trí nhớ'];
const barthelItems=[
 {id:'b0',name:'1. Ăn uống',guide:'Đưa thức ăn từ dụng cụ chứa vào miệng, bao gồm cầm dụng cụ, lấy thức ăn, nhai và nuốt.',options:[['10','10 điểm · Tự ăn độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc hoặc nuôi ăn qua ống']]},
 {id:'b1',name:'2. Tắm',guide:'Bao gồm vào/ra khu vực tắm, cởi/mặc quần áo và tự tắm toàn thân sau khi đã chuẩn bị nước.',options:[['5','5 điểm · Tự tắm độc lập sau khi chuẩn bị'],['0','0 điểm · Cần người khác trợ giúp khi tắm']]},
 {id:'b2',name:'3. Vệ sinh cá nhân',guide:'Rửa mặt, đánh răng, chải tóc, cạo râu và các thao tác chăm sóc cá nhân cơ bản.',options:[['5','5 điểm · Tự thực hiện độc lập'],['0','0 điểm · Cần người khác trợ giúp']]},
 {id:'b3',name:'4. Mặc / cởi quần áo',guide:'Bao gồm mặc/cởi quần áo, cài cúc, kéo khóa, mang giày dép và buộc dây giày.',options:[['10','10 điểm · Tự thực hiện độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc']]},
 {id:'b4',name:'5. Kiểm soát đại tiện',guide:'Khả năng tự chủ đại tiện; ghi nhận tình trạng mất kiểm soát và nhu cầu nhắc nhở.',options:[['10','10 điểm · Kiểm soát đại tiện'],['5','5 điểm · Đôi khi không kiểm soát hoặc cần nhắc nhở'],['0','0 điểm · Hoàn toàn không kiểm soát']]},
 {id:'b5',name:'6. Kiểm soát tiểu tiện',guide:'Khả năng tự chủ tiểu tiện; theo WS/T 431—2023, 0 điểm khi hoàn toàn không kiểm soát hoặc có ống thông tiểu lưu.',options:[['10','10 điểm · Kiểm soát tiểu tiện'],['5','5 điểm · Đôi khi không kiểm soát hoặc cần nhắc nhở'],['0','0 điểm · Không kiểm soát hoặc đặt ống thông tiểu']]},
 {id:'b6',name:'7. Sử dụng nhà vệ sinh',guide:'Di chuyển tới nhà vệ sinh, xử lý quần áo, vệ sinh sau đại/tiểu tiện và chỉnh trang.',options:[['10','10 điểm · Tự thực hiện độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc']]},
 {id:'b7',name:'8. Di chuyển giường – ghế',guide:'Chuyển từ nằm/ngồi trên giường sang ghế và ngược lại.',options:[['15','15 điểm · Tự chuyển độc lập'],['10','10 điểm · Cần trợ giúp một phần'],['5','5 điểm · Cần trợ giúp nhiều'],['0','0 điểm · Hoàn toàn phụ thuộc']]},
 {id:'b8',name:'9. Đi lại trên mặt phẳng',guide:'Khả năng đi bộ trên mặt phẳng tối thiểu 45 m; đánh giá mức trợ giúp thực tế.',options:[['15','15 điểm · Tự đi độc lập ≥45 m'],['10','10 điểm · Cần trợ giúp một phần'],['5','5 điểm · Cần trợ giúp nhiều'],['0','0 điểm · Hoàn toàn phụ thuộc']]},
 {id:'b9',name:'10. Lên xuống cầu thang',guide:'Khả năng tự lên và xuống liên tục khoảng 10–15 bậc thang.',options:[['10','10 điểm · Tự lên xuống độc lập'],['5','5 điểm · Cần trợ giúp một phần'],['0','0 điểm · Cần trợ giúp nhiều / phụ thuộc']]}
];
const result=(text,detail='',danger=false)=>({text,detail,danger});
function parseBP(value){const match=String(value??'').trim().match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);if(!match)return null;const systolic=Number(match[1]),diastolic=Number(match[2]);return systolic>diastolic?{systolic,diastolic}:null;}
function patientMetrics(){
 const p=state.patient||{};
 return {age:Number(p.patientAge),height:Number(p.patientHeight),weight:Number(p.patientWeight),gender:p.patientGender};
}
function predicted6MWD(method='none'){
 const {age,height,weight,gender}=patientMetrics();
 const validAge=(min,max)=>Number.isFinite(age)&&age>=min&&age<=max;
 const validHeight=Number.isFinite(height)&&height>=50&&height<=250;
 const validWeight=Number.isFinite(weight)&&weight>=10&&weight<=400;
 if(method==='none')return {value:null,formula:'Không sử dụng phương trình dự đoán; vẫn ghi nhận quãng đường thực tế và thời gian thực hiện.'};
 if(method==='enright1998'){
  if(!validAge(40,80)||!validHeight||!validWeight||!['Nam','Nữ'].includes(gender))
   return {value:null,formula:'Enright & Sherrill (1998): chỉ áp dụng trong nhóm nghiên cứu người khỏe mạnh 40–80 tuổi; cần đủ giới tính, chiều cao và cân nặng hợp lệ.'};
  const value=gender==='Nam'?(7.57*height)-(5.02*age)-(1.76*weight)-309:(2.11*height)-(2.29*weight)-(5.78*age)+667;
  const formula=gender==='Nam'?'Nam: (7,57 × chiều cao cm) − (5,02 × tuổi) − (1,76 × cân nặng kg) − 309.':'Nữ: (2,11 × chiều cao cm) − (2,29 × cân nặng kg) − (5,78 × tuổi) + 667.';
  if(!Number.isFinite(value)||value<=0)return {value:null,formula:'Kết quả dự đoán không hợp lệ; kiểm tra lại dữ liệu nhân trắc.'};
  return {value,formula:`Enright & Sherrill 1998 · ${formula} Nghiên cứu trên người khỏe mạnh 40–80 tuổi; không ngoại suy ngoài nhóm nghiên cứu.`};
 }
 if(method==='manual')return {value:null,formula:'Nhập phương trình khác: cần quãng đường dự đoán dương và nguồn phương trình cụ thể.'};
 return {value:null,formula:'Hồ sơ cũ chưa lưu phương pháp dự đoán. Không tự gán phương pháp; chọn phương pháp có căn cứ hoặc chọn không tính dự đoán.'};
}
function walkMethod(v){return v?.predMethod||'legacy-unknown';}
function walkPrediction(v){
 const method=walkMethod(v);
 if(method==='manual'){
  const ref=Number(v.ref),source=String(v.refsrc??'').trim();
  if(!has(v,'ref')||!Number.isFinite(ref)||ref<=0||!source)return {value:null,formula:'Nhập thủ công chưa hợp lệ: cần quãng đường dự đoán là số dương và ghi rõ nguồn phương trình.'};
  return {value:ref,formula:`Quãng đường dự đoán do người dùng nhập. Nguồn phương trình: ${source}.`};
 }
 return predicted6MWD(method);
}
function walkSafetyMessages(v){
 const messages=[];
 if(has(v,'prehr')&&Number(v.prehr)>120)messages.push('CẢNH BÁO: Mạch nghỉ trước test >120 lần/phút; cần bác sĩ đánh giá chống chỉ định tương đối trước khi thực hiện.');
 const bp=parseBP(v.prebp);
 if(has(v,'prebp')&&!bp)messages.push('Kiểm tra huyết áp trước test: nhập đúng tâm thu/tâm trương, tâm thu phải lớn hơn tâm trương (ví dụ 120/80).');
 if(bp&&(bp.systolic>180||bp.diastolic>100))messages.push(`CẢNH BÁO: Huyết áp trước test ${bp.systolic}/${bp.diastolic} mmHg vượt ngưỡng chống chỉ định tương đối trong QĐ 2131/QĐ-BYT 2026 (>180 tâm thu hoặc >100 tâm trương); cần bác sĩ xem xét.`);
 const post=parseBP(v.postbp);
 if(has(v,'postbp')&&!post)messages.push('Kiểm tra huyết áp sau test: nhập đúng tâm thu/tâm trương, tâm thu phải lớn hơn tâm trương (ví dụ 120/80).');
 const during=range(1,6).filter(i=>has(v,'sp'+i)).map(i=>({minute:i,value:Number(v['sp'+i])}));
 const low=during.filter(x=>x.value<80).sort((a,b)=>a.value-b.value)[0];
  if(low)messages.push(`CẢNH BÁO AN TOÀN: SpO₂ ${low.value}% tại phút ${low.minute} (<80%). Theo ERS/ATS, cần dừng nghiệm pháp và đánh giá/xử trí theo quy trình; không chờ hoàn tất các trường khác.`);
  if(has(v,'lowest')&&Number(v.lowest)<80&&(!low||Number(v.lowest)!==low.value)){
   const matching=during.find(x=>x.value===Number(v.lowest));
   messages.push(`CẢNH BÁO AN TOÀN: SpO₂ thấp nhất ghi nhận ${v.lowest}%${matching?` tại phút ${matching.minute}`:has(v,'lowestTime')?` tại ${v.lowestTime}`:' (chưa ghi được thời điểm cụ thể)'} (<80%). Cần dừng nghiệm pháp và đánh giá/xử trí theo quy trình.`);
  }
 return messages;
}
function walkExtra(v){
 if(v.permission!=='Có')return 'Chưa được phép thực hiện nghiệm pháp.';
 if(Number(v.track)<20||Number(v.track)>50)return 'Chiều dài hành lang theo QĐ 2131/QĐ-BYT 2026: khuyến nghị tối thiểu 30 m; tùy điều kiện cơ sở có thể chấp nhận 20–50 m.';
 if(!Number.isFinite(Number(v.dist))||Number(v.dist)<0)return 'Quãng đường thực tế phải là số không âm.';
 if(!Number.isFinite(Number(v.duration))||Number(v.duration)<=0||Number(v.duration)>360)return 'Thời gian thực hiện phải lớn hơn 0 và không quá 360 giây.';
 if(Number(v.duration)<360&&!String(v.reason??'').trim())return 'Ghi lý do kết thúc nghiệm pháp trước 6 phút.';
 if(!parseBP(v.prebp))return 'Huyết áp trước test không hợp lệ; nhập dạng tâm thu/tâm trương và bảo đảm tâm thu lớn hơn tâm trương.';
 if(!parseBP(v.postbp))return 'Huyết áp sau test không hợp lệ; nhập dạng tâm thu/tâm trương và bảo đảm tâm thu lớn hơn tâm trương.';
 if(has(v,'lowestTime')){const match=String(v.lowestTime).trim().match(/^(\d{1,2}):([0-5]\d)$/);if(!match||Number(match[1])*60+Number(match[2])>Number(v.duration))return 'Thời điểm SpO₂ thấp nhất phải theo dạng phút:giây và nằm trong thời gian thực hiện đã ghi.';}
 if(Number(v.resttime||0)>Number(v.duration))return 'Tổng thời gian nghỉ không thể lớn hơn thời gian thực hiện đã ghi.';
 if(Number(v.rest||0)>0&&!has(v,'resttime'))return 'Đã ghi có lần nghỉ; nhập tổng thời gian nghỉ hoặc nhập 0 nếu chưa ghi được thời gian.';
 if(has(v,'resttime')&&Number(v.resttime)>0&&Number(v.rest||0)===0)return 'Có tổng thời gian nghỉ nhưng số lần nghỉ đang là 0; kiểm tra lại.';
 const method=walkMethod(v);
 if(method==='legacy-unknown')return 'Hồ sơ cũ chưa lưu phương pháp dự đoán. Chọn phương trình có căn cứ hoặc “Không tính dự đoán”; không tự gán công thức.';
 if(method==='manual'&&(!has(v,'ref')||!Number.isFinite(Number(v.ref))||Number(v.ref)<=0||!String(v.refsrc??'').trim()))return 'Với phương pháp nhập thủ công, cần quãng đường dự đoán dương và nguồn phương trình cụ thể.';
 if(has(v,'lowest')){
  const recorded=range(1,6).filter(i=>has(v,'sp'+i)).map(i=>({key:'sp'+i,value:Number(v['sp'+i])}));
  const higher=recorded.find(item=>Number(v.lowest)>item.value);
  if(higher)return `SpO₂ thấp nhất trong test (${v.lowest}%) cao hơn số đo cùng giai đoạn ${higher.key} (${higher.value}%). Kiểm tra lại số liệu; không đối chiếu với SpO₂ trước hoặc sau test.`;
 }
 if(has(v,'laps')&&!has(v,'partial'))return 'Đã nhập số vòng hoàn chỉnh nhưng chưa ghi đoạn cuối; nhập 0 nếu không có đoạn cuối.';
 if(has(v,'partial')&&!has(v,'laps'))return 'Đã nhập đoạn cuối nhưng chưa nhập số vòng hoàn chỉnh; nhập số vòng hoặc ghi rõ không đếm được.';
 const track=Number(v.track),partial=has(v,'partial')?Number(v.partial):null;
 if(partial!==null&&partial>=2*track)return 'Đoạn cuối phải nhỏ hơn một vòng hoàn chỉnh (2 × chiều dài hành lang); nếu đủ vòng, tăng số vòng hoàn chỉnh.';
 if(has(v,'laps')&&has(v,'partial')){const calculated=Number(v.laps)*2*track+partial;if(Math.abs(calculated-Number(v.dist))>1)return `Số vòng và quãng đường không khớp: ${v.laps} × 2 × ${track} + ${partial} = ${calculated.toFixed(1)} m, khác tổng quãng đường đã nhập (${v.dist} m).`}
 return '';
}
function newsComponentScores(v){
 const score={},valid=(key,min,max)=>has(v,key)&&Number.isFinite(Number(v[key]))&&Number(v[key])>=min&&Number(v[key])<=max;
 if(valid('rr',1,100)){const x=Number(v.rr);score.rr=x<=8||x>=25?3:x<=11?1:x<=20?0:2;}
 if(valid('spo',1,100)&&['1','2'].includes(v.scale)&&(v.scale==='1'||['Có','Không'].includes(v.oxy))){
  const x=Number(v.spo);
  if(v.scale==='1')score.spo=x<=91?3:x<=93?2:x<=95?1:0;
  else score.spo=x<=83?3:x<=85?2:x<=87?1:x<=92?0:v.oxy==='Có'?(x<=94?1:x<=96?2:3):0;
 }
 if(['Có','Không'].includes(v.oxy))score.oxygen=v.oxy==='Có'?2:0;
 if(valid('bp',30,300)){const x=Number(v.bp);score.bp=x<=90?3:x<=100?2:x<=110?1:x<=219?0:3;}
 if(valid('hr',10,300)){const x=Number(v.hr);score.hr=x<=40?3:x<=50?1:x<=90?0:x<=110?1:x<=130?2:3;}
 if(['A – Tỉnh táo','C – Lú lẫn mới','V – Đáp ứng lời nói','P – Đáp ứng đau','U – Không đáp ứng'].includes(v.alert))score.consciousness=v.alert==='A – Tỉnh táo'?0:3;
 if(valid('temp',25,45)){const x=Number(v.temp);score.temp=x<=35?3:x<=36?1:x<=38?0:x<=39?1:2;}
 return score;
}
function news(v){
 const a=newsComponentScores(v),keys=['rr','spo','oxygen','bp','hr','consciousness','temp'];
 const total=keys.reduce((sum,key)=>sum+(a[key]??0),0),single=keys.some(key=>a[key]===3);
 const urgency=total>=7?'Tổng điểm ≥7: cần đáp ứng cấp cứu theo quy trình NEWS2.':total>=5?'Tổng điểm 5–6: cần đánh giá khẩn và tăng cường theo dõi.':single?'Có một thông số đạt 3 điểm: cần đánh giá khẩn theo quy trình dù tổng điểm thấp.':'Tổng điểm 0–4: nguy cơ thấp theo NEWS2; vẫn phải đánh giá lâm sàng và theo dõi.';
 const labels={rr:'Nhịp thở',spo:'SpO₂',oxygen:'Oxy bổ sung',bp:'HA tâm thu',hr:'Mạch',consciousness:'Tri giác',temp:'Nhiệt độ'};
 const details=keys.filter(key=>a[key]!==undefined).map(key=>`${labels[key]} ${a[key]}`).join(' · ');
 return result(`${total} điểm NEWS2`,`${details}. ${urgency}`,total>=5||single);
}
function newsPartial(v){
 const a=newsComponentScores(v);if(v.scale==='2'&&!v.scaleConfirmed)delete a.spo;const labels={rr:'Nhịp thở',spo:'SpO₂',oxygen:'Oxy bổ sung',bp:'HA tâm thu',hr:'Mạch',consciousness:'Tri giác',temp:'Nhiệt độ'};
 const entries=Object.keys(labels).filter(key=>a[key]!==undefined);
 const alerts=entries.filter(key=>a[key]===3).map(key=>labels[key]);
 const detail=entries.length?entries.map(key=>`${labels[key]}: ${a[key]} điểm`).join(' · '):'Chưa có thông số hợp lệ để tính điểm thành phần.';
 const scaleUnconfirmed=v.scale==='2'&&!v.scaleConfirmed;
 const subtotal=entries.filter(key=>!(scaleUnconfirmed&&key==='spo')).reduce((sum,key)=>sum+a[key],0);
 const lowerBound=subtotal>=7?' Tổng các thành phần hợp lệ đã ghi nhận ≥7 điểm; tổng NEWS2 cuối cùng không thể thấp hơn mức này, cần đáp ứng cấp cứu theo quy trình.':subtotal>=5?' Tổng các thành phần hợp lệ đã ghi nhận ≥5 điểm; tổng NEWS2 cuối cùng không thể thấp hơn mức này, cần đánh giá khẩn.':'';
 const urgent=alerts.length?` CẢNH BÁO: ${alerts.join(', ')} đang đạt 3 điểm thành phần; cần đánh giá khẩn, không chờ đủ tổng điểm.`:'';
 const scaleNote=scaleUnconfirmed?' SpO₂ Scale 2 chưa được xác nhận chỉ định; điểm SpO₂ chưa được cộng vào tổng thành phần hợp lệ.':'';
 return result('Chưa đủ dữ liệu để tính tổng NEWS2',detail+` Tổng thành phần hợp lệ đã biết: ${subtotal} điểm (không phải tổng NEWS2).`+lowerBound+urgent+scaleNote,alerts.length>0||subtotal>=5);
}
const defs=[
{id:'news2',title:'NEWS2',sub:'Cảnh báo diễn biến xấu',category:'An toàn & toàn thân',hint:'Dùng cho người lớn. Chỉ chọn SpO₂ Scale 2 khi có suy hô hấp tăng CO₂ được xác nhận và chỉ định của bác sĩ; theo chỉ định.',source:['Royal College of Physicians – NEWS2, chart and escalation guidance','https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/'],fields:[num('rr','Nhịp thở (lần/phút)',1,100),num('spo','SpO₂ (%)',1,100),sel('scale','Thang SpO₂',[['1','Scale 1 – thông thường'],['2','Scale 2 – theo chỉ định bác sĩ']]),sel('oxy','Đang bổ sung oxy?',choices('Không','Có')),txt('flow','Thiết bị / lưu lượng oxy (nếu có)'),num('bp','Huyết áp tâm thu (mmHg)',30,300),num('hr','Mạch (lần/phút)',10,300),num('temp','Nhiệt độ (°C)',25,45,.1),sel('alert','Tri giác ACVPU',choices('A – Tỉnh táo','C – Lú lẫn mới','V – Đáp ứng lời nói','P – Đáp ứng đau','U – Không đáp ứng'))],calc:news,extra:v=>v.scale==='2'&&!v.scaleConfirmed?'Xác nhận có chỉ định của bác sĩ cho SpO₂ Scale 2.':v.oxy==='Có'&&!v.flow?.trim()?'Ghi thiết bị và lưu lượng oxy đang sử dụng.':''},
{id:'gcs',title:'GCS',sub:'Ý thức Glasgow',category:'An toàn & toàn thân',hint:'Đánh giá đáp ứng tốt nhất. NT = không thể kiểm tra, không quy đổi thành 1 và không cộng tổng khi có NT. Báo ngay nếu tri giác giảm mới xuất hiện.',source:['Glasgow Coma Scale – Assessment aid','https://www.glasgowcomascale.org/'],fields:[selCards('e','E – Mở mắt',[['4','4 – Tự nhiên'],['3','3 – Theo âm thanh'],['2','2 – Khi kích thích áp lực'],['1','1 – Không đáp ứng'],['NT','NT – Không thể kiểm tra']]),selCards('v','V – Lời nói',[['5','5 – Định hướng tốt'],['4','4 – Lú lẫn'],['3','3 – Từ rời rạc'],['2','2 – Âm thanh không thành lời'],['1','1 – Không đáp ứng'],['NT','NT – Không thể kiểm tra']]),selCards('m','M – Vận động',[['6','6 – Làm theo lệnh'],['5','5 – Định vị kích thích'],['4','4 – Gấp bình thường, rút lui khỏi kích thích áp lực'],['3','3 – Gấp bất thường'],['2','2 – Duỗi'],['1','1 – Không đáp ứng'],['NT','NT – Không thể kiểm tra']]),txt('ntReason','Lý do không thể kiểm tra (bắt buộc nếu có NT)',false)],calc:v=>{const parts=[['e',4],['v',5],['m',6]],nt=parts.some(([k])=>v[k]==='NT'),reduced=parts.some(([k,max])=>v[k]!=='NT'&&Number(v[k])<max),s=`E${v.e} V${v.v} M${v.m}`;if(nt)return result(s,`Không tính tổng vì có thành phần NT. ${reduced?'Có thành phần đánh giá được thấp hơn mức tối đa; đối chiếu mức nền và diễn biến.':''} ${v.ntReason?`Lý do NT: ${v.ntReason}`:'Cần ghi lý do không thể kiểm tra.'}`.trim(),reduced);const t=sum(v,['e','v','m']);return result(`${t}/15 — ${s}`,t===15?'Điểm tối đa.':'Giảm điểm ý thức; đối chiếu mức nền và báo nhân viên phụ trách khi thay đổi.',t<15)}},
{id:'bmi',title:'BMI',sub:'Dinh dưỡng & thể trạng',category:'An toàn & toàn thân',hint:'Chỉ phân loại theo ngưỡng người trưởng thành (≥18 tuổi). Phân loại Châu Á–TBD theo WPRO 2000 là ngưỡng hành động tham chiếu, không phải phân loại WHO chung; WHO 2004 giữ phân loại quốc tế và nêu mốc nguy cơ 23 và 27,5 kg/m². Không dùng BMI đơn độc để chẩn đoán suy dinh dưỡng.',source:['WHO – BMI / dinh dưỡng','https://apps.who.int/nutrition/landscape/help.aspx?helpid=420'],sourceExtra:[['WHO WPRO Library – The Asia-Pacific perspective (2000)','https://library.wpro.who.int/cgi-bin/koha/opac-detail.pl?biblionumber=5128'],['WHO Expert Consultation 2004 – BMI Asian populations','https://pubmed.ncbi.nlm.nih.gov/14726171/'],['GLIM 2019 consensus – weight loss criterion','https://pmc.ncbi.nlm.nih.gov/articles/PMC6438340/']],fields:[num('kg','Cân nặng hiện tại (kg)',10,400,.1),num('cm','Chiều cao (cm)',50,250,.1),num('old','Cân nặng 6 tháng trước (kg)',10,400,.1,false),sel('unintentional','Sụt cân có không chủ ý?',choices('Có','Không','Chưa rõ'),false)],calc:v=>{const b=Number(v.kg)/((Number(v.cm)/100)**2),loss=has(v,'old')?((Number(v.old)-Number(v.kg))/Number(v.old))*100:null;const who=b<18.5?'Thiếu cân':b<25?'Bình thường':b<30?'Thừa cân':'Béo phì';const asia=b<18.5?'Thiếu cân':b<23?'Bình thường':b<25?'Thừa cân / nguy cơ tăng':b<30?'Béo phì độ I':'Béo phì độ II';const age=Number(state.patient?.patientAge);if(!Number.isFinite(age)||age<18)return result(`${b.toFixed(2)} kg/m²`,`Đã ghi nhận BMI. Chưa phân loại người trưởng thành vì tuổi chưa được xác nhận ≥18; không áp dụng ngưỡng người lớn cho trẻ em.`);const notes=[`WHO chung: ${who}.`,`WPRO Châu Á–TBD (2000): ${asia}.`,`WHO Expert Consultation 2004: mốc hành động tăng nguy cơ 23,0 và nguy cơ cao 27,5 kg/m²; không thay thế phân loại WHO quốc tế.`];let danger=false;if(loss!==null){notes.push(`Thay đổi cân nặng 6 tháng: ${loss.toFixed(1)}% ${loss>5&&v.unintentional==='Có'?'— sụt cân không chủ ý >5% trong 6 tháng, đạt một tiêu chí hình thái GLIM; cần thêm tiêu chí nguyên nhân, không tự kết luận suy dinh dưỡng.':loss>5?'— sụt cân >5% nhưng chưa xác định tính không chủ ý; không tự áp tiêu chí GLIM.':loss>0?'— giảm cân nhưng chưa vượt ngưỡng >5% trong 6 tháng.':'— không ghi nhận giảm cân.'}`);if(loss>5&&v.unintentional==='Có')danger=true;}return result(`${b.toFixed(2)} kg/m²`,notes.join(' '),danger)}},
{id:'mmrc',title:'mMRC',sub:'Khó thở khi hoạt động · 5 mức độ',category:'Triệu chứng hô hấp',hint:'Chọn MỘT mô tả phù hợp nhất với mức khó thở thường ngày của người bệnh. Không yêu cầu người bệnh đi thử để lấy điểm. Có thể ghi thêm điểm nền trước đợt cấp để so sánh, nếu có dữ liệu.',source:['QĐ 2131/QĐ-BYT 2026 · Phụ lục 3 (bản đăng lại)','https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Quyet-dinh-2131-QD-BYT-2026-Tai-lieu-Huong-dan-chan-doan-benh-phoi-tac-nghen-man-tinh-715206.aspx'],fields:[sel('score','Mức khó thở hiện tại',[['0','0 — Chỉ khó thở khi gắng sức mạnh'],['1','1 — Thở gấp khi đi vội trên đường bằng hoặc lên dốc nhẹ'],['2','2 — Đi chậm hơn người cùng tuổi vì khó thở hoặc phải dừng để thở khi đi với tốc độ của chính mình trên đường bằng'],['3','3 — Phải dừng lại để thở sau khoảng 100 m hoặc vài phút đi bộ trên đường bằng'],['4','4 — Quá khó thở để rời khỏi nhà hoặc khó thở khi thay quần áo']]),sel('baseline','Điểm trước đợt cấp (nếu biết)',opt(range(0,4)),false)],calc:v=>result(`mMRC ${v.score}/4`,Number(v.score)>=2?'mMRC ≥2: nhiều triệu chứng khó thở.': 'mMRC 0–1: ít triệu chứng khó thở.') },
{id:'act',title:'ACT',sub:'Trắc nghiệm kiểm soát hen',source:['ATS · Asthma Control Test','https://www.thoracic.org/members/assemblies/assemblies/srn/questionaires/act.php'],fields:actLabels.map((l,i)=>selCards('q'+i,l,actOptions[i].map((a,j)=>[String(j+1),String(j+1)+' — '+a])))},
{id:'borg',title:'Borg CR10',sub:'Khó thở và mỏi cơ 0–10',category:'Triệu chứng hô hấp',hint:'Người bệnh tự lượng giá khó thở và mỏi chân riêng biệt. Các khuôn mặt và màu sắc chỉ là hỗ trợ nhìn, không phải neo điểm chuẩn hóa. Mức 6 và 8 không có mô tả lời nói trong Phụ lục 8.',source:['QĐ 2131/QĐ-BYT 2026 · Phụ lục 8 (Borg CR10; bản đăng lại)','https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Quyet-dinh-2131-QD-BYT-2026-Tai-lieu-Huong-dan-chan-doan-benh-phoi-tac-nghen-man-tinh-715206.aspx'],sourceExtra:[['NIH NINDS – Borg Rating of Perceived Exertion','https://cde-fe.ninds.nih.gov/ninds/noc-report/F1805/Borg%20Rating%20of%20Perceived%20Exertion%20%28RPE%29%20Scale']],fields:[sel('context','Thời điểm',choices('Lúc nghỉ','Trong vận động','Sau vận động')),selCards('dysp','Mức độ khó thở',cr),selCards('fatigue','Mức độ mỏi chân',cr)],calc:v=>result(`Khó thở ${v.dysp}/10 · Mỏi chân ${v.fatigue}/10`,v.context)},
{id:'vas',title:'VAS đau',sub:'Cường độ đau',category:'Triệu chứng hô hấp',hint:'Ghi vị trí số hóa do người bệnh chỉ trên thang 0–100 (0 = không đau; 100 = đau tối đa), quy đổi thành mm. Chiều dài hiển thị thay đổi theo thiết bị; không khẳng định thanh trượt vật lý dài 100 mm. Nếu chỉ hỏi số 0–10 bằng lời, đó là NRS.',source:['European Society for Emergency Medicine – Acute Pain Guideline, VAS 100 mm','https://eusem.org/images/EUSEM_EPI_GUIDELINES_MARCH_2020.pdf'],fields:[slider('pain','Mức đau hiện tại (vị trí số hóa 0–100)',0,10,.1,true,'cm quy đổi',{min:'0 cm · Không đau',max:'10 cm · Đau tệ nhất có thể tưởng tượng',help:'Thanh trượt số hóa chuẩn hóa vị trí 0–100; hiển thị cm/mm quy đổi. Chiều dài hiển thị thay đổi theo màn hình, không phải thước vật lý 100 mm. Nếu hỏi chọn số bằng lời, đó là NRS.'}),txt('location','Vị trí đau'),sel('timing','Thời điểm / hoàn cảnh đau',choices('Lúc nghỉ','Khi vận động','Khi ho hoặc hít sâu','Liên tục')),txt('trigger','Yếu tố làm tăng / giảm đau')],calc:v=>{const mm=Number(v.pain)*10;return result(`${mm.toFixed(0)} mm / 100 mm (${Number(v.pain).toFixed(1)} cm)`,mm===0?'Không đau.':'Cường độ đau được đo từ mốc 0 đến vị trí người bệnh đánh dấu trên đường VAS.')}},
{id:'rpe',title:'Borg RPE 6–20',sub:'Mức độ gắng sức toàn thân',category:'Khả năng vận động',hint:'Tự lượng giá mức gắng sức tại thời điểm ghi. Không yêu cầu vận động chỉ để lấy điểm khi bệnh nhân đang sốt hoặc chưa ổn định.',source:['British Heart Foundation – Borg RPE Scale 6–20','https://www.bhf.org.uk/-/media/files/information-and-support/cardiac-rehab/rpescale.pdf'],fields:[sel('context','Thời điểm',choices('Lúc nghỉ','Trong vận động','Sau vận động')),slider('score','Mức độ gắng sức theo Borg RPE',6,20,1,true,'điểm',{min:'6 · Không gắng sức',max:'20 · Gắng sức tối đa',ticks:range(6,20),anchors:[['6','Không gắng sức'],['7','Cực nhẹ'],['9','Rất nhẹ'],['11','Nhẹ'],['13','Hơi nặng'],['15','Nặng'],['17','Rất nặng'],['19','Cực nặng'],['20','Tối đa']],help:'Chọn mức bệnh nhân tự cảm nhận tại đúng thời điểm ghi nhận; không tạo gắng sức chỉ để lấy điểm.'}),txt('activity','Hoạt động đang / vừa thực hiện')],calc:v=>{const n=Number(v.score),labels={6:'Không gắng sức',7:'Cực nhẹ',9:'Rất nhẹ',11:'Nhẹ',13:'Hơi nặng',15:'Nặng',17:'Rất nặng',19:'Cực nặng',20:'Gắng sức tối đa'};const band=labels[n]||'Mức trung gian giữa các mô tả chuẩn';return result(`${v.score}/20 điểm`,`${v.context} · ${band}. Ghi nhận cùng hoạt động, triệu chứng và dấu hiệu sinh tồn.`)}},
{id:'walk',title:'6MWT',sub:'Nghiệm pháp đi bộ 6 phút',category:'Khả năng vận động',guard:true,hint:'Nghiệm pháp gắng sức; chỉ thực hiện khi đã sàng lọc chống chỉ định, người bệnh ổn định, có nhân viên được đào tạo giám sát và phương tiện xử trí cấp cứu. Chống chỉ định tuyệt đối theo hướng dẫn Bộ Y tế 2026: đau ngực không ổn định hoặc nhồi máu cơ tim trong 1 tháng gần đây. Cần bác sĩ xem xét nếu mạch nghỉ >120 lần/phút, HA tâm thu >180 mmHg hoặc tâm trương >100 mmHg. Hành lang thẳng, phẳng, khuyến nghị ≥30 m; có thể chấp nhận 20–50 m tùy điều kiện cơ sở; thận trọng khi <30 m. Ghi rõ oxy, dụng cụ trợ giúp, số vòng, thời gian nghỉ, SpO₂ thấp nhất và Borg trước/sau. Dừng ngay nếu đau ngực, khó thở dữ dội không hồi phục, co thắt chân, choáng/lảo đảo, vã mồ hôi hoặc tái nhợt; dừng khi SpO₂ <80% theo ERS/ATS. Đồng hồ vẫn chạy khi người bệnh nghỉ; ghi thời điểm nghỉ và đi lại. Chiều dài hành lang nhập theo một chiều; một vòng hoàn chỉnh là lượt đi và về.',source:['QĐ 2131/QĐ-BYT 2026 · Phụ lục 8 (bản đăng lại; chưa xác minh bản ký gốc)','https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Quyet-dinh-2131-QD-BYT-2026-Tai-lieu-Huong-dan-chan-doan-benh-phoi-tac-nghen-man-tinh-715206.aspx'],sourceExtra:[['ERS/ATS Technical Standard 2014 · 6MWT protocol / nadir SpO₂ / stop <80%','https://publications.ersnet.org/content/erj/44/6/1428'],['Jenkins et al. 2009 · original study · PubMed','https://pubmed.ncbi.nlm.nih.gov/19925174/'],['Enright & Sherrill 1998 · PubMed','https://pubmed.ncbi.nlm.nih.gov/9817683/']],fields:[sel('permission','Đã sàng lọc chống chỉ định và được bác sĩ / người phụ trách cho phép?',choices('Có','Chưa')),num('track','Chiều dài hành lang một chiều (m)',20,50,.5),num('dist','Tổng quãng đường thực tế (m)',0,2000,.1),num('laps','Số vòng hoàn chỉnh (nếu có)',0,100,1,false),num('partial','Quãng đường vòng cuối (m; nếu có)',0,100,.1,false),num('duration','Thời gian thực hiện (giây)',0,360),num('rest','Số lần nghỉ',0,100),num('resttime','Tổng thời gian nghỉ (giây)',0,360,1,false),txt('reason','Lý do nghỉ / dừng sớm'),txt('assist','Oxy thường ngày và khi test; lưu lượng, dụng cụ, cách mang theo',true),group('Trước nghiệm pháp · sau nghỉ ít nhất 10 phút'),num('prehr','Mạch trước (lần/phút)',10,300),num('presp','SpO₂ trước (%)',1,100),txt('prebp','Huyết áp trước (mmHg, dạng 120/80)',true),num('prerr','Nhịp thở trước (lần/phút)',1,100),sel('predy','Borg khó thở trước',cr),sel('prefat','Borg mệt chân trước',cr),group('Trong nghiệm pháp · ghi SpO₂ và mạch theo phút nếu có'),...range(1,6).flatMap(i=>[num('sp'+i,`SpO₂ phút ${i} (%)`,1,100,1,false),num('hr'+i,`Mạch phút ${i} (lần/phút)`,10,300,1,false)]),num('lowest','SpO₂ thấp nhất trong test (%)',1,100),txt('lowestTime','Thời điểm SpO₂ thấp nhất (phút:giây, nếu có)',false),txt('events','Diễn biến / triệu chứng trong test'),group('Sau nghiệm pháp'),num('posthr','Mạch ngay sau (lần/phút)',10,300),num('postsp','SpO₂ ngay sau (%)',1,100),txt('postbp','Huyết áp sau (mmHg, dạng 120/80)',true),num('postrr','Nhịp thở sau (lần/phút)',1,100),sel('postdy','Borg khó thở sau',cr),sel('postfat','Borg mệt chân sau',cr),num('recovery','Thời gian hồi phục (phút)',0,120,.1,false),selCards('predMethod','Phương pháp tính 6MWD dự đoán',[['byt2026','Bộ Y tế · QĐ 2131/2026'],['enright1998','Enright & Sherrill · 1998'],['manual','Nhập từ phương trình khác'],['none','Không tính dự đoán'],['legacy-unknown','Hồ sơ cũ – chưa xác định phương pháp']],true),num('ref','Quãng đường dự đoán (m; nhập khi chọn phương pháp thủ công)',1,2000,.1,false),num('prevDist','Quãng đường lần đánh giá trước (m; nếu có)',0,2000,.1,false),txt('refsrc','Nguồn phương trình dự đoán (bắt buộc khi nhập thủ công)'),txt('complication','Biến chứng / xử trí (nếu có)'),txt('conclusion','Nhận xét / kết luận lâm sàng')],extra:walkExtra,calc:v=>{
 const prediction=walkPrediction(v),predicted=prediction.value,safety=walkSafetyMessages(v);
 const fullTest=Number(v.duration)===360;
 let detail=`${fullTest?'Hoàn thành đủ 6 phút.':`Kết thúc sau ${v.duration} giây; ghi nhận quãng đường và lý do dừng, không diễn giải như test đủ 6 phút.`} ${Number(v.track)<30?'Hành lang dưới 30 m; ghi rõ điều kiện và thận trọng khi so sánh. ':''}`;
 if(has(v,'resttime'))detail+=`Tổng thời gian nghỉ (đồng hồ vẫn chạy): ${v.resttime} giây. `;
 if(has(v,'laps')&&has(v,'partial')){const calculated=Number(v.laps)*2*Number(v.track)+Number(v.partial);detail+=`Đối chiếu quãng đường: ${v.laps} vòng × 2 × ${v.track} m + đoạn cuối ${v.partial} m = ${calculated.toFixed(1)} m. `;}
 if(predicted&&predicted>0){detail+=`Quãng đường dự đoán ${predicted.toFixed(1)} m. ${fullTest?`Đạt ${(Number(v.dist)/predicted*100).toFixed(1)}% dự đoán. `:'Không tính tỷ lệ dự đoán vì test kết thúc trước 6 phút. '}${prediction.formula}`;}
 else detail+=prediction.formula;
 if(has(v,'prevDist'))detail+=` Quãng đường lần trước đã ghi: ${v.prevDist} m; chỉ so sánh khi quy trình, hành lang, oxy, dụng cụ trợ giúp và điều kiện test tương đương.`;
 if(safety.length)detail+=' '+safety.join(' ');
 detail+=' Các số đo theo phút là ghi nhận thủ công, không thay thế theo dõi SpO₂ liên tục.';
 return result(`${v.dist} m / ${v.duration} giây`,detail,safety.some(x=>x.includes('CẢNH BÁO'))||Number(v.duration)<360)
}},
{id:'fim',title:'FIM',sub:'Độc lập chức năng · 18 mục',category:'Khả năng vận động',hint:'Ghi điểm dựa trên phiếu FIM chuẩn và quan sát hoạt động thực tế. 7 độc lập hoàn toàn; 6 có điều chỉnh; 5 giám sát; 4–1 mức trợ giúp tăng dần. Đây là công cụ nhập điểm hỗ trợ học tập, không phải bản FIM được cấp phép.',source:['',''],fields:fimLabels.flatMap((l,i)=>[...([0,6,8,11,13,15].includes(i)?[group(({0:'Tự chăm sóc',6:'Kiểm soát cơ tròn',8:'Dịch chuyển',11:'Di chuyển',13:'Giao tiếp',15:'Nhận thức xã hội'})[i])]:[]),sel('q'+i,`${i+1}. ${l}`,fim)]),calc:v=>result(`${sum(v,fimLabels.map((_,i)=>'q'+i))}/126 điểm`,`Vận động ${sum(v,range(0,12).map(i=>'q'+i))}/91 · Nhận thức ${sum(v,range(13,17).map(i=>'q'+i))}/35. Điểm cao hơn phản ánh độc lập hơn; xem từng mục.`)},
 {id:'barthel',title:'Barthel',sub:'Chỉ số độc lập hoạt động hằng ngày · 10 mục / 100 điểm',category:'Khả năng vận động',hint:'Đánh giá 10 hoạt động sinh hoạt hằng ngày dựa trên khả năng thực hiện thực tế. Chọn một mức điểm cho mỗi mục. Theo WS/T 431—2023: ≤40 phụ thuộc nặng; 41–60 phụ thuộc trung bình; 61–99 phụ thuộc nhẹ; 100 không phụ thuộc. Đây là mức tự chăm sóc theo Barthel, không tự động thay thế quyết định phân cấp chăm sóc của cơ sở.',source:['WS/T 431—2023 · Phụ lục A: Barthel Index','https://www.nhc.gov.cn/wjw/pjl/202309/7e933e1560ef4b5c970db5facb74db63/files/1739783480846_74444.pdf'],fields:barthelItems.map(item=>selCards(item.id,item.name,item.options,true)),calc:v=>{const total=sum(v,barthelItems.map(item=>item.id));const band=total<=40?'Phụ thuộc nặng (≤40 điểm) · cần người khác chăm sóc toàn bộ':total<=60?'Phụ thuộc trung bình (41–60 điểm) · phần lớn cần người khác chăm sóc':total<=99?'Phụ thuộc nhẹ (61–99 điểm) · cần hỗ trợ một phần':'Không phụ thuộc (100 điểm) · không cần trợ giúp theo các mục Barthel';return result(`${total}/100 điểm`,band+' Đánh giá theo thực tế thực hiện từng hoạt động; ghi chú các yếu tố ảnh hưởng và điều kiện hỗ trợ.')}},
{id:'mrc',title:'MRC sức cơ',sub:'MRC Sum Score · 6 nhóm cơ hai bên / 60 điểm',category:'Khả năng vận động',guard:true,hint:'Đánh giá 6 nhóm cơ hai bên theo bậc 0–5 ở người bệnh tỉnh, hợp tác và làm theo lệnh được. NT = không thể kiểm tra, không quy đổi thành 0 và không cộng tổng khi có NT. Ngưỡng MRC Sum Score <48/60 chỉ có căn cứ trong bối cảnh ICU-acquired weakness; không áp dụng cho mọi người bệnh PHCN.',source:['UKRI – MRC Muscle Scale','https://www.ukri.org/councils/mrc/facilities-and-resources/find-an-mrc-facility-or-resource/mrc-muscle-scale/'],sourceExtra:[['ICU-acquired weakness review – MRC Sum Score <48/60','https://pmc.ncbi.nlm.nih.gov/articles/PMC4526175/']],fields:[...['Dạng vai','Gấp khuỷu','Duỗi cổ tay','Gấp háng','Duỗi gối','Gấp mu cổ chân'].flatMap((name,i)=>[sel(`r${i}`,`${name} – Phải`,[...mrc,['NT','NT – Không thể kiểm tra']]),sel(`l${i}`,`${name} – Trái`,[...mrc,['NT','NT – Không thể kiểm tra']])]),sel('icuContext','Bối cảnh ICU (để diễn giải ngưỡng <48/60)',choices('Có','Không','Chưa xác định'),false)],calc:v=>{const groups=range(0,5),nt=groups.some(i=>v['r'+i]==='NT'||v['l'+i]==='NT');const rightKnown=groups.filter(i=>v['r'+i]!=='NT').reduce((a,i)=>a+Number(v['r'+i]),0),leftKnown=groups.filter(i=>v['l'+i]!=='NT').reduce((a,i)=>a+Number(v['l'+i]),0);const diff=Math.abs(rightKnown-leftKnown);if(nt){const names=['Dạng vai','Gấp khuỷu','Duỗi cổ tay','Gấp háng','Duỗi gối','Gấp mu cổ chân'];const missing=groups.flatMap(i=>[['r'+i,'Phải'],['l'+i,'Trái']]).filter(([k])=>v[k]==='NT').map(([k,side])=>`${names[Number(k.slice(1))]} (${side})`);return result('Không tính tổng MRC Sum Score',`Không thể kiểm tra: ${missing.join(', ')}. Các thành phần NT không được quy đổi thành 0; không tính tổng điểm.`,false)}const total=rightKnown+leftKnown,notes=[`Bên phải ${rightKnown}/30 · Bên trái ${leftKnown}/30 · Chênh lệch mô tả ${diff} điểm.`];let danger=false;if(v.icuContext==='Có'&&total<48){notes.push('MRC Sum Score <48/60 trong bối cảnh ICU: ngưỡng thường dùng để nhận diện ICU-acquired weakness; cần diễn giải cùng bệnh cảnh và khả năng hợp tác.');danger=true;}else if(v.icuContext!=='Có')notes.push('Không áp dụng cảnh báo <48/60 vì chưa xác nhận bối cảnh ICU.');return result(`${total}/60 điểm`,notes.join(' '),danger)}},
{id:'chest',title:'Giãn nở lồng ngực',sub:'Biên độ hô hấp tại 1 hoặc 3 mốc',category:'Khám chuyên biệt',guard:true,hint:'Đo bằng thước dây ở cùng tư thế và cùng mốc giải phẫu. Có thể ghi 3 mốc chuẩn (nách, ngang núm vú, mũi ức) hoặc chọn một mốc tùy chọn. Ứng dụng chỉ ghi nhận chênh lệch chu vi; không áp dụng ngưỡng <2,5 cm vì chưa xác minh được ngưỡng này cho mọi tuổi, giới và bệnh cảnh.',source:['Hướng dẫn thăm khám PHCN hô hấp; ghi nhận theo quy trình cơ sở',''],fields:[sel('mode','Cách đo',choices('3 mốc chuẩn','1 mốc tùy chọn')),sel('site','Mốc đo (khi chọn 1 mốc)',choices('Nách','Ngang núm vú','Mũi ức','Khác'),false),txt('customSite','Tên mốc khác (nếu chọn Khác)',false),num('in1','Nách – Chu vi hít vào tối đa (cm)',30,250,.1,false),num('out1','Nách – Chu vi thở ra tối đa (cm)',30,250,.1,false),num('in2','Ngang núm vú – Chu vi hít vào tối đa (cm)',30,250,.1,false),num('out2','Ngang núm vú – Chu vi thở ra tối đa (cm)',30,250,.1,false),num('in3','Mũi ức – Chu vi hít vào tối đa (cm)',30,250,.1,false),num('out3','Mũi ức – Chu vi thở ra tối đa (cm)',30,250,.1,false)],extra:v=>{const indexes=v.mode==='3 mốc chuẩn'?[1,2,3]:v.mode==='1 mốc tùy chọn'?[1]:[];if(!indexes.length)return 'Chọn cách đo: 3 mốc chuẩn hoặc 1 mốc tùy chọn.';if(v.mode==='1 mốc tùy chọn'&&!has(v,'site'))return 'Chọn mốc giải phẫu cần đo.';if(v.mode==='1 mốc tùy chọn'&&v.site==='Khác'&&!String(v.customSite??'').trim())return 'Ghi tên mốc giải phẫu tùy chọn.';for(const i of indexes){if(!has(v,'in'+i)||!has(v,'out'+i))return `Nhập đủ chu vi hít vào và thở ra tại mốc ${i}.`;if(Number(v['in'+i])<Number(v['out'+i]))return `Chu vi hít vào không được nhỏ hơn chu vi thở ra tại mốc ${i}.`;}return ''},calc:v=>{const indexes=v.mode==='3 mốc chuẩn'?[1,2,3]:[1],names=v.mode==='3 mốc chuẩn'?['Nách','Ngang núm vú','Mũi ức']:[v.site==='Khác'?v.customSite:v.site],values=indexes.map((i,j)=>({name:names[j],delta:Number(v['in'+i])-Number(v['out'+i])}));return result(values.map(x=>`${x.name}: ${x.delta.toFixed(1)} cm`).join(' · '),'Ghi nhận biên độ tại các mốc đã đo. Chưa tự phân loại bình thường/bất thường; đối chiếu tuổi, giới, tư thế, vị trí và quy trình đo của cơ sở.',false)}},
{id:'resp',title:'MIP / MEP / PCF',sub:'Sức cơ hô hấp & lực ho',category:'Khám chuyên biệt',guard:true,hint:'MIP/MEP là áp lực miệng tối đa (cmH₂O); nhập độ lớn tuyệt đối nếu thiết bị hiển thị MIP âm. Theo ERS, đo khi ngồi, P_Imax gần thể tích cặn và P_Emax gần dung tích toàn phổi; ghi giá trị lớn nhất của ít nhất 3 lần thử đạt độ lặp lại <10%, do người được huấn luyện hướng dẫn. PCF (L/phút) chỉ diễn giải ngưỡng <270 / <160 trong bối cảnh bệnh thần kinh–cơ; không tự áp dụng cho mọi COPD.',source:['ERS Statement on Respiratory Muscle Testing (2019)','https://publications.ersnet.org/lookup/pmid/30956204'],sourceExtra:[['CHEST Expert Panel – airway clearance in neuromuscular weakness','https://journal.chestnet.org/article/S0012-3692(15)52406-0/fulltext']],fields:[num('mip','MIP (cmH₂O, độ lớn)',0,300,.1,false),num('mep','MEP (cmH₂O, độ lớn)',0,400,.1,false),num('pcf','PCF (L/phút)',0,1000,.1,false),sel('nmd','Có bệnh thần kinh–cơ?',choices('Có','Không','Chưa xác định'),false),txt('device','Dụng cụ / tư thế / số lần thử / phương pháp đo',true)],extra:v=>!['mip','mep','pcf'].some(k=>has(v,k))?'Nhập ít nhất một kết quả thực đo.':'',calc:v=>{const parts=['mip','mep','pcf'].filter(k=>has(v,k)).map(k=>`${k.toUpperCase()} ${v[k]} ${k==='pcf'?'L/phút':'cmH₂O'}`),notes=[];let danger=false;if(has(v,'mip'))notes.push('Đối chiếu MIP với giá trị tham chiếu phù hợp.');if(has(v,'pcf')&&v.nmd==='Có'&&Number(v.pcf)<270)notes.push(Number(v.pcf)<160?'PCF <160 L/phút: ngưỡng liên quan ho không hiệu quả trong bệnh thần kinh–cơ.':'PCF <270 L/phút: trong bệnh thần kinh–cơ, cân nhắc đánh giá chiến lược hỗ trợ làm sạch đường thở.');else if(has(v,'pcf')&&v.nmd!=='Có')notes.push('Không tự diễn giải ngưỡng 270/160 L/phút vì chưa xác nhận bệnh thần kinh–cơ.');if(has(v,'pcf')&&v.nmd==='Có'&&Number(v.pcf)<270)danger=true;return result(parts.join(' · '),notes.join(' ')||'Diễn giải theo giá trị tham chiếu, kỹ thuật đo và bệnh cảnh.',danger)}},
{id:'inhaler',title:'Kỹ thuật dụng cụ hít',sub:'Quan sát kỹ thuật sử dụng thuốc',category:'Khám chuyên biệt',hint:'Quan sát người bệnh tự thực hiện và đối chiếu hướng dẫn sử dụng của đúng thuốc, đúng model. QĐ 2131/QĐ-BYT 2026 mô tả nguyên tắc pMDI/Respimat hít chậm sâu có phối hợp; DPI hít mạnh sâu không cần phối hợp. Các bước cụ thể như nạp liều, vệ sinh, súc miệng và buồng đệm phụ thuộc model; checklist này chỉ là quan sát, không phải thang điểm chuẩn hóa.',source:['QĐ 2131/QĐ-BYT 2026 · mục 2.3.2 và chương 4 (bản đăng lại)','https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Quyet-dinh-2131-QD-BYT-2026-Tai-lieu-Huong-dan-chan-doan-benh-phoi-tac-nghen-man-tinh-715206.aspx'],fields:[txt('device','Tên thuốc / dụng cụ và model',true),sel('type','Loại thiết bị',choices('pMDI','DPI','SMI','Khác')),...['Chuẩn bị đúng thiết bị','Thở ra trước khi hít (không vào thiết bị)','Ngậm kín đầu ngậm','Kỹ thuật hít phù hợp thiết bị','Nín thở nếu có thể','Xử lý sau sử dụng theo hướng dẫn'].map((l,i)=>sel('q'+i,l,choices('Đúng','Sai','Không áp dụng'))),txt('errors','Lỗi cụ thể / hướng dẫn lại')],calc:v=>{const applicable=range(0,5).filter(i=>v['q'+i]==='Đúng'||v['q'+i]==='Sai').length,wrong=range(0,5).filter(i=>v['q'+i]==='Sai').length,correct=range(0,5).filter(i=>v['q'+i]==='Đúng').length,na=range(0,5).filter(i=>v['q'+i]==='Không áp dụng').length,guidance={pMDI:'Hít chậm và sâu; phối hợp nhấn bình với thì hít vào, cân nhắc buồng đệm nếu phù hợp.',DPI:'Hít nhanh và mạnh đủ lực để phân tán bột; không thở ra vào dụng cụ.',SMI:'Hít chậm và sâu theo làn sương; phối hợp thao tác kích hoạt theo đúng hướng dẫn thiết bị.',Khác:'Tra cứu hướng dẫn sử dụng của đúng loại thiết bị.'};return applicable===0?result('Chưa có bước có thể đánh giá',`Đúng: ${correct} · Sai: ${wrong} · Không áp dụng: ${na}. Không kết luận đạt khi toàn bộ bước đều Không áp dụng. ${guidance[v.type]||guidance.Khác}`,false):result(`${correct}/${applicable} bước đúng · ${wrong} bước sai`,`${guidance[v.type]||guidance.Khác} Không áp dụng: ${na} bước. Checklist quan sát, không phải thang điểm chuẩn hóa.`,wrong>0)}},
{id:'nutrition',title:'Dinh dưỡng & tâm lý',sub:'Sàng lọc triệu chứng bổ sung',category:'Khám chuyên biệt',hint:'Ghi nhận để xây dựng mục tiêu ICF, không thay NRS-2002, MUST, MNA hoặc HADS chuẩn hóa.',source:['',''],fields:[sel('appetite','Ăn uống',choices('Bình thường','Giảm ăn','Khó thở khi ăn')),sel('weightloss','Sụt cân không chủ ý',choices('Có','Không','Chưa rõ')),sel('sleep','Giấc ngủ',choices('Tốt','Gián đoạn do ho/khó thở','Khác')),sel('anxiety','Lo âu / sợ khó thở',choices('Có','Không','Chưa rõ')),sel('muscle','Dấu hiệu giảm khối cơ',choices('Có','Không','Chưa rõ')),txt('goal','Mong muốn của bệnh nhân'),txt('more','Kết quả thang chuẩn (nếu đã làm)')],calc:v=>result('Đã ghi nhận sàng lọc','Cân nhắc đánh giá dinh dưỡng hoặc tâm lý chuyên sâu nếu có bất thường.')}
];
const def=id=>defs.find(d=>d.id===id);
const yn=(id,label)=>selCards(id,label,choices('Có','Không'));
const noteField=(id,label,required=false)=>({...txt(id,label,required),type:'textarea'});
const ginaSource=['GINA 2026 · Hướng dẫn tóm tắt, bảng 2','https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf#page=12'];
const interview=['Phiếu ghi nhận lâm sàng tại cơ sở · không quy điểm',''];
const ageOK=n=>{let x=Number(state.patient.patientAge);return Number.isInteger(x)&&x>=n&&x<=120};
function recordForm(id,title,sub,hint,items){
 return {id,title,sub,hint,source:interview,fields:items.map((l,i)=>noteField('n'+i,l.replace(/^\*/,''),l.startsWith('*'))),calc:()=>result('Đã ghi nhận '+title.toLocaleLowerCase('vi').replace('phcn','PHCN'),'Đối chiếu với bệnh án và người phụ trách chuyên môn.')};
}
defs.push(
recordForm('history','Hỏi bệnh','Triệu chứng và tiền sử hen','Ghi rõ nguồn thông tin. Nếu người bệnh khó giao tiếp, đánh dấu phần chưa xác minh và đối chiếu với bệnh án hoặc người chăm sóc.',[
 '*Người cung cấp thông tin và lý do đến khám','*Khó thở, ho, khò khè hoặc tức ngực từ khi nào? Tăng về đêm hay gần sáng?','Cơn thường xuất hiện sau vận động, khi lạnh, nhiễm siêu vi hay tiếp xúc dị nguyên? Điều gì giúp giảm cơn?','Số lần cấp cứu, nhập viện, đặt nội khí quản và dùng corticosteroid toàn thân trong năm qua','Tiền sử gia đình, dị ứng, viêm mũi, trào ngược và bệnh kèm','Nghề nghiệp, phơi nhiễm bụi, khói, thuốc lá và môi trường sống','Thuốc duy trì và cắt cơn, cách dùng, tuân thủ và tác dụng phụ','Đi bộ, leo cầu thang, giấc ngủ, công việc và sinh hoạt thay đổi ra sao?','Người bệnh mong muốn làm lại hoạt động nào?']),
recordForm('exam','Khám hô hấp','Quan sát, sờ, gõ, nghe và chức năng ho','Ghi theo thực tế khám. Phân biệt chưa khám với kết quả bình thường. Nếu có dấu hiệu nguy kịch, ưu tiên cấp cứu.',[
 '*Tư thế, tỉnh táo, khả năng nói, sắc da và dấu hiệu gắng sức hô hấp','*Kiểu thở, di động lồng ngực, co kéo và sử dụng cơ hô hấp phụ','Sờ – rung thanh, điểm đau, độ cân xứng','Gõ – âm gõ và vị trí bất thường','Nghe – thông khí, rì rào phế nang, ran và vị trí','Hiệu quả ho, tính chất đờm và khả năng khạc đờm','Vận động, thăng bằng, chuyển tư thế, đi lại và mức trợ giúp','*Vấn đề chức năng ưu tiên và giới hạn của lần khám']),
recordForm('plan','Kế hoạch PHCN','Mục tiêu chức năng và tái lượng giá','Cùng người bệnh xác định hoạt động ưu tiên, mức hiện tại, mục tiêu đo được và thời hạn. Người phụ trách quyết định can thiệp.',[
 '*Chức năng và cấu trúc cơ thể bị ảnh hưởng','*Hạn chế hoạt động và ảnh hưởng đến tham gia xã hội','Yếu tố cá nhân, hỗ trợ và rào cản môi trường','*Mục tiêu cụ thể, chỉ số theo dõi và thời hạn','*Can thiệp theo chỉ định, người phụ trách và điều kiện an toàn','*Thời điểm, thang đo và tiêu chí tái lượng giá']),
{id:'gina',title:'GINA 2026',source:ginaSource,fields:[
yn('day','Có triệu chứng hen ban ngày trên 2 lần mỗi tuần?'),yn('wake','Có thức giấc ban đêm do hen?'),
selCards('rescue','Thuốc cắt cơn đang dùng',choices('SABA','ICS–formoterol','Khác / chưa rõ')),
yn('saba','Cần dùng SABA để giảm triệu chứng trên 2 lần mỗi tuần?'),yn('limit','Có hoạt động nào bị hạn chế do hen?'),txt('frequency','Tần suất thực tế dùng thuốc cắt cơn')],
extra:v=>v.rescue==='Khác / chưa rõ'?'Xác minh thuốc cắt cơn trước khi phân loại.':'',calc:v=>{
 const items=['day','wake','limit'];if(v.rescue==='SABA')items.push('saba');
 const n=items.filter(k=>v[k]==='Có').length;
 return result(n===0?'Kiểm soát tốt':n<=2?'Kiểm soát một phần':'Chưa kiểm soát',n+'/'+items.length+' tiêu chí dương tính trong 4 tuần. '+(v.rescue==='SABA'?'':'Không xét tiêu chí SABA khi dùng ICS–formoterol. ')+'Cần xem thêm nguy cơ đợt cấp.',n>=3)
}},
{id:'spirometry',title:'Chức năng hô hấp',sub:'Hô hấp ký và lưu lượng đỉnh',source:['ATS/ERS 2019 · Chuẩn hóa hô hấp ký','https://doi.org/10.1164/rccm.201908-1590ST'],hint:'Nhập kết quả đã đo. Đối chiếu chất lượng phép đo, giới hạn bình thường và bệnh cảnh.',fields:[
txt('when','Ngày đo và nguồn kết quả',true),sel('stage','Điều kiện đo',choices('Trước thuốc giãn phế quản','Sau thuốc giãn phế quản','Khác / không rõ')),
num('fev','FEV₁ (L)',0.01,15,.01,false),num('fvc','FVC (L)',0.01,15,.01,false),num('pred','FEV₁ dự đoán (L)',.01,15,.01,false),num('pef','PEF (L/phút)',1,1500,1,false),num('best','PEF tốt nhất cá nhân (L/phút)',1,1500,1,false),noteField('quality','Chất lượng, bộ giá trị tham chiếu và kết luận')],extra:v=>has(v,'fev')!==has(v,'fvc')?'Cần đủ cả FEV₁ và FVC.':has(v,'pred')&&!has(v,'fev')?'Cần FEV₁ thực đo.':has(v,'best')&&!has(v,'pef')?'Cần PEF thực đo.':!has(v,'pef')&&!has(v,'fev')?'Nhập hô hấp ký hoặc PEF.':+v.fev>+v.fvc?'Kiểm tra lại vì FEV₁ lớn hơn FVC.':'',
calc:v=>{const ratio=(a,b)=>(100*a/b).toFixed(1).replace('.',',')+'%';return result([has(v,'fev')?'FEV₁/FVC '+ratio(v.fev,v.fvc):'',has(v,'pred')?'FEV₁ '+ratio(v.fev,v.pred)+' dự đoán':'',has(v,'pef')?'PEF '+v.pef+' L/phút':'',has(v,'best')?ratio(v.pef,v.best)+' PEF tốt nhất':''].filter(Boolean).join(' · '),'Chỉ mô tả số đo, không tự xác định tắc nghẽn hoặc chẩn đoán hen.')}}
);

const vn=['Bộ Y tế · QĐ 1851/QĐ-BYT (2020), người lớn và trẻ từ 12 tuổi','https://kcb.vn/upload/2005611/20210723/H%C6%B0%E1%BB%9Bng-d%E1%BA%ABn-ch%E1%BA%A9n-%C4%91o%C3%A1n-v%C3%A0-%C4%91i%E1%BB%81u-tr%E1%BB%8B-Hen-ph%E1%BA%BF-qu%E1%BA%A3n-ng%C6%B0%E1%BB%9Di-l%E1%BB%9Bn-v%C3%A0-tr%E1%BA%BB-_12-tuo%CC%82%CC%89i.pdf'];
const ginaFull=['GINA 2026 · Báo cáo chiến lược, bảng 1-2','https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf#page=28'];


def('gina').sourceExtra=[vn];
def('gina').sub='Mức độ kiểm soát triệu chứng hen';
def('gina').hint='Áp dụng từ 6 tuổi khi đã xác nhận hen. Chỉ tính SABA dùng giảm triệu chứng, bỏ qua liều dự phòng trước vận động. Không dùng để phân độ cơn cấp.';
def('gina').fields=def('gina').fields.filter(f=>f.id!=='risk');
const reliever=def('gina').fields.find(f=>f.id==='rescue');
reliever.options=[['SABA','SABA'],['ICS–formoterol','ICS–formoterol'],['Khác / chưa rõ','Khác / chưa rõ']];
def('act').hint='Từ 12 tuổi, hồi cứu 4 tuần. Nhập điểm từ phiếu ACT hợp lệ của cơ sở. GINA 2026 lưu ý ACT chưa được thẩm định khi dùng ICS–formoterol hoặc ICS–SABA để cắt cơn.';
def('act').fields.unshift(sel('reliever','Thuốc cắt cơn khi trả lời ACT',choices('SABA','ICS–formoterol','ICS–SABA','Khác / chưa rõ')));
def('mmrc').source=['GOLD · mMRC, chỉ dùng mô tả khó thở','https://goldcopd.org/wp-content/uploads/2025/11/GOLD-Pocket-Guide-2026-v1.1-20Nov2025_WMV.pdf'];delete def('mmrc').sourceExtra;
def('mmrc').calc=v=>result('mMRC '+v.score+'/4',def('mmrc').fields[0].options[+v.score][1].split(' — ')[1]+'. Không dùng mMRC để phân loại kiểm soát hen.');
def('inhaler').source=vn;def('inhaler').sourceExtra=[ginaSource];
def('inhaler').hint='Quan sát người bệnh dùng dụng cụ, sau đó đối chiếu hướng dẫn của đúng loại thuốc và thiết bị. Đây là bảng kiểm thực hành, không phải thang điểm chuẩn hóa.';
def('history').sourceExtra=[vn];def('exam').sourceExtra=[vn];
def('plan').sourceExtra=[vn];def('plan').fields.push(noteField('written','Kế hoạch hành động hen bằng văn bản, cách nhận biết diễn biến xấu và nơi liên hệ theo chỉ định'));
const riskNames=['Đã từng đặt nội khí quản hoặc vào hồi sức vì hen','Thiếu điều trị có ICS, quên thuốc hoặc kỹ thuật hít chưa đúng','Hút thuốc, thuốc lá điện tử, ô nhiễm hoặc dị nguyên liên quan','Bệnh đi kèm hoặc mang thai cần lưu ý','Khó khăn tâm lý hoặc kinh tế – xã hội ảnh hưởng điều trị','FEV₁ dưới 60% dự đoán hoặc đáp ứng giãn phế quản lớn','Dấu ấn viêm type 2 tăng (bạch cầu ái toan hoặc FeNO)'];
const pefRate=(v,i)=>200*Math.abs(v['am'+i]-v['pm'+i])/(+v['am'+i]+ +v['pm'+i]);
const pctText=n=>n.toFixed(2).replace('.',',')+'%';
defs.push(
{id:'risks',title:'Nguy cơ đợt cấp',sub:'Tiền sử, điều trị và phơi nhiễm',source:ginaSource,sourceExtra:[vn],hint:'Rà soát ngay cả khi người bệnh ít triệu chứng. Đây là danh sách các yếu tố cần xem xét, không quy đổi thành xác suất hoặc tổng điểm nguy cơ.',fields:[
num('severe','Đợt cấp nặng trong 12 tháng qua',0,365),num('can','Bình SABA 200 liều trong 12 tháng',0,365,1,false),
...riskNames.map((l,i)=>selCards('risk'+i,l,choices('Có','Không','Chưa rõ'))),noteField('review','Yếu tố khác, triệu chứng chưa kiểm soát và nội dung cần rà soát')],calc:v=>{
 const flags=riskNames.filter((l,i)=>v['risk'+i]==='Có');
 if(+v.severe>=1)flags.unshift('Có đợt cấp nặng trong năm qua');
 if(+v.can>=3)flags.push('SABA từ 3 bình 200 liều/năm');
 let unknown=riskNames.some((_,i)=>v['risk'+i]==='Chưa rõ')||!has(v,'can');
 return result(flags.length?'Có yếu tố cần lưu ý':'Chưa ghi nhận yếu tố dương tính trong mục đã biết',(flags.length?flags.join('. ')+'. ':'')+(unknown?'Còn dữ kiện chưa xác định. ':'')+'Xem thêm kiểm soát triệu chứng và đánh giá lâm sàng. Không loại trừ nguy cơ đợt cấp.',flags.length>0)}},
{id:'pef',title:'Nhật ký PEF',sub:'Biến thiên lưu lượng đỉnh trong 14 ngày',source:ginaFull,hint:'Nhập kết quả sáng và tối trong 14 ngày liên tiếp, cùng một máy, lấy số cao nhất của 3 lần mỗi buổi. Mỗi ngày tính chênh lệch cao nhất và thấp nhất chia cho trung bình hai số, rồi lấy trung bình 14 ngày.',fields:[
 {id:'start',label:'Ngày bắt đầu',type:'date',required:true},txt('meter','Dụng cụ / điều kiện đo'),
 ...range(1,14).flatMap(i=>[num('am'+i,'Ngày '+i+' – Sáng (L/phút)',1,1500),num('pm'+i,'Ngày '+i+' – Tối (L/phút)',1,1500)])],
 extra:v=>!ageOK(6)?'Cần tuổi từ 6 để đối chiếu tiêu chí GINA.':!/^\d{4}-\d\d-\d\d$/.test(v.start)||!Number.isFinite(Date.parse(v.start))?'Kiểm tra ngày bắt đầu.':'',
 calc:v=>{const avg=range(1,14).reduce((s,i)=>s+pefRate(v,i),0)/14,threshold=ageOK(18)?10:13,above=avg>threshold+1e-10;
 return result('Biến thiên PEF trung bình '+pctText(avg),(above?'Vượt':'Không vượt')+' ngưỡng '+threshold+'% cho '+(ageOK(18)?'người ≥18 tuổi':'người 6–17 tuổi')+'. Đối chiếu số liệu chưa làm tròn. Kết quả riêng lẻ không đủ để chẩn đoán hoặc loại trừ hen.',above)}}
);
const groups=[
 ['Kiểm soát hen','gina','act','risks'],
 ['Hỏi bệnh & thăm khám','history','exam','news2','gcs'],
 ['Chức năng hô hấp','spirometry','pef','inhaler','chest','resp'],
 ['Khó thở & gắng sức','mmrc','borg','rpe','walk','vas'],
 ['Chức năng & thể trạng','bmi','mrc','barthel','fim','nutrition'],
 ['Phục hồi chức năng','plan']
];
const list=groups.flatMap(([name,...ids])=>ids.map(id=>Object.assign(def(id),{category:name})));
const rpeField=def('rpe').fields[1];
def('rpe').fields[1]=selCards('score',rpeField.label,opt(range(6,20),Object.fromEntries(rpeField.ends.anchors)));
const newsDef=def('news2');
newsDef.sub='Cảnh báo sớm diễn biến lâm sàng';
newsDef.hint='Dùng từ 16 tuổi, không áp dụng trong thai kỳ. Chỉ dùng Scale 2 khi đã xác nhận suy hô hấp tăng CO₂ và có chỉ định của bác sĩ. Nếu người bệnh diễn biến xấu, báo ngay dù chưa đủ điểm.';
newsDef.sourceExtra=[['RCP · Ngưỡng cảnh báo','https://www.rcp.ac.uk/media/2acdezkd/news2-chart-2_news-thresholds-and-triggers_0.pdf']];
const nf=newsDef.fields;
newsDef.fields=[nf[0],nf[1],nf[6],nf[5],nf[7],nf[8],nf[2],nf[3],{...nf[4],required:true},{id:'scaleConfirmed',label:'Có chỉ định Scale 2 và đã xác nhận suy hô hấp tăng CO₂, mục tiêu SpO₂ 88–92%.',type:'check',required:true},{id:'eligible',type:'check',label:'Đã xác nhận người bệnh từ 16 tuổi và không mang thai.',required:true}];
def('fim').source=['Shirley Ryan AbilityLab · FIM, tổng quan','https://www.sralab.org/sites/default/files/downloads/2024-03/Functional%20Independence%20Measure.VFINALaccessibilitychecked.pdf'];
def('barthel').hint='Dùng phiên bản WS/T 431—2023 của Trung Quốc. Chọn theo mức thực hiện trong sinh hoạt. Phân mức chỉ có giá trị với phiên bản này, cần đối chiếu quy trình của cơ sở.';
def('borg').hint='Ghi nhận khó thở và mỏi chân riêng theo tự đánh giá của người bệnh trên thang 0–10 trong mẫu. Hai mức 6 và 8 là mức trung gian.';
def('nutrition').source=interview;
def('walk').fields.find(f=>f.id==='predMethod').options=def('walk').fields.find(f=>f.id==='predMethod').options.filter(o=>['none','enright1998','manual'].includes(o[0]));
def('walk').fields.find(f=>f.id==='duration').min=1;
def('resp').hint='Nhập độ lớn tuyệt đối của MIP và MEP, ghi rõ tư thế, dụng cụ, số lần thử. Chỉ xem xét các mốc PCF trong bối cảnh bệnh thần kinh–cơ.';
def('bmi').source=['WHO · BMI ở người trưởng thành','https://www.who.int/vietnam/news/fact-sheets/detail/obesity-and-overweight'];
def('act').sourceExtra=[['GINA 2026 · Công cụ kiểm soát triệu chứng','https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf#page=43']];
def('act').calc=v=>{let n=sum(v,actLabels.map((_,i)=>'q'+i));return result(n+'/25 điểm',n>=20?'Hen được kiểm soát tốt theo ACT.':n>=16?'Hen chưa được kiểm soát tốt theo ACT. Cần rà soát triệu chứng và kỹ thuật hít.':'Hen kiểm soát rất kém theo ACT. Cần người phụ trách đánh giá lại sớm.',n<=15)};
def('inhaler').extra=v=>range(0,5).every(i=>v['q'+i]==='Không áp dụng')?'Không có bước nào được đánh giá. Chọn Không áp dụng cho phiếu này.':'';
function visible(d,f,v) {
 if(d.id==='news2'){if(f.id==='flow')return v.oxy==='Có';if(f.id==='scaleConfirmed')return v.scale==='2'}
 if(d.id==='gcs'&&f.id==='ntReason')return ['e','v','m'].some(k=>v[k]==='NT');
 if(['act','gina'].includes(d.id)&&f.id!=='asthma'){
  
  if(f.id==='saba')return v.rescue==='SABA';
 }
 if(d.id==='walk'&&['ref','refsrc'].includes(f.id))return v.predMethod==='manual';
 if(d.id==='chest'){
  if(f.id==='mode')return true;
  if(!v.mode)return false;
  if(f.id==='site')return v.mode==='1 mốc tùy chọn';
  if(f.id==='customSite')return v.mode==='1 mốc tùy chọn'&&v.site==='Khác';
  return f.id.endsWith('1')||v.mode==='3 mốc chuẩn'
 }
 return true
}
function required(d,f,v){
 return f.required||d.id==='gcs'&&f.id==='ntReason'||d.id==='chest'||d.id==='walk'&&(['ref','refsrc'].includes(f.id)||f.id==='reason'&&!!v.duration&&+v.duration<360||f.id==='resttime'&&+v.rest>0);
}
function invalid(f,x){
 if(f.type==='check')return x!==true;
 if(f.type==='date')return !/^\d{4}-\d{2}-\d{2}$/.test(x)||!Number.isFinite(Date.parse(x))||new Date(x).toISOString().slice(0,10)!==x;
 if(f.type==='number'||f.type==='range'){
  const n=Number(x),units=(n-f.min)/f.step;
  return !String(x).trim()||!Number.isFinite(n)||n<f.min||n>f.max||Math.abs(units-Math.round(units))>1e-6;
 }
 if(f.options)return !f.options.some(([key])=>key===x);
 return typeof x!=='string'||x.length>5000;
}
function fields(d,v){return d.fields.filter(f=>!f.group&&visible(d,f,v))}
function eligibility(d,v){
 const age=state.patient.patientAge;
 if(d.id==='news2'&&age&&!ageOK(16))return 'Không dùng NEWS2 cho người dưới 16 tuổi. Kiểm tra lại tuổi và quy trình phù hợp.';
 if(['act','gina'].includes(d.id)){
  if(state.patient.asthma!=='Đã xác nhận')return 'Cần chẩn đoán hen đã xác nhận. Có thể chọn Không áp dụng.';
  const min=d.id==='act'?12:6;
  if(!ageOK(min))return 'Cần xác nhận tuổi từ '+min+' trong thông tin người bệnh để sử dụng '+d.title+'.';
 }
 if(d.guard&&state.patient.acute)return 'Tạm hoãn do đang có cảnh báo tình trạng cấp tính.';
 return '';
}
function validation(d,r){
 const v=r.values;
 let why=eligibility(d,v);if(why)return why;
 for(const f of fields(d,v)){
  const x=v[f.id];
  if(!has(v,f.id)||!String(x).trim()||x===false){
   if(required(d,f,v))return (f.type==='check'?'Cần xác nhận mục “':'Còn thiếu mục “')+f.label+'”.';
  }else if(invalid(f,x))return 'Kiểm tra lại mục “'+f.label+'”'+(f.min!=null?' (từ '+f.min+' đến '+f.max+', bước '+f.step+').':'.');
 }
 if(d.id==='walk'){
  if(range(1,6).some(i=>i*60>+v.duration&&(has(v,'sp'+i)||has(v,'hr'+i))))return 'Có số đo theo phút sau thời điểm kết thúc. Hãy kiểm tra lại thời gian.';
  if(v.predMethod!=='none'&&walkPrediction(v).value===null)return walkPrediction(v).formula;
 }
 return d.extra?.(v)||'';
}
function effective(d,r){
 if(['defer','na'].includes(r.status)&&!r.note.trim())return 'draft';
 if(r.status==='done'&&validation(d,r))return 'draft';
 return r.status;
}
function getResult(d,r){
 const v=r.values,s=effective(d,r);
 if(['defer','na'].includes(s))return result(statuses[s],r.note);
 const error=validation(d,r);
 if(!error){
  const out=d.calc(v);
  if(d.id==='act'&&v.reliever!=='SABA')return result(out.text,'Chỉ ghi nhận tổng điểm. Cần đối chiếu thuốc cắt cơn. GINA 2026 lưu ý ACT chưa được thẩm định khi dùng ICS–formoterol hoặc ICS–SABA để cắt cơn.');
  return out;
 }
 if(d.id==='news2'&&!eligibility(d,v)){
  const a={};for(const f of fields(d,v))if(has(v,f.id)&&!invalid(f,v[f.id]))a[f.id]=v[f.id];
  if(Object.keys(a).length){const partial=newsPartial(a);partial.detail=error+' '+partial.detail;return partial}
 }
 if(d.id==='walk'){const w=walkSafetyMessages(v);if(w.length)return result('Kiểm tra lại nghiệm pháp',w.join(' ')+' '+error,true)}
 return result('Chưa đủ dữ liệu',error);
}
