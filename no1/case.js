'use strict';
const $=id=>document.getElementById(id);
const STORE='last-screening-no01-v1';
const scenes=[
 ['intro-appraiser.webp','그림 앞의 감정인 윤태오','21:16:50','비공개 전시회','마지막 관람객이 떠난 뒤','작품 바꿔치기 의혹으로 조사받던 감정인 윤태오. 그는 폐장 후 대조할 서류가 있다며 전시실에 남았다.'],
 ['blackout.webp','불이 꺼진 전시장 문 앞을 지나는 검은 실루엣','21:17:00','정전','얼굴을 볼 수 없었다','전시장 조명이 꺼졌다. 비상등 아래로 누군가가 소리 없이 윤태오에게 다가갔다.'],
 ['aftermath.webp','조명이 돌아온 전시장, 뒤집힌 의자와 깨진 빈 액자','21:18:30','90초 후','불이 돌아왔다','깨진 액자 옆에서 윤태오가 숨진 채 발견됐다. 그 90초 동안 전시실 영상은 끊겼지만, 그의 무선 마이크에는 소리가 남았다.']
];
const people={
 min:{name:'민서연',job:'전시 기획자',focus:'17%',first:'윤 선생님과는 전시 준비 때문에 만났어요. 정전 땐 로비에서 안내 방송을 하고 있었고요.',where:'정전 내내 로비에 있었어요. 안내 음성이 들렸을 텐데요.',who:'윤 선생님은 행사 끝나고 감정 서류를 다시 보겠다고 했어요. 내용은 잘 모르고요.',cam:'전시실 영상은 끊겼을 거예요. 로비 쪽은 전원이 다르니 21:17 중간쯤을 확인해 보세요.',audio:'로비에서 안내 마이크를 썼어요. 윤 선생님 장비와는 달라요.',docs:'전시 계약과 관련된 서류였을 거예요. 윤 선생님이 맡던 자료라 더는 몰라요.'},
 han:{name:'한도윤',job:'음향 기사',focus:'49%',first:'저는 조정실에 있었습니다. 전시 조명과 소리 장비의 전원은 별개예요.',where:'21:17경 조정실에서 무전으로 정전을 보고했어요. 제 목소리는 무전 기록에 남았을 겁니다.',who:'윤 선생님이 폐장 안내용 무선 마이크를 차고 있었어요. 행사 마칠 때까지 반납하지 않았고요.',cam:'전시실 카메라는 전시장 전원에 물려 있어요. 로비 카메라만 다른 전원을 씁니다.',audio:'윤 선생님 마이크의 녹취가 남았어요. 그리고 로비 안내 멘트는 정전 전에 예약 재생으로 설정했습니다. 둘은 별개 채널이에요.',docs:'감정서 쪽은 모르지만 로비 안내의 예약 재생 기록은 조정실 단말에 남아 있죠.'},
 ji:{name:'지해원',job:'전시 사진가',focus:'83%',first:'저는 비상계단에서 카메라 배터리를 갈고 있었어요. 윤 선생님과는 낮에 한 번 이야기했어요.',where:'복도에서 소리를 듣고 계단에 멈췄어요. 돌아온 뒤에 윤 선생님이 쓰러져 있는 걸 알았고요.',who:'윤 선생님은 감정 결과와 전시 계약서 숫자가 맞지 않는다고 했어요. 내일 공개할 생각이라고도 했고요.',cam:'정전 땐 로비에 안내 음성이 나왔는데, 목소리 말고 사람을 본 건 아니에요. 로비 CCTV가 남았을 수 있어요.',audio:'안내 음성은 들었어요. 같은 문장이 두 번 똑같이 나왔어요. 현장 방송인지는 모르겠어요.',docs:'윤 선생님이 감정서 사본을 제 카메라 가방에 잠시 넣어 달라고 했어요. 원하면 보여 드릴게요.'},
 bak:{name:'백기석',job:'야간 경비',first:'저는 출입구 근무 중이었어요. 불이 꺼지자 문을 통제했죠.',where:'정전 내내 정문에 있었습니다. 그 시간 출입구를 오간 사람은 없었고요.',who:'윤 선생님이 폐장 전에 전시실을 한 번 더 쓰겠다고 했어요.',cam:'로비 카메라 화면 왼쪽이 접수대예요. 불이 나간 중간에도 녹화가 이어졌습니다.',audio:'로비에서 방송은 들었어요. 그런데 안내 데스크 쪽으로 누가 돌아가는 건 못 봤습니다.',docs:'잠깐 문을 닫았던 시간은 경비 일지에 적어 뒀어요.'},
 oh:{name:'오혜림',job:'작품 소장가',first:'윤 선생님 감정 결과를 기다렸어요. 정전 땐 테라스 통화 중이었고요.',where:'테라스에서 작품 보험 담당과 통화했어요. 복도 쪽은 안 보였습니다.',who:'제가 빌려준 작품을 감정한 분이에요. 원본 사진과 전시장 표기가 다르다고 했죠.',cam:'테라스에서는 카메라가 보이지 않아요. 로비에 돌아왔을 때도 안내 데스크는 비어 있었어요.',audio:'통화 중 화면 너머로 폐장 안내 멘트가 들렸어요. 그걸로 누가 있었는지는 모르겠고요.',docs:'제가 제출한 작품 사진은 접수 담당 정유찬에게도 보냈어요. 번호는 제 쪽 원본과 대조할 수 있어요.'},
 jeong:{name:'정유찬',job:'작품 등록 담당',first:'저는 보관실에서 작품 목록을 맞춰 보고 있었어요. 피해자가 수정 요청을 남겼습니다.',where:'보관실에서 사본을 찾고 있었어요. 불이 들어온 뒤에야 응접실로 갔습니다.',who:'윤 선생님이 직접 제게 작품 번호가 다른 이유를 물었어요. 마지막 승인 담당을 알려 드렸죠.',cam:'가까운 쪽은 전시실 카메라였어요. 정전 때는 표시등도 켜지지 않았습니다.',audio:'보관실에서는 방송이 희미하게 들려요. 누가 마이크를 잡았는지까지는 모릅니다.',docs:'작품 번호 수정 이력이 있어요. 누가 요청하고 누가 승인했는지 구분돼요.'}
};
const records={
 lobby:{title:'로비 CCTV · 21:17:35',body:'정전 중에도 로비 카메라는 정상 작동했다. 안내 데스크와 마이크 앞에 아무도 없다.'},
 mic:{title:'윤태오 무선 마이크 · 녹취록',body:'21:17:29  윤태오: “민 기획자님, 이쪽입니다. 원본에 적힌 번호를 보세요.”\n21:17:34  액자가 바닥에 부딪히는 소리. 이후 윤태오의 답변은 들리지 않는다.\n21:17:36  멀리서 로비 폐장 안내 멘트가 재생된다.'},
 schedule:{title:'로비 안내 · 재생 기록',body:'21:10:00  21:17:10 폐장 안내 자동 재생 예약.\n21:17:10 및 21:17:35  녹음 파일 재생. 현장 마이크 입력 없음.'},
 gate:{title:'야간 경비 일지',body:'21:17:00~21:18:30 정문 통제. 외부 출입 없음. 경비는 정문에서 계속 근무했다.'},
 audit:{title:'작품 번호 수정 이력',body:'정유찬이 등록 오류를 보고했다. 전시 계약상의 작품 번호를 갱신한 최종 승인자는 전시 기획 담당자다.'},
 docs:{title:'윤태오의 감정서 사본',body:'전시 계약서에 적힌 작품 번호가 실제 감정 대상과 다르다. 마지막 장 윤태오의 메모: “계약 담당 민서연에게 오늘 원본을 확인받고, 내일 위원회에 보고.”'}
};
const times=['21:16:55','21:17:20','21:17:35','21:18:05','21:18:30'];
const cameraData={
 gallery:{label:'CAM 02 · 전시실',frames:[
 ['전시실 조명이 켜져 있다.','gallery.webp'],
 ['정전으로 전시실 영상 없음.',''],
 ['정전으로 전시실 영상 없음.',''],
 ['정전으로 전시실 영상 없음.',''],
 ['전시실 카메라 전원 복구.','aftermath.webp']]},
 lobby:{label:'CAM 01 · 로비',frames:[
 ['폐장 안내 전. 로비 카메라 정상 작동.','lobby-painted.webp'],
 ['전시장 정전 중. 로비 카메라는 별도 전원으로 녹화 중.','lobby-painted.webp'],
 ['폐장 안내 음성이 나오지만, 안내 데스크에는 아무도 없다.','lobby-painted.webp','lobby'],
 ['안내 음성이 끝났다. 로비 카메라는 계속 녹화 중.','lobby-painted.webp'],
 ['전시장 전력 복구. 로비 영상은 끊기지 않았다.','lobby-painted.webp']]}
};
let activeCamera='gallery';
const ids=Object.keys(people), keys=Object.keys(records);
const seats={min:[24,46,46,24],han:[48,46,46,25],ji:[76,46,46,25],bak:[26,13,28,19],oh:[50,13,28,19],jeong:[76,13,28,19]};
const empty=()=>({started:false,done:false,failed:'',finalDocs:false,review:null,introVersion:0,report:{person:'',reason:''},seen:[],cam:false,chat:Object.fromEntries(ids.map(id=>[id,[]])),notes:Object.fromEntries(ids.map(id=>[id,{text:'',quotes:[]}]))});
function migrate(data){
 const out=empty();if(!data||typeof data!=='object')return out;
 out.started=data.started===true;out.done=data.done===true;out.cam=data.cam===true;out.finalDocs=data.finalDocs===true;out.introVersion=Number(data.introVersion)||0;
 if(!out.done&&ids.includes(data.failed)&&data.failed!=='min')out.failed=data.failed;
 if(ids.includes(data.report?.person))out.report.person=data.report.person;
 if(typeof data.report?.reason==='string')out.report.reason=data.report.reason.slice(0,1100);
 if(Array.isArray(data.review))out.review=reviewHits(out.report.reason,data.review);
 if(Array.isArray(data.seen))out.seen=keys.filter(id=>data.seen.includes(id));
 for(const id of ids){
  if(Array.isArray(data.chat?.[id]))out.chat[id]=data.chat[id].filter(e=>e&&typeof e.q==='string'&&typeof e.answer==='string').slice(-35).map(e=>({q:e.q,answer:e.answer,presented:out.seen.includes(e.presented)?e.presented:'',leads:Array.isArray(e.leads)?e.leads.filter(k=>k==='camera'||keys.includes(k)):[]}));
  const n=data.notes?.[id];if(n){out.notes[id].text=typeof n.text==='string'?n.text.slice(0,1500):'';out.notes[id].quotes=Array.isArray(n.quotes)?n.quotes.filter(q=>typeof q==='string'):[]}
 }return out;
}
let st=empty();try{st=migrate(JSON.parse(localStorage.getItem(STORE)));}catch{}
let sceneIndex=-1,selected='',noteWho='',activeRecord='',fallbackTimer=0,shotSeq=0,shotTimer=0;
const sceneStops=[3.1,8.5,12.5];
function save(){try{localStorage.setItem(STORE,JSON.stringify(st));}catch{}}
function el(tag,value,cls){const node=document.createElement(tag);if(value)node.textContent=value;if(cls)node.className=cls;return node}
function btn(label,act){const b=el('button',label);b.type='button';b.addEventListener('click',act);return b}
function open(id){const d=$(id);if(!d.open)d.showModal()}
function showIntro(focus=true){
 clearInterval(fallbackTimer);$('intro').hidden=false;$('case-game').hidden=true;$('main-cctv').hidden=true;sceneIndex=-1;drawIntro(0);
 const v=$('intro-video');$('intro-art').hidden=true;v.hidden=false;try{v.currentTime=0;}catch{}
 if(v.error){fallbackIntro();return;}
 $('video-toggle').textContent='일시정지';
 const prompt=()=>{if(!$('intro').hidden&&!v.hidden)$('video-toggle').textContent='영상 재생';};
 try{Promise.resolve(v.play()).catch(prompt);}catch{prompt();}
 if(focus)$('video-toggle').focus({preventScroll:true});
}
function drawIntro(t){
 const current=t<sceneStops[0]?0:t<sceneStops[1]?1:2;
 if(current!==sceneIndex){
  sceneIndex=current;
  const [src,alt,,kicker,title,line]=scenes[sceneIndex];
  const img=$('intro-art');if(!img.hidden){img.src=src;img.alt=alt;img.classList.remove('change');void img.offsetWidth;img.classList.add('change');}
  $('intro-kicker').textContent=kicker;$('intro-title').textContent=title;$('intro-line').textContent=line;
 }

}
function fallbackIntro(){
 if($('intro').hidden||fallbackTimer)return;
 const v=$('intro-video');v.pause();v.hidden=true;
 $('intro-art').hidden=false;$('video-toggle').textContent='일시정지';let at=0,last=performance.now(),paused=false;sceneIndex=-1;drawIntro(at);
 $('video-toggle').onclick=()=>{paused=!paused;$('video-toggle').textContent=paused?'재생':'일시정지';};
 fallbackTimer=setInterval(()=>{const now=performance.now();if(!paused)at+=(now-last)/1000;last=now;drawIntro(at);if(at>=sceneStops[2])start()},125);
}
function start(focus=true){
 clearInterval(fallbackTimer);fallbackTimer=0;$('video-toggle').onclick=null;$('intro-video').pause();
 st.started=true;st.introVersion=3;save();$('intro').hidden=true;$('case-game').hidden=false;$('main-cctv').hidden=false;lobby(focus);drawCount();
}
function lobby(focus=true){
 const old=selected;selected='';
 shotSeq++;clearTimeout(shotTimer);cutFrame(false);$('interview-shot').hidden=true;
 for(const id of ['transcript','composer','seats','role'])$(id).hidden=true;
 $('people').hidden=!!st.failed;$('lobby-copy').hidden=false;
 $('stage').dataset.mode='lobby';for(const person of ids)void loadShot(person,'idle');$('scene-location').textContent='21:23 · 응접실';$('solved-lobby').hidden=!st.done;$('failed-lobby').hidden=!st.failed;
 if(focus)(old?$('people').querySelector('[data-id="'+old+'"]'):$('lobby-heading'))?.focus({preventScroll:true});
}
function interview(id){
 if(st.failed){showReport();return;}
 selected=id;for(const name of ['transcript','composer','seats','role'])$(name).hidden=false;
 for(const name of ['people','lobby-copy'])$(name).hidden=true;
 const p=people[id];
 $('stage').dataset.mode='interview';showShot(id,'idle',true);warmShots(id);
 $('role').textContent=p.name+' · '+p.job;$('scene-location').textContent='개별 심문';
 const prompts=['정전 때 어디에 있었나요?','윤태오와 어떤 사이였나요?','CCTV 확인해도 되나요?','무선 마이크 녹취록을 볼 수 있나요?','확인할 수 있는 서류를 보여 주세요.'];
 $('quick').replaceChildren(...prompts.slice(0,3).map(q=>btn(q,()=>ask(q))),btn(['ji','jeong','bak','oh'].includes(id)?prompts[4]:prompts[3],()=>ask(['ji','jeong','bak','oh'].includes(id)?prompts[4]:prompts[3])));
 if(id==='han'){const q='윤태오의 무선 마이크 녹취록과 로비 안내 재생 기록을 보여주세요.';$('quick').append(btn('녹취록과 재생 기록 요청',()=>ask(q)));}
 setAIMessage('');$('question').value='';syncPresentButton();drawChat();$('interview-heading').focus({preventScroll:true});
}
const UNKNOWN_ANSWER='지금 드릴 수 있는 말은 정전 전후에 보고 들은 것뿐이에요. 어떤 시각이나 자료를 말하는 건가요?';
const GREETINGS={min:'안녕하세요. 전시 기획을 맡은 민서연입니다. 무슨 일로 오셨어요?',han:'안녕하세요. 음향 담당 한도윤입니다. 말씀하세요.',ji:'안녕하세요. 전시 사진을 찍은 지해원이에요. 뭐부터 얘기할까요?',bak:'안녕하세요. 야간 경비 백기석입니다. 무슨 일이세요?',oh:'안녕하세요. 오혜림이에요. 어떤 게 궁금하세요?',jeong:'아, 안녕하세요. 작품 등록 담당 정유찬입니다. 말씀하세요.'};
const THANKS={min:'네, 알겠어요.',han:'네. 더 확인할 게 있으면 말씀하세요.',ji:'네, 괜찮아요.',bak:'별말씀을요.',oh:'네. 더 궁금한 게 있으면 물어보세요.',jeong:'아, 네. 말씀만 하세요.'};
function everydayReply(id,q){
 const normalized=q.normalize('NFKC').trim().replace(/[\p{P}\p{S}\s]/gu,'').toLowerCase();
 const name=people[id].name;
 const plain=normalized.replace(new RegExp('^(?:'+name+'(?:님|씨)?|선생님)'),'');
 if(/^(?:안녕(?:하세요|하십니까|하세용|하셔요)?|반갑(?:습니다|네요)|처음뵙겠습니다|실례합니다|저기요|hello|hi|hey)$/.test(plain))return GREETINGS[id];
 if(/^(?:감사합니다|감사해요|고맙습니다|고마워요|고마워|알겠습니다|알겠어요|네|예|넵|오케이|thanks|thankyou)$/.test(plain))return THANKS[id];
 return '';
}
function respond(id,q,seen){
 const p=people[id],casual=everydayReply(id,q);if(casual)return [casual,[]];
 if(id==='bak'&&/증명|근거|뭘로 확인|확인할 방법/.test(q))return ['정문을 통제했던 시간은 야간 경비 일지에 남아 있습니다. 그 시간에 외부 출입이 없었다는 것도 같이 확인하실 수 있어요.',['gate']];
 if(id==='min'&&seen.includes('mic')&&seen.includes('lobby')&&/증거|진술|거짓|모순|녹취/.test(q))return ['제가 그 사람을 만난 건 맞아요. 로비 방송이 들리면 제가 거기 있었다고 믿을 줄 알았어요.',[]];
 if(/cctv|카메라|영상|화면|캠/i.test(q))return [p.cam,['camera']];
 if(/감정서|서류|계약|원본|사본|동기|번호/.test(q))return [p.docs,id==='ji'?['docs']:id==='han'?['schedule']:id==='bak'?['gate']:id==='jeong'?['audit']:[]];
 if(/마이크|녹음|녹취|방송|오디오|소리|안내|재생|목소리/.test(q))return [p.audio,id==='han'?['mic','schedule']:[]];
 if(/정전|어디|알리바이|위치|시간|있었|21:17/.test(q))return [p.where,['camera']];
 if(/윤태오|윤 선생|피해|관계|사이|알던|아는/.test(q))return [p.who,[]];
 return [UNKNOWN_ANSWER,[]];
}
const shotNames={idle:'심문 자리에서 듣고 있다',statement:'손바닥을 펴 보이며 설명한다',records:'책상 너머로 조사 자료를 내민다',pressure:'팔짱을 낀 채 시선을 피한다',recall:'관자놀이에 손을 대고 당시를 떠올린다',startled:'놀라 잠시 몸을 뒤로 물린다'};
const shotHref=(id,kind)=>'interviews/'+id+'-'+kind+'.webp';
const shotCache=new Map();
function loadShot(id,kind){
 const src=shotHref(id,kind);
 if(!shotCache.has(src)){
  const img=new Image();img.decoding='async';img.src=src;
  shotCache.set(src,img.decode().then(()=>src).catch(()=>{shotCache.delete(src);return null;}));
 }
 return shotCache.get(src);
}
function warmShots(id){for(const kind of ['statement','records','pressure','recall','startled'])void loadShot(id,kind);}
function cutFrame(close){$('interview-cut').classList.toggle('closed',close);}
async function showShot(id,kind,entry=false){
 const stamp=++shotSeq,src=await loadShot(id,kind);
 if(stamp!==shotSeq||selected!==id)return;if(!src){cutFrame(false);return;}
 const pic=$('interview-art'),holder=$('interview-shot');
 const reveal=()=>{if(stamp!==shotSeq||selected!==id)return;pic.src=src;pic.alt=people[id].name+' · '+shotNames[kind];pic.dataset.shot=kind;holder.hidden=false;requestAnimationFrame(()=>cutFrame(false));};
 clearTimeout(shotTimer);
 if(entry&&!matchMedia('(prefers-reduced-motion: reduce)').matches){cutFrame(true);shotTimer=setTimeout(reveal,145);}
 else reveal();
}
function shotFor(id,q,leads){
 if(/갑자기|놀랐|놀라|충격|뜻밖|깜짝/.test(q)||(id==='min'&&st.seen.includes('mic')&&st.seen.includes('lobby')&&/증거|진술|거짓|모순|녹취/.test(q)))return ['startled',''];
 if(/모순|거짓|증거를|진술이|정말|확실해|왜 숨/.test(q)||(id==='min'&&/정전|알리바이/.test(q)&&!(/CCTV|카메라|영상/i.test(q))))return ['pressure','잠시 시선을 피한다.'];
 if(leads.some(k=>['docs','gate','audit','schedule','mic'].includes(k)))return ['records','책상 너머로 확인할 자료를 내민다.'];
 if(!/cctv|카메라|영상/i.test(q)&&/어디|있었|위치|시간|알리바이|정전/.test(q))return ['recall',''];
 if(leads.includes('camera')||/어디|시간|관계|사이|정전|무슨|어떻게|녹음|번호/.test(q))return ['statement','손짓을 보태며 대답한다.'];
 return ['idle',''];
}
function presentReaction(id,q,leads){
 const [kind]=shotFor(id,q,leads);void showShot(id,kind);
}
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
const ownWhereabouts={min:'정전 중에는 로비에서 폐장 안내 업무를 보고 있었어요.',han:'조정실에 있었습니다. 정전이 나서 무전으로 상황을 보고했어요.',ji:'비상계단에 있었어요. 카메라 배터리를 갈고 있었습니다.',bak:'정문에서 근무하고 있었습니다. 정전 중엔 출입구를 지켰어요.',oh:'테라스에서 보험 담당자와 통화 중이었습니다.',jeong:'보관실에 있었습니다. 작품 목록과 사본을 찾고 있었어요.'};
const AI_ENDPOINT='https://iqxpwzrzzjessxbnkabd.supabase.co/functions/v1/no01-live-dialogue';
const NPC_LEADS={bak:['gate','camera'],han:['mic','schedule','camera'],ji:['docs','camera'],oh:['camera'],jeong:['audit','camera'],min:['camera']};
// Required case records have a stable, explicit route; testimony may be generated.
function explicitAudioRecords(id,q){
 if(id!=='han'||!/보여|열어|들려|확인|알려|재생해|찾아|볼 수|볼수|들을 수|들을수|줘|주세요/.test(q))return [];
 const results=[];
 if(/녹취(?:록)?|마이크.{0,14}녹음|마이크.{0,14}기록|음성\s*기록/.test(q))results.push('mic');
 if(/(?:예약|자동|안내|방송)?.{0,5}재생\s*(?:기록|내역|시간)|예약\s*(?:기록|내역)|조정실.{0,9}(?:단말|기록)/.test(q))results.push('schedule');
 return results;
}
function resolveDialogueLeads(id,q,proposed){
 if(!analyzeQuestion(q).proof)return [];
 const owned=NPC_LEADS[id],specific=[];
 if(/CCTV|감시\s*카메라/i.test(q))specific.push('camera');
 specific.push(...explicitAudioRecords(id,q));
 if(/경비.{0,6}일지|근무.{0,6}일지/.test(q))specific.push('gate');
 if(/감정서|감정.{0,4}사본/.test(q))specific.push('docs');
 if(/수정.{0,6}이력|등록.{0,6}이력/.test(q))specific.push('audit');
 if(/녹취|무선\s*마이크/.test(q))specific.push('mic');
 if(/(?:방송|안내|예약|재생).{0,10}(?:기록|내역)/.test(q))specific.push('schedule');
 if(specific.length)return [...new Set(specific.filter(k=>owned.includes(k)))].slice(0,2);
 const have=proposed.filter(k=>owned.includes(k)&&k!=='camera');
 return have.length?[...new Set(have)].slice(0,2):owned.filter(k=>k!=='camera'&&!st.seen.includes(k)).slice(0,1);
}
let aiBusy=false;
function setAIMessage(text){const p=$('ai-status');p.hidden=!text;p.textContent=text;}
function syncPresentButton(){
 const b=$('present');b.hidden=!selected||!st.seen.length;b.disabled=aiBusy;
}
function presentMenu(){
 if(!selected||aiBusy||!st.seen.length)return;
 const forSuspect=selected;
 $('present-person').textContent=people[forSuspect].name+'에게 보여줄 증거를 선택하세요.';
 $('present-list').replaceChildren(...st.seen.map(k=>btn(records[k].title,()=>{
   if(selected!==forSuspect||!st.seen.includes(k)||aiBusy)return;
   $('present-dialog').close();
   void ask(records[k].title+'에 대해 설명해 주세요.',k);
 })));
 open('present-dialog');
}
function presentFallback(id,k){
 const replies={
  min:{mic:'윤 선생님이 불러서 전시실로 갔어요. 원본 번호를 보라고 하셨고, 바로 뒤에 액자 소리가 났습니다.',lobby:'그 시각에 화면에 제가 안 보이는 건 맞아요. 안내 음성만으로 제가 거기 있었다고 할 수는 없겠네요.',schedule:'안내 멘트는 그때 자동으로 나간 거였어요. 그 음성만으로 제가 로비에 있었다고 할 수는 없겠네요.',docs:'윤 선생님이 작품 번호가 맞지 않는다고 했어요. 전시 계약은 제가 맡았고, 그분이 원본을 확인하려 했습니다.',audit:'번호 변경은 제가 최종 승인했어요. 오류를 보고한 건 정유찬 씨였고요.'},
  han:{mic:'저는 조정실에 있어서 전시실을 직접 보지 못했습니다. 그 부름과 액자 소리는 무선 마이크에 남은 겁니다.',schedule:'제가 조정실에서 안내 음성을 예약해 뒀습니다. 그때는 녹음 파일이 나갔고 현장 마이크 입력은 없었어요.'},
  ji:{docs:'윤 선생님이 감정서 사본을 제 카메라 가방에 넣어 달라고 부탁했어요. 작품 번호가 서로 다르다고 했고요.'},
  bak:{gate:'정전 중에는 제가 정문을 지켰습니다. 그 시간에는 그 문으로 아무도 출입하지 않았어요.'},
  oh:{lobby:'정전 때는 테라스에 있었어요. 제가 안내 데스크가 비어 있는 걸 직접 본 건 로비로 돌아온 뒤였어요.'},
  jeong:{audit:'등록 오류를 처음 보고한 건 저예요. 번호 변경을 최종 승인한 사람은 전시 기획 담당자였고요.'}
 };
 return replies[id]?.[k]||'이 자료에 관해서는 제가 직접 확인한 것처럼 말씀드릴 수는 없어요.';
}
async function ask(q,presented=''){
 q=q.trim().slice(0,180);if(!q||!selected||aiBusy||(presented&&!st.seen.includes(presented)))return;
 const id=selected,snapshot=st,scope=analyzeQuestion(q),ownLocation=!presented&&scope.intent==='where'&&!scope.proof&&!Object.values(people).some(p=>p.name!==people[id].name&&q.includes(p.name));let [answer,leads]=presented?[presentFallback(id,presented),[]]:ownLocation?[ownWhereabouts[id],[]]:respond(id,q,snapshot.seen),visual='';
 {
  aiBusy=true;syncPresentButton();$('ask').querySelector('button[type=submit],button').disabled=true;setAIMessage(people[id].name+'이(가) 답을 생각 중…');
  try{
   const history=snapshot.chat[id].slice(-4).map(({q,answer})=>({q,answer}));
   const r=await fetch(AI_ENDPOINT,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({suspect:id,question:q,seen:snapshot.seen,history,...(presented?{presented}:{})}),signal:AbortSignal.timeout(11000),referrerPolicy:'no-referrer'});
   if(!r.ok)throw Error(String(r.status));
   const data=await r.json();
   if(typeof data.reply!=='string'||!data.reply.trim()||data.reply.length>330||!Object.hasOwn(shotNames,data.visual)||!Array.isArray(data.leads))throw Error('shape');
   if(snapshot===st){
    const reply=data.reply.trim(),extraClue=ownLocation&&!/안내|방송|녹취|CCTV|이력/i.test(q)&&/방송|안내\s*(?:음성|멘트)|녹취|예약\s*재생|CCTV|수정\s*이력/i.test(reply);
    if(!extraClue)answer=reply;
    visual=data.visual;leads=resolveDialogueLeads(id,q,data.leads);if(!scope.proof&&visual==='records')visual='statement';if(leads.length&&leads.some(k=>k!=='camera'))visual='records';
    if(selected===id)setAIMessage((extraClue?'확인된 진술 · ':'AI 대화 · ')+people[id].name);
   }
  }catch(e){if(snapshot===st&&selected===id)setAIMessage(e.message==='429'?'이 챕터의 AI 한도를 다 써 기본 심문으로 답했어요.':'AI 답변을 받지 못해 기본 심문으로 답했어요.');}
  finally{aiBusy=false;syncPresentButton();$('ask').querySelector('button[type=submit],button').disabled=false;}
 }
 if(snapshot!==st)return;
 leads=presented?[]:resolveDialogueLeads(id,q,leads);
 if(leads.includes('camera'))st.cam=true;st.chat[id].push({q,answer,leads,presented});st.chat[id]=st.chat[id].slice(-35);save();
 if(selected===id){drawChat();if(visual)void showShot(id,visual);else presentReaction(id,q,leads);}
}
function bubble(id,answer){
 const n=el('div','',id==='you'?'bubble you':'bubble');n.append(el('strong',id==='you'?'나':people[id].name),el('p',answer));
 if(id!=='you'){
 const row=el('div','','actions');row.append(btn(st.notes[id].quotes.includes(answer)?'노트 보기':'노트에 담기',()=>{if(!st.notes[id].quotes.includes(answer)){st.notes[id].quotes.push(answer);save()}showNotes(id);drawChat(false)}));
 n.append(row)}
 return n;
}
function evidenceTray(leads){
 const tray=el('section','','evidence-tray');tray.setAttribute('aria-label','증거 확인하기');
 tray.append(el('strong','증거 확인하기'));
 const row=el('div','','actions');
 for(const key of leads)row.append(btn(key==='camera'?'CCTV 확인':records[key].title,key==='camera'?showCamera:()=>showRecord(key)));
 tray.append(row);return tray;
}
const openingReactions={"min":"아직 상황이 믿기지 않네요. 무슨 일로 부르셨어요?","han":"윤 선생님이 정말 돌아가신 겁니까? 아직 실감이 안 납니다.","ji":"잠깐만요. 숨 좀 고를게요. 아직도 믿기지가 않아요.","bak":"다들 많이 놀랐습니다. 물어보실 게 있으면 말씀하시죠.","oh":"이게 정말 단순한 사고가 아니라는 말씀이세요?","jeong":"저, 여기 앉으면 되나요? 손이 좀 떨려서요."};
function drawChat(follow=true){
 if(!selected)return;const log=$('log'),start=log.scrollTop,person=selected;
 log.replaceChildren(bubble(person,openingReactions[person]));for(const entry of st.chat[person]){
 const line=entry.presented?'증거 제시 · '+records[entry.presented].title+'\n이 증거에 대해 설명해 주세요.':entry.q;
 log.append(bubble('you',line),bubble(person,entry.answer));
 const shown=analyzeQuestion(entry.q).proof?entry.leads.filter(id=>id==='camera'||Object.hasOwn(records,id)):[];
 if(shown.length)log.append(evidenceTray(shown));
 }
 if(follow){log.scrollTop=log.scrollHeight;requestAnimationFrame(()=>{if(selected===person)log.scrollTop=log.scrollHeight;});}else log.scrollTop=start;
}
function showNotes(id=selected||ids[0]){setNote(id);openDossier('notes');}
function setNote(id){noteWho=id;$('note-person').value=id;$('memo').value=st.notes[id].text;$('quotes').replaceChildren(...st.notes[id].quotes.map(q=>el('blockquote',q)));$('note-status').textContent='이 브라우저에 자동 저장돼요.';}
function drawCount(){$('count').textContent=st.seen.length||''}
function collect(id){if(!st.seen.includes(id)){st.seen.push(id);save();drawCount();syncPresentButton();return true}return false}
function showRecord(id){activeRecord=id;$('record-title').textContent=records[id].title;$('record-body').textContent=records[id].body;$('record-status').textContent=st.seen.includes(id)?'이미 증거함에 있어요.':'';$('save-record').disabled=st.seen.includes(id);open('record')}
function showCamera(){$('cam-content').hidden=!st.cam;$('cam-lock').hidden=st.cam;drawCamera();open('cameras')}
function drawCamera(){
 const c=cameraData[activeCamera],i=Number($('cam-time').value),[desc,src]=c.frames[i];
 const frame=$('cam-frame');frame.dataset.view=activeCamera;frame.dataset.phase=(i>0&&i<4)?'outage':'lit';
 $('cam-art').classList.remove('cam-change');void $('cam-art').offsetWidth;$('cam-art').classList.add('cam-change');
 $('cam-selected').textContent=times[i];$('cam-time').setAttribute('aria-valuetext',times[i]);
 $('cam-prev').disabled=i===0;$('cam-next').disabled=i===times.length-1;
 for(const b of $('cam-ticks').children)b.setAttribute('aria-current',Number(b.dataset.i)===i?'true':'false');
 for(const b of document.querySelectorAll('[data-camera]'))b.setAttribute('aria-pressed',String(b.dataset.camera===activeCamera));
 $('cam-art').hidden=!src;if(src&&$('cam-art').getAttribute('src')!==src)$('cam-art').src=src;
 $('cam-osd').textContent=c.label+' · '+times[i];$('cam-desc').textContent=desc;$('cam-status').textContent='';
}
function renderDossierEvidence(){
 $('evidence-list').replaceChildren(...(st.seen.length?st.seen.map(id=>{const a=el('article');a.append(el('strong',records[id].title),el('p',records[id].body));return a}):[el('p','아직 저장한 증거가 없어요. 진술을 듣고 관련 자료를 직접 확인해 보세요.')]));
}
function showEvidence(){openDossier('evidence')}
const reportProof=['lobby','schedule','mic'];
const reviewEndpoint='https://iqxpwzrzzjessxbnkabd.supabase.co/functions/v1/no01-live-report-feedback';
const reviewFacts={
 lobby:{label:'로비 알리바이의 빈틈',tip:'상단 CCTV → 로비 → 21:17:35. 안내 데스크 화면을 증거로 저장하세요.'},
 schedule:{label:'실시간 방송이 아니었다는 점',tip:'응접실에서 음향 기사 한도윤을 심문해 로비 안내 재생 기록을 요청하세요.'},
 mic:{label:'전시실에 남은 목소리',tip:'음향 기사 한도윤에게 윤태오의 무선 마이크 녹취록을 요청하세요.'},
 docs:{tip:'전시 사진가 지해원에게 감정서 사본을 보여 달라고 하세요.'},
 gate:{tip:'야간 경비 백기석에게 경비 일지를 요청하세요.'},
 audit:{tip:'작품 등록 담당 정유찬에게 작품 번호 수정 이력을 물어보세요.'}
};
function reviewHits(reason,items){
 if(!Array.isArray(items))return [];
 const used=new Set(),hits=[];
 for(const item of items){const id=item?.id,q=typeof item?.quote==='string'?item.quote.trim():'';
  if(!['lobby','schedule','mic'].includes(id)||q.length<4||q.length>1100||!reason.includes(q)||used.has(id))continue;
  used.add(id);hits.push({id,quote:q});
 }
 return hits;
}
let reviewing=null;
function showPostReport(){
 const wait=reviewing===st;
 const host=$('result');
 host.querySelector('.review-summary')?.remove();
 const panel=el('section','','review-summary');panel.setAttribute('aria-label','내 추리 돌아보기');
 panel.append(el('h4','내 추리 돌아보기'));
 const reason=st.report.reason.trim();
 const hits=st.review??[];
 if(reason){const statement=el('details');statement.append(el('summary','내가 제출한 수사 보고'),el('blockquote',reason));panel.append(statement);}
 if(wait){const progress=el('p','작성한 추리에서 맞힌 부분을 확인 중이에요.');progress.setAttribute('role','status');panel.append(progress);}
 panel.append(el('h5','맞게 짚은 부분'));
 if(hits.length){
  const ul=el('ul');
  for(const {id,quote} of hits){const row=el('li');row.append(el('strong',reviewFacts[id].label),el('blockquote',quote));ul.append(row);}
  panel.append(ul);
 }else if(!wait)panel.append(el('p',!reason?'이 사건에 저장된 수사 보고 문장이 없어요.':st.review===null?'이번에는 작성한 추리의 의미를 확인하지 못했어요. 놓친 증거는 아래에서 확인할 수 있어요.':'제출문에서 사건 기록과 일치하는 핵심 구절을 확인하지 못했어요. 이 결과는 체포 판정에 영향을 주지 않아요.'));
 for(const [title,keys] of [['놓친 핵심 증거',reportProof],['추가로 찾을 수 있던 증거',['docs','gate','audit']]]){
  const remaining=keys.filter(k=>!st.seen.includes(k));
  if(!remaining.length&&title!=='놓친 핵심 증거')continue;
  panel.append(el('h5',title));
  if(!remaining.length){panel.append(el('p','핵심 증거는 모두 저장했어요.'));continue;}
  const ul=el('ul');
  for(const id of remaining){const row=el('li');row.append(el('strong',records[id].title),el('p',reviewFacts[id].tip));ul.append(row);}
  panel.append(ul);
 }
 host.append(panel);
}
async function enrichReview(snapshot){
 const reason=snapshot.report.reason.trim();if(reason.length<4)return;
 reviewing=snapshot;showPostReport();
 try{
  const response=await fetch(reviewEndpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({report:reason}),signal:AbortSignal.timeout(10500),referrerPolicy:'no-referrer'});
  if(response.ok){
   const data=await response.json();
   if(snapshot===st&&Array.isArray(data.hits)){const hits=reviewHits(reason,data.hits);snapshot.review=hits;save();}
  }
 }catch{}
 finally{if(reviewing===snapshot)reviewing=null;if(snapshot===st&&filePage==='report')showPostReport();}
}

