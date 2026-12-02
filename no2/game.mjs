import {episode,cast,evidence,objective,motive,culprit,leadsFor} from './case-data.mjs';
const $=id=>document.getElementById(id);
const key='last-screening-no02-preview-1';
const blank=()=>({version:1,began:false,found:[],history:{},notes:{},quotes:{},draft:{suspect:'',reason:''},ending:null});
let S=blank();try{const raw=JSON.parse(localStorage.getItem(key));if(raw?.version===1&&Array.isArray(raw.found))S={...S,...raw,found:raw.found.filter(k=>Object.hasOwn(evidence,k))}}catch{}
let slide=0,active='',record='',recordParent='',cameraIndex=0,generation=0,loading=false,pendingArrest='';
const freshTimeline=[
 ['seating','객석 안내 연습','21:48–21:54',0,6, '윤다인의 ‘리허설’'],
 ['projection','영사 화면 점검','22:00–22:06',12,6,'박준영의 ‘리허설’'],
 ['cues','무대 동선 리허설','22:04–22:10',16,6,'서문호의 ‘리허설’']
];
const clipFrames=[
 ['22:08','한재욱이 혼자 문을 통과한다.'],
 ['22:09','이세경이 정문으로 들어간다.'],
 ['22:10','같은 시간 전후로 다른 출입은 없다.'],
 ['22:11','이세경이 혼자 정문으로 나온다.'],
 ['22:12','윤다인과 서문호가 뒤이어 들어간다.']
];
const preview='https://iqxpwzrzzjessxbnkabd.supabase.co/functions/v1/no02-live-dialogue';
const save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{}};
const has=k=>S.found.includes(k);
const E=(tag,t,cls)=>{const h=document.createElement(tag);if(t!==undefined)h.textContent=t;if(cls)h.className=cls;return h};
function B(t,fn,cls){const b=E('button',t,cls);b.type='button';b.onclick=fn;return b}
function reset(){generation++;active='';loading=false;S=blank();save();for(const d of document.querySelectorAll('dialog[open]'))d.close();showIntro();updateCounter()}
function open(id){const d=$(id);if(!d.open)d.showModal();return d}
function close(id){if($(id).open)$(id).close()}
function askTopicText(id){return {
 lee:'22시 24분에 한재욱 씨를 직접 보셨나요?',seo:'무대 동선 리허설은 정확히 몇 시였나요?',park:'영사실 화면 점검은 정확히 몇 시였나요?',yoon:'객석 안내 연습은 몇 시였고 이후 어디에 있었나요?',choi:'22시 24분에 무엇을 직접 보셨나요?',kang:'무대 통로를 촬영한 편집 전 원본이 있나요?'
 }[id]}
