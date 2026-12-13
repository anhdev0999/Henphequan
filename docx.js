function xmlEscape(s){
 return String(s??'').replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,'')
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
}
function wordPara(text,style=''){
 return `<w:p>${style?`<w:pPr><w:pStyle w:val="${style}"/></w:pPr>`:''}<w:r><w:t xml:space="preserve">${xmlEscape(text).replace(/\r?\n/g,'</w:t><w:br/><w:t xml:space="preserve">')}</w:t></w:r></w:p>`;
}
function wordTable(rows){
 let out='<w:tbl><w:tblPr><w:tblW w:w="9440" w:type="dxa"/><w:tblBorders><w:top w:val="single" w:sz="4" w:color="CBD5E1"/><w:left w:val="single" w:sz="4" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="4" w:color="CBD5E1"/><w:right w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideH w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideV w:val="single" w:sz="4" w:color="CBD5E1"/></w:tblBorders><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="95" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="95" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="4600"/><w:gridCol w:w="4840"/></w:tblGrid>';
 rows.forEach((row,i)=>{
  out+='<w:tr><w:trPr><w:cantSplit/>'+(i===0?'<w:tblHeader/>':'')+'</w:trPr>';
  row.forEach((value,j)=>{
   out+=`<w:tc><w:tcPr><w:tcW w:w="${j===0?'4600':'4840'}" w:type="dxa"/>${i===0?'<w:shd w:fill="DEECFF"/>':''}</w:tcPr>${wordPara(String(value))}</w:tc>`;
  });
  out+='</w:tr>';
 });
 return out+'</w:tbl>';
}
const crcTable=(()=>{
 const table=new Uint32Array(256);
 for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);table[n]=c>>>0;}
 return table;
})();
function crc32(bytes){
 let c=0xFFFFFFFF;
 for(let i=0;i<bytes.length;i++)c=crcTable[(c^bytes[i])&0xFF]^(c>>>8);
 return (c^0xFFFFFFFF)>>>0;
}
function makeStoredZip(files){
 const encoder=new TextEncoder(),localParts=[],centralParts=[];
 let offset=0;
 const u16=n=>{const a=new Uint8Array(2);new DataView(a.buffer).setUint16(0,n,true);return a;};
 const u32=n=>{const a=new Uint8Array(4);new DataView(a.buffer).setUint32(0,n>>>0,true);return a;};
 const join=parts=>{let size=parts.reduce((n,p)=>n+p.length,0),out=new Uint8Array(size),at=0;for(const p of parts){out.set(p,at);at+=p.length;}return out;};
 for(const [name,content] of Object.entries(files)){
  const nameBytes=encoder.encode(name),data=encoder.encode(content),crc=crc32(data),size=data.length;
  const local=join([u32(0x04034b50),u16(20),u16(0),u16(0),u16(0),u16(33),u32(crc),u32(size),u32(size),u16(nameBytes.length),u16(0),nameBytes,data]);
  localParts.push(local);
  const central=join([u32(0x02014b50),u16(20),u16(20),u16(0),u16(0),u16(0),u16(33),u32(crc),u32(size),u32(size),u16(nameBytes.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),nameBytes]);
  centralParts.push(central);offset+=local.length;
 }
 const localData=join(localParts),centralData=join(centralParts);
 const end=join([u32(0x06054b50),u16(0),u16(0),u16(centralParts.length),u16(centralParts.length),u32(centralData.length),u32(localData.length),u16(0)]);
 return new Blob([localData,centralData,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function downloadDocx(report){
 let docBody=wordPara('PHCN HÔ HẤP  /  LƯỢNG GIÁ HEN PHẾ QUẢN','Title');
 docBody+=wordTable([['Thông tin lần khám','Ghi nhận'],...Object.entries(report.patient||{})]);
 (report.sections||[]).forEach((s,i)=>{
  docBody+=wordPara(`${i+1}. ${s.title||''}`,'Heading1');
  docBody+=wordPara(`Trạng thái: ${s.status||''}`);
  docBody+=wordPara(`Kết quả: ${s.result||''}`);
  const rows=[['Nội dung','Ghi nhận']];
  (s.rows||[]).forEach(row=>{if(Array.isArray(row)&&row.length===2)rows.push([String(row[0]),String(row[1])]);});
  if(rows.length>1)docBody+=wordTable(rows);
  if(s.note)docBody+=wordPara(`Ghi chú: ${s.note}`);
  if(s.source)docBody+=wordPara(`Tham khảo: ${s.source}`,'Note');
 });
 docBody+=wordPara('Phiếu hỗ trợ ghi nhận. Cần kiểm tra kết quả với phiếu gốc và quy trình của cơ sở.','Note');
 docBody+=wordPara('Người thực hiện: ........................................      Người kiểm tra: ........................................');
 const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
 const documentXml=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="${ns}"><w:body>${docBody}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr></w:body></w:document>`;
 const styles=`<?xml version="1.0" encoding="UTF-8"?><w:styles xmlns:w="${ns}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="95" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:pPr><w:keepNext/><w:spacing w:after="240"/></w:pPr><w:rPr><w:b/><w:color w:val="1854AA"/><w:sz w:val="32"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:pPr><w:keepNext/><w:spacing w:before="260" w:after="110"/></w:pPr><w:rPr><w:b/><w:color w:val="1854AA"/><w:sz w:val="26"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Note"><w:name w:val="Note"/><w:rPr><w:color w:val="475569"/><w:sz w:val="18"/></w:rPr></w:style></w:styles>`;
 const files={
  '[Content_Types].xml':'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
  '_rels/.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
  'word/document.xml':documentXml,
  'word/styles.xml':styles,
  'word/_rels/document.xml.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'
 };
 const blob=makeStoredZip(files),url=URL.createObjectURL(blob),a=document.createElement('a');
 const safeName=String(report.filename||'PHCN').replace(/[^a-zA-Z0-9_-]/g,'')||'PHCN';
 a.href=url;a.download=safeName+'.docx';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function dateTag(value){
 const match=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})/);
 if(match)return `${match[1]}${match[2]}${match[3]}`;
 const now=new Date();return `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`;
}
function formatDateTimeForDocx(value){
 const match=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
 return match?`${match[3]}/${match[2]}/${match[1]} ${match[4]}:${match[5]}`:(value||'Chưa nhập');
}
function safePatientCode(value){return String(value||'Khong_ma').trim().replace(/[^a-zA-Z0-9_-]+/g,'_').replace(/^_+|_+$/g,'')||'Khong_ma';}
function downloadLocalFile(blob,filename){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}