function drawReportReferences(){
 const list=$('report-records'),memos=$('report-memos');
 $('report-evidence-label').textContent='확보한 증거 · '+st.seen.length+'개';
 list.replaceChildren(...st.seen.map(id=>{const item=el('article');item.append(el('h3',records[id].title),el('p',records[id].body,'record-body'));return item;}));
 if(!st.seen.length)list.append(el('p','아직 저장한 증거가 없어요.'));
 memos.replaceChildren(...ids.filter(id=>st.notes[id].text.trim()||st.notes[id].quotes.length).map(id=>{const item=el('article'),n=st.notes[id];item.append(el('h3',people[id].name));if(n.text.trim())item.append(el('p',n.text,'record-body'));for(const q of n.quotes)item.append(el('blockquote',q));return item;}));
 if(!memos.childElementCount)memos.append(el('p','아직 작성하거나 저장한 노트가 없어요.'));
}
function syncReportDraft(){
 st.report={person:$('verdict-person').value,reason:$('verdict-reason').value};save();
}
function nextChapterLink(){const a=el('a','No.2 시작 →','next-case-link');a.href='../no2/';return a;}
function drawEnding(focus=false){
 dismissArrest();clearReportGuidance();$('verdict').hidden=true;$('solved-lobby').hidden=false;
 const heading=el('h3','사건 해결 · 정전 90초');heading.tabIndex=-1;
 const recap=el('ol','','reconstruction');recap.setAttribute('aria-label','정전 당시 사건 재구성');
 for(const [title,body] of [
  ['21:17:10 · 로비','예약된 안내 음성이 재생된다. 들리는 목소리는 현장에서 한 방송이 아니다.'],
  ['21:17:29 · 전시실','윤태오가 민 기획자를 부르는 목소리가 무선 마이크에 남는다. 잠시 뒤 액자가 떨어진다.'],
  ['21:17:35 · 로비','안내 음성이 다시 나온 순간, 로비 CCTV 속 안내 데스크와 마이크 앞에는 아무도 없다.']
 ]){
  const item=el('li');item.append(el('strong',title),el('p',body));recap.append(item);
 }
 $('result').replaceChildren(heading,el('p','범인은 민서연. 로비에서 직접 안내했다는 말은 알리바이가 될 수 없었다. 사건을 다시 맞춰 보니 그녀가 전시실에 있었다는 사실이 드러났다.'),recap,el('p',st.finalDocs?'감정서 사본은 두 사람이 왜 전시실에서 만나려 했는지도 설명한다. 윤태오가 발견한 계약서의 불일치를 그녀는 다음 날까지 숨기려 했다.':'그녀는 영상이 없는 90초라면 목격자도 없을 거라고 믿었다. 하지만 목소리는 남아 있었다.'));
 $('result').append(btn('지목 장면 다시 보기',()=>playVerdictFilm(st.failed||st.report.person||'min',st.done)),nextChapterLink());
 showPostReport();
 if(focus&&dossier.open&&filePage==='report'){$('dossier-page').scrollTop=0;heading.focus({preventScroll:true});}
}

