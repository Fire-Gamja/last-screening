import {episode,cast,evidence,objective,motive,culprit,leadsFor,stageCueSheet,sceneObjects,optionalForensics} from './case-data.mjs?v=3';
const $=id=>document.getElementById(id);
const key='last-screening-no02-preview-1';
const blank=()=>({version:1,began:false,found:[],history:{},notes:{},quotes:{},draft:{suspect:'',reason:'',weapon:''},ending:null});
let S=blank();try{const raw=JSON.parse(localStorage.getItem(key));if(raw?.version===1&&Array.isArray(raw.found))S={...S,...raw,found:raw.found.filter(k=>Object.hasOwn(evidence,k))}}catch{}
let slide=0,active='',record='',recordParent='',cameraIndex=0,generation=0,loading=false;
const freshTimeline=[
 ['seating','객석 안내 연습','21:48–21:54',0,6, '윤다인의 ‘리허설’'],
 ['projection','영사 화면 점검','22:00–22:06',12,6,'박준영의 ‘리허설’'],
 ['cues','무대 동선 리허설','22:04–22:10',16,6,'서문호의 ‘리허설’']
];
const clipFrames=[
 ['22:08','갈색 재킷 차림의 남성이 문 쪽으로 걸어간다.'],
 ['22:09','자주색 정장 차림의 여성이 정문으로 들어간다.'],
 ['22:10','복도 화면 · 문 닫힘'],
 ['22:11','자주색 정장 차림의 여성이 정문에서 나온다.'],
 ['22:12','조끼 차림의 남성과 녹색 제복 차림의 여성이 들어간다.']
];
const preview='https://iqxpwzrzzjessxbnkabd.supabase.co/functions/v1/no02-live-dialogue';
const interviewArt=(id,pose='idle')=>'interviews/'+id+'-'+pose+'.webp';
const save=()=>{try{localStorage.setItem(key,JSON.stringify(S))}catch{}};
const has=k=>S.found.includes(k);
const E=(tag,t,cls)=>{const h=document.createElement(tag);if(t!==undefined)h.textContent=t;if(cls)h.className=cls;return h};
function B(t,fn,cls){const b=E('button',t,cls);b.type='button';b.onclick=fn;return b}
function reset(){generation++;active='';loading=false;S=blank();save();for(const d of document.querySelectorAll('dialog[open]'))d.close();showIntro();updateCounter()}

const dossier=$('dossier'), folderTabs=[...document.querySelectorAll('[data-folder-tab]')];
let folderPage='victim',folderPerson='',folderTimer=0;
const inFolder=new Set(['victim','profiles','brief','notes','dossier','timeline','report']);
function renderCover(){
 const p=folderPage==='profiles'?cast[folderPerson]:null,victim=folderPage==='victim',img=$('cover-portrait');
 $('cover-kicker').textContent=victim?'VICTIM · NO.02':p?'SUSPECT · NO.02':'CASE FILE · NO.02';
 $('cover-title').textContent=victim?'한재욱':p?p.name:'죽은 뒤의 서명';
 $('cover-caption').textContent=victim?'전직 조감독':p?p.job:'특별 상영회 · 수사 기록';
 img.hidden=!victim&&!p;
 if(!img.hidden){img.src=victim?'victim-han.webp':interviewArt(folderPerson);img.alt=$('cover-title').textContent+'의 인물 사진';}
}
function open(id){
 if(!inFolder.has(id)){const d=$(id);if(!d.open)d.showModal();return d}
 clearTimeout(folderTimer);dossier.classList.remove('closing');folderPage=id;renderCover();
 for(const t of folderTabs){const yes=t.dataset.folderTab===id;t.setAttribute('aria-selected',String(yes));t.tabIndex=yes?0:-1;$(t.getAttribute('aria-controls')).hidden=!yes;}
 if(id==='victim')syncVictimFile();
 if(!dossier.open)dossier.showModal();
 $('dossier-open').setAttribute('aria-expanded','true');$('dossier-page').scrollTop=0;folderTabs.find(t=>t.dataset.folderTab===id)?.focus();
 return dossier;
}
function close(id){const d=inFolder.has(id)?dossier:$(id);if(d.open)d.close();}
function closeFolder(){
 if(!dossier.open)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){close(folderPage);return;}
 if(dossier.classList.contains('closing'))return;
 dossier.classList.add('closing');folderTimer=setTimeout(()=>close(folderPage),210);
}
$('dossier-open').onclick=()=>open(folderPage);
$('folder-close').onclick=closeFolder;
dossier.addEventListener('cancel',e=>{e.preventDefault();closeFolder()});
dossier.addEventListener('click',e=>{if(e.target===dossier)closeFolder()});
dossier.addEventListener('close',()=>{if(dossier.open)return;dossier.classList.remove('closing');$('dossier-open').setAttribute('aria-expanded','false');});
for(const t of folderTabs)t.addEventListener('keydown',e=>{const i=folderTabs.indexOf(t),len=folderTabs.length,k={ArrowUp:(i+len-1)%len,ArrowDown:(i+1)%len,Home:0,End:len-1}[e.key];if(k===undefined)return;e.preventDefault();folderTabs[k].click()});

function askTopicText(id){return {
 lee:'22시 24분에 한재욱 씨를 직접 보셨나요?',seo:'무대 동선 리허설은 정확히 몇 시였나요?',park:'영사실 화면 점검은 정확히 몇 시였나요?',yoon:'객석 안내 연습은 몇 시였고 이후 어디에 있었나요?',choi:'22시 24분에 무엇을 직접 보셨나요?',kang:'무대 통로를 촬영한 편집 전 원본이 있나요?'
 }[id]}
