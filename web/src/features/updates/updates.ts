import catalogReleases from '../../generated/releases.json'
// Update history shown on the home page and on #/updates.
// - Game updates: title additions come from the reviewed catalog's release history (scripts/sync-catalog.mjs → generated/releases.json);
//   BGM additions are written here when a device sync finds new songs.
// - Site updates: written by hand, newest first.

export type NoteSection={heading:string;items:string[]}
export type GameUpdate={version:string;date:string;subtitle?:string;sections:NoteSection[];titles:{name:string;number:number;condition:string}[];changedTitles:number;imagesUpdated:number;removedTitles:number;bgm:{id:string;note?:string}[];bgmNote?:string}
export type SiteUpdate={date:string;title:string;items:string[]}

// Official update notes, summarized by hand (keyed by game version). subtitle = one-line summary shown under the version.
// date = 공식 업데이트 날짜 (없으면 칭호 데이터를 받은 날)
const gameNotes:Record<string,{subtitle:string;date?:string;sections:NoteSection[]}>={
 '14.502':{subtitle:'구겔호프맛 쿠키 등장, 여름나라의 크리스마스!',date:'2026-11-27',sections:[
  {heading:'새 쿠키·펫',items:[
   '구겔호프맛 쿠키: 스노우보드를 타고 지붕 위를 달리며, 공중 묘기로 집집마다 선물을 배달',
   '산타보따리 펫: 선물 상자를 여러 쿠키에게 배달',
  ]},
  {heading:'새 보물',items:['광휘의 곰젤리 인장 (레전더리): 하늘에서 빛의 곰젤리를 내려 주고, 모으면 빛무리를 펼쳐 영롱한 빛의 왕곰젤리 획득']},
  {heading:'타이틀 이벤트',items:[
   '여름나라의 크리스마스! 1부 (11/27 10:00 ~ 12/14 08:00)',
   '여름나라의 크리스마스! 2부 (12/14 09:00 ~ 12/30 08:00, 12/14 08:00~09:00 정산으로 플레이 중단)',
   '매일 정오 선물 배달 미션으로 크리스마스 깜짝 상자 획득',
  ]},
  {heading:'이벤트',items:[
   '크리스마스 깜짝 상자 (~12/30 08:00): 타이틀 이벤트·스토리런 새 챕터·도넛볼 요정의 도전에서 획득, 모으면 새 레전더리 보물 무료',
   '2026 쿠키대상 (~12/31 23:59): 레전더리 부문 → 일반 부문 순서로 투표, 부문별 1위 쿠키는 새 스킨 출시',
   '스토리런 외전 ‘크리스마스’ 새 챕터 ‘스노우벨 산타학교 연말시험’ (기념 이벤트 ~12/30 08:00)',
   '팀파이트 쟁탈전 새 시즌 (12/04 09:00 ~ 01/06 08:00 예정): 판마다 랜덤 이벤트가 붙는 특별 규칙',
  ]},
  {heading:'픽업 (~1/14 08:00)',items:[
   '샌드벨 대표 서퍼 구겔호프맛 쿠키 (슈퍼에픽 스킨)',
   '현역 산타 버터베어맛 쿠키 (에픽 스킨)',
   '소문의 구겔호프 젤리 세트 (에픽 젤리 스킨)',
   '보송보송 산타 세트 (에픽 마이쿠키 아이싱)',
  ]},
  {heading:'트로피 경기 맵 교체',items:[
   '크리스탈푸딩 동굴 → 예티의 아이스크림 협곡',
   '이상한 꽈배기나무 숲 → 약과마을 사또 오신 날',
   '붉은 용의 위대한 비상 → 스노우벨 산타마을',
   '교체된 맵의 ‘닥터 와사비 쿠키의 조합 추천’은 11/30 09:00 재개 예정',
  ]},
  {heading:'밸런스·수정',items:[
   '버터베어맛 쿠키: 오류 여러 건 수정, 털실 젤리·곰인형 완성·캡슐 장난감 젤리 점수 증가 (곰인형 완성 15레벨 1,100만 → 2,000만점)',
   '고블린맛 쿠키: 방망이 내려찍기 최대 3회 충전·파괴 범위 증가·0.3초 자력, 체력 19 감소, 쿨타임 7.8초 증가, 물건 훔치기·내려찍기 점수 증가',
   '점프맛 쿠키: 마법사탕 능력이 끝나면 2초 동안 7단 점프 (바닥을 밟아야 다시 사용), 자력이 슈퍼 자력으로',
   '마이쿠키 [초강력 전자석]: 강화 자력 범위 100px 감소, 젤리 추가점수 108,000 → 54,000점',
   '펫 산타양말·우걱우걱 상자: 젤리 위치 랜덤 시드 고정, 점수 증가 (우걱우걱 상자는 장애물 파괴점수 삭제)',
   '보물 골드베리방울, 조합보너스 버터베어맛&산타양말·고블린맛&우걱우걱 상자 점수 증가',
   '쿠키의 도전: 버터베어맛·고블린맛 생명물약 배치와 등급 점수 조정',
  ]},
  {heading:'레이드런',items:[
   '일부 소환석 기능 추가·변경, 등장 확률 조정',
   '방해 옵션 정리: 게임 속도 증가·암전·젤리 투명화·화면 가림 등 삭제, 기본 속도 증가·시작 시 보호막 등 새 옵션 추가',
  ]},
  {heading:'기타',items:[
   '젬 교환소: 광휘의 곰젤리 인장 추가, 잔혹한 어둠의 손아귀 가격 인하',
   '‘#젤리감싸기’ 태그 추가, 감싸진 젤리 문구 통일 (마지막에 감싼 모습으로 표시, 점수는 그대로 중첩)',
   '스토리런 1장 스테이지 3·4·6 난이도 완화, 8·9장 코인가득 마법상자 보상 상향',
   '어둠마녀 쿠키 이어달리기 시 종료 문제 수정 (이번 길드전 시즌 종료까지 사용 제한)',
  ]},
 ]},
 '14.412':{subtitle:'슬라이드맛 쿠키 등장, 모든 용감한 우리들에게! 2부',sections:[
  {heading:'새 쿠키·펫',items:[
   '슬라이드맛 쿠키: 항상 슬라이드 자세로 달리고, 슬라이드를 꾹 누르면 장애물을 부숨',
   '멈추지 마요 펫: 마요네즈 별젤리 생성',
  ]},
  {heading:'타이틀 이벤트',items:['모든 용감한 우리들에게! 2부 (11/13 09:00 ~ 11/27 08:00)']},
  {heading:'픽업',items:[
   '네온 키튼 보컬 슬라이드맛 쿠키 (슈퍼에픽 스킨, ~12/30)',
   '끝없이 슬라이드! 젤리 세트 (에픽, ~12/30)',
  ]},
  {heading:'밸런스·수정',items:['최신형 파프북: 데이터 숫자 젤리 점수 증가']},
  {heading:'예정·알려진 문제',items:[
   '11/27 마이쿠키 [초강력 전자석] 하향 예정',
   '어둠마녀 쿠키 이어달리기 시 종료 문제 (임시로 길드전 사용 제한)',
  ]},
  {heading:'기타',items:['젬 교환소: 스위트 아카이브 코드 센터 맵 메이커 테마 추가']},
 ]},
}