let armed=null;
function dismissArrest(){armed=null;}
function clearReportGuidance(){$('report-feedback').textContent='';}
function drawFailure(focus=false){
 dismissArrest();clearReportGuidance();$('verdict').hidden=true;$('failed-lobby').hidden=false;
 const panel=el('section','','failed-ending'),heading=el('h3','죄가 없는 용의자를 체포하였습니다.');heading.tabIndex=-1;
 const again=btn('처음부터 다시 시작',resetCase);again.className='primary';
 panel.append(el('p','수사 실패 · 정전 90초','eyebrow'),heading,el('p',people[st.failed].name+'의 혐의는 입증되지 않았습니다. 진범은 아직 밝혀지지 않았습니다.'),el('p','다시 시작하면 이 사건의 심문·증거·노트가 초기화돼요. 프롤로그 기록은 그대로 남아요.','muted'),again);
 $('result').replaceChildren(panel,btn('지목 장면 다시 보기',()=>playVerdictFilm(st.failed,false)),nextChapterLink());
 showPostReport();
 if(focus&&dossier.open&&filePage==='report'){$('dossier-page').scrollTop=0;heading.focus({preventScroll:true});}
}
function renderReport(){
 if(st.done)drawEnding();
 else if(st.failed)drawFailure();
 else{
  $('verdict').hidden=false;$('result').replaceChildren();
  $('verdict-person').value=st.report.person;$('verdict-reason').value=st.report.reason;
  drawReportReferences();
 }
}
function showReport(){openDossier('report');}
function reportDraft(){
 const person=$('verdict-person').value,reason=$('verdict-reason').value.trim();
 if(!ids.includes(person)||!reason){$('report-feedback').textContent='용의자를 선택하고, 그렇게 판단한 이유를 한 문장 이상 적어 주세요.';return null;}
 syncReportDraft();
 return {person,reason};
}
function requestArrest(){
 if(st.done||st.failed)return;
 dismissArrest();clearReportGuidance();
 const draft=reportDraft();
 if(!draft)return;
 armed=draft;
 submitReport();
}
function submitReport(){
 if(!armed||st.done||st.failed)return;
 const {person}=armed;
 dismissArrest();clearReportGuidance();st.review=null;
 if(person!=='min'){st.failed=person;save();lobby(false);playVerdictFilm(person,false);void enrichReview(st);return;}
 // The report text is player-authored case notes, not a second verdict.
 st.done=true;st.finalDocs=st.seen.includes('docs');save();playVerdictFilm(person,true);void enrichReview(st);
}
for(const id of ids){const p=people[id],b=btn('',()=>interview(id));const [x,y,h,w]=seats[id];b.style.setProperty('--seat-x',x+'%');b.style.setProperty('--seat-y',(y-9)+'%');b.style.setProperty('--seat-h',h+'%');b.style.setProperty('--seat-w',w+'%');b.addEventListener('pointerenter',()=>{void loadShot(id,'idle');},{once:true});b.dataset.id=id;b.setAttribute('aria-label',p.name+' 심문');const label=el('span','','seat');label.append(el('strong',p.name),el('small',p.job));b.append(label);$('people').append(b);$('note-person').add(new Option(p.name,id));$('verdict-person').add(new Option(p.name,id));}
function goCameraTime(i){$('cam-time').value=String(Math.max(0,Math.min(times.length-1,i)));drawCamera();}
for(const [i,t] of times.entries()){const b=btn(t,()=>goCameraTime(i));b.dataset.i=String(i);$('cam-ticks').append(b);}
$('cam-prev').addEventListener('click',()=>goCameraTime(Number($('cam-time').value)-1));
$('cam-next').addEventListener('click',()=>goCameraTime(Number($('cam-time').value)+1));
for(const b of document.querySelectorAll('[data-camera]'))b.addEventListener('click',()=>{activeCamera=b.dataset.camera;drawCamera();});
const video=$('intro-video');
video.addEventListener('timeupdate',()=>{if(!$('intro').hidden&&!video.hidden)drawIntro(video.currentTime);});
video.addEventListener('ended',()=>{if(!$('intro').hidden)start();});
video.addEventListener('error',fallbackIntro);
const syncVideo=()=>{if(video.hidden)return;$('video-toggle').textContent=video.paused?'영상 재생':'일시정지';};
video.addEventListener('play',syncVideo);video.addEventListener('pause',syncVideo);
$('video-toggle').addEventListener('click',()=>{if(video.hidden)return;if(video.paused)Promise.resolve(video.play()).catch(fallbackIntro);else video.pause();});
$('skip').addEventListener('click',()=>start());$('replay').addEventListener('click',()=>showIntro());
$('present').addEventListener('click',presentMenu);
$('seats').addEventListener('click',()=>lobby());
$('ask').addEventListener('submit',e=>{e.preventDefault();if(aiBusy)return;const q=$('question');void ask(q.value);q.value='';});
$('note-person').addEventListener('change',e=>setNote(e.target.value));$('memo').addEventListener('input',e=>{if(noteWho){st.notes[noteWho].text=e.target.value;save();$('note-status').textContent='저장했어요.';}});
$('cam-time').addEventListener('input',drawCamera);$('cam-save').addEventListener('click',()=>{$('cam-status').textContent=cameraData[activeCamera].frames[Number($('cam-time').value)][2]?(collect('lobby')?'로비 CCTV 기록을 증거로 저장했어요.':'이미 증거함에 있어요.'):'이 시각에는 저장할 단서가 없어요. 다른 시각을 확인하세요.';});
$('save-record').addEventListener('click',()=>{if(activeRecord){collect(activeRecord);$('save-record').disabled=true;$('record-status').textContent='증거로 저장했어요.';}});

