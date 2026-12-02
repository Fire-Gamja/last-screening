export const episode={number:'02',title:'죽은 뒤의 서명',victim:'한재욱',victimRole:'전직 조감독',
intro:[
 {time:'21:40',title:'한 번 더 열리는 극장',line:'15년 전 촬영장 사고를 다룬 특별 상영회. 한재욱은 오늘 상영이 끝나면 처음 작성한 사고 보고서를 공개하겠다고 했다.'},
 {time:'22:12',title:'대기실에서 온 신고',line:'안내원과 무대감독이 대기실에서 한재욱을 발견했다. 그는 이미 숨져 있었다. 현장 감식은 사고사가 아니라고 판단했다.'},
 {time:'22:24',title:'죽은 뒤의 서명',line:'접수대에 한재욱이 서명한 면담 확인서가 들어왔다. 서류를 가져온 사람은 방금 그를 만났다고 말했다.'}
]};
export const cast={
 lee:{name:'이세경',job:'제작실장',age:47,first:'리허설 때는 다른 제작진과 함께 있었어요. 한재욱 씨는 22시 24분에 직접 만났고, 그 자리에서 서명을 받았어요.',public:'오늘 상영과 제작진 재회를 총괄했다.',role:'범인. 무대 리허설에 있었다고 주장하며, 전날 서류를 오늘 면담 때 받은 것으로 속인다. 유죄 판정 전에는 자백하지 않는다.'},
 seo:{name:'서문호',job:'무대감독',age:44,first:'리허설 때는 무대에서 출연자들과 있었어요. 한재욱 씨를 찾으러 나간 건 끝난 뒤였고요.',public:'무대 동선과 출연 신호를 관리한다.',role:'22:04–22:10 실제 무대 동선 리허설. 명단에 이세경이 있지만 현장에서 직접 보지 않음. 22:12 안내원과 함께 발견.'},
 park:{name:'박준영',job:'영사기사',age:36,first:'리허설 중에는 기사 한 명과 영사실에 있었어요. 화면 테스트가 끝난 시각은 영사실에 남아 있습니다.',public:'상영 화면과 영사 장비를 담당한다.',role:'22:00–22:06 영사 점검을 리허설이라 부름. 이후 상영 준비로 영사실에 남음. 두 카메라 기준 시각 동기화 확인.'},
 yoon:{name:'윤다인',job:'객석 안내원',age:26,first:'리허설 중에는 안내팀과 객석에 있었어요. 한재욱 씨와는 따로 잠깐 이야기했습니다.',public:'객석과 대기실 안내를 맡았다.',role:'21:48–21:54 객석 안내 연습. 22:08 빈 대기실 확인 뒤 살아 있는 피해자 입실을 봄. 22:12 무대감독과 시신 발견.'},
 choi:{name:'최지은',job:'접수 담당',age:32,first:'리허설 중에는 접수대에 동료가 있었어요. 22시 24분에는 한재욱 씨 서명이 있는 서류를 받았습니다.',public:'참석자 접수와 면담 서류를 관리한다.',role:'22:24 이세경에게 서류를 받았지만 서명하거나 둘이 만나는 장면은 보지 못함. 전날 서명본 스캔과 대조 가능.'},
 kang:{name:'강태식',job:'촬영기사',age:51,first:'무대 쪽에서 리허설을 찍고 있었어요. 오늘 카메라에는 무대뿐 아니라 통로도 들어갑니다.',public:'상영회 기록 촬영을 담당했고 15년 전 현장에도 있었다.',role:'오늘 22:06–22:13 무대 통로 연속 촬영. 15년 전 사본을 별도 보관한 사실은 과거 보고서를 제시받은 뒤 밝힌다.'}
};
export const evidence={
  injury:{title:'한재욱 외표 관찰 기록',source:'casefile',needs:[],body:'오른쪽 귀 뒤 두피에 작은 열상이 한 곳 보인다. 출혈은 그 부위에 국한되어 있다. 물품은 특정하지 않았다.'},
  objects:{title:'대기실 현장 물품 목록',source:'casefile',needs:['rescue'],body:'A-01 금속 문진, A-02 금속 펜꽂이, A-03 휴대용 녹음기.'},
  trace:{title:'현장 물품 · 감식 대조표',source:'casefile',needs:['injury','objects'],body:'오른쪽 귀 뒤 상처 주변에서 확인한 미세 잔류물은 회색 합금 입자와 녹색 펠트 섬유다. A-01에서 두 가지, A-02에서 합금만, A-03에서는 둘 다 확인되지 않았다.'},
  cues:{title:'무대 진행 큐시트',source:'seo',needs:[],body:'특별 상영회 진행본 · 무대 동선 리허설 · 22:04–22:10'},
  projection:{title:'영사실 점검표',source:'park',needs:[],body:'22:00–22:06 화면 테스트. 영사실과 대기실 복도 기록의 시각은 같은 기준에 맞춰져 있다.'},
  seating:{title:'객석 안내 근무표',source:'yoon',needs:[],body:'21:48–21:54 객석 안내 연습. 대기실 근무조는 22:07 배치.'},
  alive:{title:'안내원 재심문 기록',source:'yoon',needs:['seating','cues'],body:'22:08 빈 대기실을 확인했다. 살아 있는 한재욱과 복도에서 대화한 뒤 그가 혼자 들어가는 것을 봤다.'},
  rescue:{title:'22:12 현장 신고 및 감식 기록',source:'seo',needs:[],body:'22:12 서문호와 윤다인이 대기실에서 시신을 발견했다. 감식상 타인에 의한 사망. 제작진 전체 공지는 22:30.'},
  received:{title:'22:24 면담 확인서 접수 로그',source:'choi',needs:[],body:'22:24 이세경이 한재욱 서명이 적힌 확인서를 직접 제출. 접수 담당은 피해자를 보거나 실제 면담을 확인하지 못했다.'},
  priorForm:{title:'전날 확인서 스캔본',source:'choi',needs:['received','rescue'],body:'전날 17:40에 저장한 서명본. 일련번호와 서명 옆 잉크 얼룩까지 22:24 접수된 종이와 일치한다.'},
  front:{title:'대기실 정문 연속 영상',source:'camera',needs:['alive','projection'],body:'22:08 한재욱 입실. 22:09 이세경 입실, 22:11 이세경 퇴실. 22:12 발견자 두 명 입실. 이 구간 정문에는 다른 출입자가 없다.'},
  wing:{title:'무대 쪽 출입구 연속 원본',source:'kang',needs:['front','cues'],body:'같은 시간대에 무대 쪽 출입구를 촬영한 편집 전 원본. 22:08 직전 문을 확인한 뒤부터 22:12까지 이 문을 드나든 사람은 없다.'},
  oldReport:{title:'15년 전 제작사 제출 보고서',source:'seo',needs:['priorForm'],body:'제작 책임자 이세경이 반장 신원표를 바꾼 최종본을 제출했다. 문서에는 사고를 낸 팀의 현장 책임자로 강성호가 기록돼 있다.'},
  oldRoster:{title:'15년 전 촬영 현장 원본 기록',source:'kang',needs:['oldReport','wing'],body:'강성호는 사고가 난 날 촬영장에 배치되지 않았다. 한재욱이 보낸 메모는 상영 후 최초 서류를 공개하겠다는 내용이다.'}
};
export const stageCueSheet={
 document:'STG-QS-02',revision:'REV. 02',edition:'사전 배포용',
 title:'특별 상영회',subtitle:'무대 진행 큐시트',
 venue:'극장 본무대',window:'22:04–22:10',owner:'무대감독 서문호',
 rows:[
  ['ST-01','22:04','리허설 시작','출연진 무대 대기 위치 확인','무대감독 · 출연진'],
  ['ST-02','22:04–22:10','무대 동선 리허설','입장 → 지정 위치 → 퇴장 동선 점검','무대감독 · 출연진'],
  ['ST-03','22:10','리허설 종료','무대 정리 및 다음 순서 대기','무대팀']
 ],
 assignments:[['무대감독','서문호','큐 콜 · 출연진 동선 진행'],['제작실장','이세경','제작 진행 확인']]
};
export const sceneObjects=[
 {id:'a01',code:'A-01',name:'금속 문진',location:'대기실 서류 선반'},
 {id:'a02',code:'A-02',name:'금속 펜꽂이',location:'대기실 책상'},
 {id:'a03',code:'A-03',name:'휴대용 녹음기',location:'대기실 테이블'}
];
export const optionalForensics=['injury','objects','trace'];
export const objective=['alive','rescue','received','priorForm','front','wing'];
export const motive=['oldReport','oldRoster'];
export const culprit='lee';
export function leadsFor(source,found){
 const seen=new Set(found);
 return Object.entries(evidence).filter(([id,entry])=>entry.source===source&&!seen.has(id)&&entry.needs.every(k=>seen.has(k))).map(([id])=>id);
}
export function reportStatus(id,found,force=false){
 const seen=new Set(found),missing=objective.filter(k=>!seen.has(k));
 if(!Object.hasOwn(cast,id))return {state:'invalid'};
 if(missing.length&&!force)return {state:'incomplete',missing};
 if(id!==culprit)return {state:'false-arrest'};
 if(missing.length)return {state:'incomplete',missing};
 return {state:'evaluate-reason',completeMotive:motive.every(k=>seen.has(k))};
}