// New songs found by device sync (analysis/device-sync), keyed by game version.
const gameBgm:Record<string,{songs:{id:string;note?:string}[];note:string}>={
 '14.412':{note:'10월 말에 받은 음악 데이터와 비교해 새로 확인된 곡입니다.',songs:[
  {id:'bgm_cutscene_land02_mysterious'},
  {id:'bgm_sweet_archive_square_1113',note:'bgm_trial_bravelord와 같은 음악 (BGM 라이브러리에서는 그 곡의 버전으로 들을 수 있어요)'},
 ]},
 '14.502':{note:'14.412(11/16)에 받은 음악 데이터와 비교해 새로 확인된 곡입니다.',songs:[
  {id:'bgm_trial_gugelhupf',note:'구겔호프맛 쿠키의 도전'},
  {id:'bgm_skill_gugelhupf',note:'구겔호프맛 쿠키 스킬'},
  {id:'bgm_trial_watermelon',note:'수박맛 쿠키의 도전 (스킬 음악으로도 쓰여요)'},
  {id:'bgm_lobbyskin_sandbell_central_square_daytime',note:'주크박스: 한낮의 샌드벨 중앙광장'},
  {id:'bgm_looby_christmas_in_summer'},
  {id:'bgm_map_limitedevent60003_tm001'},
  {id:'bgm_map_limitedevent60003_tm002'},
  {id:'bgm_map_limitedevent60003_tm003'},
  {id:'bgm_cutscene_limitedevent60003_tm002'},
  {id:'bgm_event_waterballoonfight_ingame'},
  {id:'bgm_event_waterballoonfight_outgame'},
 ]},
}