function questionKind(q){if(/(?:과거|15년|사고|보고서|강성호|원본 명단)/i.test(q))return 'past';if(/(?:서명|접수|22.?24|면담|확인서|전날)/i.test(q))return 'form';if(/(?:촬영|녹화|영상|영상|통로|출입|CCTV|사각)/i.test(q))return 'footage';if(/(?:발견|신고|22.?12|시신|감식|죽었)/.test(q))return 'call';if(/(?:살아|22.?08|마지막|대기실|한재욱)/.test(q))return 'victim';return 'time'}
const ownWhereabouts={"lee":"무대 쪽에 있었어요. 제작진과 함께 동선 리허설을 지켜보고 있었습니다.","seo":"그때는 무대에서 배우들과 동선 리허설을 하고 있었습니다. 끝난 뒤 대기실로 갔고, 22시 12분에 한재욱 씨를 발견했어요.","park":"영사실에서 상영을 준비하고 있었습니다. 화면 점검은 22시 6분에 끝났고, 그 뒤에도 영사실에 있었어요.","yoon":"대기실 쪽에서 안내 근무를 하고 있었어요. 객석 안내 연습을 끝내고 그쪽으로 자리를 옮긴 뒤였어요.","choi":"접수대에 있었습니다. 상영회 참석자와 접수 서류를 확인하던 중이었어요.","kang":"무대 옆에서 리허설을 촬영하고 있었습니다. 제 카메라는 무대 쪽 통로를 향해 있었어요."};
function analyzeQuestion(q){
 const t=String(q).normalize('NFKC').replace(/\s+/g,'');
 const doc=/(?:CCTV|감시카메라|녹취|녹음|무선마이크|스캔본|원본|큐시트|일지|사본|녹화|영상|대조표|기록|자료|로그|보고서|명단|감정서|근무표|점검표|확인서|타임라인|이력|내역|사진|녹음파일|접수증|출입대장|검사표|인쇄본|메모)/i;
 const directProof=/(?:알리바이|물증|입증|증명|확인할방법|뒷받침|근거|증거)(?:가|는|라도|도|를|로)?(?:혹시|따로|확실히)?(?:있|없|어디|뭐|무엇|보여|제시|제출|내|말해|얘기해|줘|주|확인|가능)|(?:증거|알리바이|물증|근거)[?？.!]?$/i;
 const proof=directProof.test(t)||(doc.test(t)&&/(?:보여|볼수|볼게|들려|들을수|제시|제출|꺼내|열어|건네|내놓|주세요|어디서|어디에|확인해도|확인할수|남아있|남았|있나요|있습니까|있어요|없나요)/i.test(t));
 let intent='general';
 const relation=/어떤사이|무슨사이|어떤관계|무슨관계|관계가뭐|어떻게알|친했|아는사이/;
 const observation=/누가(?:있|왔|갔|들어|나갔|방송)|무엇을봤|뭘봤|봤나요|보셨나요|목격|목소리|들었나요|들으셨나요|무슨소리/;
 const placement=/어디에서|어디서|어디계|어디있|어디였|어디에있|어디에계|무얼하|뭘하|뭐하|뭐했|뭘했|무엇을하|무엇을했|무슨일을하|무슨일하|그때행적|당시행적/;
 const lookup=/어디(?:에서|서|에)?(?:볼|찾|확인|보관)|(?:CCTV|서류|문서|자료|영상|기록).{0,4}어디/i;
 if(relation.test(t))intent='relationship';
 else if(observation.test(t))intent='witness';
 else if(placement.test(t)&&!lookup.test(t))intent='where';
 else if(proof)intent='proof';
 else if(/^(?:안녕(?:하세요|하십니까)?|반갑습니다|감사합니다|고맙습니다|알겠어요|네)[.?!？]?$/.test(t))intent='social';
 else if(/아까|방금|앞서|그말|그렇다면|그런데|말과다르|모순/.test(t))intent='followup';
 return {intent,proof};
}
function asksOwnLocation(id,q){return analyzeQuestion(q).intent==='where'&&!Object.entries(cast).some(([other,p])=>other!==id&&q.includes(p.name));}
function localAnswer(id,q,presented){
 if(!presented&&asksOwnLocation(id,q))return ownWhereabouts[id];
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
  if(!presented&&/이세경/.test(q)&&/직접|봤|보셨|목격|참석/.test(q))return '리허설 중 이세경 씨를 직접 보지는 못했습니다.';
  if(presented==='cues'||/큐시트/.test(q))return '무대팀에 돌린 진행본입니다. 일정과 인력 배정은 거기에 적혀 있어요.';
  return '제가 진행한 무대 동선 리허설은 22시 4분에 시작해서 22시 10분에 끝났습니다.';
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
 if(id==='choi'&&has('received')&&has('rescue')&&!has('priorForm'))return '전날 확인서 스캔본이 있으면 보여 주세요.';
 if(id==='yoon'&&pair&&!has('alive'))return '살아 있는 한재욱을 마지막으로 본 목격 기록을 보여 주세요.';
 if(id==='kang'&&has('oldReport')&&has('wing')&&!has('oldRoster'))return '15년 전 현장 원본 명단을 보여 줄 수 있나요?';
 if(id==='kang'&&has('front')&&has('cues')&&!has('wing'))return '무대 쪽 출입구의 편집 전 원본을 보여 주세요.';
 if(id==='seo'&&has('priorForm')&&!has('oldReport'))return '15년 전 제작사 제출 보고서를 볼 수 있나요?';
 return '';
}
function sourceLink(id){const item=evidence[id];return B(item.title,()=>showRecord(id),'evidence-link')}
function evidenceResponse(id,q,presented,found=S.found){
 const compact=q.normalize('NFKC').replace(/\s+/g,''),wanted=[];
 const action=analyzeQuestion(q).proof||/(?:촬영|영상|증거).{0,4}(?:물|본|분)?(?:이|가)?(?:혹시)?있(?:나|어|습|을)|(?:영상|촬영분|기록|자료).{0,8}(?:보여|볼수|재생해|틀어)/.test(compact);
 if(presented||!action||/(?:제시해|제출해|보여|확인해)(?:주신|준|줬|주셨|보니|봤)|통해알아냈/.test(compact))return {links:[],unavailable:''};
 const owned=Object.keys(evidence).filter(k=>evidence[k].source===id);
 if(/(?:전날|어제|사전).{0,8}(?:서명|스캔|확인서)|스캔본/.test(compact))wanted.push('priorForm');
 if(/접수.{0,8}(?:기록|로그|확인서)|22[:시]24/.test(compact))wanted.push('received');
 if(/(?:신고|감식|발견).{0,6}(?:기록|시간|자료)|22[:시]12/.test(compact))wanted.push('rescue');
 if(/(?:목격|생존).{0,8}(?:기록|자료)|마지막으로본.{0,8}(?:기록|자료)|22[:시]08/.test(compact))wanted.push('alive');
 if(/무대.{0,8}원본|편집전|무대.{0,10}영상/.test(compact)||id==='kang'&&/영상|촬영|녹화|원본/.test(compact)&&!/15년|과거|명단/.test(compact))wanted.push('wing');
 if(/15년.{0,8}(?:명단|원본)|현장.{0,4}명단/.test(compact))wanted.push('oldRoster');
 if(/제작사.{0,8}보고서|사고.{0,5}보고서|15년.{0,8}보고서/.test(compact))wanted.push('oldReport');
 if(/큐시트|동선.{0,6}일정/.test(compact))wanted.push('cues');
 if(/영사.{0,8}점검|화면.{0,5}테스트기록/.test(compact))wanted.push('projection');
 if(/객석.{0,6}근무표|안내.{0,6}근무표/.test(compact))wanted.push('seating');
 const generic=/알리바이|증거|물증|뒷받침|증명|입증|근거|확인할방법/.test(compact);
 const map={seo:{past:['oldReport'],call:['rescue'],victim:['rescue'],time:['cues']},park:{time:['projection'],footage:['projection']},yoon:{time:['seating'],call:['alive'],victim:['alive']},choi:{form:['received','priorForm'],time:['received']},kang:{footage:['wing'],past:['oldRoster'],time:['wing']}};
 const route=map[id]?.[questionKind(q)]||[];
 const desired=wanted.length?[...new Set(wanted)]:generic?[...new Set([...route,...owned])]:route;
 const ready=k=>evidence[k].needs.every(x=>found.includes(x));
 const relevant=desired.filter(k=>owned.includes(k));
 const links=(generic&&!wanted.length?relevant.slice().sort((a,b)=>Number(found.includes(a))-Number(found.includes(b))):relevant).filter(ready).slice(0,wanted.length?2:1);
 if(links.length)return {links,unavailable:''};
 const locked=relevant.find(k=>!ready(k));
 if(locked){
  const conditions=evidence[locked].needs.filter(k=>!found.includes(k)).map(k=>'‘'+evidence[k].title+'’');
  return {links:[],unavailable:'지금은 그 자료를 바로 보여 드리기 어려워요. 먼저 '+conditions.join(', ')+' 자료를 확보해 주세요.'};
 }
 return {links:[],unavailable:'그 자료는 제가 보여 드릴 수 있는 기록에 없어요.'};
}
function evidenceTray(ids){
 const tray=E('section',undefined,'evidence-tray');tray.setAttribute('aria-label','증거 확인하기');
 const row=E('div',undefined,'actions');for(const id of ids)row.append(sourceLink(id));
 tray.append(E('strong','증거 확인하기'),row);return tray;
}
function bubble(who,text,opts=[]){const b=E('div',undefined,who==='나'?'bubble you':'bubble');b.append(E('strong',who),E('p',text),...opts);return b}
const openingReactions={"lee":"한재욱 씨가 정말 돌아가신 건가요? …알겠습니다. 말씀하세요.","seo":"이런 자리에서 무슨 말부터 해야 할지 모르겠군요. 질문하시죠.","park":"이렇게 조용해지니까 이제야 실감이 나네요.","yoon":"제가 여기 앉으면 될까요? 아직 손이 떨려요.","choi":"제가 확실히 아는 것만 말씀드려도 되죠?","kang":"이런 자리는 익숙하지 않습니다. 편하게 물어보세요."};
function logRender(){
 if(!active)return;
 const x=$('log'), actor=cast[active],h=S.history[active]||[];
 x.replaceChildren(bubble(actor.name,openingReactions[active]));
 for(const turn of h){
  const line=turn.presented?'증거 제시 · '+evidence[turn.presented]?.title+'\n'+turn.q:turn.q;
  const quote=B('수사 노트에 기록',ev=>{
   const a=(S.quotes[active]||=[]);if(!a.includes(turn.answer)){a.push(turn.answer);save()} ev.currentTarget.textContent='기록됨';
  });
  x.append(bubble('나',line),bubble(actor.name,turn.answer,[quote]));
  if(!turn.presented&&(turn.checked||analyzeQuestion(turn.q).proof)&&Array.isArray(turn.links)){const visible=turn.links.filter(id=>Object.hasOwn(evidence,id));if(visible.length)x.append(evidenceTray(visible));}
 }
 x.scrollTop=x.scrollHeight;
}
function prepQuestions(){if(!active)return;const pq=nextPrompt(active);const list=[askTopicText(active)]; if(!list.includes(pq)&&pq)list.unshift(pq);if(leadsFor(active,S.found).length)list.push('진술을 확인할 증거가 있나요?');if(leadsFor(active,S.found).includes('rescue'))list.push('22시 12분에 받은 신고 기록을 보여 주세요.');$('topics').replaceChildren(...list.map(q=>B(q,()=>ask(q))));$('present').hidden=!S.found.length;}
async function ask(raw,presented){
 const q=raw.trim().slice(0,180),id=active;if(!q||!id||loading||S.ending)return;
 const epoch=generation;
 const h=(S.history[id]||=[]), fallback=localAnswer(id,q,presented), delivery=evidenceResponse(id,q,presented),links=delivery.links;
 // The evidence gate and authored record links are never controlled by the conversational layer.
 let answer=delivery.unavailable||fallback;
 loading=true;toggleComposer(false);
 const temp=bubble('나',q);$('log').append(temp);$('log').scrollTop=$('log').scrollHeight;
 try{
   if(!delivery.unavailable&&navigator.onLine!==false){
    const body={suspect:id,question:q,seen:S.found.slice(),history:h.slice(-4).map(({q,answer})=>({q,answer}))};if(presented)body.presented=presented;
    const r=await fetch(preview,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(4800)});
    if(r.ok){
     const data=await r.json(),reply=typeof data.reply==='string'?data.reply.trim().slice(0,330):'';
     const offTopic=asksOwnLocation(id,q)&&!presented&&Object.entries(cast).some(([other,p])=>other!==id&&reply.replace(/\s+/g,'').includes(p.name));
     if(reply.length>4&&!offTopic)answer=reply;
    }
   }
 }catch{}
 if(!links.length&&!presented&&/(?:보여|꺼내|드리|내밀|건네).{0,8}(?:드리겠|드릴게|겠습니다|볼게|줄게|드릴\s*수\s*있)|영상을\s*내볼게/.test(answer))answer='지금 이 자리에서 바로 보여 드릴 자료는 없어요.';
 if(links.length&&/보여.{0,12}(?:수 없|어렵)|자료.{0,12}(?:없습니다|없어요)/.test(answer))answer='확인할 자료를 여기 두겠습니다.';
 if(epoch!==generation)return;
 h.push({q,answer,links,checked:true,presented:presented||''});if(h.length>36)h.shift();save();
 loading=false;toggleComposer(true);if(id===active){logRender();prepQuestions();showInterviewReaction(id,links.length||presented?'records':'idle')}
}
function toggleComposer(enabled){$('ask').querySelector('button').disabled=!enabled;$('interview-state').textContent=enabled?'':'진술 확인 중…'}
let introTimer=0,introPaused=false;
function queueIntro(){clearTimeout(introTimer);if(!introPaused)introTimer=setTimeout(()=>{if(slide+1>=episode.intro.length){start();return;}slide++;showSlide();},4100)}
function showIntro(){slide=0;introPaused=false;$('intro-toggle').textContent='일시정지';$('camera-top').hidden=true;$('intro').hidden=false;$('case-game').hidden=true;showSlide()}
function showSlide(){
 const beat=episode.intro[slide];
 $('intro-picture').dataset.slide=String(slide);$('intro-time').textContent='사건 기록 · '+beat.time;$('intro-title').textContent=beat.title;$('intro-line').textContent=beat.line;
 queueIntro();
}
function start(){clearTimeout(introTimer);S.began=true;save();$('camera-top').hidden=false;$('intro').hidden=true;$('case-game').hidden=false;foyer()}
function foyer(){active='';$('stage').dataset.mode='lobby';$('seats').hidden=true;$('role').hidden=true;$('lobby-copy').hidden=false;$('cast-world').hidden=false;$('interview-view').hidden=true;$('transcript').hidden=true;$('composer').hidden=true;$('scene-location').textContent='22:37 · 극장 대기실';updateCounter();$('lobby-note').textContent=S.ending?'수사 보고에서 사건 결과를 다시 확인하세요.':'이야기를 듣고 단서를 확보한 뒤 같은 사람에게 다시 물어보세요.'}

