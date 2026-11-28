(function(){
'use strict';
const q=[
{title:'Bài tập 1 · Nối chữ Hán với nghĩa tiếng Việt',kind:'match',items:[
['房间','căn phòng'],['小','nhỏ, bé'],['没','không, chưa'],['桌子','bàn, cái bàn'],['漂亮','đẹp, xinh đẹp'],['书店','hiệu sách, nhà sách'],['能','có thể'],['午饭','bữa trưa'],['大','lớn, to'],['多','nhiều']]},
{title:'Bài tập 2 · Nhìn Pinyin, viết chữ Hán',kind:'input',items:[
['fángjiān','房间'],['wài','外'],['zhī','只'],['xiǎo','小'],['māo','猫'],['méi','没'],['kànjiàn','看见'],['zhuōzi','桌子'],['xià','下'],['piàoliang','漂亮'],['zài','在'],['xuéxiào','学校'],['shūdiàn','书店'],['qián','前'],['néng','能'],['dào','到'],['wǔfàn','午饭'],['fàn','饭'],['dà','大'],['bìngrén','病人'],['duō','多'],['yīshēng','医生'],['gōngzuò','工作'],['Hú yīshēng','胡医生']]},
{title:'Bài tập 3 · Điền từ vào chỗ trống',kind:'fill',bank:['房间','猫','医生','猫','书店','看见','能','小','病人','学校'],items:[
['我的___很大。','房间','我的房间很大。'],['桌子下有一只___。','猫','桌子下有一只猫。'],['___在学校前。','书店','书店在学校前。'],['她的___很漂亮。','猫','她的猫很漂亮。'],['我没___医生。','看见','我没看见医生。'],['___在医院工作。','医生','医生在医院工作。'],['___很多。','病人','病人很多。'],['我们在___吃午饭。','学校','我们在学校吃午饭。'],['你___到学校吗？','能','你能到学校吗？'],['___猫不在房间。','小','小猫不在房间。']]},
{title:'Bài tập 4 · Sắp xếp từ thành câu',kind:'order',items:[
[['猫','大','很','这','只'],'这只猫很大。'],[['一只','小','外','有','房间','猫'],'房间外有一只小猫。'],[['在','医院','工作','胡医生'],'胡医生在医院工作。'],[['吃','家','在','我们','午饭'],'我们在家吃午饭。'],[['在','前','学校','书店'],'书店在学校前。'],[['我','你','猫','没','的','看见'],'我没看见你的猫。'],[['学校','到','能','吗','你'],'你能到学校吗？'],[['医生','病人','很','的','多'],'医生的病人很多。'],[['下','桌子','小','猫','在'],'小猫在桌子下。'],[['的','很','我','漂亮','房间'],'我的房间很漂亮。']]},
{title:'Bài tập 5 · Dịch câu Việt – Trung',kind:'input',items:[
['Phòng của mình rất đẹp.','我的房间很漂亮。'],['Con mèo nhỏ ở dưới bàn.','小猫在桌子下。'],['Bác sĩ Hồ làm việc ở bệnh viện.','胡医生在医院工作。'],['Bệnh nhân rất nhiều.','病人很多。'],['Mình không nhìn thấy bác sĩ.','我没看见医生。'],['Hiệu sách ở trước trường.','书店在学校前。'],['Chúng mình ăn bữa trưa ở nhà.','我们在家吃午饭。'],['Bên ngoài phòng có một con mèo.','房间外有一只猫。'],['Con mèo này rất to.','这只猫很大。'],['Bạn có thể đến trường không?','你能到学校吗？']]},
{title:'Bài tập 6 · Viết bộ thủ của mỗi chữ',kind:'input',items:[
['房','户'],['间','门'],['猫','犭'],['病','疒'],['桌','木'],['校','木'],['看','目'],['漂','氵'],['亮','亠'],['前','刂']]}
];
const state={mode:0,i:0,answer:'',slots:[],checked:false,correct:0,total:0};
const root=document.getElementById('originalBookApp');if(!root)return;
function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function clean(s){return String(s).replace(/\s/g,'').replace(/[。！!？?，,]/g,'')}
function current(){return q[state.mode].items[state.i]}
function result(raw){
if(state.checked)return;
const a=String(raw||'').trim();if(!a)return;
const item=current(),expected=state.mode===3?item[1]:item[1];const ok=clean(a)===clean(expected);
state.checked=true;state.total++;state.correct+=ok?1:0;
const itemId='hsk-book8-'+state.mode+'-'+state.i;
try{let data=JSON.parse(localStorage.getItem('hsk_thuy_nga_book8')||'{}');data[itemId]={answer:a,correct:ok,at:Date.now()};localStorage.setItem('hsk_thuy_nga_book8',JSON.stringify(data))}catch(e){}
const label=document.getElementById('bookFeedback');if(label){label.className='answer '+(ok?'good':'bad');label.textContent=ok?'TRUE – Chính xác!':'FAIL – Đáp án: '+expected}
document.getElementById('bookScore').textContent='Đúng '+state.correct+'/'+state.total+' lượt';
}
function draw(){
const mode=q[state.mode],item=current();if(!mode||!item)return;
let body='';
if(mode.kind==='match'){
const choices=mode.items.map(x=>x[1]);choices.sort((a,b)=>a.localeCompare(b,'vi'));
body='<p class="muted">Chọn nghĩa tiếng Việt đúng của chữ Hán.</p><div class="center glyph">'+safe(item[0])+'</div><div id="bookOptions">'+choices.map((s,i)=>'<button class="choice" data-choose="'+safe(s)+'">'+safe(s)+'</button>').join('')+'</div>';
}else if(mode.kind==='input'){
body='<p class="muted">'+(state.mode===1?'Nhìn Pinyin, đánh máy chữ Hán.':state.mode===4?'Đọc câu tiếng Việt, viết câu tiếng Trung.':'Nhìn chữ và gõ bộ thủ tương ứng.')+'</p><div class="question center">'+safe(item[0])+'</div><input class="entry" id="bookInput" autocomplete="off" placeholder="Nhập đáp án bằng chữ Hán...">';
}else if(mode.kind==='fill'){
body='<p class="muted">Có thể đánh máy hoặc bấm từ trong ngân hàng từ. Hãy điền đúng từ còn thiếu.</p><div class="question center">'+safe(item[0])+'</div><input class="entry" id="bookInput" autocomplete="off" placeholder="Nhập từ còn thiếu..."><div class="wordbank">'+mode.bank.map((x,i)=>'<button data-bank="'+safe(x)+'">'+safe(x)+'</button>').join('')+'</div>';
}else{
body='<p class="muted">Bấm vào từng từ để xếp thành câu. Dấu câu được thêm tự động khi chấm.</p><div class="question center" id="bookOrdered">'+safe(state.slots.map(i=>item[0][i]).join(''))+'</div><div class="wordbank">'+item[0].map((x,i)=>'<button data-word="'+i+'" '+(state.slots.includes(i)?'disabled':'')+'>'+safe(x)+'</button>').join('')+'</div><button class="btn soft" id="bookUndo">↶ Bỏ từ cuối</button>';
}
root.innerHTML='<div class="panel" style="max-width:810px;margin:auto"><div class="eyebrow">HSK 1 (3.0) · Vở tập viết · Bài 8 · Trang 91–95</div><h2 style="margin:7px 0 16px">'+safe(mode.title)+'</h2><div class="mode-tabs">'+q.map((m,i)=>'<button class="btn '+(i===state.mode?'active':'')+'" data-bookmode="'+i+'">BT'+(i+1)+'</button>').join('')+'</div><div class="flash-stat"><b>Câu '+(state.i+1)+'/'+mode.items.length+'</b><span class="pill" id="bookScore">Đúng '+state.correct+'/'+state.total+' lượt</span></div><div style="margin:8px 0 16px" class="bar"><span style="width:'+((state.i)/mode.items.length*100)+'%"></span></div>'+body+'<div id="bookFeedback" aria-live="polite"></div><div class="stack" style="margin-top:15px"><button class="btn primary" id="bookCheck">Kiểm tra</button><button class="btn" id="bookNext">Câu tiếp theo →</button></div><p class="muted tiny" style="margin-top:16px">Nội dung và đáp án lấy từ bài 8 trong tài liệu gốc của bạn, có đối chiếu trang đáp án 160. Các cách diễn đạt tương đương ở bài dịch có thể bị chấm khác nếu không trùng đáp án mẫu.</p></div>';
root.querySelectorAll('[data-bookmode]').forEach(b=>b.onclick=()=>{state.mode=Number(b.dataset.bookmode);state.i=0;state.slots=[];state.checked=false;draw()});
root.querySelectorAll('[data-choose]').forEach(b=>b.onclick=()=>{if(state.checked)return;root.querySelectorAll('[data-choose]').forEach(x=>x.classList.toggle('selected',x===b));state.answer=b.dataset.choose});
root.querySelectorAll('[data-bank]').forEach(b=>b.onclick=()=>{document.getElementById('bookInput').value=b.dataset.bank;document.getElementById('bookInput').focus()});
root.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{state.slots.push(Number(b.dataset.word));draw()});
if(document.getElementById('bookUndo'))document.getElementById('bookUndo').onclick=()=>{state.slots.pop();draw()};
document.getElementById('bookCheck').onclick=()=>{let a=mode.kind==='match'?state.answer:mode.kind==='order'?state.slots.map(i=>item[0][i]).join(''):document.getElementById('bookInput').value;result(a)};
document.getElementById('bookNext').onclick=()=>{state.i=(state.i+1)%mode.items.length;state.answer='';state.slots=[];state.checked=false;draw()};
}
draw();
})();