'use strict';
const $=id=>document.getElementById(id);
const STORE='last-screening-no01-v1';
const scenes=[
 ['gallery.webp','황동 조명이 켜진 비공개 전시장','21:16:50','비공개 전시회','마지막 관람객이 떠난 뒤','작품 바꿔치기 의혹으로 조사받던 감정인 윤태오. 그는 폐장 후 대조할 서류가 있다며 전시실에 남았다.'],
 ['blackout.webp','불이 꺼진 전시장 문 앞을 지나는 검은 실루엣','21:17:00','정전','얼굴을 볼 수 없었다','전시장 조명이 한꺼번에 꺼졌다. 비상등 아래로 누군가의 검은 형체가 지나갔다.'],
 ['aftermath.webp','조명이 돌아온 전시장, 뒤집힌 의자와 깨진 빈 액자','21:18:30','90초 후','불이 돌아왔다','깨진 액자 옆에서 윤태오가 숨진 채 발견됐다. 그 90초 동안 전시실 영상은 끊겼지만, 그의 무선 마이크에는 소리가 남았다.']
];
const people={
 min:{name:'민서연',job:'전시 기획자',focus:'17%',first:'윤 선생님과는 전시 준비 때문에 만났어요. 정전 땐 로비에서 안내 방송을 하고 있었고요.',where:'정전 내내 로비에 있었어요. 안내 음성이 들렸을 텐데요.',who:'윤 선생님은 행사 끝나고 감정 서류를 다시 보겠다고 했어요. 내용은 잘 모르고요.',cam:'전시실 영상은 끊겼을 거예요. 로비 쪽은 전원이 다르니 21:17 중간쯤을 확인해 보세요.',audio:'로비에서 안내 마이크를 썼어요. 윤 선생님 장비와는 달라요.',docs:'전시 계약과 관련된 서류였을 거예요. 윤 선생님이 맡던 자료라 더는 몰라요.'},
 han:{name:'한도윤',job:'음향 기사',focus:'49%',first:'저는 조정실에 있었습니다. 전시 조명과 소리 장비의 전원은 별개예요.',where:'21:17경 조정실에서 무전으로 정전을 보고했어요. 제 목소리는 무전 기록에 남았을 겁니다.',who:'윤 선생님이 폐장 안내용 무선 마이크를 차고 있었어요. 행사 마칠 때까지 반납하지 않았고요.',cam:'전시실 카메라는 전시장 전원에 물려 있어요. 로비 카메라만 다른 전원을 씁니다.',audio:'윤 선생님 마이크의 녹취가 남았어요. 그리고 로비 안내 멘트는 정전 전에 예약 재생으로 설정했습니다. 둘은 별개 채널이에요.',docs:'감정서 쪽은 모르지만 로비 안내의 예약 재생 기록은 조정실 단말에 남아 있죠.'},
 ji:{name:'지해원',job:'전시 사진가',focus:'83%',first:'저는 비상계단에서 카메라 배터리를 갈고 있었어요. 윤 선생님과는 낮에 한 번 이야기했어요.',where:'복도에서 소리를 듣고 계단에 멈췄어요. 돌아온 뒤에 윤 선생님이 쓰러져 있는 걸 알았고요.',who:'윤 선생님은 감정 결과와 전시 계약서 숫자가 맞지 않는다고 했어요. 내일 공개할 생각이라고도 했고요.',cam:'정전 땐 로비에 안내 음성이 나왔는데, 목소리 말고 사람을 본 건 아니에요. 로비 CCTV가 남았을 수 있어요.',audio:'안내 음성은 들었어요. 같은 문장이 두 번 똑같이 나왔어요. 현장 방송인지는 모르겠어요.',docs:'윤 선생님이 감정서 사본을 제 카메라 가방에 잠시 넣어 달라고 했어요. 원하면 보여 드릴게요.'}
};
const records={
 lobby:{title:'로비 CCTV · 21:17:35',body:'정전 중에도 로비 카메라는 정상 작동했다. 안내 데스크와 마이크 앞에 아무도 없다.'},
 mic:{title:'윤태오 무선 마이크 · 녹취록',body:'21:17:29  윤태오: “민 기획자님, 이쪽입니다. 원본에 적힌 번호를 보세요.”\n21:17:34  액자가 바닥에 부딪히는 소리. 이후 윤태오의 답변은 들리지 않는다.\n21:17:36  멀리서 로비 폐장 안내 멘트가 재생된다.'},
 schedule:{title:'로비 안내 · 재생 기록',body:'21:10:00  21:17:10 폐장 안내 자동 재생 예약.\n21:17:10 및 21:17:35  녹음 파일 재생. 현장 마이크 입력 없음.'},
 docs:{title:'윤태오의 감정서 사본',body:'전시 계약서에 적힌 작품 번호가 실제 감정 대상과 다르다. 마지막 장 윤태오의 메모: “계약 담당 민서연에게 오늘 원본을 확인받고, 내일 위원회에 보고.”'}
};
const times=[
 ['21:16:55','전시실 조명이 켜져 있다.','gallery.webp',false,'CAM 02 · 전시실'],
 ['21:17:20','정전으로 전시실 영상 없음.','',false,'CAM 02 · 전시실'],
 ['21:17:35','안내 음성이 재생되지만 로비 안내 데스크는 비어 있다.','lobby-cam.svg',true,'CAM 01 · 로비'],
 ['21:18:05','정전으로 전시실 영상 없음.','',false,'CAM 02 · 전시실'],
 ['21:18:30','전시실 카메라 전원 복구.','aftermath.webp',false,'CAM 02 · 전시실']
];
const ids=Object.keys(people), keys=Object.keys(records);
const empty=()=>({started:false,done:false,seen:[],cam:false,chat:{min:[],han:[],ji:[]},notes:{min:{text:'',quotes:[]},han:{text:'',quotes:[]},ji:{text:'',quotes:[]}}});
let st=empty();
try{const data=JSON.parse(localStorage.getItem(STORE));if(data&&ids.every(id=>Array.isArray(data.chat?.[id])&&Array.isArray(data.notes?.[id]?.quotes)&&typeof data.notes[id].text==='string')&&Array.isArray(data.seen)){st=data;st.seen=keys.filter(id=>st.seen.includes(id));}}catch{}
let sceneIndex=0,selected='',noteWho='',activeRecord='';
function save(){try{localStorage.setItem(STORE,JSON.stringify(st));}catch{}}
function el(tag,value,cls){const node=document.createElement(tag);if(value)node.textContent=value;if(cls)node.className=cls;return node}
function btn(label,act){const b=el('button',label);b.type='button';b.addEventListener('click',act);return b}
function open(id){const d=$(id);if(!d.open)d.showModal()}
function showIntro(){ $('intro').hidden=false;$('case-game').hidden=true;document.querySelector('.stamp').hidden=true;sceneIndex=0;drawIntro();$('next').focus({preventScroll:true});}
function drawIntro(){
 const [src,alt,time,kicker,title,line]=scenes[sceneIndex],num='0'+(sceneIndex+1);
 const img=$('intro-art');img.src=src;img.alt=alt;img.classList.remove('change');void img.offsetWidth;img.classList.add('change');
 $('intro-time').textContent=time;$('intro-kicker').textContent=num+' / 03 · '+kicker;$('intro-title').textContent=title;$('intro-line').textContent=line;$('intro-step').textContent=num+' / 03';
 $('next').textContent=sceneIndex===2?'수사 시작 →':'다음 장면 →';
}
function start(focus=true){st.started=true;save();$('intro').hidden=true;$('case-game').hidden=false;document.querySelector('.stamp').hidden=false;lobby(focus);drawCount();}
function lobby(focus=true){
 const old=selected;selected='';
 for(const id of ['tools','transcript','composer','seats','role'])$(id).hidden=true;
 for(const id of ['people','lobby-copy'])$(id).hidden=false;
 $('case-art').src='cast.webp';$('case-art').alt='전시장 응접실에 앉은 세 용의자';$('scene-location').textContent='21:23 · 응접실';$('solved-lobby').hidden=!st.done;
 if(focus)(old?$('people').querySelector('[data-id="'+old+'"]'):$('lobby-heading'))?.focus({preventScroll:true});
}
function interview(id){
 selected=id;for(const name of ['tools','transcript','composer','seats','role'])$(name).hidden=false;
 for(const name of ['people','lobby-copy'])$(name).hidden=true;
 const p=people[id];$('role').textContent=p.name+' · '+p.job;$('case-art').alt='응접실에 앉은 '+p.name;$('case-art').src='person-'+id+'.webp';$('scene-location').textContent='개별 심문';
 $('person-tab').textContent='심문 · '+p.name;
 const prompts=['정전 때 어디에 있었나요?','윤태오와 어떤 사이였나요?','CCTV 확인해도 되나요?','마이크에 뭐가 녹음됐나요?','감정서를 봤나요?'];
 $('quick').replaceChildren(...prompts.slice(0,3).map(q=>btn(q,()=>ask(q))),btn(id==='ji'?prompts[4]:prompts[3],()=>ask(id==='ji'?prompts[4]:prompts[3])));
 $('question').value='';drawChat();$('interview-heading').focus({preventScroll:true});
}
function respond(id,q,seen){
 const p=people[id];
 if(id==='min'&&seen.includes('mic')&&seen.includes('lobby')&&/증거|진술|거짓|모순|녹취/.test(q))return ['제가 그 사람을 만난 건 맞아요. 로비 방송이 들리면 제가 거기 있었다고 믿을 줄 알았어요.',[]];
 if(/cctv|카메라|영상|화면|캠/i.test(q))return [p.cam,['camera']];
 if(/감정서|서류|계약|원본|사본|동기|번호/.test(q))return [p.docs,id==='ji'?['docs']:id==='han'?['schedule']:[]];
 if(/마이크|녹음|녹취|방송|오디오|소리|안내|재생|목소리/.test(q))return [p.audio,id==='han'?['mic','schedule']:[]];
 if(/정전|어디|알리바이|위치|시간|있었|21:17/.test(q))return [p.where,['camera']];
 if(/윤태오|윤 선생|피해|관계|사이|알던|아는/.test(q))return [p.who,[]];
 return ['지금 드릴 수 있는 말은 정전 전후에 보고 들은 것뿐이에요. 어떤 시각이나 자료를 말하는 건가요?',[]];
}
function ask(q){q=q.trim().slice(0,180);if(!q||!selected)return;const [answer,leads]=respond(selected,q,st.seen);if(leads.includes('camera'))st.cam=true;st.chat[selected].push({q,answer,leads});st.chat[selected]=st.chat[selected].slice(-35);save();drawChat();}
function bubble(id,answer,leads=[]){
 const n=el('div','',id==='you'?'bubble you':'bubble');n.append(el('strong',id==='you'?'나':people[id].name),el('p',answer));
 if(id!=='you'){
 const row=el('div','','actions');row.append(btn(st.notes[id].quotes.includes(answer)?'노트 보기':'노트에 담기',()=>{if(!st.notes[id].quotes.includes(answer)){st.notes[id].quotes.push(answer);save()}showNotes(id);drawChat()}));
 for(const key of leads)row.append(btn(key==='camera'?'CCTV 열기':(st.seen.includes(key)?'다시 보기 · ':'조사 · ')+records[key].title,key==='camera'?showCamera:()=>showRecord(key)));
 n.append(row)}
 return n;
}
function drawChat(){if(!selected)return;const log=$('log');log.replaceChildren(bubble(selected,people[selected].first));for(const entry of st.chat[selected])log.append(bubble('you',entry.q),bubble(selected,entry.answer,entry.leads));log.scrollTop=log.scrollHeight;}
function showNotes(id=selected||ids[0]){setNote(id);open('notes');}
function setNote(id){noteWho=id;$('note-person').value=id;$('memo').value=st.notes[id].text;$('quotes').replaceChildren(...st.notes[id].quotes.map(q=>el('blockquote',q)));$('note-status').textContent='이 브라우저에 자동 저장돼요.';}
function drawCount(){$('count').textContent=st.seen.length||''}
function collect(id){if(!st.seen.includes(id)){st.seen.push(id);save();drawCount();return true}return false}
function showRecord(id){activeRecord=id;$('record-title').textContent=records[id].title;$('record-body').textContent=records[id].body;$('record-status').textContent=st.seen.includes(id)?'이미 증거함에 있어요.':'';$('save-record').disabled=st.seen.includes(id);open('record')}
function showCamera(){$('cam-content').hidden=!st.cam;$('cam-lock').hidden=st.cam;drawCamera();open('cameras')}
function drawCamera(){
 const [time,desc,src]=times[Number($('cam-time').value)];
 $('cam-art').hidden=!src;if(src)$('cam-art').src=src;
 $('cam-osd').textContent=times[Number($('cam-time').value)][4]+' · '+time;$('cam-desc').textContent=desc;$('cam-status').textContent='';
}
function showEvidence(){
 $('evidence-list').replaceChildren(...(st.seen.length?st.seen.map(id=>{const a=el('article');a.append(el('strong',records[id].title),el('p',records[id].body));return a}):[el('p','아직 저장한 증거가 없어요. 진술을 듣고 관련 자료를 직접 확인해 보세요.')]));
 open('evidence');
}
function solve(person,proof){const found=new Set(proof);if(!['lobby','mic','schedule'].every(k=>found.has(k)))return '로비의 상태, 남은 음성, 방송이 재생된 방식이 서로 어떻게 맞물리는지 확인해 보세요.';if(person!=='min')return '증거가 그 사람을 가리키지는 않아요. 녹취에 남은 대화와 방송을 알리바이로 삼은 사람을 대조해 보세요.';return '';}
function drawEnding(){
 $('verdict').hidden=true;$('result').replaceChildren(el('h3','사건 해결 · 정전 90초'),el('p','범인은 민서연. 로비에서 들린 건 실시간 안내가 아니라 예약된 녹음이었다. 로비 영상에 그녀가 없었던 시각, 윤태오의 무선 마이크는 전시실에서 그녀를 부르는 목소리를 기록했다. 증거를 제시하자 그녀는 전시실에 있었던 사실과 범행을 인정했다.'),el('p',st.finalDocs?'감정서 사본은 두 사람이 왜 전시실에서 만나려 했는지도 설명한다. 윤태오가 발견한 계약서의 불일치를 그녀는 다음 날까지 숨기려 했다.':'그녀는 영상이 없는 90초라면 목격자도 없을 거라고 믿었다. 하지만 목소리는 남아 있었다.'));
}
function showReport(){
 if(st.done)drawEnding();else{
 $('verdict').hidden=false;$('result').replaceChildren();
 $('proof').replaceChildren(...(st.seen.length?st.seen.map(id=>{const label=el('label');const box=el('input');box.type='checkbox';box.value=id;label.append(box,document.createTextNode(' '+records[id].title));return label}):[el('p','저장한 증거가 없습니다.')]));
 }open('report')
}
for(const id of ids){const p=people[id],b=btn('',()=>interview(id));b.dataset.id=id;b.setAttribute('aria-label',p.name+' 심문');const label=el('span','','seat');label.append(el('strong',p.name),el('small',p.job));b.append(label);$('people').append(b);$('note-person').add(new Option(p.name,id));$('verdict-person').add(new Option(p.name,id));}
for(const [i,t] of times.entries())$('cam-time').add(new Option(t[0],i));
$('next').addEventListener('click',()=>{if(sceneIndex<2){sceneIndex++;drawIntro()}else start()});$('skip').addEventListener('click',()=>start());$('replay').addEventListener('click',showIntro);
$('seats').addEventListener('click',()=>lobby());$('person-tab').addEventListener('click',()=>$('interview-heading').focus({preventScroll:true}));
$('ask').addEventListener('submit',e=>{e.preventDefault();ask($('question').value);$('question').value='';});
$('note-person').addEventListener('change',e=>setNote(e.target.value));$('memo').addEventListener('input',e=>{if(noteWho){st.notes[noteWho].text=e.target.value;save();$('note-status').textContent='저장했어요.';}});
$('cam-time').addEventListener('change',drawCamera);$('cam-save').addEventListener('click',()=>{$('cam-status').textContent=times[Number($('cam-time').value)][3]?(collect('lobby')?'로비 CCTV 기록을 증거로 저장했어요.':'이미 증거함에 있어요.'):'이 시각에는 저장할 단서가 없어요. 다른 시각을 확인하세요.';});
$('save-record').addEventListener('click',()=>{if(activeRecord){collect(activeRecord);$('save-record').disabled=true;$('record-status').textContent='증거로 저장했어요.';}});
$('verdict').addEventListener('submit',e=>{e.preventDefault();const proof=[...$('proof').querySelectorAll('input:checked')].map(x=>x.value).filter(x=>st.seen.includes(x));const msg=solve($('verdict-person').value,proof);if(msg){$('result').textContent=msg;return}st.done=true;st.finalDocs=proof.includes('docs');save();drawEnding();});
$('reset').addEventListener('click',()=>{if(confirm('이 사건의 심문 기록과 노트를 지울까요? 프롤로그 진행은 남습니다.')){st=empty();selected='';save();$('brief').close();$('verdict').reset();$('cam-time').value='0';showIntro();}});
const handlers={notes:()=>showNotes(),cameras:showCamera,evidence:showEvidence,report:showReport,brief:()=>open('brief')};
for(const n of document.querySelectorAll('[data-dialog]'))n.addEventListener('click',()=>handlers[n.dataset.dialog]());
for(const n of document.querySelectorAll('[data-close]'))n.addEventListener('click',()=>n.closest('dialog').close());
if(st.started)start(false);else drawIntro();