let portraitTicket=0;
function showInterviewReaction(id,pose){
 const ticket=++portraitTicket;
 const current=$('speaker-art'),src=interviewArt(id,pose);
 if(current.getAttribute('src')===src)return;
 const preload=new Image();
 preload.onload=()=>{
  if(active!==id||ticket!==portraitTicket)return;
  current.src=src;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)current.animate?.([{opacity:.6},{opacity:1}],{duration:240,easing:'ease-out'});
 };
 preload.src=src;
}
function interview(id){
 ++portraitTicket;
 if(S.ending){showReport();return}active=id;$('stage').dataset.mode='interview';$('seats').hidden=false;$('role').hidden=false;$('lobby-copy').hidden=true;$('cast-world').hidden=true;$('interview-view').hidden=false;$('transcript').hidden=false;$('composer').hidden=false;
 $('speaker-art').src=interviewArt(id);$('speaker-name').textContent=cast[id].name;$('speaker-role').textContent='· '+cast[id].job;
 $('scene-location').textContent='심문 · '+cast[id].name;logRender();prepQuestions();toggleComposer(!loading);$('interview-heading').focus({preventScroll:true});
}
function updateCounter(){$('count').textContent=String(S.found.length)}
function docForm(label,when){
 const card=E('article',undefined,'cue-sheet evidence-original form-original'),signature=E('div',undefined,'signature');
 const top=E('div',undefined,'cue-doc-ids');top.append(E('span','특별 상영회 · 제작실'),E('span',label,'cue-stamp'));
 card.append(top,E('h3','상영회 면담 확인서'),
  cueTable('확인서 기입란',['기재 항목','내용'],[['일련번호','SR–17'],['면담 상대','제작실'],['면담 시각',''],['확인자','한재욱']],'cue-crew'));
 signature.append(E('span','확인자 서명','signature-label'),E('span','한재욱','signature-ink'),E('span','●','signature-dot'));
 signature.setAttribute('aria-label','확인자 서명: 한재욱. 마지막 획 옆 잉크 점.');
 card.append(signature,E('div',when,'form-stamp'));return card;
}
function simpleRecord(id){
 const specs={
  projection:{code:'PJ–02',kind:'영사실 장비 운용',caption:'점검 이력',heads:['시각','점검 항목','기록'],rows:[['22:00','상영 화면 테스트','시작'],['22:06','상영 화면 테스트','종료'],['시계 설정','영사실 / 대기실 복도','공통 기준 시각']],footer:'담당 · 박준영'},
  seating:{code:'FOH–02',kind:'객석 운영 · 근무 편성',caption:'근무 배치',heads:['시각','배치 / 업무','담당'],rows:[['21:48–21:54','객석 안내 연습','객석 안내팀'],['22:07','대기실 근무조 배치','윤다인']],footer:'안내팀 보관본'},
  rescue:{code:'INC–22',kind:'현장 신고·감식 접수',caption:'신고 및 공지 기록',heads:['기록 항목','시각','기입 내용'],rows:[['최초 발견','22:12','대기실 · 서문호, 윤다인'],['현장 감식','사후 기록','타인에 의한 사망으로 판단'],['제작진 전체 공지','22:30','전체 공지']],footer:'현장 기록 사본'},
  alive:{code:'INT–YD',kind:'추가 심문 · 진술조서',caption:'진술 항목',heads:['질문','윤다인 진술'],rows:[['어떤 시각이었나요?','22시 8분쯤이었어요. 대기실 안에 아무도 없는 걸 먼저 확인했어요.'],['누구를 봤나요?','복도에서 한재욱 씨와 직접 얘기했어요. 그분이 혼자 대기실에 들어가는 것까지 봤습니다.']],footer:'진술인 · 윤다인'},
  oldReport:{code:'ARC–15',kind:'15년 전 · 제작사 제출본',caption:'현장 책임자 정정 내역',heads:['항목','기재'],rows:[['문서 구분','반장 신원표 정정 · 최종본'],['사고 당일 현장 책임자','강성호'],['최종본 제출','제작 책임자 이세경']],footer:'기록보존실 · 제출본'},
  oldRoster:{code:'ORG–15',kind:'15년 전 · 현장 보관 원본',caption:'촬영 현장 배치 원본 발췌',heads:['이름','사고 당일 배치'],rows:[['강성호','미배치']],note:'한재욱 메모: “상영이 끝나면 처음 쓴 서류를 공개하겠습니다.”',footer:'현장 원본 사본'}
 };
 const s=specs[id];if(!s)return null;
 const card=E('article',undefined,'cue-sheet evidence-original '+id),meta=E('div',undefined,'cue-doc-ids');
 meta.append(E('span',s.kind),E('span',s.code,'cue-stamp'));
 card.append(meta,E('h3',evidence[id].title),cueTable(s.caption,s.heads,s.rows,'cue-crew'));
 if(s.note)card.append(E('blockquote',s.note,'evidence-note'));
 card.append(E('footer',s.footer,'cue-footer'));return card;
}
function cueTable(label,headers,rows,cls){
 const table=E('table',undefined,cls),cap=E('caption',label),thead=E('thead'),head=E('tr'),body=E('tbody');
 headers.forEach(t=>{const th=E('th',t);th.scope='col';head.append(th)});
 thead.append(head);
 rows.forEach(cells=>{const row=E('tr');cells.forEach((value,i)=>{
   const cell=E(i===0?'th':'td');if(i===0)cell.scope='row';
   if(Array.isArray(value))cell.append(E('strong',value[0]),E('small',value[1]));else cell.textContent=value;
   row.append(cell);
 });body.append(row)});
 table.append(cap,thead,body);return table;
}
function renderCueSheet(){
 const data=stageCueSheet,doc=E('article',undefined,'cue-sheet'),top=E('div',undefined,'cue-head'),ids=E('div',undefined,'cue-doc-ids');
 ids.append(E('span',data.document+' / '+data.revision),E('span',data.edition,'cue-stamp'));
 top.append(ids,E('div',data.title,'cue-event'),E('h3',data.subtitle));
 const metadata=E('dl',undefined,'cue-meta');
 for(const [label,value] of [['장소',data.venue],['예정 구간',data.window],['작성',data.owner]]){const row=E('div');row.append(E('dt',label),E('dd',value));metadata.append(row)}
 const footer=E('footer',undefined,'cue-footer');footer.append(E('span','제작실 · 무대팀 공유용'),E('span','1 / 1'));
 doc.append(top,metadata,
  cueTable('진행 순서',['큐 번호','예정 시각','진행 / 동선','담당'],data.rows.map(([code,when,name,step,owner])=>[code,when,[name,step],owner]),'cue-run'),
  cueTable('사전 인력 배정',['직책','성명','담당 업무'],data.assignments,'cue-crew'),footer);
 return doc;
}
function syncVictimFile(){
 const narrow=has('alive');
 $('death-window').textContent=narrow?'22:08 직후 ~ 22:12 이전':'아직 특정할 수 없음';
 $('death-window-basis').textContent=narrow?'22:08 마지막 생존 확인 · 22:12 최초 발견. 정확한 시각은 확인되지 않았어요.':'마지막으로 살아 있었던 시각을 확인하면 범위를 좁힐 수 있어요.';
 const controls=$('victim-forensics');controls.replaceChildren(B('외표 관찰 기록 보기',()=>showRecord('injury','victim')));
 if(has('rescue'))controls.append(B('대기실 현장 물품 목록',()=>showRecord('objects','victim')));
 if(evidence.trace.needs.every(has))controls.append(B('감식 대조표 확인',()=>showRecord('trace','victim')));
}
function renderRecordRelated(id){
 const t=$('record-related');t.replaceChildren();
 const ready=k=>evidence[k].needs.every(has);
 const go=k=>()=>showRecord(k,recordParent);
 if(id==='rescue'&&ready('objects'))t.append(B('현장 물품 목록 열기',go('objects')));
 if(id==='injury'&&ready('objects'))t.append(B('대기실 현장 물품 목록',go('objects')));
 if((id==='objects'||id==='injury')&&ready('trace'))t.append(B('감식 대조표 열기',go('trace')));
}
function forensicPaper(id){
 const doc=E('article',undefined,'cue-sheet forensic-paper');
 doc.append(E('div','특별 상영회 · 대기실 감식 기록','cue-event'),E('h3',evidence[id].title));
 if(id==='injury'){
  doc.append(cueTable('외표 관찰',['항목','관찰'],[['상처 위치','오른쪽 귀 뒤 두피'],['상처 형태','작은 열상 1곳'],['출혈 위치','해당 상처 주변']],'cue-crew'));
 }else if(id==='objects'){
  doc.append(cueTable('현장 채증 목록',['번호','물품','발견 위치'],sceneObjects.map(x=>[x.code,x.name,x.location]),'cue-crew'));
 }else{
  doc.append(cueTable('미세 잔류물 비교',['시료','회색 합금 입자','녹색 펠트 섬유'],[['상처 주변','검출','검출'],['A-01','검출','검출'],['A-02','검출','미검출'],['A-03','미검출','미검출']],'cue-crew'));
 }
 return doc;
}
function renderMedia(id){
 const target=$('record-media');target.replaceChildren();
 if(id==='cues'){target.append(renderCueSheet());return}
 if(optionalForensics.includes(id)){target.append(forensicPaper(id));return}
 if(id==='received'){target.append(docForm('접수된 원본','접수 도장 · 당일 22:24 · 제출 이세경 / 접수 최지은'));return}
 if(id==='priorForm'){
  const div=E('div',undefined,'paper-grid');div.append(docForm('전날 스캔 사본','전날 저장 · 17:40'),docForm('접수대에서 받은 문서','당일 접수 · 22:24'));target.append(div);return;
 }
 if(id==='front'||id==='wing'){
  const screen=E('figure',undefined,'evidence-camera'),label=E('figcaption',undefined,'evidence-camera-label');
  label.append(E('span',id==='wing'?'CAM B · 무대 쪽 출입구':'CAM A · 대기실 정문'),E('span','기록 재생 · 무음'));
  const video=E('video',undefined,'video');video.src=id==='wing'?'wing-film.mp4':'front-film.mp4';video.poster=id==='wing'?'wing-poster.webp':'front-poster.webp';video.controls=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-label',id==='wing'?'무대 쪽 출입구 기록 영상':'대기실 정문 기록 영상');
  const frames=id==='wing'?clipFrames.map(([time])=>[time,'무대 쪽 출입구']):clipFrames;
  screen.append(label,video,makeTicks(video,4,frames),E('p','22:08–22:12 · 시각을 선택하면 해당 기록으로 이동합니다.','evidence-camera-time'));
  target.append(screen);return;
 }
 const doc=simpleRecord(id);if(doc)target.append(doc);
}
function makeTicks(video,step,frames=clipFrames){
 const row=E('div',undefined,'filmticks');
 let pending=null,selected=-1;
 const isReady=()=>Number.isFinite(video.duration)&&video.duration>0;
 function sync(){
  if(!isReady()||!Number.isFinite(video.currentTime))return;
  const index=Math.max(0,Math.min(frames.length-1,Math.floor((video.currentTime+1e-5)/step)));
  if(index===selected)return;
  selected=index;
  buttons.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===index)));
  const notice=row.nextElementSibling;
  if(notice)notice.textContent=frames[index][0]+' · '+frames[index][1];
 }
 function seekPending(){
  if(pending===null||!isReady())return;
  const i=pending;pending=null;
  video.currentTime=Math.min(Math.max(0,video.duration-.05),i*step);
 }
 const buttons=frames.map(([time],i)=>{
  const button=B(time,()=>{
   if(video.error)return;
   pending=i;
   seekPending();
   sync();
  });
  button.setAttribute('aria-pressed','false');
  return button;
 });
 row.append(...buttons);
 video.addEventListener('loadedmetadata',()=>{seekPending();sync();});
 for(const event of ['loadeddata','seeking','seeked','timeupdate','ended'])video.addEventListener(event,sync);
 return row;
}
function showRecord(id,parent=''){
 const can=has(id)||evidence[id].needs.every(has);
 if(!can)return;
 if(parent)close(parent);
 record=id;recordParent=parent;
 $('record-title').textContent=evidence[id].title;
 $('record-text').hidden=true;$('record-text').textContent='';
 $('record-state').textContent=has(id)?'이미 보관된 증거입니다.':'';
 $('archive').disabled=has(id);renderMedia(id);renderRecordRelated(id);open('record');
}
function renderCamera(){
 const t=$('camera-content');t.replaceChildren();
 if(!evidence.front.needs.every(has)&&!has('front')){t.append(E('p','아직 확인할 시간을 특정하지 못했어요. 마지막 목격 시각과 영상 시계의 기준부터 알아보세요.','notice'));return;}
 const frame=E('img',undefined,'still');frame.src='front-poster.webp';frame.alt='대기실 정문 고정 카메라 샷';t.append(frame,E('p','대기실 정문 · 고정 카메라. 출입구의 다른 쪽은 이 장비에서 확인할 수 없습니다.','muted'),B('정문 연속 영상 확인',()=>showRecord('front','camera'),'primary'));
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
 t.append(E('p',known===3?'세 기록의 예정 시각과 작업 구간을 대조할 수 있습니다.':'세 기록을 모으면 서로 다른 세 구간이 한눈에 보입니다.','notice'));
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
   if(read){t.append(B(evidence[id].title,()=>showRecord(id,'report')))}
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
 S.draft={suspect:$('suspect-select').value,reason:$('reason').value,weapon:has('objects')?$('weapon-select').value:''};save();
}
function showReport(){
 const weapons=$('weapon-select');weapons.replaceChildren(E('option','선택하지 않음'));weapons.firstChild.value='';
 for(const x of sceneObjects){const o=E('option',x.code+' · '+x.name);o.value=x.id;weapons.append(o)}
 $('weapon-field').hidden=!has('objects');weapons.value=S.draft.weapon||'';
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
 draft();const {suspect,reason,weapon}=S.draft;const feedback=$('report-feedback');
 if(!Object.hasOwn(cast,suspect)||!reason.trim()){feedback.textContent='용의자를 고르고 추리 이유를 적어 주세요.';return;}
 const correct=suspect===culprit;S.ending={type:correct?'resolved':'false-arrest',id:suspect,reason,weapon,complete:correct&&motive.every(has),stage:'final'};
 save();playVerdictFilm(suspect,correct);
}
function scene(kind,id,title,body){
 const view=E('figure',undefined,'case-scene '+kind), cap=E('figcaption');
 if(id||kind==='escape'){const image=E('img');image.src=kind==='escape'?'../no1/ending/passage.webp':kind==='jail'?'verdict-cell.webp':kind==='arrested'?'../no1/ending/arrest.webp':interviewArt(id);image.alt=kind==='escape'?'극장 뒷문':cast[id].name;view.append(image);}
 cap.append(E('h3',title),E('p',body));view.append(cap);return view;
}
const feedbackClues={
 injury:'피해자 정보에서 외표 관찰 기록을 열어보세요.',
 objects:'현장 신고 및 감식 기록을 저장한 뒤 관련 현장 물품 목록을 확인하세요.',
 trace:'외표 관찰 기록과 현장 물품 목록을 모두 저장한 뒤 감식 대조표를 확인하세요.',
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
 if(end.weapon)read.append(E('p',!has('trace')?'선택한 물품은 감식 대조표에서 상처 주변의 두 잔류물과 비교해 보세요.':end.weapon==='a01'?'선택한 물품과 상처 주변에서 같은 두 잔류물이 검출됐어요.':'선택한 물품은 상처 주변에서 확인된 두 잔류물과 모두 일치하지 않아요.','notice'));
 const missing=[...objective,...motive,...optionalForensics].filter(id=>!has(id));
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
 t.append(B('지목 장면 다시 보기',()=>playVerdictFilm(selected,S.ending.type==='resolved')));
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
const seats={seo:[38.5,33],park:[50,33],kang:[61.1,33],lee:[37,76],yoon:[50,76],choi:[64,76]};
for(const [id,entry] of Object.entries(cast)){
 const b=B('',()=>interview(id));b.style.setProperty('--seat-x',seats[id][0]+'%');const standing=seats[id][1]<50;b.style.setProperty('--seat-y',standing?'11%':'43%');b.style.setProperty('--seat-h',standing?'30%':'45%');b.style.setProperty('--seat-w','11.4%');b.setAttribute('aria-label',entry.name+' 심문');const label=E('span',undefined,'seat');label.append(E('strong',entry.name),E('small',entry.job));b.append(label);$('people').append(b);
 for(const sel of ['who','suspect-select']){const option=E('option',entry.name+' · '+entry.job);option.value=id;$(sel).append(option)}
}
function renderProfile(id=''){
 folderPerson=id;renderCover();
 const t=$('profile-content'),tabs=$('profile-tabs');
 if(!id){
  t.replaceChildren();tabs.hidden=false;
  tabs.replaceChildren(...Object.entries(cast).map(([k,entry])=>{
   const btn=B('',()=>renderProfile(k)),img=E('img'),label=E('span');img.src=interviewArt(k);img.alt='';label.append(E('strong',entry.name),E('small',entry.job));btn.append(img,label);return btn;
  }));return;
 }
 const actor=cast[id],article=E('article',undefined,'profile-card'),img=E('img'),bio=E('div');
 img.src=interviewArt(id);img.alt=actor.name+' 신상 사진';
 bio.append(E('p','극장 출입 명부 · 용의자','label'),E('h3',actor.name),E('p',actor.job+' · '+actor.age+'세'),E('p',actor.public));
 article.append(img,bio);tabs.hidden=true;
 t.replaceChildren(B('← 용의자 목록',()=>renderProfile()),article);
}
function openProfiles(){open('profiles');renderProfile();}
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
$('archive').onclick=()=>{if(!record||has(record)||!evidence[record].needs.every(has))return;S.found.push(record);save();updateCounter();$('record-state').textContent='증거에 저장했어요.';$('archive').disabled=true;renderRecordRelated(record);syncVictimFile();prepQuestions()};
$('record').addEventListener('close',()=>{const target=recordParent;recordParent='';$('record-media').querySelector('video')?.pause();if(target==='dossier'){bodyList('dossier-content');open('dossier')}if(target==='camera'){renderCamera();open('camera')}if(target==='victim')open('victim');if(target==='report')open('report')});
$('who').onchange=fillNotes;$('note').oninput=()=>{S.notes[$('who').value]=$('note').value.slice(0,1500);save()};
$('replay').onclick=showIntro;$('intro-toggle').onclick=()=>{introPaused=!introPaused;$('intro-toggle').textContent=introPaused?'재생':'일시정지';queueIntro()};$('skip').onclick=start;
$('seats').onclick=()=>{foyer();$('lobby-heading').focus({preventScroll:true})};
$('ask').onsubmit=e=>{e.preventDefault();const q=$('question');if(!q.value.trim())return;ask(q.value);q.value=''};
$('verdict').onsubmit=e=>{e.preventDefault();verdict()};$('suspect-select').onchange=draft;$('reason').oninput=draft;$('weapon-select').onchange=draft;
$('reset').onclick=()=>{if(confirm('NO.02의 증거와 수사 노드를 지우고 처음부터 시작할까요?'))reset()};
if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
 $('fullscreen').hidden=false;$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{}};
 document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'전체 화면 종료':'전체 화면';});
}
const film=$('verdict-film');
let cut=0,cutEvents=[],cutTimer=0,chosen='',caught=false;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function clearFilmTimers(){
 clearTimeout(cutTimer);for(const t of cutEvents)clearTimeout(t);cutEvents=[];
}
function showCut(){
 clearFilmTimers();
 const suspect=cast[chosen],scene=$('verdict-scene'),art=$('film-art'),list=$('film-summary'),walker=$('film-passersby');
 const meta=[
  ['detective','최종 지목','범인은 바로 '+suspect.name+'!','탐정이 응접실에 모인 사람들 앞에서 용의자를 지목한다.','../no1/detective-verdict.webp','용의자를 지목하는 탐정',2800],
  ['report','탐정의 수사 보고',suspect.name,'탐정은 자신이 찾은 단서를 설명한다.',interviewArt(chosen),suspect.name+'의 얼굴',6500],
  ['arrest','체포','지목한 용의자가 체포됐다.','극장 안의 소란이 멎는다.','../no1/ending/arrest.webp','극장 복도를 지나가는 호송 장면',3000],
  caught?['jail','사건 해결','죽은 뒤의 서명','그날 밤의 거짓말은 끝났다.','verdict-cell.webp','철장 안에서 눈물을 흘리는 범인',4400]:['escape','오체포','그날 밤, 진범은 떠났다.','다른 사람이 체포되는 동안, 진범은 웃으며 극장 밖으로 걸어 나갔다.','','',4600]
 ][cut];
 const [shot,kicker,title,line,src,alt,time]=meta;
 scene.dataset.shot='';void scene.offsetWidth;scene.dataset.shot=shot;
 $('film-kicker').textContent=kicker;$('film-heading').textContent=title;$('film-line').textContent=line;
 art.hidden=!src;walker.hidden=shot!=='escape';
 if(src){art.src=src;art.alt=alt;}
 list.hidden=shot!=='report';list.replaceChildren();
 $('film-count').textContent=String(cut+1)+' / 4';
 $('film-next').textContent=cut===3?'결말 해설 보기':'다음 장면';$('film-skip').hidden=cut===3;
 let hold=time;
 if(shot==='report'){
  const raw=(S.ending?.reason??S.draft.reason).trim();
  const rows=(raw.match(/[^.!?。！？\n]+[.!?。！？]?/g)??[]).flatMap(fragment=>{
   const tokens=Array.from(fragment.trim()),chunks=[];
   for(let i=0;i<tokens.length;i+=92)chunks.push(tokens.slice(i,i+92).join(''));
   return chunks;
  }).filter(Boolean);
  if(!rows.length)rows.push('저장된 수사 보고 내용이 없어요.');
  let at=0;
  rows.forEach((text,i)=>{
   const next=()=>{const row=E('li',text);list.append(row);list.scrollTop=list.scrollHeight;};
   if(reduced()||!i)next();else cutEvents.push(setTimeout(next,at));
   at+=Math.max(1000,Math.min(3600,text.length*43));
  });
  hold=Math.max(5300,at+1600);
 }
 // Player-controlled transitions.
}
function advanceFilm(){
 if(!film.open)return;
 if(cut<3){cut++;showCut();}else finishFilm();
}
function playVerdictFilm(id,success){
 if(!cast[id])return;
 if(dossier.open)close(folderPage);
 chosen=id;caught=success;cut=0;
 if(!film.open)film.showModal();
 showCut();$('film-heading').focus({preventScroll:true});
}
function finishFilm(){
 if(!film.open)return;
 clearFilmTimers();film.close();showReport();
}
$('film-next').addEventListener('click',advanceFilm);
$('film-skip').addEventListener('click',finishFilm);
film.addEventListener('cancel',e=>{e.preventDefault();finishFilm();});
film.addEventListener('close',clearFilmTimers);

S.began?start():showIntro();