$('verdict').addEventListener('submit',e=>{e.preventDefault();requestArrest();});
for(const id of ['verdict-person','verdict-reason'])$(id).addEventListener('input',()=>{syncReportDraft();dismissArrest();clearReportGuidance();});
function leaveReport(){dismissArrest();}
function resetCase(){
 dismissArrest();clearReportGuidance();
 st=empty();selected='';noteWho='';activeRecord='';save();
 if(dossier.open)closeDossier(true);
 $('verdict').reset();$('verdict').hidden=false;$('result').replaceChildren();$('cam-time').value='0';activeCamera='gallery';showIntro();
}
$('reset').addEventListener('click',()=>{if(confirm('이 사건의 심문 기록과 노트를 지울까요? 프롤로그 진행은 남습니다.'))resetCase();});
const dossier=$('dossier'),dossierTabs=[...dossier.querySelectorAll('[data-file-tab]')];
let filePage='victim',dossierTimer=0;
function updateCover(key,person=''){
 const img=$('cover-portrait'),victim=key==='victim',suspect=people[person];
 const src=victim?'victim-yoon.webp':suspect?shotHref(person,'idle'):'';
 $('cover-kicker').textContent=victim?'VICTIM · NO.01':suspect?'SUSPECT · NO.01':'CASE FILE · NO.01';
 $('cover-title').textContent=victim?'윤태오':suspect?suspect.name:'정전 90초';
 $('cover-caption').textContent=victim?'미술품 감정인':suspect?suspect.job:'비공개 전시회 · 수사 기록';
 img.hidden=!src;
 if(src){if(img.getAttribute('src')!==src)img.src=src;img.alt=$('cover-title').textContent+'의 인물 사진';}
}
function chooseFile(key,focus=false){
 const tab=dossierTabs.find(b=>b.dataset.fileTab===key);if(!tab)return;
 if(filePage==='report'&&key!=='report')leaveReport();
 if(key==='suspects'&&filePage!=='suspects')clearProfile();
 filePage=key;
 updateCover(key,key==='suspects'?profilePerson:'');
 for(const b of dossierTabs){const active=b===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$(b.getAttribute('aria-controls')).hidden=!active;}
 if(key==='notes'&&!noteWho)setNote(selected||ids[0]);
 if(key==='evidence')renderDossierEvidence();
 if(key==='report')renderReport();
 $('dossier-page').scrollTop=0;
 if(focus)tab.focus();
}
function openDossier(key=filePage){
 clearTimeout(dossierTimer);dossier.classList.remove('closing');chooseFile(key);
 if(!dossier.open)dossier.showModal();
 $('dossier-open').setAttribute('aria-expanded','true');
 dossierTabs.find(b=>b.dataset.fileTab===key)?.focus();
}
function closeDossier(instant=false){
 if(!dossier.open)return;
 if(instant||matchMedia('(prefers-reduced-motion: reduce)').matches){dossier.close();return;}
 if(dossier.classList.contains('closing'))return;
 dossier.classList.add('closing');
 dossierTimer=setTimeout(()=>{if(dossier.open)dossier.close();},210);
}
for(const b of dossierTabs){
 b.addEventListener('click',()=>chooseFile(b.dataset.fileTab,true));
 b.addEventListener('keydown',e=>{
  const i=dossierTabs.indexOf(b),n=dossierTabs.length;
  const k={ArrowUp:(i+n-1)%n,ArrowDown:(i+1)%n,Home:0,End:n-1}[e.key];
  if(k===undefined)return;e.preventDefault();chooseFile(dossierTabs[k].dataset.fileTab,true);
 });
}
const profiles={
 min:[38,'전시 계약과 행사 기획을 맡은 실무 책임자.','전시 준비 과정에서 윤태오와 함께 일했다.'],
 han:[42,'폐장 안내 방송과 무전 장비를 맡은 음향 기사.','행사에서 윤태오가 사용한 무선 마이크를 관리했다.'],
 ji:[29,'전시 현장과 작품 사진을 담당한 사진가.','작품 기록 촬영을 위해 행사 당일 윤태오와 만났다.'],
 bak:[57,'전시장 정문과 폐장 시간대 보안을 맡은 야간 경비.','전시장 근무 중 윤태오를 몇 차례 만났다.'],
 oh:[46,'비공개 전시에 작품을 대여한 소장가.','대여한 작품의 감정을 윤태오에게 의뢰했다.'],
 jeong:[33,'전시 작품의 등록과 목록을 관리하는 담당자.','작품 목록을 검토하면서 윤태오와 업무상 연락했다.']
};
let profileOrigin=null,profilePerson='';
function showProfile(id,origin){
 const p=people[id],[age,bio,relation]=profiles[id];profileOrigin=origin;profilePerson=id;updateCover('suspects',id);
 const photo=el('img');photo.src=shotHref(id,'idle');photo.alt=p.name+'의 인물 이미지';photo.width=512;photo.height=384;
 const head=el('div','','profile-head'),copy=el('div');
 const name=el('h3',p.name);name.tabIndex=-1;
 copy.append(el('span','SUSPECT · '+String(ids.indexOf(id)+1).padStart(2,'0'),'dossier-kicker'),name,el('p',age+'세 · '+p.job,'victim-role'));head.append(photo,copy);
 const facts=el('dl','','victim-facts');
 for(const [label,desc] of [['기본 정보',bio],['피해자와의 관계',relation]]){
  const row=el('div');row.append(el('dt',label),el('dd',desc));facts.append(row);
 }
 $('profile-content').replaceChildren(head,facts);
 $('suspect-index').hidden=true;$('suspect-profile').hidden=false;$('dossier-page').scrollTop=0;name.focus();
}
function clearProfile(focus=false){
 $('suspect-profile').hidden=true;$('suspect-index').hidden=false;
 if(focus)profileOrigin?.focus();
 profileOrigin=null;profilePerson='';updateCover('suspects');
}
for(const id of ids){
 const p=people[id],b=btn('',()=>showProfile(id,b));
 const image=el('img');image.src=shotHref(id,'idle');image.alt='';image.loading='lazy';image.width=48;image.height=48;
 const label=el('span');label.append(el('strong',p.name),el('small',p.job));b.append(image,label);$('dossier-people').append(b);
}
$('profile-return').addEventListener('click',()=>clearProfile(true));
$('dossier-open').addEventListener('click',()=>openDossier());
$('dossier-close').addEventListener('click',()=>closeDossier());
dossier.addEventListener('cancel',e=>{e.preventDefault();closeDossier();});
dossier.addEventListener('click',e=>{if(e.target===dossier)closeDossier();});
dossier.addEventListener('close',()=>{if(dossier.open)return;dossier.classList.remove('closing');if(filePage==='report')leaveReport();$('dossier-open').setAttribute('aria-expanded','false');});
$('main-cctv').addEventListener('click',showCamera);
const film=$('verdict-film');
let cut=0,cutEvents=[],cutTimer=0,chosen='',caught=false;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function clearFilmTimers(){
 clearTimeout(cutTimer);for(const t of cutEvents)clearTimeout(t);cutEvents=[];
}
function showCut(){
 clearFilmTimers();
 const suspect=people[chosen],scene=$('verdict-scene'),art=$('film-art'),list=$('film-summary'),walker=$('film-passersby');
 const meta=[
  ['detective','최종 지목','범인은 바로 '+suspect.name+'!','탐정이 응접실에 모인 사람들 앞에서 용의자를 지목한다.','detective-verdict.webp','용의자를 지목하는 탐정',2800],
  ['report','탐정의 수사 보고',suspect.name,'탐정은 자신이 찾은 단서를 설명한다.',shotHref(chosen,'idle'),suspect.name+'의 얼굴',6500],
  ['arrest','체포','지목한 용의자가 체포됐다.','극장 안의 소란이 멎는다.','ending/arrest.webp','극장 복도를 지나가는 호송 장면',3000],
  caught?['jail','사건 해결','정전 90초','철장 너머에서, 그녀는 끝내 눈물을 흘렸다.','verdict-cell.webp','철장 안에서 눈물을 흘리는 범인',4400]:['escape','오체포','그날 밤, 진범은 떠났다.','다른 사람이 체포되는 동안, 진범은 웃으며 극장 밖으로 걸어 나갔다.','','',4600]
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
  const raw=st.report.reason.trim();
  const rows=(raw.match(/[^.!?。！？\n]+[.!?。！？]?/g)??[]).flatMap(fragment=>{
   const tokens=Array.from(fragment.trim()),chunks=[];
   for(let i=0;i<tokens.length;i+=92)chunks.push(tokens.slice(i,i+92).join(''));
   return chunks;
  }).filter(Boolean);
  if(!rows.length)rows.push('저장된 수사 보고 내용이 없어요.');
  let at=0;
  rows.forEach((text,i)=>{
   const next=()=>{const row=el('li',text);list.append(row);list.scrollTop=list.scrollHeight;};
   if(reduced()||!i)next();else cutEvents.push(setTimeout(next,at));
   at+=Math.max(1000,Math.min(3600,text.length*43));
  });
  hold=Math.max(5300,at+1600);
 }
 // Scenes advance only when the player presses a control.
}
function advanceFilm(){
 if(!film.open)return;
 if(cut<3){cut++;showCut();}else finishFilm();
}
function playVerdictFilm(id,success){
 if(!people[id])return;
 if(dossier.open)closeDossier(true);
 chosen=id;caught=success;cut=0;
 if(!film.open)film.showModal();
 showCut();$('film-heading').focus({preventScroll:true});
}
function finishFilm(){
 if(!film.open)return;
 clearFilmTimers();film.close();openDossier('report');
}
$('film-next').addEventListener('click',advanceFilm);
$('film-skip').addEventListener('click',finishFilm);
film.addEventListener('cancel',e=>{e.preventDefault();finishFilm();});
film.addEventListener('close',clearFilmTimers);
const handlers={notes:()=>showNotes(),cameras:showCamera,evidence:showEvidence,report:showReport,brief:()=>openDossier('brief')};
for(const n of document.querySelectorAll('[data-dialog]'))n.addEventListener('click',()=>handlers[n.dataset.dialog]());
for(const n of document.querySelectorAll('[data-close]'))n.addEventListener('click',()=>n.closest('dialog').close());
const full=$('fullscreen');
if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
 full.hidden=false;full.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{full.title='이 브라우저에서 전체 화면을 열 수 없어요.';}});
 document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'전체 화면 종료':'전체 화면';});
}
if(st.started&&st.introVersion>=3)start(false);else showIntro(false);