function questionKind(q){if(/(?:과거|15년|사고|보고서|강성호|원본 명단)/i.test(q))return 'past';if(/(?:서명|접수|22.?24|면담|확인서|전날)/i.test(q))return 'form';if(/(?:촬영|녹화|영상|영상|통로|출입|CCTV|사각)/i.test(q))return 'footage';if(/(?:발견|신고|22.?12|시신|감식|죽었)/.test(q))return 'call';if(/(?:살아|22.?08|마지막|대기실|한재욱)/.test(q))return 'victim';return 'time'}
function localAnswer(id,q,presented){
 const h=S.history[id]||[],kind=questionKind(q),hasPair=has('seating')&&has('cues');
 if(id==='lee'){
  if(presented==='priorForm'||(kind==='form'&&has('priorForm')))return '전날 찍힌 것과 닮았다는 거지, 제가 오늘 받지 않았다는 말은 아니에요. 22시 24분에 직접 받았어요.';
  if(presented==='front'||presented==='wing')return '대기실 쪽에 들른 건 일이 있어서예요. 리허설이 이미 끝난 뒤였고, 그때 재욱 씨는 만나지 못했어요.';
  if(kind==='past'&&has('oldReport'))return '당시 현장은 혼란스러웠어요. 보고서가 사실과 다르다는 주장은 받아들이기 어렵네요.';
  if(kind==='form')return '접수하기 직전에 둘이 만났어요. 다른 사람 없이, 한재욱 씨가 제 눈앞에서 직접 서명했어요.';
  if(!h.length)return cast[id].first;
  return '무대 리허설 때는 제작진 곁에 있었어요. 제 이름이 큐시트에도 올라 있을 겁니다.';
 }
 if(id==='seo'){
  if(kind==='past')return has('priorForm')?'예전 상영 자료에 당시 제작사가 낸 보고서가 있어요. 원본 명단과 함께 보면 좋겠군요.':'한재욱 씨가 원본을 찾았다고 들었지만 어디에 뒀는지는 모릅니다.';
  if(kind==='call'||kind==='victim')return '22시 12분에 안내원과 들어갔을 때 이미 숨져 있었어요. 발견 시각은 신고 기록에 남았습니다.';
  return '제가 말한 건 22시 04분부터 진행한 무대 동선 리허설입니다. 명단의 배정과 실제 참석은 다른 얘기죠. 저는 이세경 씨를 직접 못 봤습니다.';
 }
 if(id==='park')return kind==='footage'||presented==='cues'?'두 장비는 같은 기준 시각을 씁니다. 제가 말한 영사실 화면 테스트는 무대 리허설과 별개였습니다.':'영사실에서 화면을 본 건 22시부터 22시 06분까지예요. 그 뒤에도 영사실에서 상영을 준비했죠.';
 if(id==='yoon'){
  if(hasPair&&(kind==='victim'||kind==='call'||presented))return '22시 08분쯤 제가 빈 대기실을 확인했어요. 바로 뒤에 한재욱 씨와 복도에서 직접 말했고, 그분이 혼자 대기실로 들어갔어요.';
  return '제가 말한 리허설은 객석 안내 연습이에요. 무대에 있던 건 아니고, 22시 07분쯤 대기실 쪽으로 근무 위치가 바뀌었어요.';
 }
 if(id==='choi'){
  if(has('received')&&has('rescue')&&(kind==='form'||presented))return '접수한 건 22시 24분이 맞아요. 하지만 이세경 씨에게 이미 서명된 종이를 받았어요. 제가 전날 남긴 스캔본도 있어요.';
  return '접수대에서 이세경 씨에게 서류를 받았어요. 한재욱 씨가 서명하는 모습은 직접 본 적이 없어요.';
 }
 if(id==='kang'){
  if(kind==='past'&&has('oldReport')&&has('wing'))return '15년 전 현장 원본은 제가 복사해 뒀어요. 기록을 다시 보니 보고서에 적힌 책임자는 그날 현장에 배치되지 않았습니다.';
  if(has('front')&&has('cues'))return '오늘 카메라의 편집 전 파일에는 무대 쪽 문이 계속 잡혔어요. 정문과 대조할 수 있습니다. 영상을 내볼게요.';
  return '무대 동선을 찍느라 객석에는 없었어요. 제 카메라는 무대 쪽 문을 향했습니다. 정문 기록도 확보하면 두 문을 같이 확인할 수 있겠죠.';
 }
 return cast[id].first;
}
function nextPrompt(id){
 const pair=has('seating')&&has('cues');
 if(id==='choi'&&has('received')&&has('rescue')&&!has('priorForm'))return '접수 시각과 서명한 시각이 정말 같았나요?';
 if(id==='yoon'&&pair&&!has('alive'))return '대기실로 옮긴 뒤, 살아 있는 한재욱을 마지막으로 본 때는 언제였나요?';
 if(id==='kang'&&has('oldReport')&&has('wing')&&!has('oldRoster'))return '15년 전 현장 원본 명단을 보여 줄 수 있나요?';
 if(id==='kang'&&has('front')&&has('cues')&&!has('wing'))return '무대 쪽 출입구의 편집 전 원본을 보여 주세요.';
 if(id==='seo'&&has('priorForm')&&!has('oldReport'))return '15년 전 제작사 제출 보고서를 볼 수 있나요?';
 return '';
}
function sourceLink(id){const item=evidence[id];return B('자료 확인 · '+item.title,()=>showRecord(id),'evidence-link')}
function matchedLeads(id,q,presented){
 const kind=questionKind(q), lead=leadsFor(id,S.found);
 const map={seo:{past:['oldReport'],call:['rescue'],victim:['rescue'],time:['cues','rescue']},park:{time:['projection'],footage:['projection']},yoon:{time:['seating'],call:['alive'],victim:['alive']},choi:{form:['received','priorForm'],time:['received']},kang:{footage:['wing'],past:['oldRoster'],time:['wing']}};
 const shortlist=map[id]?.[kind]||[], reveals=lead.filter(k=>shortlist.includes(k));
 return reveals.length?reveals:presented?lead.slice(0,1):[];
}
function bubble(who,text,opts=[]){const b=E('div',undefined,who==='나'?'bubble you':'bubble');b.append(E('strong',who),E('p',text),...opts);return b}
function logRender(){
 if(!active)return;
 const x=$('log'), actor=cast[active],h=S.history[active]||[];
 x.replaceChildren(bubble(actor.name,actor.first));
 for(const turn of h){
  const line=turn.presented?'증거 제시 · '+evidence[turn.presented]?.title+'\n'+turn.q:turn.q;
  const quote=B('수사 노트에 기록',ev=>{
   const a=(S.quotes[active]||=[]);if(!a.includes(turn.answer)){a.push(turn.answer);save()} ev.currentTarget.textContent='기록됨';
  });
  x.append(bubble('나',line),bubble(actor.name,turn.answer,[...turn.links.filter(id=>evidence[id]).map(sourceLink),quote]));
 }
 x.scrollTop=x.scrollHeight;
}
function prepQuestions(){if(!active)return;const pq=nextPrompt(active);const list=[askTopicText(active)]; if(!list.includes(pq)&&pq)list.unshift(pq);if(leadsFor(active,S.found).includes('rescue'))list.push('22시 12분에 받은 신고 기록을 보여 주세요.');$('topics').replaceChildren(...list.map(q=>B(q,()=>ask(q))));$('present').hidden=!S.found.length;}
async function ask(raw,presented){
 const q=raw.trim().slice(0,180),id=active;if(!q||!id||loading||S.ending)return;
 const epoch=generation;
 const h=(S.history[id]||=[]), fallback=localAnswer(id,q,presented), links=matchedLeads(id,q,presented);
 // The evidence gate and authored record links are never controlled by the conversational layer.
 let answer=fallback;
 loading=true;toggleComposer(false);
 const temp=bubble('나',q);$('log').append(temp);$('log').scrollTop=$('log').scrollHeight;
 try{
   if(navigator.onLine!==false){
    const body={suspect:id,question:q,seen:S.found.slice(),history:h.slice(-4).map(({q,answer})=>({q,answer}))};if(presented)body.presented=presented;
    const r=await fetch(preview,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(4800)});
    if(r.ok){const data=await r.json();if(typeof data.reply==='string'&&data.reply.trim().length>4)answer=data.reply.trim().slice(0,900)}
   }
 }catch{}
 if(epoch!==generation)return;
 const narration=answer!==fallback&&links.length?answer+'\n\n'+fallback:answer;
 h.push({q,answer:narration,links,presented:presented||''});if(h.length>36)h.shift();save();
 loading=false;toggleComposer(true);if(id===active){logRender();prepQuestions()}
}
function toggleComposer(enabled){$('ask').querySelector('button').disabled=!enabled;$('interview-state').textContent=enabled?'':'진술 확인 중…'}
function showIntro(){slide=0;$('camera-top').hidden=true;$('intro').hidden=false;$('game').hidden=true;showSlide()}
function showSlide(){
 const beat=episode.intro[slide];
 $('intro-picture').dataset.slide=String(slide);$('intro-time').textContent='사건 기록 · '+beat.time;$('intro-title').textContent=beat.title;$('intro-line').textContent=beat.line;
 $('intro-next').hidden=slide===episode.intro.length-1;
}
function start(){S.began=true;save();$('camera-top').hidden=false;$('intro').hidden=true;$('game').hidden=false;foyer()}
function foyer(){active='';$('cast-world').hidden=false;$('interview-view').hidden=true;$('transcript').hidden=true;$('composer').hidden=true;$('scene-location').textContent='22:37 · 극장 대기실';updateCounter();$('lobby-note').textContent=S.ending?'수사 보고에서 사건 결과를 다시 확인하세요.':'이야기를 듣고 단서를 확보한 뒤 같은 사람에게 다시 물어보세요.'}
function interview(id){
 if(S.ending){showReport();return}active=id;$('cast-world').hidden=true;$('interview-view').hidden=false;$('transcript').hidden=false;$('composer').hidden=false;
 $('speaker-art').src='portrait-'+id+'.webp';$('speaker-name').textContent=cast[id].name;$('speaker-role').textContent=cast[id].job+' · '+cast[id].public;
 $('scene-location').textContent='심문 · '+cast[id].name;logRender();prepQuestions();toggleComposer(!loading);$('interview-heading').focus({preventScroll:true});
}
function updateCounter(){$('count').textContent=String(S.found.length)}
function docForm(label,when){
 const card=E('article',undefined,'paper'), signature=E('p',undefined,'signature');
 signature.append(E('span','한재욱','ink'),E('span','●','inkspot'));card.append(E('div',label,'label'),E('h3','상영회 면담 확인서'),E('p','일련번호 · SR–17 / 면담 상대 · 제작실'),E('p','면담 시각 · 미기입'),signature,E('ins',when));
 signature.setAttribute('aria-label','한재욱 서명. 끝 획 옆에 작은 잉크 얼룩');return card;
}
function renderMedia(id){
 const target=$('record-media');target.replaceChildren();
 if(id==='received'){target.append(docForm('접수된 원본','당일 접수 · 22:24'));return}
 if(id==='priorForm'){
  const div=E('div',undefined,'paper-grid');div.append(docForm('전날 스캔 사본','전날 저장 · 17:40'),docForm('접수대에서 받은 문서','당일 접수 · 22:24'));target.append(div,E('p','두 사진에서 일련번호와 서명의 끝 획 옆 잉크 얼룩을 비교하세요.','muted'));return;
 }
 if(id==='front'||id==='wing'){
  const video=E('video',undefined,'video');video.src=id==='wing'?'wing.mp4':'front.mp4';video.poster=id==='wing'?'wing.svg':'front.svg';video.controls=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-label',id==='wing'?'무대 쪽 출입구 연속 영상: 22:08부터 22:12까지 출입 없음':'정문 연속 영상: 22:08에서 22:12까지의 출입');target.append(video,E('p','게임 기록 영상 · 무음 · 현장 시각을 압축 재생합니다.','muted'));
  if(id==='front')target.append(makeTicks(video,17/15),E('p','아래 시각을 선택해 해당 장면을 찾을 수 있어요.','muted'));
  else target.append(E('p','편집 전 원본 요약 · 22:08 / 22:09 / 22:10 / 22:11 / 22:12. 무대 문은 계속 화면 안에 있고 아무도 통과하지 않습니다.','notice'));
  return;
 }
 if(['cues','projection','seating','rescue','alive','oldReport','oldRoster'].includes(id)){
  const card=E('article',undefined,'paper');card.append(E('div',id==='oldReport'||id==='oldRoster'?'기록 보존본 · 15년 전':'특별 상영회 · 극장 기록','label'),E('h3',evidence[id].title),E('p',evidence[id].body));target.append(card);
 }
}
function makeTicks(video,step){
 const row=E('div',undefined,'filmticks');
 clipFrames.forEach(([time,caption],i)=>row.append(B(time,()=>{if(Number.isFinite(video.duration))video.currentTime=Math.min(video.duration-.1,i*step);row.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j))); const notice=row.nextElementSibling;if(notice)notice.textContent=time+' · '+caption;})));
 return row;
}
function showRecord(id,parent=''){
 const can=has(id)||evidence[id].needs.every(has);
 if(!can)return;
 if(parent)close(parent);
 record=id;recordParent=parent;
 $('record-title').textContent=evidence[id].title;
 $('record-text').textContent=evidence[id].body;
 $('record-state').textContent=has(id)?'이미 보관된 증거입니다.':'';
 $('archive').disabled=has(id);renderMedia(id);open('record');
}
function renderCamera(){
 const t=$('camera-content');t.replaceChildren();
 if(!evidence.front.needs.every(has)&&!has('front')){t.append(E('p','아직 확인할 시간을 특정하지 못했어요. 마지막 목격 시각과 영상 시계의 기준부터 알아보세요.','notice'));return;}
 const frame=E('img',undefined,'still');frame.src='front.svg';frame.alt='대기실 정문 고정 카메라 샷';t.append(frame,E('p','대기실 정문 · 고정 카메라. 출입구의 다른 쪽은 이 장비에서 확인할 수 없습니다.','muted'),B('정문 연속 영상 확인',()=>showRecord('front','camera'),'primary'));
 if(has('wing'))t.append(B('확보한 무대 원본 재생',()=>showRecord('wing','camera')));
}
function renderTimeline(){
 const t=$('timeline-content');t.replaceChildren(E('p','같은 “리허설”이라는 말이 실제로 같은 시각인지 기록으로 대조하세요.'));
 const legend=E('p','21:48                                 22:10','muted');legend.classList.add('scale');t.append(legend);
 for(const [k,label,time,x,w,detail] of freshTimeline){
  const row=E('div',undefined,'time-row'),track=E('div',undefined,'time-track');row.dataset.locked=String(!has(k));
  row.append(E('span',label),track);if(has(k)){const span=E('span',time,'time-span');span.style.left=(x/22*100)+'%';span.style.width=(w/22*100)+'%';span.title=detail;track.append(span)}else track.append(E('span','자료 미확보','timeline-locked'));t.append(row);
 }
 const known=freshTimeline.filter(([id])=>has(id)).length;
 t.append(E('p',known===3?'같은 말을 썼지만 세 작업의 시각은 서로 다릅니다. 이름이 적힌 명단은 실제 참석을 확인한 기록이 아닙니다.':'세 기록을 모으면 서로 다른 세 구간이 한눈에 보입니다.','notice'));
}
function fillNotes(){
 const id=$('who').value;const list=S.quotes[id]||[];
 $('quotes').replaceChildren(...list.map(q=>E('blockquote',q)));
 $('note').value=S.notes[id]||'';
}
function bodyList(container,read=false){
 const t=$(container);t.replaceChildren();
 if(!S.found.length){t.append(E('p','아직 저장한 증거가 없어요.','muted'));return}
 for(const id of S.found){
   if(read){const d=E('details');d.append(E('summary',evidence[id].title),E('p',evidence[id].body));t.append(d)}
   else t.append(B(evidence[id].title,()=>showRecord(id,'dossier')));
 }
 if(!read)t.classList.add('evidence-list');
}
function presentMenu(){
 if(!active||!S.found.length)return;
 $('present-list').replaceChildren(...S.found.map(id=>B(evidence[id].title,()=>{close('present-dialog');ask(evidence[id].title+'에 대해 설명해 주세요.',id)})));
 $('present-list').classList.add('evidence-list');open('present-dialog');
}
function draft(){
 S.draft={suspect:$('suspect-select').value,reason:$('reason').value};save();
}
function showReport(){
 $('suspect-select').value=S.draft.suspect;$('reason').value=S.draft.reason;bodyList('report-evidence',true);
 const notes=$('report-notes');notes.replaceChildren();
 for(const id of Object.keys(cast)){
  const text=S.notes[id],quotes=S.quotes[id]||[];if(!text&&!quotes.length)continue;
  notes.append(E('strong',cast[id].name));if(text)notes.append(E('p',text));notes.append(...quotes.map(q=>E('blockquote',q)));
 }
 if(!notes.childElementCount)notes.append(E('p','아직 적어둔 노트가 없어요.','muted'));
 $('report-feedback').textContent='';$('report-extra').replaceChildren();
 $('verdict').hidden=!!S.ending;$('ending').hidden=!S.ending;if(S.ending)renderEnding();
 open('report');
}
function remainingMessage(missing){
 if(missing.includes('alive')||missing.includes('rescue'))return '피해자가 살아 있었던 마지막 시점과 최초 발견 시각을 둘 다 확인해야 해요.';
 if(missing.includes('received')||missing.includes('priorForm'))return '면담 확인서가 도착한 시각과 실제 서명 시각을 대조할 근거가 더 필요해요.';
 return '정문 기록만 보면 다른 출입구의 가능성이 남아요. 두 문을 같은 시간대의 기록으로 확인해 보세요.';
}
export function reasonCoverage(raw){
 const text=raw.toLowerCase().replace(/\s+/g,'');
 const reversedForm=/(?:전날|스캔본|복사본|재사용|미리서명|접수시각|접수시간).{0,12}(?:아니었|아니다|아닙니다|아니라|안했|하지않|되지않|않았)|(?:정말|실제로|당일에|22:24에)(?:서명했|만나서명|만났다|서명을받았)/.test(text);
 const hasPaper=!reversedForm&&/(접수|제출|등록)/.test(text)&&/(서명|서류|문서|확인서|종이)/.test(text)&&/(전날|어제|이전|옛것|재사용|미리|복사|스캔|잉크|직접만난게아니|면담이아니|접수한시간|접수시각|접수한시각)/.test(text);
 const reversedDoor=/(?:이세경|제작실장).{0,13}(?:들어가지않|들어오지않|없었|안들어|나타나지않|출입하지않)|(?:혼자|유일|한명|홀로).{0,12}(?:아니었|아니다|아닙니다|아니라)|(?:무대|두출입구|양쪽).{0,12}(?:필요없|확인할필요없)|(?:다른사람|다른용의자).{0,9}(?:들어갔|들어왔|있었)/.test(text);
 const hasDoor=!reversedDoor&&/(정문|cctv|복도|영상|출입|대기실)/.test(text)&&/(무대|두문|두출입|다른문|양쪽|뒤쪽|양문|뒷문|보조출입|원본)/.test(text)&&/(이세경|제작실장|그녀)/.test(text)&&/(혼자|유일|한명|홀로|뿐)/.test(text);
 const reversedMotive=/(?:현장에있었|누명이아니|책임을돌리지않|은폐하지않|은폐한것이아니|숨긴적없)/.test(text);
 const hasMotive=!reversedMotive&&/(15년|사고|과거|옛날|예전|보고서)/.test(text)&&/(누명|현장에없|책임을돌렸|명단조작|기록을바꿨|은폐|숨기)/.test(text);
 return {hasPaper,hasDoor,hasMotive};
}
function verdict(){
 draft();const {suspect,reason}=S.draft;const feedback=$('report-feedback'), opts=$('report-extra');opts.replaceChildren();
 if(!Object.hasOwn(cast,suspect)||!reason.trim()){feedback.textContent='용의자를 고르고 추리 이유를 적어 주세요.';return}
 const missing=objective.filter(k=>!has(k));
 feedback.textContent=missing.length?'아직 확인하지 않은 핵심 자료가 있습니다. 더 조사하거나 지금 최종 체포를 결정할 수 있어요.':'작성한 추리로 최종 체포를 결정할 수 있어요.';
 opts.append(B('최종 체포하기',()=>beginArrest(suspect),'primary'));
}
function scene(kind,id,title,body){
 const view=E('figure',undefined,'case-scene '+kind), cap=E('figcaption');
 if(id){ const image=E('img');image.src='portrait-'+id+'.webp';image.alt=cast[id].name;view.append(image); }
 if(kind==='escape')view.append(E('div',undefined,'escape-shadow'));
 cap.append(E('h3',title),E('p',body));view.append(cap);return view;
}
function beginArrest(id){
 pendingArrest=id;
 const quote=E('blockquote',S.draft.reason);
 $('arrest-scene').replaceChildren(scene('accusation',id,'탐정의 지목',cast[id].name+' · '+cast[id].job),E('strong','제출한 추리'),quote);
 $('arrest-text').textContent='이 용의자의 체포를 확정할까요? 지목을 확정하면 수사가 끝납니다.';open('arrest');
}
const feedbackClues={
 alive:'객석 안내 근무표와 무대 큐시트를 확보하고, 안내원 윤다인에게 마지막 목격을 다시 물어보세요.',
 rescue:'무대감독 서문호에게 최초 발견과 신고 기록을 물어보세요.',
 received:'접수 담당 최지은에게 서류를 누가 언제 가져왔는지 물어보세요.',
 priorForm:'당일 접수 로그와 신고 기록을 확보한 뒤, 접수 담당 최지은에게 전날 스캔본을 요청하세요.',
 front:'생존 목격과 영사실 점검표를 확보한 다음, CCTV 확인에서 대기실 정문 영상을 여세요.',
 wing:'정문 영상과 무대 큐시트를 확보한 다음 촬영기사 강태식에게 무대 쪽 원본 영상을 요청하세요.',
 oldReport:'전날 서명본을 비교한 뒤 무대감독 서문호에게 15년 전 제작사가 낸 보고서를 물어보세요.',
 oldRoster:'옛 보고서와 무대 원본을 확보한 뒤 촬영기사 강태식에게 15년 전 원본 명단을 물어보세요.'
};
function appendReview(t,end){
 const read=E('section',undefined,'deduction-review'),{hasPaper,hasDoor,hasMotive}=reasonCoverage(end.reason||'');read.append(E('h3','내 추리 돌아보기'));
 const list=E('ul');
 list.append(E('li',hasPaper?'서류가 접수된 때와 서명한 때를 구분했어요.':'서류가 들어온 시각과 서명이 남은 시각을 따로 대조해 볼 수 있어요.'));
 list.append(E('li',hasDoor?'두 출입구 기록을 함께 본 부분은 사건의 핵심에 닿았어요.':'두 출입구의 영상을 같은 시각대로 맞춰 보면 출입 가능성을 더 확인할 수 있어요.'));
 if(end.type==='resolved')list.append(E('li',hasMotive?'15년 전 기록과 사건의 숨은 동기를 연결했어요.':'옛 기록에 나온 현장 책임자와 실제 근무 명단을 맞춰 보면 동기도 확인할 수 있어요.'));
 read.append(list);
 const missing=[...objective,...motive].filter(id=>!has(id));
 if(missing.length){
  const d=E('details'),tips=E('ul');d.append(E('summary','놓친 자료와 찾는 곳 · '+missing.length+'개'));
  for(const id of missing){const li=E('li');li.append(E('strong',evidence[id].title),E('p',feedbackClues[id]));tips.append(li)}
  d.append(tips);read.append(d);
 }else read.append(E('p','핵심 자료와 추가 자료를 모두 확보했어요.','muted'));
 t.append(read);
}
function renderEnding(){
 const t=$('ending');t.replaceChildren();
 const selected=S.ending.id;
 if(S.ending.stage==='arrest'){
   t.append(scene('arrested',selected,'용의자를 체포했습니다',cast[selected].name+' · '+cast[selected].job),B('최종 장면 보기',()=>{S.ending.stage='final';save();renderEnding()},'primary'));return;
 }
 if(S.ending.type==='false-arrest'){
  t.append(scene('escape',null,'불 꺼진 극장','빈 통로 끝에서 범인의 그림자가 사라진다.'),E('h3','죄가 없는 용의자를 체포하였습니다'),E('p',cast[S.ending.id].name+'을(를) 체포했지만, 실제 사건을 재구성하면 다른 결론에 이릅니다. 여기서는 진범을 공개하지 않아요.'));appendReview(t,S.ending);t.append(B('처음부터 다시 시작',reset,'primary'));return;
 }
 t.append(scene('jail',selected,'진범 수감','극장에 남은 거짓말은 모두 기록으로 돌아왔다.'),E('h3',S.ending.complete?'사건 해결 · 15년의 기록':'사건 해결 · 죽은 뒤의 서명'));
 const acts=E('div',undefined,'ending-grid');acts.append(E('p','22:08 · 한재욱이 살아서 빈 대기실에 들어갔다.'),E('p','22:09–22:11 · 정문과 무대 쪽 기록을 합치면 그와 단둘이 있었던 사람은 이세경뿐이다.'),E('p','22:24 · 이미 서명된 종이의 접수 기록이 만남 기록처럼 쓰였다.'));
 if(S.ending.complete)acts.append(E('p','15년 전 · 한재욱이 되돌리려던 것은 사고만이 아니었다. 이세경은 현장에 없던 사람에게 책임을 돌렸다.'));
 t.append(acts,E('p',S.ending.complete?'살인 사건과 은폐된 사고 기록을 함께 해결했습니다.':'범인은 잡았지만, 15년 전 기록에는 아직 확인하지 못한 이야기가 남았습니다.'));appendReview(t,S.ending);t.append(B('처음부터 다시 시작',reset,'primary'));
}
const seats={seo:[33,33],park:[50,33],kang:[67,33],lee:[33,76],yoon:[50,76],choi:[67,76]};
for(const [id,entry] of Object.entries(cast)){
 const b=B('',()=>interview(id));b.style.left=seats[id][0]+'%';b.style.top=seats[id][1]+'%';b.setAttribute('aria-label',entry.name+' 심문');b.append(E('strong',entry.name),E('small',entry.job));$('people').append(b);
 for(const sel of ['who','suspect-select']){const option=E('option',entry.name+' · '+entry.job);option.value=id;$(sel).append(option)}
}
function openProfiles(id='lee'){
 const src=cast[id],t=$('profile-content'),p=E('article',undefined,'profile-card paper'),pic=E('img'),bio=E('div');pic.src='portrait-'+id+'.webp';pic.alt=src.name+' 신상 사진';bio.append(E('p','극장 출입 명부 · 용의자','label'),E('h3',src.name),E('p',src.job+' · '+src.age+'세'),E('p',src.public));p.append(pic,bio);t.replaceChildren(p);
 const tabs=$('profile-tabs');tabs.replaceChildren(...Object.entries(cast).map(([k,v])=>{const btn=B(v.name,()=>openProfiles(k));btn.setAttribute('aria-pressed',String(id===k));return btn}));
 open('profiles');
}
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const b of document.querySelectorAll('[data-open]'))b.onclick=()=>{
 const id=b.dataset.open;
 switch(id){
 case 'report':showReport();break;
 case 'profiles':openProfiles();break;
 case 'present':presentMenu();break;
 case 'notes':if(active)$('who').value=active;fillNotes();open(id);break;
 case 'dossier':bodyList('dossier-content');open(id);break;
 case 'timeline':renderTimeline();open(id);break;
 case 'camera':renderCamera();open(id);break;
 default:open(id);
 }
};
$('archive').onclick=()=>{if(!record||has(record)||!evidence[record].needs.every(has))return;S.found.push(record);save();updateCounter();$('record-state').textContent='증거에 저장했어요.';$('archive').disabled=true;prepQuestions()};
$('record').addEventListener('close',()=>{const target=recordParent;recordParent='';$('record-media').querySelector('video')?.pause();if(target==='dossier'){bodyList('dossier-content');open('dossier')}if(target==='camera'){renderCamera();open('camera')}});
$('who').onchange=fillNotes;$('note').oninput=()=>{S.notes[$('who').value]=$('note').value.slice(0,1500);save()};
$('replay').onclick=showIntro;$('intro-next').onclick=()=>{slide=Math.min(slide+1,episode.intro.length-1);showSlide()};$('skip').onclick=start;
$('seats').onclick=()=>{foyer();$('lobby-heading').focus({preventScroll:true})};
$('ask').onsubmit=e=>{e.preventDefault();const q=$('question');if(!q.value.trim())return;ask(q.value);q.value=''};
$('verdict').onsubmit=e=>{e.preventDefault();verdict()};$('suspect-select').onchange=draft;$('reason').oninput=draft;
$('arrest-confirm').onclick=()=>{if(!Object.hasOwn(cast,pendingArrest))return;const correct=pendingArrest===culprit;S.ending={type:correct?'resolved':'false-arrest',id:pendingArrest,reason:S.draft.reason,complete:correct&&motive.every(has),stage:'arrest'};save();pendingArrest='';close('arrest');showReport()};
$('reset').onclick=()=>{if(confirm('NO.02의 증거와 수사 노드를 지우고 처음부터 시작할까요?'))reset()};
S.began?start():showIntro();