export const gameUpdates:GameUpdate[]=catalogReleases.releases.map(r=>({version:r.version,date:gameNotes[r.version]?.date??r.date,subtitle:gameNotes[r.version]?.subtitle,sections:gameNotes[r.version]?.sections||[],titles:r.added,changedTitles:r.changed,imagesUpdated:r.imagesUpdated??0,removedTitles:r.removed,bgm:gameBgm[r.version]?.songs||[],bgmNote:gameBgm[r.version]?.note}))
 // newest first (releases.json is oldest first); latestGame below takes [0]
 .sort((a,b)=>b.date.localeCompare(a.date)||b.version.localeCompare(a.version,undefined,{numeric:true}))

export const siteUpdates:SiteUpdate[]=[
 {date:'2026-11-28',title:'14.502 반영',items:[
  '14.502 버전 데이터로 칭호 도감을 갱신했어요. 새 칭호 11개가 추가됐어요.',
  'BGM 라이브러리에 새 곡 11곡을 추가했어요 (1,048곡).',
  '휴대폰에서 BGM 플레이어를 접을 수 있어요. 접으면 왼쪽 아래 음악 버튼으로 다시 열어요.',
 ]},
 {date:'2026-11-19',title:'정보 허브 다듬기',items:[
  '홈 화면에 업데이트 내역을 추가했어요.',
  '쿠폰 입력: 계정을 최대 30개까지 저장할 수 있고, 처음 쓰는 분을 위한 따라 하기 안내를 넣었어요.',
  'BGM 플레이어: 휴대폰에서 더 작게 보이도록 줄이고, 재생 방식 이름을 ‘BGM 모드 / 일반 모드’로 바꿨어요.',
  '음악 하루 제공량이 다 찼을 때 안내 문구가 나와요.',
  '새 아이콘으로 바꾸고, 개인정보처리방침과 이용약관을 추가했어요.',
 ]},
 {date:'2026-11-19',title:'오븐브레이크 정보 허브 공개',items:[
  '칭호 도감을 정보 허브로 옮겼어요. 기존 보유 기록은 그대로 이어져요.',
  'BGM 라이브러리: 게임 음악 1,037곡을 게임과 같은 소리·반복 구간으로 들을 수 있어요. 속도 버튼과 버전 선택도 있어요.',
  '쿠폰 입력: 계정 ID와 쿠폰을 모아 두고 공식 쿠폰 페이지에서 차례로 등록할 수 있어요.',
 ]},
 {date:'2026-11-16',title:'칭호 도감 14.412 반영',items:[
  '14.412 버전 데이터로 칭호 도감을 갱신했어요.',
  '버전별 추가 칭호 기록과 새 버전 표시, 도움말과 칭호 바로가기를 추가했어요.',
 ]},
 {date:'2026-11-15',title:'칭호 도감 데이터 갱신',items:['칭호 목록과 획득 조건을 최신 내용으로 고쳤어요.']},
 {date:'2026-11-09',title:'칭호 도감 공개',items:[
  '칭호 도감을 처음 공개했어요. 보유한 칭호를 표시하면 이 브라우저에 저장돼요.',
  '페이지당 표시 개수 선택, 최신순 정렬, 칭호 이미지의 특수 문자 표시 등을 다듬었어요.',
 ]},
]

export const latestGame=gameUpdates[0]
export const latestSite=siteUpdates[0]
