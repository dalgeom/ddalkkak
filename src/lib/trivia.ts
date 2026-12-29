import type { Problem } from './problems';

/** 상식 퀴즈 — 카테고리 19종 × 난이도 4등급(초등/중등/고등/어른). 팀 워크플로우 팩트체크 통과분. */
export const TRIVIA: Problem[] = [
	{
		id: 'tv-1',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '세계에서 국토 면적이 가장 넓은 나라는?' }],
		type: 'choice',
		choices: ['캐나다', '러시아', '중국', '미국'],
		answerIndex: 1,
		explain: '정답은 러시아! 국토 면적이 약 1,710만km²로 지구 육지의 8분의 1을 차지해요. 참고로 러시아는 본토만으로 11개의 시간대를 쓸 만큼 동서로 넓어요.'
	},
	{
		id: 'tv-2',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '대한민국과 육상 국경을 맞대고 있는 유일한 나라는?' }],
		type: 'choice',
		choices: ['중국', '일본', '북한', '러시아'],
		answerIndex: 2,
		explain: '정답은 북한! 남한은 삼면이 바다인 반도라 육지로 이어진 국경은 휴전선을 사이에 둔 북한뿐이에요. 중국·러시아와는 북한 너머로만 이어져 있고, 일본과는 바다 건너 마주보고 있죠.'
	},
	{
		id: 'tv-3',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '피라미드와 나일강으로 유명한 이집트의 수도는?' }],
		type: 'choice',
		choices: ['카이로', '알렉산드리아', '두바이', '카사블랑카'],
		answerIndex: 0,
		explain: '정답은 카이로! 아프리카에서 인구가 가장 많은 도시 중 하나예요. 유명한 기자(Giza) 대피라미드는 카이로 시내가 아니라 근교에 있다는 사실, 알고 계셨나요?'
	},
	{
		id: 'tv-4',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '국토 면적이 0.44km²에 불과한, 세계에서 가장 작은 나라는? (국가명으로 답하세요)' }],
		type: 'text',
		answers: ['바티칸시국', '바티칸 시국', '바티칸'],
		explain: '정답은 바티칸(시국)! 서울 여의도 면적(약 8.4km²)의 20분의 1도 안 되는 크기에, 인구는 800명 남짓이에요. 로마 시내 한복판에 있는 독립국이죠.'
	},
	{
		id: 'tv-5',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '캐나다 국기 한가운데 그려진 잎은?' }],
		type: 'choice',
		choices: ['은행잎', '떡갈나무잎', '단풍잎', '소나무잎'],
		answerIndex: 2,
		explain: '정답은 단풍잎! 캐나다 국기의 빨간 단풍잎은 11개의 꼭짓점을 가진 사탕단풍나무(Sugar Maple)를 형상화해 도안화한 거예요. 캐나다가 세계 최대 메이플 시럽 생산국인 것과도 관련 있죠.'
	},
	{
		id: 'tv-6',
		trivia: true,
		category: '지리',
		grade: '고등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '오페라 하우스로 유명한 호주 최대 도시 시드니는 사실 수도가 아니에요. 호주의 실제 수도는?' }],
		type: 'choice',
		choices: ['멜버른', '캔버라', '시드니', '퍼스'],
		answerIndex: 1,
		explain: '정답은 캔버라! 시드니와 멜버른이 서로 수도 자리를 놓고 다투자, 두 도시 사이에 계획도시 캔버라를 새로 세워 수도로 정했어요. 실제로는 시드니라고 답하는 사람이 정말 많은 함정 문제예요.'
	},
	{
		id: 'tv-7',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '삼바 축제와 리우데자네이루로 유명한 브라질, 실제 수도는?' }],
		type: 'choice',
		choices: ['리우데자네이루', '상파울루', '브라질리아', '부에노스아이레스'],
		answerIndex: 2,
		explain: '정답은 브라질리아! 브라질은 1960년 해안 도시 리우데자네이루에서 내륙 오지였던 브라질리아로 수도를 옮겼어요. 도시 전체가 비행기 모양으로 설계된 계획도시예요.'
	},
	{
		id: 'tv-8',
		trivia: true,
		category: '지리',
		grade: '고등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '중앙아시아 국가 카자흐스탄의 수도는?' }],
		type: 'choice',
		choices: ['비슈케크', '타슈켄트', '알마티', '아스타나'],
		answerIndex: 3,
		explain: '정답은 아스타나! 카자흐스탄은 1997년 수도를 옛 수도 알마티에서 아스타나로 옮겼어요. 한때 \'누르술탄\'으로 이름이 바뀌었다가 2022년에 다시 아스타나로 돌아왔어요.'
	},
	{
		id: 'tv-9',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '스위스에서 가장 크고 유명한 도시는 취리히지만, 실제 수도는 따로 있어요. 스위스의 수도는?' }],
		type: 'choice',
		choices: ['취리히', '제네바', '베른', '로잔'],
		answerIndex: 2,
		explain: '정답은 베른! 스위스는 관광·금융 중심지인 취리히가 가장 유명하지만, 정치·행정의 중심 역할을 하는 곳은 베른이에요.'
	},
	{
		id: 'tv-10',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '고대 이집트 문명을 탄생시킨, 아프리카 대륙에서 가장 긴 강의 이름은?' }],
		type: 'text',
		answers: ['나일강', '나일 강', 'Nile'],
		explain: '정답은 나일강! 길이 약 6,650km로 아프리카에서 가장 길고, 세계에서 가장 긴 강 후보로도 꼽혀요(아마존강과 종종 순위를 다투죠). 고대 이집트 문명은 이 나일강의 정기적인 범람 덕분에 꽃필 수 있었어요.'
	},
	{
		id: 'tv-11',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '이순신 장군이 활약한 전쟁은?' }],
		type: 'choice',
		choices: ['임진왜란', '병자호란', '신미양요', '청일전쟁'],
		answerIndex: 0,
		explain: '이순신 장군은 임진왜란(1592~1598) 때 한산도대첩 등 여러 해전에서 일본 수군을 크게 무찔렀어요. 임진왜란 동안 직접 지휘한 해전에서 단 한 번도 패배하지 않은 것으로 유명해요.'
	},
	{
		id: 'tv-12',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '훈민정음을 창제한 조선의 왕은?' }],
		type: 'choice',
		choices: ['세종대왕', '태종', '정조', '영조'],
		answerIndex: 0,
		explain: '세종대왕은 백성이 쉽게 글을 배우고 쓸 수 있도록 1443년 훈민정음을 창제했어요. 세종대왕의 초상은 지금 만 원권 지폐에 그려져 있어요.'
	},
	{
		id: 'tv-13',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '고려를 세운 인물은?' }],
		type: 'text',
		answers: ['왕건', '고려 태조', '태조 왕건'],
		explain: '왕건은 918년 후고구려의 궁예를 몰아내고 고려를 세웠어요. \'고려\'라는 국호는 오늘날 영어 국가명 \'코리아(Korea)\'의 어원이 됐어요.'
	},
	{
		id: 'tv-14',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '조선을 세운 인물은?' }],
		type: 'choice',
		choices: ['이성계', '왕건', '정도전', '이방원'],
		answerIndex: 0,
		explain: '이성계는 위화도 회군으로 권력을 잡은 뒤 1392년 조선을 건국하고 태조가 됐어요. 조선 건국의 밑그림을 그린 정도전은 그를 도운 개국공신이었어요.'
	},
	{
		id: 'tv-15',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '1909년 하얼빈 역에서 이토 히로부미를 저격한 독립운동가는?' }],
		type: 'text',
		answers: ['안중근', '안중근 의사'],
		explain: '안중근 의사는 1909년 하얼빈 역에서 을사늑약을 주도한 이토 히로부미를 사살했어요. 뤼순 감옥에 수감된 뒤에도 \'동양평화론\'을 저술하며 의연한 태도를 지킨 것으로 유명해요.'
	},
	{
		id: 'tv-16',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '3·1 운동 당시 아우내(병천) 장터에서 만세운동을 이끈 인물은?' }],
		type: 'choice',
		choices: ['유관순', '윤봉길', '안창호', '김구'],
		answerIndex: 0,
		explain: '유관순은 1919년 아우내 장터 만세운동을 주도하다 체포되어 옥중에서 순국했어요. 서울 이화학당에 다니던 중 고향인 천안으로 내려가 만세운동을 준비했어요.'
	},
	{
		id: 'tv-17',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '다음 중 \'임진왜란 3대첩\'에 속하지 않는 전투는?' }],
		type: 'choice',
		choices: ['한산도대첩', '진주대첩', '행주대첩', '명량대첩'],
		answerIndex: 3,
		explain: '임진왜란 3대첩은 이순신의 한산도대첩, 김시민의 진주대첩, 권율의 행주대첩을 가리켜요. 명량대첩도 이순신이 거둔 유명한 승리지만 정유재란 시기(1597년)의 전투라서 3대첩에는 들어가지 않아요.'
	},
	{
		id: 'tv-18',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '훈민정음이 정식으로 반포된 해는?' }],
		type: 'choice',
		choices: ['1446년', '1443년', '1392년', '1592년'],
		answerIndex: 0,
		explain: '세종대왕은 1443년 훈민정음을 창제한 뒤 3년간의 보완을 거쳐 1446년 정식으로 반포했어요. 한글날(10월 9일)이 창제일이 아닌 반포일을 기준으로 정해진 이유예요.'
	},
	{
		id: 'tv-19',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '6·25 전쟁(한국전쟁)이 발발한 해는?' }],
		type: 'choice',
		choices: ['1950년', '1945년', '1953년', '1919년'],
		answerIndex: 0,
		explain: '6·25 전쟁은 1950년 6월 25일 북한의 남침으로 시작돼 1953년 정전협정으로 멈췄어요. 정전협정은 \'종전\'이 아닌 \'휴전\'이라 남북은 법적으로 여전히 전쟁이 끝나지 않은 상태예요.'
	},
	{
		id: 'tv-20',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '고려가 몽골의 침입을 물리치기를 기원하며 만든 것은?' }],
		type: 'choice',
		choices: ['팔만대장경', '직지심체요절', '훈민정음', '조선왕조실록'],
		answerIndex: 0,
		explain: '고려는 몽골의 침입이 계속되자 부처의 힘으로 국난을 극복하길 바라며 팔만대장경을 조판했어요. 8만 장이 넘는 목판에 오탈자가 거의 없을 만큼 정교해 유네스코 세계기록유산으로 등재됐어요.'
	},
	{
		id: 'tv-21',
		trivia: true,
		category: '세계사',
		grade: '초등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '중국의 \'만리장성\'을 처음 쌓도록 명령한 인물은?' }],
		type: 'choice',
		choices: ['진시황', '한 무제', '당 태종', '강희제'],
		answerIndex: 0,
		explain: '만리장성은 여러 왕조에 걸쳐 증축됐지만, 흩어져 있던 각국의 성벽을 처음 하나로 연결해 쌓도록 명령한 사람은 진나라의 진시황이에요. 다만 오늘날 관광객이 보는 벽돌 성벽은 대부분 훨씬 후대인 명나라 때 새로 쌓은 거예요.'
	},
	{
		id: 'tv-22',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '이집트 기자(Giza)의 대피라미드는 어느 파라오의 무덤으로 지어졌나?' }],
		type: 'choice',
		choices: ['쿠푸(쿠푸왕)', '투탕카멘', '람세스 2세', '클레오파트라'],
		answerIndex: 0,
		explain: '기자의 대피라미드는 4왕조 파라오 쿠푸의 무덤으로, 세계 7대 불가사의 중 유일하게 남아 있어요. 참고로 클레오파트라는 대피라미드가 지어지고 약 2500년이나 지난 후의 인물이라 시대가 전혀 맞지 않아요.'
	},
	{
		id: 'tv-23',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '제1차 세계대전이 끝난(휴전한) 해는? (숫자 4자리로 답하세요)' }],
		type: 'text',
		answers: ['1918', '1918년'],
		explain: '1918년 11월 11일 오전 11시, 연합국과 독일이 휴전협정에 서명했어요. 이 시각은 오늘날에도 영미권에서 \'현충 기념일(Armistice Day)\'로 기려져요.'
	},
	{
		id: 'tv-24',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '바스티유 감옥 습격으로 시작된 프랑스 혁명이 일어난 해는?' }],
		type: 'choice',
		choices: ['1789년', '1776년', '1804년', '1848년'],
		answerIndex: 0,
		explain: '1789년 시작된 프랑스 혁명은 절대왕정을 무너뜨렸어요. 1776년은 미국 독립선언, 1804년은 나폴레옹의 황제 즉위 연도라 헷갈리기 쉬워요.'
	},
	{
		id: 'tv-25',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '콜럼버스가 아메리카(신대륙)에 처음 도착한 해는? (숫자 4자리로 답하세요)' }],
		type: 'text',
		answers: ['1492', '1492년'],
		explain: '1492년 콜럼버스는 인도로 가는 새 항로를 찾다가 카리브해의 섬에 도착했어요. 그는 죽을 때까지 그곳을 진짜 인도라고 믿었다고 전해져요.'
	},
	{
		id: 'tv-26',
		trivia: true,
		category: '세계사',
		grade: '어른',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '로마 제국의 초대 황제는 누구일까요?' }],
		type: 'choice',
		choices: ['아우구스투스', '율리우스 카이사르', '네로', '콘스탄티누스'],
		answerIndex: 0,
		explain: '많이들 카이사르를 로마 첫 황제로 착각하지만, 카이사르는 \'종신 독재관\'이었을 뿐 황제 칭호를 받은 적은 없어요. 그의 양자 옥타비아누스가 원로원으로부터 \'아우구스투스\' 칭호를 받아 로마 최초의 황제가 됐어요.'
	},
	{
		id: 'tv-27',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '\'두 강 사이의 땅\'이라는 뜻의 이름을 가진 메소포타미아 문명이 발생한 두 강은?' }],
		type: 'choice',
		choices: ['티그리스강과 유프라테스강', '나일강과 요르단강', '갠지스강과 인더스강', '황허강과 양쯔강'],
		answerIndex: 0,
		explain: '메소포타미아는 그리스어로 \'강 사이의 땅\'이라는 뜻이에요. 이 지역에서 인류 최초의 문자로 알려진 쐐기문자(설형문자)가 탄생했어요.'
	},
	{
		id: 'tv-28',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '동서 냉전의 상징이었던 베를린 장벽이 무너진 해는?' }],
		type: 'choice',
		choices: ['1989년', '1991년', '1961년', '1945년'],
		answerIndex: 0,
		explain: '베를린 장벽은 1989년에 무너졌고, 이듬해인 1990년 동서독은 통일됐어요. 참고로 1961년은 장벽이 세워진 해라 오답으로 헷갈리기 쉬워요.'
	},
	{
		id: 'tv-29',
		trivia: true,
		category: '세계사',
		grade: '초등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1863년, 남북전쟁 중 노예해방선언을 발표한 미국 대통령은?' }],
		type: 'choice',
		choices: ['에이브러햄 링컨', '조지 워싱턴', '토머스 제퍼슨', '시어도어 루스벨트'],
		answerIndex: 0,
		explain: '링컨은 1863년 노예해방선언을 발표했어요. 다만 미국에서 노예제가 법적으로 완전히 폐지된 것은 이 선언이 아니라 이후 제정된 수정헌법 13조를 통해서였어요.'
	},
	{
		id: 'tv-30',
		trivia: true,
		category: '세계사',
		grade: '초등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '제우스 신에게 바치는 제전으로 시작된 고대 올림픽이 처음 열린 나라(문명)는?' }],
		type: 'choice',
		choices: ['고대 그리스', '고대 로마', '고대 이집트', '고대 페르시아'],
		answerIndex: 0,
		explain: '고대 올림픽은 기원전 776년 그리스 올림피아에서 처음 열렸어요. 근대 올림픽은 그로부터 약 2670년이 지난 1896년에 부활했어요.'
	},
	{
		id: 'tv-31',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '물의 화학식은?' }],
		type: 'choice',
		choices: ['H2O', 'CO2', 'NaCl', 'O2'],
		answerIndex: 0,
		explain: '물은 수소 원자 2개와 산소 원자 1개로 이루어져 H2O라고 불러요. 참고로 우리 몸의 약 60~70%도 물로 채워져 있어요.'
	},
	{
		id: 'tv-32',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '인체에서 가장 큰 장기는 무엇일까요?' }],
		type: 'choice',
		choices: ['피부', '간', '폐', '대장'],
		answerIndex: 0,
		explain: '피부는 성인 기준 넓이 약 2㎡, 체중의 15% 안팎을 차지하는 인체 최대의 장기예요. 간은 몸속 장기 중 가장 크지만 표면적까지 포함하면 피부를 못 따라가요.'
	},
	{
		id: 'tv-33',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '태양계에서 가장 큰 행성은?' }],
		type: 'choice',
		choices: ['목성', '토성', '천왕성', '지구'],
		answerIndex: 0,
		explain: '목성은 부피가 지구의 약 1300배에 달하는 태양계 최대의 행성이에요. 목성 표면의 대적점(붉은 소용돌이)은 지구보다도 큰 거대한 폭풍이에요.'
	},
	{
		id: 'tv-34',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '식물이 광합성을 할 때 대기 중으로 내보내는 기체는?' }],
		type: 'choice',
		choices: ['산소', '이산화탄소', '질소', '수소'],
		answerIndex: 0,
		explain: '식물은 이산화탄소와 물로 포도당을 만들고 그 부산물로 산소를 내보내요. 우리가 숨 쉬는 산소의 상당 부분이 사실 식물 덕분이에요.'
	},
	{
		id: 'tv-35',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '소리가 전달되지 않는 공간의 상태를 무엇이라 할까요?' }],
		type: 'text',
		answers: ['진공', '진공상태', '진공 상태'],
		explain: '소리는 공기 같은 매질의 진동으로 전달되기 때문에 매질이 없는 진공에서는 전달되지 않아요. 그래서 우주 영화 속 요란한 폭발음은 사실 다 연출이에요.'
	},
	{
		id: 'tv-36',
		trivia: true,
		category: '과학',
		grade: '고등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '금(Gold)의 원소기호는?' }],
		type: 'text',
		answers: ['Au', 'AU', 'au'],
		explain: '금의 원소기호 Au는 \'빛나는 새벽\'을 뜻하는 라틴어 aurum에서 따왔어요. 참고로 은은 Ag, 철은 Fe예요.'
	},
	{
		id: 'tv-37',
		trivia: true,
		category: '과학',
		grade: '고등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '성인의 몸에는 뼈가 몇 개 있을까요?' }],
		type: 'choice',
		choices: ['206개', '186개', '226개', '246개'],
		answerIndex: 0,
		explain: '신생아 때는 약 270여 개의 뼈를 갖고 태어나지만, 성장하면서 일부 뼈가 서로 붙어 성인이 되면 206개로 줄어요.'
	},
	{
		id: 'tv-38',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '무지개는 흔히 몇 가지 색으로 이루어져 있다고 알려져 있을까요?' }],
		type: 'text',
		answers: ['7', '7가지', '일곱', '일곱가지', '7색', '칠'],
		explain: '빨주노초파남보 일곱 빛깔로 배웠지만, 실제 무지개 색은 연속적으로 이어져 있어 문화권마다 색을 구분하는 개수가 달라요.'
	},
	{
		id: 'tv-39',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '사과가 나무에서 땅으로 떨어지는 현상을 보고 뉴턴이 정립했다고 알려진 힘은?' }],
		type: 'choice',
		choices: ['중력(만유인력)', '전자기력', '마찰력', '부력'],
		answerIndex: 0,
		explain: '뉴턴은 질량을 가진 모든 물체 사이에 서로 끌어당기는 힘이 작용한다는 만유인력 법칙을 정립했어요. 사과 일화는 후대에 다소 각색되었다는 이야기도 전해져요.'
	},
	{
		id: 'tv-40',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '사람의 몸에서 가장 단단한 부분은 어디일까요?' }],
		type: 'choice',
		choices: ['치아(법랑질)', '대퇴골(허벅지 뼈)', '두개골', '손톱'],
		answerIndex: 0,
		explain: '치아 표면을 덮은 법랑질(에나멜)은 인체에서 가장 단단한 조직으로, 흔히 가장 단단하다고 생각하는 뼈보다도 단단해요. 다만 잘 부러지는 건 뼈보다 오히려 취약해요.'
	},
	{
		id: 'tv-41',
		trivia: true,
		category: '속담',
		grade: '초등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '"가는 말이 고와야 ___" 빈칸에 들어갈 말은?' }],
		type: 'text',
		answers: ['오는 말이 곱다', '오는말이 곱다', '오는 말이 곱다.'],
		explain: '정답은 \'오는 말이 곱다\'. 내가 곱게 말해야 상대도 곱게 답한다는 뜻으로, 영어에도 비슷한 표현 \'What goes around comes around\'가 있어요.'
	},
	{
		id: 'tv-42',
		trivia: true,
		category: '속담',
		grade: '초등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '"낮말은 새가 듣고 밤말은 ___이 듣는다" 빈칸에 들어갈 동물은?' }],
		type: 'text',
		answers: ['쥐'],
		explain: '정답은 \'쥐\'. 아무도 없는 것 같아도 말은 결국 새어 나간다는 뜻으로, 예로부터 입단속을 강조할 때 쓰인 속담이에요.'
	},
	{
		id: 'tv-43',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '"백지장도 맞들면 낫다"의 뜻으로 가장 적절한 것은?' }],
		type: 'choice',
		choices: ['쉬운 일도 함께 하면 더 수월하다', '종이는 얇을수록 값이 비싸다', '혼자 하는 일이 가장 정확하다', '위기일수록 침착함을 유지해야 한다'],
		answerIndex: 0,
		explain: '가볍고 쉬운 백지장 한 장도 혼자보다 둘이 마주 들면 더 낫듯이, 아무리 쉬운 일이라도 협력하면 더 수월해진다는 뜻이에요.'
	},
	{
		id: 'tv-44',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '"등잔 밑이 어둡다"의 뜻으로 가장 적절한 것은?' }],
		type: 'choice',
		choices: ['가까이 있는 것을 오히려 잘 알아채지 못한다', '어두운 곳에서는 등불이 꼭 필요하다', '남의 일에 함부로 참견해서는 안 된다', '준비 없이 시작하면 반드시 실패한다'],
		answerIndex: 0,
		explain: '옛 기름등잔은 심지 바로 아래쪽이 그림자에 가려 오히려 어두웠던 데서 유래했어요. 정작 가까운 곳의 일을 잘 모르는 상황을 가리켜요.'
	},
	{
		id: 'tv-45',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '"사공이 많으면 배가 산으로 간다"의 뜻으로 가장 적절한 것은?' }],
		type: 'choice',
		choices: ['이끄는 사람이 많으면 일이 엉뚱한 방향으로 흘러간다', '사람이 많이 탈수록 배가 빨리 나아간다', '산에서는 절대 배를 탈 수 없다', '뱃사공은 반드시 힘이 세야 한다'],
		answerIndex: 0,
		explain: '여러 사람이 저마다 주장만 내세우면 일이 산으로 가듯 엉뚱하게 흘러간다는 뜻이에요. 회의가 삼천포로 빠질 때 흔히 인용되는 속담이에요.'
	},
	{
		id: 'tv-46',
		trivia: true,
		category: '속담',
		grade: '초등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '"우물 안 ___" 빈칸에 들어갈 동물은? (견문이 좁은 사람을 가리키는 말)' }],
		type: 'text',
		answers: ['개구리'],
		explain: '정답은 \'개구리\'. 좁은 우물 속에서만 살아 넓은 세상을 모르는 개구리에 빗댄 말로, 한자성어 \'정저지와(井底之蛙)\'와 같은 뜻이에요.'
	},
	{
		id: 'tv-47',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '"호랑이도 제 말 하면 온다"는 어떤 상황에서 쓰는 말일까요?' }],
		type: 'choice',
		choices: ['누군가에 대해 이야기하는데 마침 그 사람이 나타날 때', '위험한 상황이 닥쳤으니 조심하라고 경고할 때', '힘센 사람 앞에서는 말을 가려야 한다고 할 때', '소문은 결국 사실이 된다는 것을 강조할 때'],
		answerIndex: 0,
		explain: '뒷담화를 하던 중 당사자가 등장하는 그 신기한 순간에 쓰는 말이에요. 영어권에도 똑같은 뜻의 \'Speak of the devil\'이 있어요.'
	},
	{
		id: 'tv-49',
		trivia: true,
		category: '속담',
		grade: '고등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '사자성어 "동병상련(同病相憐)"의 뜻으로 가장 적절한 것은?' }],
		type: 'choice',
		choices: ['같은 처지의 사람끼리 서로를 가엾게 여긴다', '같은 병은 같은 약으로만 고쳐야 한다', '아픔은 자랑해야 빨리 낫는다', '서로 다른 병에 걸린 사람들이 다툰다'],
		answerIndex: 0,
		explain: '같은 병(처지)을 겪는 사람끼리 서로 가장 잘 공감하고 가엾게 여긴다는 뜻이에요. 비슷한 아픔을 가진 사람에게 유독 마음이 쓰이는 이유를 설명해 주는 말이죠.'
	},
	{
		id: 'tv-50',
		trivia: true,
		category: '속담',
		grade: '어른',
		chip: '속담',
		blocks: [{ kind: 'text', html: '사자성어 "타산지석(他山之石)"의 뜻으로 가장 적절한 것은?' }],
		type: 'choice',
		choices: ['남의 하찮은 말과 행동도 나를 갈고닦는 데 도움이 될 수 있다', '남의 나쁜 본보기는 절대 따라 하지 말아야 한다', '산에 있는 돌은 모두 쓸모가 있다', '남의 일에는 함부로 참견하지 않는 게 좋다'],
		answerIndex: 0,
		explain: '직역하면 \'다른 산의 하찮은 돌\'이라는 뜻으로, 남의 부족한 언행조차 나를 발전시키는 밑거름이 될 수 있다는 말이에요. \'나쁜 본보기를 반면교사 삼는다\'는 반면교사(反面敎師)와 자주 혼동되지만 엄연히 다른 말이에요.'
	},
	{
		id: 'tv-51',
		trivia: true,
		category: '사자성어',
		grade: '초등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '직역하면 \'돌 하나로 새 두 마리를 잡는다\'는 뜻으로, 하나의 행동으로 두 가지 이득을 동시에 얻는다는 의미의 사자성어는?' }],
		type: 'choice',
		choices: ['다다익선', '일석이조', '유비무환', '일거양득'],
		answerIndex: 1,
		explain: '一石二鳥, 직역 그대로 \'돌 하나로 새 두 마리\'예요. 하나의 행동으로 두 가지 이득을 본다는 뜻으로, 우리말 속담 \'꿩 먹고 알 먹고\'와 통해요.'
	},
	{
		id: 'tv-52',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '변방 노인의 말이 도망갔다 좋은 말을 데려왔지만 아들이 그 말을 타다 다쳤는데, 오히려 그 덕에 전쟁에 끌려가지 않았다는 고사에서 유래한, \'인생의 길흉화복은 예측할 수 없다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['전화위복', '자업자득', '새옹지마', '고진감래'],
		answerIndex: 2,
		explain: '塞翁之馬. 변방(塞)에 살던 노인(翁)의 말(馬) 이야기에서 나왔어요. \'전화위복\'과 뜻이 비슷해 자주 헷갈리지만, 새옹지마는 \'예측 불가능함\' 자체에, 전화위복은 \'나쁜 일이 좋게 바뀜\'에 방점이 있어요.'
	},
	{
		id: 'tv-53',
		trivia: true,
		category: '사자성어',
		grade: '초등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '\'쓴 것이 다하면 단 것이 온다\'는 뜻으로, 고생 끝에 즐거움이 찾아온다는 것을 이르는 사자성어는?' }],
		type: 'choice',
		choices: ['권선징악', '고진감래', '자업자득', '새옹지마'],
		answerIndex: 1,
		explain: '苦盡甘來. 쓴 것(苦)이 다하면(盡) 단 것(甘)이 온다(來)는 뜻으로, \'고생 끝에 낙이 온다\'는 우리 속담과 정확히 같은 의미예요.'
	},
	{
		id: 'tv-54',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '초한전쟁 때 항우가 한나라 군에 포위당했을 때 사방에서 초나라 노래가 들려오자 절망했다는 고사에서 유래한, \'누구의 도움도 받을 수 없는 고립된 상황\'을 뜻하는 사자성어는?' }],
		type: 'choice',
		choices: ['진퇴양난', '오리무중', '사면초가', '자중지란'],
		answerIndex: 2,
		explain: '四面楚歌. 항우가 사방(四面)에서 들려오는 초나라(楚) 노래(歌)를 듣고 \'초나라가 이미 함락됐구나\' 절망한 데서 나왔어요. 비슷한 \'진퇴양난(오도 가도 못함)\'과 자주 헷갈리지만 사면초가는 \'고립\' 자체에 초점이 있어요.'
	},
	{
		id: 'tv-55',
		trivia: true,
		category: '사자성어',
		grade: '고등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '중국 진나라의 차윤은 반딧불이 빛으로, 손강은 겨울밤 눈빛(雪光)에 비춰 글을 읽었다는 고사에서 유래한, \'어려운 형편에도 꾸준히 노력해 이룬 성과\'를 뜻하는 사자성어는?' }],
		type: 'choice',
		choices: ['주경야독', '형설지공', '절차탁마', '자수성가'],
		answerIndex: 1,
		explain: '螢雪之功. 반딧불(螢)과 눈(雪)빛으로 이룬 공(功)이라는 뜻이에요. \'낮엔 밭 갈고 밤엔 공부한다\'는 주경야독과 헷갈리기 쉬운데, 형설지공은 특히 \'가난 속의 학업\'에 초점이 있어요.'
	},
	{
		id: 'tv-56',
		trivia: true,
		category: '사자성어',
		grade: '초등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '빈칸을 채워 사자성어를 완성하세요. \'실패를 거듭해도 포기하지 않고 다시 일어선다\'는 뜻의 \'칠전◯◯\'' }],
		type: 'text',
		answers: ['팔기', '칠전팔기'],
		explain: '七顚八起. 일곱 번(七) 넘어져도(顚) 여덟 번째(八)는 다시 일어난다(起)는 뜻으로, 스포츠 응원 문구로도 단골로 쓰여요.'
	},
	{
		id: 'tv-57',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '후한서에 등장하는 인물이 5리(약 2km)에 걸친 안개를 만들어 몸을 숨겼다는 이야기에서 유래한, \'일의 갈피를 전혀 잡을 수 없는 상태\'를 뜻하는 사자성어는? (정답을 그대로 입력)' }],
		type: 'text',
		answers: ['오리무중'],
		explain: '五里霧中. 5리(五里)에 걸친 안개(霧) 속(中)에 있다는 뜻이에요. 사건이 복잡하게 얽혀 실마리가 안 보일 때 뉴스에서도 자주 쓰는 표현이에요.'
	},
	{
		id: 'tv-58',
		trivia: true,
		category: '사자성어',
		grade: '고등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '원숭이 사육사가 아침에 도토리 3개, 저녁에 4개를 준다 하자 원숭이들이 화를 냈고, 아침 4개 저녁 3개로 바꾸자 좋아했다는 열자의 우화에서 유래한, \'전체는 같은데 눈앞의 차이에 속는 어리석음\'을 뜻하는 사자성어는?' }],
		type: 'choice',
		choices: ['오비이락', '임기응변', '조삼모사', '자가당착'],
		answerIndex: 2,
		explain: '朝三暮四. 아침(朝)에 셋(三), 저녁(暮)에 넷(四)이라는 뜻으로, 결과는 같은데 눈앞의 차이만 보고 판단이 흔들리는 어리석음이나 잔꾀로 남을 속이는 것을 함께 가리켜요.'
	},
	{
		id: 'tv-59',
		trivia: true,
		category: '사자성어',
		grade: '어른',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '배 위에서 칼을 강에 빠뜨린 사람이 칼이 빠진 지점을 뱃전에 표시해뒀다가, 나중에 그 표시 아래에서 칼을 찾으려 했다는 여씨춘추의 우화에서 유래한, \'상황이 바뀐 줄 모르고 융통성 없이 옛 방식만 고집하는 어리석음\'을 뜻하는 사자성어는?' }],
		type: 'choice',
		choices: ['수주대토', '온고지신', '청출어람', '각주구검'],
		answerIndex: 3,
		explain: '刻舟求劍. 배(舟)에 표시를 새기고(刻) 칼(劍)을 찾는다(求)는 뜻이에요. 요행만 바라며 노력 없이 기다리는 \'수주대토(그루터기를 지키며 토끼를 기다림)\'와 뜻이 비슷해 보이지만, 각주구검은 \'변화를 무시한 고집\'에, 수주대토는 \'노력 없이 요행을 바람\'에 초점이 있어요.'
	},
	{
		id: 'tv-60',
		trivia: true,
		category: '사자성어',
		grade: '고등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '순자의 \'학문은 그쳐서는 안 된다\'는 구절에서 나온 말로, 쪽에서 뽑아낸 푸른빛이 쪽빛보다 더 푸르다는 비유를 통해 \'제자가 스승보다 뛰어남\'을 나타내는 사자성어는?' }],
		type: 'choice',
		choices: ['형설지공', '후생가외', '타산지석', '청출어람'],
		answerIndex: 3,
		explain: '靑出於藍. 쪽(藍)에서 나온(出) 푸른빛(靑)이 쪽빛보다 더 푸르다는 뜻이에요. 논어에 나오는 \'후생가외(後生可畏, 후배는 두려워할 만하다)\'도 비슷한 맥락이라 헷갈리기 쉬운데, 청출어람은 \'이미 뛰어넘은 결과\'를, 후생가외는 \'뛰어넘을 가능성에 대한 경계\'를 말해요.'
	},
	{
		id: 'tv-61',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '우리나라 사람이라면 한 번쯤 들어봤을 시 「진달래꽃」, \'나 보기가 역겨워 가실 때에는...\'으로 시작하는 이 시를 쓴 시인은?' }],
		type: 'choice',
		choices: ['김소월', '윤동주', '한용운', '정지용'],
		answerIndex: 0,
		explain: '정답은 김소월. 1922년 발표된 「진달래꽃」은 이별의 정한을 노래한 한국 현대시의 대표작으로, 김소월의 본명은 김정식이에요.'
	},
	{
		id: 'tv-62',
		trivia: true,
		category: '문학',
		grade: '중등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '일제강점기에 「서시」와 「별 헤는 밤」을 쓰고, 광복을 몇 달 앞둔 채 일본 후쿠오카 감옥에서 젊은 나이로 세상을 떠난 시인은?' }],
		type: 'choice',
		choices: ['윤동주', '이육사', '김소월', '한용운'],
		answerIndex: 0,
		explain: '정답은 윤동주. 그의 시들은 생전에 책으로 나오지 못하고 사후에 유고 시집으로 묶여 출간됐어요. 참고로 이육사도 일제에 의해 옥사한 저항 시인이라 자주 헷갈려요.'
	},
	{
		id: 'tv-63',
		trivia: true,
		category: '문학',
		grade: '중등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '고전소설 「춘향전」. 사실 이 작품의 작가는 누구로 알려져 있을까요?' }],
		type: 'choice',
		choices: ['작자 미상', '허균', '김만중', '박지원'],
		answerIndex: 0,
		explain: '정답은 작자 미상. 「춘향전」은 판소리로 구전되다 소설로 정착된 작품이라 특정 개인 작가가 확인되지 않아요. 참고로 「구운몽」은 김만중의 작품으로 알려져 있어요.'
	},
	{
		id: 'tv-64',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '전 세계 어린이·어른 할 것 없이 열광했던 「해리포터」 시리즈를 쓴 작가는?' }],
		type: 'choice',
		choices: ['J.K. 롤링', '조지 오웰', '수잔 콜린스', '스테프니 메이어'],
		answerIndex: 0,
		explain: '정답은 J.K. 롤링. 처음엔 여러 출판사에서 거절당했지만 1997년 첫 권 출간 후 전 세계 5억 부 이상 팔린 초대형 베스트셀러가 됐어요.'
	},
	{
		id: 'tv-70',
		trivia: true,
		category: '문학',
		grade: '고등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '영화로도 만들어져 큰 화제를 모은 소설 「82년생 김지영」을 쓴 한국 작가는?' }],
		type: 'text',
		answers: ['조남주'],
		explain: '정답은 조남주. 2016년 출간된 이 소설은 한국 사회의 성차별 문제를 다뤄 사회적으로 큰 반향을 일으켰고, 2019년 정유미·공유 주연 영화로도 제작됐어요.'
	},
	{
		id: 'tv-71',
		trivia: true,
		category: '예술',
		grade: '초등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '모나리자를 그린 화가는?' }],
		type: 'choice',
		choices: ['레오나르도 다빈치', '미켈란젤로', '라파엘로', '빈센트 반 고흐'],
		answerIndex: 0,
		explain: '정답은 레오나르도 다빈치. 모나리자는 현재 프랑스 루브르 박물관에 소장돼 있으며, 도난·훼손 시도를 여러 번 겪어 지금은 방탄유리 뒤에 전시되고 있어요.'
	},
	{
		id: 'tv-72',
		trivia: true,
		category: '예술',
		grade: '초등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '\'별이 빛나는 밤\'을 그린 화가는?' }],
		type: 'choice',
		choices: ['빈센트 반 고흐', '클로드 모네', '폴 세잔', '에드바르 뭉크'],
		answerIndex: 0,
		explain: '정답은 반 고흐. 이 작품은 그가 정신병원에 입원해 있던 시기, 병실 창밖으로 본 밤하늘에 상상을 더해 그린 것으로 알려져 있어요.'
	},
	{
		id: 'tv-73',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '뭉크의 대표작으로, 다리 위에서 두 손으로 얼굴을 감싼 인물이 등장하는 이 그림의 제목은?' }],
		type: 'text',
		answers: ['절규', '더 스크림', '스크림', 'The Scream'],
		explain: '정답은 \'절규\'. 하늘이 핏빛으로 물든 배경이 인상적인 이 작품은 뭉크가 여러 버전으로 그렸고, 그중 하나는 2012년 뉴욕 소더비 경매에서 약 1,355억 원(1억 1,990만 달러)에 낙찰돼 당시 미술품 경매 사상 최고가를 기록했어요.'
	},
	{
		id: 'tv-74',
		trivia: true,
		category: '예술',
		grade: '고등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '\'진주 귀걸이를 한 소녀\'를 그린 화가는?' }],
		type: 'choice',
		choices: ['요하네스 페르메이르', '렘브란트', '프란시스코 고야', '레오나르도 다빈치'],
		answerIndex: 0,
		explain: '정답은 페르메이르. \'북유럽의 모나리자\'라는 별명으로 불리는 이 그림 속 소녀는 실존 인물이 아니라 화가가 상상으로 그린 얼굴이라는 설이 유력해요.'
	},
	{
		id: 'tv-75',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '바이올린 협주곡 \'사계\'를 작곡한 사람은?' }],
		type: 'choice',
		choices: ['안토니오 비발디', '요한 세바스티안 바흐', '볼프강 아마데우스 모차르트', '루트비히 판 베토벤'],
		answerIndex: 0,
		explain: '정답은 비발디. \'봄·여름·가을·겨울\' 네 개의 협주곡으로 구성돼 있으며, 각 곡마다 계절 풍경을 묘사한 소네트(시)가 함께 붙어 있어요.'
	},
	{
		id: 'tv-76',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '발레 \'백조의 호수\'를 작곡한 사람은?' }],
		type: 'choice',
		choices: ['표트르 차이코프스키', '요하네스 브람스', '프레데리크 쇼팽', '프란츠 슈베르트'],
		answerIndex: 0,
		explain: '정답은 차이코프스키. 초연 당시엔 혹평을 받아 실패한 공연으로 여겨졌지만, 이후 재안무를 거쳐 지금은 세계에서 가장 많이 공연되는 발레 작품 중 하나가 됐어요.'
	},
	{
		id: 'tv-77',
		trivia: true,
		category: '예술',
		grade: '고등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '청력을 거의 잃은 상태에서 작곡했다고 알려진, \'환희의 송가(합창)\'가 포함된 베토벤의 교향곡은?' }],
		type: 'choice',
		choices: ['교향곡 9번', '교향곡 5번(운명)', '교향곡 6번(전원)', '교향곡 3번(영웅)'],
		answerIndex: 0,
		explain: '정답은 교향곡 9번. 초연 당시 청중의 환호를 듣지 못하던 베토벤에게 단원이 몸을 돌려세워 박수치는 관객들의 모습을 보여줬다는 일화가 유명해요.'
	},
	{
		id: 'tv-78',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '\'씨름\', \'서당\' 등 서민들의 생활 모습을 담은 풍속화로 유명한 조선 후기 화가는?' }],
		type: 'text',
		answers: ['김홍도', '단원 김홍도', '단원'],
		explain: '정답은 김홍도. 호는 \'단원\'이며, 정조의 총애를 받은 궁중 화원 출신으로 서민들의 일상을 생생하고 유머러스하게 담아낸 것으로 유명해요.'
	},
	{
		id: 'tv-79',
		trivia: true,
		category: '예술',
		grade: '어른',
		chip: '예술',
		blocks: [{ kind: 'text', html: '가야의 가실왕 명으로 가야금을 만들었다고 전해지는 인물은?' }],
		type: 'choice',
		choices: ['우륵', '왕산악', '박연', '세종대왕'],
		answerIndex: 0,
		explain: '정답은 우륵. 참고로 거문고를 만든 사람은 왕산악, 조선시대 궁중 음악(아악) 체계를 정비한 사람은 박연으로, 세 사람 모두 한국 전통 음악사에서 자주 헷갈리는 이름들이에요.'
	},
	{
		id: 'tv-80',
		trivia: true,
		category: '예술',
		grade: '초등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '다음 중 미술에서 말하는 \'색의 삼원색\'에 속하지 않는 것은?' }],
		type: 'choice',
		choices: ['초록', '빨강', '파랑', '노랑'],
		answerIndex: 0,
		explain: '정답은 초록. 색의 삼원색인 빨강·파랑·노랑을 섞으면 초록을 포함한 대부분의 색을 만들어낼 수 있지만, 반대로 초록을 섞어서 빨강·파랑·노랑을 만들 수는 없어요.'
	},
	{
		id: 'tv-83',
		trivia: true,
		category: '위인',
		grade: '중등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '오랜 시간 켜지는 백열전구를 상용화해 \'발명왕\'이라 불리는 인물은?' }],
		type: 'choice',
		choices: ['토마스 에디슨', '니콜라 테슬라', '알렉산더 그레이엄 벨', '라이트 형제'],
		answerIndex: 0,
		explain: '에디슨은 1879년 오랫동안 안정적으로 켜지는 백열전구를 개발해 상용화에 성공했어요. 트리비아: 그가 세운 회사는 훗날 세계적인 기업 GE(제너럴일렉트릭)의 뿌리가 됐어요.'
	},
	{
		id: 'tv-84',
		trivia: true,
		category: '위인',
		grade: '초등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '\'상대성이론\'을 발표해 현대 물리학의 틀을 바꾼 과학자는?' }],
		type: 'choice',
		choices: ['알베르트 아인슈타인', '아이작 뉴턴', '갈릴레오 갈릴레이', '스티븐 호킹'],
		answerIndex: 0,
		explain: '아인슈타인은 1905년 특수상대성이론, 1915년 일반상대성이론을 발표했어요. 트리비아: 정작 1921년 그가 받은 노벨물리학상은 상대성이론이 아니라 \'광전효과\' 연구 업적으로 수여된 거예요.'
	},
	{
		id: 'tv-85',
		trivia: true,
		category: '위인',
		grade: '초등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '1492년 대서양을 건너 아메리카 대륙에 도착해 유럽인의 신항로 개척을 이끈 탐험가는?' }],
		type: 'choice',
		choices: ['크리스토퍼 콜럼버스', '페르디난드 마젤란', '바스코 다 가마', '로알 아문센'],
		answerIndex: 0,
		explain: '콜럼버스는 스페인 왕실의 후원을 받아 대서양을 건너 카리브해 섬에 도착했어요. 트리비아: 그는 죽을 때까지 자신이 도착한 곳을 \'인도\'라고 믿었고, 그 착각 때문에 지금도 카리브해 섬들은 \'서인도제도\'라 불려요.'
	},
	{
		id: 'tv-86',
		trivia: true,
		category: '위인',
		grade: '어른',
		chip: '위인',
		blocks: [{ kind: 'text', html: '지구가 아니라 태양이 중심이라는 \'지동설\'을 근대 천문학에서 최초로 체계적으로 주장한 인물은?' }],
		type: 'choice',
		choices: ['니콜라우스 코페르니쿠스', '갈릴레오 갈릴레이', '요하네스 케플러', '아이작 뉴턴'],
		answerIndex: 0,
		explain: '코페르니쿠스는 저서 <천구의 회전에 관하여>에서 태양 중심설을 처음 체계적으로 제시했어요. 갈릴레이는 훗날 망원경 관측으로 이를 뒷받침해 유명해졌을 뿐, 최초 주창자는 아니에요. 트리비아: 코페르니쿠스는 자신의 책이 인쇄되어 나온 바로 그해에 세상을 떠났다는 이야기가 전해져요.'
	},
	{
		id: 'tv-87',
		trivia: true,
		category: '위인',
		grade: '고등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '여성 가운데 처음으로 노벨상을 받았고, 물리학상과 화학상을 모두 받은 단 한 사람은?' }],
		type: 'choice',
		choices: ['마리 퀴리', '로절린드 프랭클린', '리제 마이트너', '도러시 호지킨'],
		answerIndex: 0,
		explain: '정답은 마리 퀴리! 1903년에 노벨물리학상, 1911년에 노벨화학상을 받았어요. 연구하던 방사성 물질이 묻어 퀴리의 노트에서는 지금도 방사선이 나와요. 그래서 프랑스 국립도서관이 납 상자에 넣어 보관해요.'
	},
	{
		id: 'tv-88',
		trivia: true,
		category: '위인',
		grade: '고등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '지방관이 지켜야 할 도리를 담은 <목민심서>를 지은 조선 후기의 대표적 실학자는?' }],
		type: 'text',
		answers: ['정약용', '다산 정약용', '다산'],
		explain: '정약용은 오랜 유배 생활 중 <목민심서>, <경세유표> 등을 저술한 조선 후기 실학의 대표 인물이에요. 트리비아: 그는 수원 화성을 지을 때 도르래 원리를 이용한 \'거중기\'를 고안해 공사 기간과 비용을 크게 줄였어요.'
	},
	{
		id: 'tv-90',
		trivia: true,
		category: '위인',
		grade: '중등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '1903년 동력 비행기 \'플라이어호\'로 인류 최초의 유인 동력비행에 성공한 것은?' }],
		type: 'choice',
		choices: ['라이트 형제', '찰스 린드버그', '몽골피에 형제', '페르디난트 폰 체펠린'],
		answerIndex: 0,
		explain: '윌버·오빌 라이트 형제는 1903년 미국 키티호크에서 최초의 동력비행에 성공했어요. 트리비아: 첫 비행 거리는 겨우 36m로, 오늘날 대형 여객기의 날개 길이보다도 짧았어요.'
	},
	{
		id: 'tv-91',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '하계·동계 올림픽은 각각 몇 년마다 개최될까요?' }],
		type: 'choice',
		choices: ['2년마다', '4년마다', '5년마다', '3년마다'],
		answerIndex: 1,
		explain: '정답은 4년마다예요. 다만 하계 올림픽과 동계 올림픽이 2년 간격으로 번갈아 열리기 때문에, 실제로는 2년마다 \'올림픽\'이라는 이름의 대회 소식을 접하게 돼요.'
	},
	{
		id: 'tv-92',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '비상구 표시등에 그려진 사람은 어느 쪽을 향해 달리고 있을까요?' }],
		type: 'choice',
		choices: ['왼쪽', '오른쪽', '정면', '나라마다 다르다'],
		answerIndex: 0,
		explain:
			'정답은 왼쪽! 국제 표준(ISO 7010)의 비상구 픽토그램은 왼쪽으로 달리는 모습이 기본이에요. 다만 실제 설치할 때는 <b>출구가 있는 방향</b>으로 화살표와 그림을 맞추기 때문에, 오른쪽을 향한 표시등도 함께 써요. 급할 때 그림이 가리키는 쪽으로 뛰라는 뜻이죠.'
	},
	{
		id: 'tv-93',
		trivia: true,
		category: '상식',
		grade: '중등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '대한민국 국회의원의 임기는 몇 년일까요?' }],
		type: 'text',
		answers: ['4년', '만 4년', '4'],
		explain: '국회의원 임기는 4년이며 중임 제한이 없어요. 대통령 임기(5년 단임)와 자주 헷갈리는 대표적인 상식 문제예요.'
	},
	{
		id: 'tv-94',
		trivia: true,
		category: '상식',
		grade: '고등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '대한민국 대통령의 임기 제도로 옳은 것은?' }],
		type: 'choice',
		choices: ['4년 중임제', '4년 단임제', '5년 단임제', '7년 단임제'],
		answerIndex: 2,
		explain: '헌법 제70조에 따라 대통령 임기는 5년이며 단 한 번만 재임할 수 있어요. 1987년 6월 항쟁 이후 장기집권을 막기 위해 헌법에 못박은 조항이에요.'
	},
	{
		id: 'tv-95',
		trivia: true,
		category: '상식',
		grade: '고등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '세계보건기구(WHO)의 본부는 어느 도시에 있을까요?' }],
		type: 'choice',
		choices: ['스위스 제네바', '미국 뉴욕', '프랑스 파리', '벨기에 브뤼셀'],
		answerIndex: 0,
		explain: 'WHO 본부는 스위스 제네바에 있어요. UN 본부가 뉴욕에 있다 보니 다른 국제기구도 다 뉴욕에 있을 거라 착각하기 쉬운데, 사실 여러 UN 산하기구 본부가 제네바에 몰려 있어요.'
	},
	{
		id: 'tv-96',
		trivia: true,
		category: '상식',
		grade: '고등',
		chip: '상식',
		blocks: [{ kind: 'text', html: 'UN(국제연합) 안전보장이사회의 상임이사국은 총 몇 개국이에요?' }],
		type: 'choice',
		choices: ['3개국', '5개국', '7개국', '10개국'],
		answerIndex: 1,
		explain: '미국·영국·프랑스·러시아·중국 5개국이 상임이사국이며, 이들은 단독으로 안건을 부결시킬 수 있는 \'거부권\'을 가져요. 이 5개국은 모두 2차 세계대전 전승국이에요.'
	},
	{
		id: 'tv-97',
		trivia: true,
		category: '상식',
		grade: '어른',
		chip: '상식',
		blocks: [{ kind: 'text', html: '태극기 네 모서리에 그려진 네 개의 괘를 통틀어 부르는 이름은?' }],
		type: 'text',
		answers: ['건곤감리', '건곤감리(乾坤坎離)', '건곤감리괘', '건곤감리 4괘'],
		explain: '정답은 건곤감리. 각각 하늘(건)·땅(곤)·물(감)·불(리)을 상징하며, 태극 문양은 음과 양의 조화를 나타내요. 매일 보는 국기지만 괘 이름까지 아는 사람은 의외로 적어요.'
	},
	{
		id: 'tv-98',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '야구는 정규이닝 기준 몇 회까지 경기를 진행할까요?' }],
		type: 'choice',
		choices: ['7회', '8회', '9회', '10회'],
		answerIndex: 2,
		explain: '정규이닝은 9회이며, 동점일 경우 리그 규정에 따라 연장전에 들어가요. \'9회말 역전\'이라는 표현이 야구의 대표적인 클리셰가 된 이유이기도 해요.'
	},
	{
		id: 'tv-99',
		trivia: true,
		category: '상식',
		grade: '어른',
		chip: '상식',
		blocks: [{ kind: 'text', html: '노벨상은 현재 총 몇 개 부문에서 수여될까요?' }],
		type: 'choice',
		choices: ['5개', '6개', '7개', '4개'],
		answerIndex: 1,
		explain: '물리학·화학·생리의학·문학·평화상 5개로 시작했지만, 1968년 스웨덴 중앙은행이 노벨을 기려 \'노벨 경제학상\'을 만들어 이듬해부터 수여되면서 현재는 총 6개 부문이 됐어요.'
	},
	{
		id: 'tv-100',
		trivia: true,
		category: '상식',
		grade: '중등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '\'한글날\'은 몇 월 며칠일까요?' }],
		type: 'choice',
		choices: ['10월 9일', '10월 3일', '9월 9일', '10월 1일'],
		answerIndex: 0,
		explain: '정답은 10월 9일. 10월 3일은 단군이 나라를 세운 것을 기리는 개천절이라 매년 헷갈려하는 사람이 많아요.'
	},
	{
		id: 'tv-101',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '세계에서 가장 큰 대륙은?' }],
		type: 'choice',
		choices: ['아프리카', '아시아', '유럽', '북아메리카'],
		answerIndex: 1,
		explain: '정답은 <b>아시아</b>! 지구 육지 면적의 약 30%를 차지하는 가장 큰 대륙으로, 우리나라도 아시아에 속해요. 넓이만이 아니라 사람도 가장 많아서 세계 인구의 절반 이상이 이 대륙에 살아요. 유럽과는 육지로 이어져 있는데도 따로 세는데, 우랄산맥을 경계로 나누는 것이 관례예요.'
	},
	{
		id: 'tv-102',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '지구에서 해발고도가 가장 높은 산은?' }],
		type: 'choice',
		choices: ['킬리만자로산', '에베레스트산', '몽블랑', '후지산'],
		answerIndex: 1,
		explain: '정답은 <b>에베레스트산</b>! 히말라야산맥에 있으며 높이 8,849m로 지구에서 해발고도가 가장 높은 산이에요. 다만 가장 높은 산의 기준을 바꾸면 답도 달라져요. 바닥부터 재면 하와이의 마우나케아가 더 높고, 지구 중심에서 가장 먼 지점은 적도가 부푼 탓에 에콰도르의 침보라소예요.'
	},
	{
		id: 'tv-103',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '미국의 수도는?' }],
		type: 'choice',
		choices: ['뉴욕', '로스앤젤레스', '워싱턴 D.C.', '시카고'],
		answerIndex: 2,
		explain: '정답은 워싱턴 D.C.! 미국에서 가장 큰 도시는 뉴욕이지만, 정치의 중심지인 수도는 따로 워싱턴 D.C.로 정해져 있어요.'
	},
	{
		id: 'tv-104',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '세계에서 가장 넓은 사막인 사하라 사막이 있는 대륙은?' }],
		type: 'choice',
		choices: ['아시아', '남아메리카', '아프리카', '오세아니아'],
		answerIndex: 2,
		explain: '정답은 <b>아프리카</b>! 사하라 사막은 남한 면적의 약 90배에 달하는 세계 최대의 사막이에요. 다만 사막의 정의를 강수량으로 잡으면 남극이 더 넓어요. 사막은 모래가 아니라 비가 적은 땅을 뜻하기 때문인데, 실제로 사하라도 대부분은 모래가 아니라 자갈과 바위로 덮여 있어요.'
	},
	{
		id: 'tv-105',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '면적 기준으로 세계에서 가장 넓은 호수는?' }],
		type: 'choice',
		choices: ['바이칼호', '카스피해', '슈피리어호', '빅토리아호'],
		answerIndex: 1,
		explain: '정답은 카스피해! 이름은 \'바다\'지만 사방이 육지로 둘러싸인 짠물이라 지리학적으로는 \'호수\'로 분류돼요. 크기가 워낙 커서 세계에서 가장 넓은 호수이기도 해요.'
	},
	{
		id: 'tv-106',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '다음 중 적도가 실제로 지나가는 나라는?' }],
		type: 'choice',
		choices: ['이집트', '케냐', '남아프리카공화국', '모로코'],
		answerIndex: 1,
		explain: '정답은 케냐! 적도가 케냐 중부를 가로질러요. 아프리카 나라라고 다 적도에 걸쳐 있는 건 아니라서 헷갈리기 쉬운 문제예요.'
	},
	{
		id: 'tv-107',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '대륙을 제외하면 세계에서 가장 큰 섬은?' }],
		type: 'choice',
		choices: ['마다가스카르', '그린란드', '보르네오섬', '뉴기니섬'],
		answerIndex: 1,
		explain: '정답은 그린란드! 대륙으로 분류되는 호주를 제외하면 그린란드가 세계에서 가장 큰 섬이에요. 대부분이 얼음으로 덮여 있지만 실제로는 덴마크령이에요.'
	},
	{
		id: 'tv-108',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '세계에서 가장 긴 산맥으로 꼽히는, 남아메리카 서쪽을 따라 뻗은 산맥은?' }],
		type: 'choice',
		choices: ['로키산맥', '안데스산맥', '히말라야산맥', '알프스산맥'],
		answerIndex: 1,
		explain: '정답은 안데스산맥! 남아메리카 서쪽 해안을 따라 여러 나라에 걸쳐 약 7,000km 넘게 뻗어 있는, 세계에서 가장 긴 산맥이에요.'
	},
	{
		id: 'tv-109',
		trivia: true,
		category: '지리',
		grade: '고등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '수심이 최대 1,642m로 세계에서 가장 깊은 호수는?' }],
		type: 'choice',
		choices: ['카스피해', '탕가니카호', '바이칼호', '슈피리어호'],
		answerIndex: 2,
		explain: '정답은 바이칼호! 러시아 시베리아에 있는 이 호수는 세계에서 가장 깊은 호수로, 지구 담수의 약 20%가 여기 담겨 있어요.'
	},
	{
		id: 'tv-110',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '화산과 지진 활동이 활발해 \'불의 고리\'라 불리는 지대가 둘러싸고 있는 대양은?' }],
		type: 'choice',
		choices: ['대서양', '태평양', '인도양', '북극해'],
		answerIndex: 1,
		explain: '정답은 태평양! 태평양 가장자리를 빙 둘러싼 지진·화산대를 \'불의 고리(환태평양 조산대)\'라고 불러요. 전 세계 활화산의 상당수가 이 지역에 몰려 있죠.'
	},
	{
		id: 'tv-112',
		trivia: true,
		category: '지리',
		grade: '고등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '표준시가 UTC+14로, 지구상에서 새해를 가장 먼저 맞이하는 나라는?' }],
		type: 'choice',
		choices: ['뉴질랜드', '피지', '키리바시', '사모아'],
		answerIndex: 2,
		explain: '정답은 키리바시! 태평양의 섬나라 키리바시의 라인 제도는 표준시가 UTC+14로, 지구상에서 새해를 가장 먼저 맞이하는 지역이에요.'
	},
	{
		id: 'tv-113',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '여권 검사 없이 회원국끼리 자유롭게 국경을 넘나들 수 있게 하는, 유럽 국가 간 협정의 이름은?' }],
		type: 'text',
		answers: ['솅겐조약', '솅겐 조약', '솅겐협정', '솅겐 협정'],
		explain: '정답은 솅겐조약! 이 조약에 가입한 유럽 국가들끼리는 여권 검사 없이 국경을 자유롭게 넘나들 수 있어요. 유럽 배낭여행 갈 때 꼭 알아두면 좋은 상식이죠.'
	},
	{
		id: 'tv-114',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '전 세계 표준시의 기준이 되는 본초자오선(경도 0도)이 지나가는 도시는?' }],
		type: 'choice',
		choices: ['파리', '그리니치', '로마', '마드리드'],
		answerIndex: 1,
		explain: '정답은 그리니치! 런던 근교 그리니치 천문대를 지나는 경도 0도 선이 본초자오선이에요. 전 세계 표준시는 이 선을 기준으로 나뉘죠.'
	},
	{
		id: 'tv-115',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '대한민국의 표준시는 세계협정시(UTC)보다 몇 시간 빠를까요?' }],
		type: 'text',
		answers: ['9시간', 'UTC+9', '9시간 차이', '9'],
		explain: '정답은 9시간! 대한민국은 세계협정시(UTC)보다 9시간 빠른 UTC+9를 표준시로 써요. 해외 출장이나 여행 중 한국 시각을 계산할 때 요긴한 상식이에요.'
	},
	{
		id: 'tv-116',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '다음 중 자동차가 도로 왼쪽으로 다니는 \'좌측통행\' 국가는?' }],
		type: 'choice',
		choices: ['프랑스', '영국', '독일', '미국'],
		answerIndex: 1,
		explain: '정답은 영국! 영국·일본·호주·인도 등은 도로 왼쪽으로 차가 다니는 좌측통행 국가예요. 세계 나라의 다수는 오른쪽으로 다니는 우측통행이라 헷갈리기 쉽죠.'
	},
	{
		id: 'tv-117',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '우리나라 최초의 국가인 고조선을 세운 인물은?' }],
		type: 'text',
		answers: ['단군왕검', '단군', '단군왕검님'],
		explain: '정답은 단군왕검! 고조선은 기원전 2333년에 세워졌다고 전해지며, 매년 10월 3일 개천절은 이 건국을 기념하는 날이에요.'
	},
	{
		id: 'tv-118',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '3·1 운동 이후 우리 민족이 나라를 되찾기 위해 세운 대한민국 임시정부가 처음 자리 잡은 도시는?' }],
		type: 'choice',
		choices: ['상하이', '충칭', '베이징', '도쿄'],
		answerIndex: 0,
		explain: '정답은 상하이! 1919년 4월 중국 상하이에서 수립된 대한민국 임시정부는 이후 일본군을 피해 여러 차례 이동하다 1940년 충칭에 정착했어요.'
	},
	{
		id: 'tv-119',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '세종대왕이 만든, 비가 내린 양을 재는 기구는?' }],
		type: 'text',
		answers: ['측우기', '측우기(測雨器)'],
		explain: '정답은 측우기! 1441년에 만들어진 측우기는 세계 최초로 강우량을 정량적으로 측정한 기구 중 하나로 평가받아요.'
	},
	{
		id: 'tv-120',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '영토를 크게 넓혀 만주까지 진출했던 \'광개토대왕\'은 어느 나라의 왕이었을까요?' }],
		type: 'choice',
		choices: ['고구려', '백제', '신라', '발해'],
		answerIndex: 0,
		explain: '정답은 고구려! 광개토대왕은 4세기 말~5세기 초 고구려의 영토를 크게 확장해 \'태왕\'이라는 칭호를 사용한 것으로도 유명해요.'
	},
	{
		id: 'tv-121',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '삼국 중 마지막으로 고구려를 무너뜨리고 신라의 삼국통일을 완성한 왕은?' }],
		type: 'choice',
		choices: ['문무왕', '태종무열왕', '진흥왕', '선덕여왕'],
		answerIndex: 0,
		explain: '정답은 문무왕! 아버지 태종무열왕이 백제를 멸망시킨 뒤를 이어, 문무왕은 고구려를 무너뜨리고(668년) 당나라 세력까지 몰아내(676년) 통일을 완성했어요.'
	},
	{
		id: 'tv-122',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '전봉준을 중심으로 농민들이 봉기를 일으킨 동학농민운동이 일어난 연도는?' }],
		type: 'choice',
		choices: ['1894년', '1884년', '1876년', '1910년'],
		answerIndex: 0,
		explain: '정답은 1894년! 동학농민운동은 부패한 관리에 맞선 농민 봉기로 시작됐지만, 이를 진압하는 과정에서 청·일 양국 군대가 개입해 청일전쟁으로 이어졌어요.'
	},
	{
		id: 'tv-123',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '고려에서 신분보다 실력으로 관리를 뽑기 위해 과거제를 처음 실시한 왕은?' }],
		type: 'choice',
		choices: ['광종', '태조 왕건', '성종', '공민왕'],
		answerIndex: 0,
		explain: '정답은 광종! 958년 중국(후주) 출신 귀화인 쌍기의 건의를 받아들여 과거제를 도입했고, 이는 호족 세력을 견제하고 왕권을 강화하는 데 큰 역할을 했어요.'
	},
	{
		id: 'tv-124',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '고구려 유민 등을 이끌고 만주 동모산 지역에서 발해를 세운 인물은?' }],
		type: 'text',
		answers: ['대조영', '대조영왕', '고왕'],
		explain: '정답은 대조영! 698년 발해를 세운 그는 훗날 \'고왕\'으로 추존됐고, 발해는 이후 중국으로부터 \'해동성국(바다 동쪽의 융성한 나라)\'이라 불릴 만큼 크게 발전했어요.'
	},
	{
		id: 'tv-125',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '조선이 일본과 맺은 최초의 근대적 조약이자 불평등 조약인 강화도조약이 체결된 연도는?' }],
		type: 'choice',
		choices: ['1876년', '1882년', '1894년', '1905년'],
		answerIndex: 0,
		explain: '정답은 1876년! 강화도조약은 조선이 외국과 맺은 최초의 근대적 조약으로, 부산 외 두 항구의 개항과 일본의 치외법권 인정 등 불평등 조항을 담고 있었어요.'
	},
	{
		id: 'tv-126',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '우정총국 개국 축하연을 계기로 급진 개화파가 정변을 일으킨 갑신정변(1884)을 주도한 인물은?' }],
		type: 'choice',
		choices: ['김옥균', '김홍집', '전봉준', '안창호'],
		answerIndex: 0,
		explain: '정답은 김옥균! 그는 근대 개혁을 목표로 갑신정변을 일으켰지만 청군의 개입으로 \'3일 천하\'로 끝났고, 이후 일본으로 망명했다가 상하이에서 암살당했어요.'
	},
	{
		id: 'tv-127',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '1895년 일본이 경복궁을 침입해 시해한 조선의 왕비는?' }],
		type: 'text',
		answers: ['명성황후', '명성 황후'],
		explain: '정답은 명성황후! 을미사변으로 불리는 이 사건 이후 고종은 신변 위협을 느껴 러시아 공사관으로 거처를 옮기는 아관파천을 단행했어요.'
	},
	{
		id: 'tv-128',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '구식 군인들이 신식 군대인 별기군과의 차별 대우에 반발해 일으킨 임오군란이 일어난 연도는?' }],
		type: 'choice',
		choices: ['1882년', '1876년', '1894년', '1884년'],
		answerIndex: 0,
		explain: '정답은 1882년! 임오군란은 구식 군인들에게 13개월 만에 지급된 봉급용 쌀에 겨와 모래가 섞여 있었던 것이 직접적인 도화선이 됐어요.'
	},
	{
		id: 'tv-129',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '38선 이남에서 이승만을 초대 대통령으로 하는 대한민국 정부가 정식으로 수립된 연도는?' }],
		type: 'choice',
		choices: ['1948년', '1945년', '1950년', '1953년'],
		answerIndex: 0,
		explain: '정답은 1948년! 1945년은 광복을 맞은 해이고, 이후 3년간의 미군정을 거쳐 1948년 8월 15일 대한민국 정부가 정식으로 출범했어요.'
	},
	{
		id: 'tv-130',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '전두환 신군부의 계엄 확대에 맞서 광주 시민들이 일으킨 5·18 민주화운동이 일어난 연도는?' }],
		type: 'choice',
		choices: ['1980년', '1979년', '1987년', '1993년'],
		answerIndex: 0,
		explain: '정답은 1980년! 5·18 민주화운동 관련 기록물은 그 역사적 가치를 인정받아 2011년 유네스코 세계기록유산으로 등재됐어요.'
	},
	{
		id: 'tv-131',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '외환 부족 사태로 정부가 IMF(국제통화기금)에 구제금융을 신청해 \'경제 신탁통치\'라는 말까지 나왔던 연도는?' }],
		type: 'choice',
		choices: ['1997년', '1998년', '2008년', '1990년'],
		answerIndex: 0,
		explain: '정답은 1997년! 이른바 \'IMF 외환위기\'로 수많은 기업이 도산하고 실업자가 급증했으며, 전국적인 \'금 모으기 운동\'이 벌어지기도 했어요.'
	},
	{
		id: 'tv-132',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '\'호헌 철폐, 독재 타도\'를 외친 전국적 시위 끝에 대통령 직선제 개헌(6·29 선언)을 이끌어낸 6월 민주항쟁이 일어난 연도는?' }],
		type: 'choice',
		choices: ['1987년', '1980년', '1979년', '1993년'],
		answerIndex: 0,
		explain: '정답은 1987년! 이 항쟁의 결실로 대통령을 국민이 직접 뽑는 직선제 개헌이 이뤄졌고, 이 헌법은 이후 지금까지 유지되고 있어요.'
	},
	{
		id: 'tv-133',
		trivia: true,
		category: '세계사',
		grade: '초등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '고대 이집트의 피라미드는 주로 누구의 무덤으로 만들어졌을까요?' }],
		type: 'choice',
		choices: ['파라오(왕)', '제사장', '장군', '상인'],
		answerIndex: 0,
		explain: '이집트 피라미드는 파라오의 무덤으로 지어졌어요. 가장 큰 쿠푸왕의 피라미드는 원래 높이가 146m나 됐대요.'
	},
	{
		id: 'tv-134',
		trivia: true,
		category: '세계사',
		grade: '초등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '중국에서 북쪽 이민족의 침입을 막기 위해 아주 길게 쌓은 성벽을 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['만리장성', '만리장성(萬里長城)', '장성'],
		explain: '만리장성이라는 이름은 \'만 리(약 4,000km)에 이르는 긴 성\'이라는 뜻이지만, 여러 왕조가 쌓은 것을 모두 더한 실제 총 길이는 2만km가 넘어요.'
	},
	{
		id: 'tv-136',
		trivia: true,
		category: '세계사',
		grade: '초등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '고대 로마인들이 검투사들의 경기를 구경하던 커다란 원형 경기장의 이름은?' }],
		type: 'choice',
		choices: ['콜로세움', '파르테논', '피사의 사탑', '개선문'],
		answerIndex: 0,
		explain: '콜로세움은 약 5만 명이 들어갈 수 있는 거대한 경기장이었어요. 지금도 이탈리아 로마에 가면 볼 수 있어요.'
	},
	{
		id: 'tv-137',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '몽골의 여러 부족을 통일하고 역사상 가장 넓은 대륙 제국을 세운 인물은?' }],
		type: 'choice',
		choices: ['칭기즈칸', '쿠빌라이칸', '티무르', '아틸라'],
		answerIndex: 0,
		explain: '<b>칭기즈칸</b>이 세운 몽골 제국은 전성기에 아시아와 유럽에 걸쳐 인류 역사상 가장 넓은 영토를 차지했어요. 넓이를 유지한 비결로 역참 제도가 꼽혀요. 하루 거리마다 말을 갈아탈 수 있는 거점을 두어, 소식이 제국 끝에서 끝까지 며칠 만에 오갔어요.'
	},
	{
		id: 'tv-138',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '이탈리아 상인 마르코 폴로가 원나라를 여행하고 돌아와 남긴 여행기의 이름은?' }],
		type: 'text',
		answers: ['동방견문록', '마르코폴로 여행기', '동방견문록(마르코폴로 여행기)'],
		explain: '동방견문록에는 마르코 폴로가 원나라에서 본 화려한 궁전과 지폐(종이돈) 이야기가 담겨 있어 유럽인들을 놀라게 했어요.'
	},
	{
		id: 'tv-139',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '중세 유럽의 십자군 전쟁은 어느 도시를 되찾기 위해 시작되었나요?' }],
		type: 'choice',
		choices: ['예루살렘', '콘스탄티노플', '로마', '메카'],
		answerIndex: 0,
		explain: '십자군은 기독교의 성지인 예루살렘을 이슬람 세력으로부터 되찾겠다는 명분으로 약 200년에 걸쳐 여러 차례 원정을 떠났어요.'
	},
	{
		id: 'tv-140',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '오늘날과 같은 형태의 종이를 처음 발명한 나라는 어디일까요?' }],
		type: 'choice',
		choices: ['중국', '이집트', '인도', '그리스'],
		answerIndex: 0,
		explain: '이집트의 \'파피루스\'는 종이와 비슷하지만 식물 줄기를 엮은 것이고, 진짜 \'종이\'는 중국 한나라 때 채륜이 개량해 널리 퍼뜨렸어요.'
	},
	{
		id: 'tv-141',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '마르틴 루터가 가톨릭 교회의 면벌부 판매를 비판하며 발표해 종교개혁의 시작이 된 문서는?' }],
		type: 'choice',
		choices: ['95개조 반박문', '보름스 칙령', '아우크스부르크 화의', '낭트 칙령'],
		answerIndex: 0,
		explain: '1517년 루터가 비텐베르크 성당 문에 붙였다고 전해지는 95개조 반박문은 유럽 전역에 종교개혁의 불씨를 퍼뜨렸어요. 보름스 칙령(1521)은 황제가 루터를 이단으로 몬 명령이고, 아우크스부르크 화의(1555)와 낭트 칙령(1598)은 그 뒤 신교를 인정한 약속이에요.'
	},
	{
		id: 'tv-142',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '나폴레옹이 워털루 전투에서 패배한 뒤 최후로 유배되어 생을 마감한 섬은?' }],
		type: 'choice',
		choices: ['세인트헬레나섬', '엘바섬', '코르시카섬', '몰타섬'],
		answerIndex: 0,
		explain: '나폴레옹은 첫 유배지였던 엘바섬을 탈출해 다시 황제가 됐지만, 워털루 전투 패배 후에는 훨씬 먼 대서양의 세인트헬레나섬에 갇혀 그곳에서 사망했어요.'
	},
	{
		id: 'tv-143',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '18세기 후반, 증기기관과 방적기의 발명으로 산업혁명이 가장 먼저 시작된 나라는?' }],
		type: 'choice',
		choices: ['영국', '프랑스', '독일', '미국'],
		answerIndex: 0,
		explain: '영국은 풍부한 석탄과 철, 식민지 시장을 바탕으로 세계 최초로 산업혁명을 일으켜 \'세계의 공장\'이라 불렸어요.'
	},
	{
		id: 'tv-144',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '제1차 세계대전을 공식적으로 종결시킨, 1919년에 체결된 조약은?' }],
		type: 'choice',
		choices: ['베르사유 조약', '포츠담 조약', '빈 조약', '파리 조약'],
		answerIndex: 0,
		explain: '베르사유 조약은 독일에 막대한 배상금과 영토 축소를 강요했는데, 이 조약에 대한 독일인들의 불만이 훗날 제2차 세계대전의 원인 중 하나가 됐어요.'
	},
	{
		id: 'tv-146',
		trivia: true,
		category: '세계사',
		grade: '어른',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1896년, 근대 올림픽이 처음으로 열린 도시는?' }],
		type: 'choice',
		choices: ['아테네', '파리', '로마', '런던'],
		answerIndex: 0,
		explain: '근대 올림픽은 프랑스의 쿠베르탱 남작의 제안으로 시작됐고, 첫 대회는 고대 올림픽의 나라 그리스, 그 수도인 아테네에서 열렸어요. 참고로 고대 올림픽이 실제로 열린 곳은 아테네가 아니라 펠로폰네소스 반도의 올림피아예요.'
	},
	{
		id: 'tv-148',
		trivia: true,
		category: '세계사',
		grade: '어른',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '메소포타미아 지역의 수메르인들이 점토판에 새겨 사용한, 인류 최초의 문자로 평가받는 문자는?' }],
		type: 'text',
		answers: ['쐐기문자', '설형문자', '쐐기 문자'],
		explain: '쐐기 모양으로 눌러 쓴다고 해서 쐐기문자(설형문자)라고 불리며, 지금까지 알려진 가장 오래된 문자 체계 중 하나예요.'
	},
	{
		id: 'tv-149',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '물의 어는점은 섭씨 몇 도일까요?' }],
		type: 'choice',
		choices: ['0도', '10도', '영하 10도', '100도'],
		answerIndex: 0,
		explain: '정답은 <b>0도</b>예요. 물은 0도(어는점)와 100도(끓는점) 사이에서 액체 상태를 유지해요. 이 두 숫자가 깔끔한 것은 우연이 아니에요. 섭씨 온도 자체를 물이 어는 점과 끓는 점을 기준으로 100등분해서 만들었거든요. 물에 맞춰 만든 자라서 물이 딱 떨어지는 거예요.'
	},
	{
		id: 'tv-152',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '올챙이가 자라면 무엇이 될까요?' }],
		type: 'text',
		answers: ['개구리'],
		explain: '정답은 <b>개구리</b>예요. 올챙이는 아가미로 숨 쉬다가 자라면서 폐로 숨 쉬는 개구리로 변해요. 숨 쉬는 방법만 바뀌는 게 아니에요. 꼬리가 사라지고 다리가 나며, 먹이도 식물성에서 곤충 같은 동물성으로 바뀌어요. 한 몸이 사는 방식을 통째로 갈아입는 셈이에요.'
	},
	{
		id: 'tv-153',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '산성 용액에 넣으면 파란색이 빨간색으로 변하는, 산과 염기를 구별할 때 쓰는 시험지는 무엇일까요?' }],
		type: 'text',
		answers: ['리트머스 종이', '리트머스시험지', '리트머스지', '리트머스'],
		explain: '정답은 리트머스 종이예요. 파란 리트머스 종이는 산성에서 빨갛게, 빨간 리트머스 종이는 염기성에서 파랗게 변해요.'
	},
	{
		id: 'tv-154',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '원자핵을 구성하는 입자는 양성자와 무엇일까요?' }],
		type: 'text',
		answers: ['중성자'],
		explain: '정답은 <b>중성자</b>예요. 양성자는 (+)전하를 띠지만 중성자는 전하가 없어 원자핵을 안정시키는 역할을 해요. 같은 (+)끼리는 서로 밀어내는데, 중성자가 사이에 끼어 핵을 붙들어 줘요. 양성자 수가 원소의 이름을 정하고, 중성자 수가 다르면 같은 원소의 동위원소가 돼요.'
	},
	{
		id: 'tv-155',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '힘의 크기를 나타내는 단위는 무엇일까요?' }],
		type: 'text',
		answers: ['뉴턴', 'N', '뉴턴(N)'],
		explain: '정답은 <b>뉴턴(N)</b>이에요. 1N은 질량 1kg인 물체를 1m/s²로 가속시키는 힘의 크기예요. 감을 잡자면 사과 한 개를 손바닥에 올렸을 때 느껴지는 무게가 대략 1N이에요. 뉴턴이 사과에서 만유인력을 떠올렸다는 이야기와 겹쳐 기억하면 잊히지 않아요.'
	},
	{
		id: 'tv-156',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '지구의 자전으로 인해 나타나는 현상은 무엇일까요?' }],
		type: 'choice',
		choices: ['낮과 밤의 교대', '계절의 변화', '달의 모양 변화', '일식과 월식'],
		answerIndex: 0,
		explain: '정답은 <b>낮과 밤의 교대</b>예요. 지구의 공전은 계절 변화를, 자전은 하루 낮과 밤의 변화를 만들어요. 계절이 생기는 이유를 태양과의 거리로 오해하기 쉬운데, 실제로는 지구 축이 23.5도 기울어져 햇빛이 비스듬히 드느냐 곧게 드느냐가 갈리기 때문이에요.'
	},
	{
		id: 'tv-157',
		trivia: true,
		category: '과학',
		grade: '중등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '지구 대기에서 가장 많은 비율을 차지하는 기체는 무엇일까요?' }],
		type: 'choice',
		choices: ['질소', '산소', '이산화탄소', '아르곤'],
		answerIndex: 0,
		explain: '정답은 질소예요. 지구 대기의 약 78%가 질소이고, 산소는 약 21%에 불과해요. 많은 사람이 산소가 더 많을 거라 헷갈려해요.'
	},
	{
		id: 'tv-158',
		trivia: true,
		category: '과학',
		grade: '고등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '세포호흡이 주로 일어나는, \'세포의 발전소\'라 불리는 세포 속 소기관은 무엇일까요?' }],
		type: 'text',
		answers: ['미토콘드리아'],
		explain: '정답은 <b>미토콘드리아</b>예요. 영양소를 분해해 에너지(ATP)를 만들어내는 역할을 해요. 재미있는 점은 이 소기관이 자기만의 DNA를 갖고 있다는 거예요. 아주 오래전 독립된 세균이 다른 세포 안으로 들어가 함께 살게 된 흔적이라고 보는 설명이 널리 받아들여지고 있어요.'
	},
	{
		id: 'tv-159',
		trivia: true,
		category: '과학',
		grade: '고등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '원소를 원자량 순서로 배열해 최초로 주기율표를 고안한 과학자는 누구일까요?' }],
		type: 'choice',
		choices: ['멘델레예프', '라부아지에', '돌턴', '보어'],
		answerIndex: 0,
		explain: '정답은 멘델레예프예요. 1869년 그는 원소를 원자량 순서로 배열해 최초의 주기율표를 만들었고, 훗날 원자번호 순서로 정리됐어요.'
	},
	{
		id: 'tv-160',
		trivia: true,
		category: '과학',
		grade: '고등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '같은 힘이라면 무거운 물체일수록 속도가 더디게 변한다는, F=ma로 쓰는 뉴턴의 운동법칙은 무엇일까요?' }],
		type: 'text',
		answers: ['가속도의 법칙', '뉴턴의 제2법칙', '제2법칙'],
		explain: '정답은 <b>가속도의 법칙</b>이에요. 같은 힘이라도 질량이 클수록 가속도는 작아진다는 F=ma 공식으로 나타내요. 뉴턴의 운동법칙은 셋인데, 첫째는 힘이 없으면 상태가 유지된다는 관성의 법칙, 셋째는 작용이 있으면 같은 크기의 반작용이 있다는 법칙이에요.'
	},
	{
		id: 'tv-161',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '성층권의 오존층을 파괴하는 대표적인 물질은 무엇일까요?' }],
		type: 'choice',
		choices: ['프레온가스', '이산화탄소', '메탄', '질소'],
		answerIndex: 0,
		explain: '정답은 프레온가스예요. 냉장고·에어컨 냉매로 쓰이던 이 물질이 오존층을 파괴한다는 사실이 밝혀져 국제협약으로 사용이 제한됐어요.'
	},
	{
		id: 'tv-162',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '우리 몸에서 술(알코올)을 주로 분해하는 장기는 어디일까요?' }],
		type: 'text',
		answers: ['간', '간장'],
		explain: '정답은 <b>간</b>이에요. 간은 알코올을 아세트알데히드로 분해한 뒤 다시 무해한 물질로 바꿔줘요. 숙취의 주범은 알코올이 아니라 그 중간 단계인 아세트알데히드예요. 이걸 분해하는 효소가 약한 사람은 조금만 마셔도 얼굴이 붉어지는데, 동아시아인에게 특히 흔한 체질이에요.'
	},
	{
		id: 'tv-163',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '딸꾹질을 일으키는, 폐 아래에 있는 호흡근육은 무엇일까요?' }],
		type: 'text',
		answers: ['횡격막', '횡경막', '가로막'],
		explain: '정답은 <b>횡격막</b>이에요. 횡격막이 갑자기 경련을 일으키면서 공기가 급하게 들어와 소리가 나요. 정확히는 그때 성대가 순간적으로 닫히면서 딸꾹 하는 소리가 만들어져요. 횡격막은 평소 숨을 들이쉴 때 아래로 내려가 폐를 넓혀 주는, 호흡의 실제 주역이에요.'
	},
	{
		id: 'tv-164',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '지구 온난화의 주범으로 꼽히는 대표적인 온실가스는 무엇일까요?' }],
		type: 'text',
		answers: ['이산화탄소', 'CO2'],
		explain: '정답은 <b>이산화탄소</b>예요. 화석연료를 태울 때 나오는 이산화탄소가 대기 중 열을 가둬 지구 평균기온을 높여요. 다만 온실효과 자체가 나쁜 것은 아니에요. 이 효과가 전혀 없다면 지구 평균기온은 영하 18도쯤이 돼요. 문제는 효과가 없는 것이 아니라 너무 세진 것이에요.'
	},
	{
		id: 'tv-165',
		trivia: true,
		category: '속담',
		grade: '초등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'________ 모아 태산\'이라는 속담에서 빈칸에 들어갈 말은?' }],
		type: 'text',
		answers: ['티끌'],
		explain: '작은 것도 꾸준히 모으면 큰 것이 된다는 뜻으로, 저축의 중요성을 말할 때 자주 써요. 빈칸에 들어갈 말은 <b>티끌</b>이에요. 비슷한 말로 낙숫물이 댓돌을 뚫는다가 있어요. 이쪽은 양보다 시간의 힘을 강조한다는 점이 조금 달라요.'
	},
	{
		id: 'tv-169',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'가재는 게 편\'이라는 속담의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['비슷한 처지나 입장에 있는 사람끼리 서로 편을 든다', '가재와 게는 서로 잡아먹는 사이다', '작은 것이 큰 것을 반드시 이긴다', '일을 미루면 반드시 손해를 본다'],
		answerIndex: 0,
		explain: '모양이나 형편이 비슷한 것끼리 서로 감싸 준다는 뜻으로, 초록은 동색과 비슷하게 써요. 가재와 게는 둘 다 딱딱한 껍질에 집게발을 가졌어요. 생김새가 닮은 것끼리 편든다는 그림이라, 대개 곱지 않은 시선으로 쓰는 말이에요.'
	},
	{
		id: 'tv-171',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'소 잃고 외양간 고친다\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['일이 이미 잘못된 뒤에야 뒤늦게 대책을 세운다', '소를 키우려면 외양간부터 지어야 한다', '미리 준비하면 절대 실패하지 않는다', '작은 손해가 결국 큰 이익으로 돌아온다'],
		answerIndex: 0,
		explain: '소를 도둑맞은 뒤에야 외양간을 고치는 어리석음을 꼬집는 말로, 사후약방문과 뜻이 비슷해요. 사후약방문은 죽은 뒤에 약 처방을 낸다는 뜻이니 더 늦은 셈이에요. 다만 요즘은 늦었더라도 고치는 편이 낫다는 뜻으로 뒤집어 쓰기도 해요.'
	},
	{
		id: 'tv-172',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'믿는 도끼에 발등 찍힌다\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['믿었던 사람에게 배신을 당하거나 해를 입는다', '도끼를 다룰 때는 항상 조심해야 한다', '잘 드는 도끼일수록 다루기 위험하다', '믿음이 강할수록 실패하지 않는다'],
		answerIndex: 0,
		explain: '늘 믿고 쓰던 도끼에 오히려 발등을 찍힌다는 데서, 가까이 믿었던 사람에게 배신당하는 상황을 가리켜요. 낯선 도끼가 아니라 손에 익은 도끼라는 점이 핵심이에요. 경계하지 않았기 때문에 다치는 것이라, 배신의 아픔이 신뢰의 크기에 비례한다는 말이기도 해요.'
	},
	{
		id: 'tv-173',
		trivia: true,
		category: '속담',
		grade: '고등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'선무당이 사람 잡는다\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['능력이 부족한 사람이 아는 척하다가 큰 일을 그르친다', '무당은 항상 사람을 돕는다', '경험 많은 사람도 실수를 자주 저지른다', '재주가 많으면 절대 실패하지 않는다'],
		answerIndex: 0,
		explain: '서투른 무당이 굿을 잘못해 사람을 다치게 한다는 데서, 미숙한 사람이 함부로 나서면 오히려 화를 부른다는 뜻이에요.'
	},
	{
		id: 'tv-175',
		trivia: true,
		category: '속담',
		grade: '고등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'구관이 ___이다\'에서 빈칸에 들어갈 말은?' }],
		type: 'text',
		answers: ['명관'],
		explain: '새로 온 사람보다 이전 사람이 더 나았다는 뜻으로, 새 담당자가 마음에 들지 않을 때 흔히 쓰는 말이에요. 빈칸에 들어갈 말은 <b>명관</b>이에요. 구관은 옛 관리, 명관은 훌륭한 관리라는 뜻이니 지난 사람이 명관이었다고 뒤늦게 인정하는 셈이에요.'
	},
	{
		id: 'tv-176',
		trivia: true,
		category: '속담',
		grade: '고등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'굼벵이도 구르는 재주가 있다\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['아무리 보잘것없는 사람도 한 가지 재주는 있다', '느린 사람은 결코 성공할 수 없다', '재주가 많을수록 오히려 게을러진다', '구르는 행동은 위험하니 삼가야 한다'],
		answerIndex: 0,
		explain: '굼벵이처럼 느리고 볼품없어 보여도 몸을 굴리는 재주는 있다는 데서, 무능해 보이는 사람도 나름의 장점이 있다는 뜻이에요.'
	},
	{
		id: 'tv-177',
		trivia: true,
		category: '속담',
		grade: '어른',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'울며 겨자 먹기\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['하기 싫은 일을 마지못해 억지로 한다', '매운 음식을 먹으며 눈물을 흘린다', '슬픈 일을 겪고도 밥을 잘 먹는다', '억울한 일을 당하고 복수를 다짐한다'],
		answerIndex: 0,
		explain: '눈물을 흘리면서도 매운 겨자를 먹는 모습에서 나온 말로, 내키지 않지만 마지못해 그 일을 할 수밖에 없는 상황을 가리켜요.'
	},
	{
		id: 'tv-178',
		trivia: true,
		category: '속담',
		grade: '어른',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'빛 좋은 개살구\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['겉보기는 좋으나 실속이 없다', '귀한 과일일수록 맛이 좋다', '노력한 만큼 좋은 결과를 얻는다', '오래될수록 가치가 높아진다'],
		answerIndex: 0,
		explain: '개살구는 살구와 겉모습은 비슷하지만 맛이 없다는 데서, 겉만 그럴듯하고 실속이 없는 것을 가리키는 말이에요. 앞에 붙는 개는 야생이거나 질이 떨어진다는 뜻으로, 개나리·개떡에도 같은 방식으로 쓰여요.'
	},
	{
		id: 'tv-179',
		trivia: true,
		category: '속담',
		grade: '어른',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'고양이 목에 방울 달기\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['실행하기 어려운 일을 놓고 이론만 앞세운다', '작은 일에도 큰 위험이 따른다', '고양이는 방울 소리를 유난히 싫어한다', '위험한 일일수록 서둘러 해결해야 한다'],
		answerIndex: 0,
		explain: '쥐들이 고양이를 피하려고 방울을 달자고 의논했지만 정작 나서서 달 쥐가 없었다는 우화에서, 좋은 계획도 실행이 어렵다는 뜻으로 써요.'
	},
	{
		id: 'tv-180',
		trivia: true,
		category: '속담',
		grade: '어른',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'가랑비에 옷 젖는 줄 모른다\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['사소한 것이라도 반복되면 어느새 큰 영향을 끼친다', '비 오는 날에는 외출을 삼가야 한다', '작은 손해는 신경 쓸 필요가 없다', '옷은 얇을수록 빨리 젖는다'],
		answerIndex: 0,
		explain: '가랑비는 약해도 오래 맞으면 옷이 흠뻑 젖듯이, 작은 것이 반복되면 무시 못 할 결과를 낳는다는 뜻으로 낭비나 나쁜 습관을 경계할 때 써요.'
	},
	{
		id: 'tv-182',
		trivia: true,
		category: '사자성어',
		grade: '초등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '\'미리 준비되어 있으면 나중에 걱정할 것이 없다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['일석이조', '다다익선', '유비무환', '죽마고우'],
		answerIndex: 2,
		explain: '옛 중국 역사서 서경에 나오는 말로, 평소에 미리 대비해두면 어려운 일이 닥쳐도 걱정할 필요가 없다는 뜻이에요.'
	},
	{
		id: 'tv-183',
		trivia: true,
		category: '사자성어',
		grade: '초등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '어릴 때 대나무 말을 함께 타고 놀던 사이처럼, \'어릴 적부터 친하게 지낸 친구\'를 뜻하는 사자성어는?' }],
		type: 'choice',
		choices: ['온고지신', '죽마고우', '대기만성', '일석이조'],
		answerIndex: 1,
		explain: '\'죽마(竹馬)\'는 대나무로 만든 말 장난감이에요. 어릴 때부터 함께 죽마를 타고 놀던 오랜 친구를 가리켜요.'
	},
	{
		id: 'tv-184',
		trivia: true,
		category: '사자성어',
		grade: '초등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '\'많으면 많을수록 더 좋다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['소탐대실', '자업자득', '유비무환', '다다익선'],
		answerIndex: 3,
		explain: '중국 한나라의 명장 한신이 황제 유방에게 "저는 병사가 많을수록 더 잘 다스릴 수 있습니다"라고 말한 데서 유래했어요.'
	},
	{
		id: 'tv-185',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '\'자기가 저지른 일의 결과를 결국 자기가 받는다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['어부지리', '자업자득', '결초보은', '오월동주'],
		answerIndex: 1,
		explain: '불교에서 나온 말로, 자신의 행동에 대한 결과는 좋든 나쁘든 결국 자신에게 돌아온다는 뜻이에요. 업(業)은 원래 행위를 가리키는 말이라 좋은 행위도 업이에요. 그래서 자업자득은 나쁜 결과에만 쓰이는 지금 쓰임보다 원래 뜻이 더 넓어요.'
	},
	{
		id: 'tv-186',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '공자가 논어에서 한 말로, \'옛것을 익혀서 그것을 미루어 새것을 안다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['대기만성', '각주구검', '온고지신', '토사구팽'],
		answerIndex: 2,
		explain: '논어에 나오는 옛것을 익혀 새것을 알면 스승이 될 수 있다(溫故而知新)에서 나온 말이에요. 옛것을 그대로 지키라는 뜻이 아니라, 지난 것을 알아야 새것의 값어치를 알아본다는 쪽에 가까워요. 온(溫)에는 데운다는 뜻이 있어 식은 것을 다시 데운다는 어감이 담겨 있어요.'
	},
	{
		id: 'tv-187',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '\'큰 그릇을 만드는 데는 오랜 시간이 걸린다\'는 뜻으로, 크게 될 사람은 늦게 성공한다는 의미의 사자성어는?' }],
		type: 'choice',
		choices: ['다다익선', '대기만성', '소탐대실', '온고지신'],
		answerIndex: 1,
		explain: '노자의 도덕경에 나오는 말로, 크게 이룰 사람일수록 그만큼 오랜 노력과 시간이 필요하다는 뜻이에요. 원문은 큰 그릇은 늦게 이루어진다(大器晩成)인데, 판본에 따라 큰 그릇은 완성되지 않는다로 읽기도 해요. 그러면 끝이 없다는 뜻이 되어 어감이 꽤 달라져요.'
	},
	{
		id: 'tv-188',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '도요새와 조개가 서로 다투다가 지나가던 어부가 둘 다 잡아갔다는 이야기에서 유래한, \'둘이 다투는 사이 제삼자가 이익을 챙긴다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['오월동주', '토사구팽', '어부지리', '결초보은'],
		answerIndex: 2,
		explain: '중국 전국시대 책 \'전국책\'에 나오는 이야기로, 오늘날에도 다른 사람들의 다툼 덕에 이득을 보는 상황에 흔히 써요.'
	},
	{
		id: 'tv-190',
		trivia: true,
		category: '사자성어',
		grade: '고등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '사이가 나쁜 오나라와 월나라 사람도 같은 배를 타면 풍랑 앞에서 서로 돕는다는 데서 유래한, \'적대 관계라도 공동의 어려움 앞에서는 협력한다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['결초보은', '오월동주', '각주구검', '토사구팽'],
		answerIndex: 1,
		explain: '손자병법에 나오는 말로, 원수지간인 오나라와 월나라 사람도 같은 배에서 풍랑을 만나면 서로 돕는다는 데서 유래했어요.'
	},
	{
		id: 'tv-191',
		trivia: true,
		category: '사자성어',
		grade: '고등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '\'토끼를 잡고 나면 사냥하던 개는 삶아 먹는다\'는 뜻으로, 필요할 때 쓰다가 쓸모가 없어지면 버린다는 의미의 사자성어는?' }],
		type: 'choice',
		choices: ['어부지리', '결초보은', '토사구팽', '오월동주'],
		answerIndex: 2,
		explain: '사기에 실린 이야기로, 한나라 개국공신 한신이 유방에게 처형당하기 직전 자신의 처지를 빗대어 한 말에서 널리 알려졌어요.'
	},
	{
		id: 'tv-192',
		trivia: true,
		category: '사자성어',
		grade: '고등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '죽은 뒤 혼령이 풀을 묶어 은인을 도와주었다는 춘추좌씨전의 이야기에서 유래한, \'죽어서도 은혜를 잊지 않고 갚는다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['토사구팽', '온고지신', '결초보은', '자업자득'],
		answerIndex: 2,
		explain: '춘추좌씨전에 나오는 이야기로, 아버지의 첩을 순장시키지 않고 살려준 은혜를 갚기 위해 혼령이 풀을 묶어 적장을 넘어뜨렸다는 데서 유래했어요.'
	},
	{
		id: 'tv-193',
		trivia: true,
		category: '사자성어',
		grade: '어른',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '말이나 글로 설명하지 않아도 \'마음에서 마음으로 뜻이 통한다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['표리부동', '이심전심', '침소봉대', '조삼모사'],
		answerIndex: 1,
		explain: '불교에서 스승이 말없이 마음으로 제자에게 진리를 전했다는 데서 유래한 말로, 오늘날에는 굳이 설명 없이도 서로 통할 때 흔히 써요.'
	},
	{
		id: 'tv-194',
		trivia: true,
		category: '사자성어',
		grade: '어른',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '겉과 속이 다르다는 뜻으로, 말과 행동이 속마음과 다른 사람을 가리킬 때 쓰는 사자성어는?' }],
		type: 'choice',
		choices: ['이심전심', '표리부동', '대기만성', '조삼모사'],
		answerIndex: 1,
		explain: '\'표(表)\'는 겉, \'리(裏)\'는 속을 뜻하며, 겉으로 보이는 태도와 속마음이 달라 믿기 어려운 사람을 비판할 때 써요.'
	},
	{
		id: 'tv-196',
		trivia: true,
		category: '사자성어',
		grade: '어른',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '작은 바늘을 큰 몽둥이라고 말한다는 뜻으로, \'작은 일을 크게 부풀려서 말한다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['소탐대실', '각주구검', '침소봉대', '조삼모사'],
		answerIndex: 2,
		explain: '침(針)은 바늘, 봉(棒)은 몽둥이를 뜻하며, 별것 아닌 일을 과장해서 떠벌릴 때 이 말을 써요. 바늘과 몽둥이라는 극단적인 크기 차이로 과장의 정도를 나타낸 셈이에요. 비슷한 우리말 표현으로 침소봉대의 뜻을 그대로 옮긴 바늘 도둑이 소도둑 된다와는 뜻이 다르니 헷갈리지 마세요.'
	},
	{
		id: 'tv-197',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '전래동화 「흥부와 놀부」에서 흥부가 다리를 다친 제비를 치료해 준 뒤, 제비가 물어다 준 씨앗은 무엇일까요?' }],
		type: 'choice',
		choices: ['박씨', '금덩이', '도깨비방망이', '보물지도'],
		answerIndex: 0,
		explain: '정답은 <b>박씨</b>예요. 흥부가 심은 박씨에서 자란 박을 타자 그 안에서 금은보화가 쏟아져 나왔어요. 놀부가 일부러 제비 다리를 부러뜨린 뒤 받은 박에서는 도깨비가 나와요. 같은 씨앗이 정반대 결과를 낳는 구조라, 무엇을 심었느냐보다 어떤 마음으로 심었느냐를 묻는 이야기예요.'
	},
	{
		id: 'tv-198',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '소설 「어린 왕자」를 쓴 프랑스 작가는 누구일까요?' }],
		type: 'choice',
		choices: ['생텍쥐페리', '안데르센', '헤밍웨이', '톨스토이'],
		answerIndex: 0,
		explain: '정답은 <b>생텍쥐페리</b>예요. 그는 실제 비행기 조종사였고, 사막에 불시착했던 경험을 바탕으로 이 작품을 썼어요. 1935년 리비아 사막에 추락해 나흘을 걸어 살아남은 일이 있었죠. 어린 왕자가 사막 한가운데서 조종사를 만나는 첫 장면이 그 기억에서 나온 셈이에요.'
	},
	{
		id: 'tv-199',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '원수 집안인 몬터규가와 캐풀렛가 남녀의 비극적 사랑을 그린 「로미오와 줄리엣」을 쓴 영국의 극작가는?' }],
		type: 'choice',
		choices: ['셰익스피어', '찰스 디킨스', '제인 오스틴', '제임스 조이스'],
		answerIndex: 0,
		explain: '정답은 셰익스피어예요. 세계에서 가장 유명한 비극 사랑 이야기 중 하나로 지금도 연극과 영화로 계속 만들어지고 있어요.'
	},
	{
		id: 'tv-200',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '나무 인형 피노키오는 거짓말을 할 때마다 신체의 어느 부위가 길어질까요?' }],
		type: 'text',
		answers: ['코', '코가 길어진다'],
		explain: '정답은 <b>코</b>예요. 피노키오는 요정에게 받은 소원대로 진짜 사람이 되기 위해 거짓말을 그만두려 애쓰죠. 원작 동화는 지금 알려진 것보다 훨씬 어두워요. 초판에서는 피노키오가 나무에 매달려 죽는 것으로 끝났는데, 독자들의 항의를 받고 작가가 뒷이야기를 이어 썼어요.'
	},
	{
		id: 'tv-201',
		trivia: true,
		category: '문학',
		grade: '중등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '고전소설 「춘향전」의 배경이 되는 지역은 어디일까요?' }],
		type: 'choice',
		choices: ['남원', '전주', '경주', '평양'],
		answerIndex: 0,
		explain: '정답은 <b>남원</b>이에요. 춘향과 몽룡이 만난 광한루도 실제로 전라북도 남원에 있는 누각이에요. 지금도 그 자리에 광한루원이 남아 있어 해마다 춘향제가 열려요. 소설 속 장소가 실재하는 덕에, 이야기가 만들어진 곳을 직접 걸어 볼 수 있는 드문 고전이에요.'
	},
	{
		id: 'tv-202',
		trivia: true,
		category: '문학',
		grade: '중등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '일제강점기 인력거꾼의 하루를 그린 사실주의 소설 「운수 좋은 날」을 쓴 작가는?' }],
		type: 'choice',
		choices: ['현진건', '김유정', '이상', '채만식'],
		answerIndex: 0,
		explain: '정답은 <b>현진건</b>이에요. 오랜만에 돈을 많이 번 운수 좋은 날이 아내의 죽음으로 끝나는 반전으로 유명해요. 제목이 곧 반어인 셈인데, 인력거꾼 김첨지가 벌이가 좋을수록 불안해하는 심리를 따라가다 마지막 문장에서 무너져요. 일제강점기 도시 하층민의 삶을 담은 대표작으로 꼽혀요.'
	},
	{
		id: 'tv-203',
		trivia: true,
		category: '문학',
		grade: '중등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '주인공 싱클레어의 자아 성장을 그린 성장소설 「데미안」을 쓴 독일 작가는?' }],
		type: 'choice',
		choices: ['헤르만 헤세', '요한 볼프강 폰 괴테', '프란츠 카프카', '토마스 만'],
		answerIndex: 0,
		explain: '정답은 <b>헤르만 헤세</b>예요. 「새는 알에서 나오기 위해 투쟁한다」는 구절로 특히 잘 알려진 작품이에요. 헤세는 이 책을 처음 낼 때 자기 이름을 쓰지 않고 에밀 싱클레어라는 가명을 썼어요. 이미 유명한 작가라는 선입견 없이 읽히기를 바랐기 때문이라고 전해져요.'
	},
	{
		id: 'tv-204',
		trivia: true,
		category: '문학',
		grade: '중등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '최초의 한글소설로 널리 알려진 「홍길동전」을 지은 작가로 전해지는 인물은?' }],
		type: 'choice',
		choices: ['허균', '박지원', '정약용', '김만중'],
		answerIndex: 0,
		explain: '정답은 <b>허균</b>이에요. 서얼 차별에 저항하는 홍길동의 이야기를 통해 당시 신분제 사회를 비판한 작품이에요. 허균 자신은 명문가 출신이었지만 서얼 친구들과 가까이 지냈고, 결국 역모 혐의로 처형당했어요. 다만 그가 지었다는 기록은 후대의 것이라 저자를 두고 논쟁이 이어지고 있어요.'
	},
	{
		id: 'tv-205',
		trivia: true,
		category: '문학',
		grade: '고등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '가난한 대학생 라스콜니코프의 살인과 그 후의 심리적 갈등을 그린 소설 「죄와 벌」을 쓴 러시아 작가는?' }],
		type: 'choice',
		choices: ['도스토옙스키', '레프 톨스토이', '이반 투르게네프', '니콜라이 고골'],
		answerIndex: 0,
		explain: '정답은 <b>도스토옙스키</b>예요. 인간 내면의 죄의식을 깊이 파고든 심리소설의 대표작으로 꼽혀요. 작가 자신이 사형 직전까지 갔다가 형 집행 순간에 감형된 경험이 있어요. 죽음을 눈앞에서 겪은 사람이 죄와 벌을 다뤘다는 점이 이 소설의 무게를 설명하는 대목이기도 해요.'
	},
	{
		id: 'tv-206',
		trivia: true,
		category: '문학',
		grade: '고등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '1917년 매일신보에 연재되었으며, 한국 최초의 근대 장편소설로 평가받는 이광수의 작품은?' }],
		type: 'choice',
		choices: ['무정', '님의 침묵', '삼대', '탁류'],
		answerIndex: 0,
		explain: '정답은 <b>무정</b>이에요. 근대적 문체와 자유연애 사상을 담아 한국 근대소설의 출발점으로 평가받아요. 이전 소설이 낭독을 전제로 한 문어체였다면, 무정은 지금 우리가 쓰는 문장에 훨씬 가까워요. 다만 이광수의 후일 행적 때문에 작품과 작가를 어떻게 볼지는 여전히 논쟁거리예요.'
	},
	{
		id: 'tv-207',
		trivia: true,
		category: '문학',
		grade: '고등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '윤동주가 세상을 떠난 뒤인 1948년에 출간된, 「서시」가 실려 있는 유고 시집의 제목은?' }],
		type: 'text',
		answers: ['하늘과 바람과 별과 시', '하늘과바람과별과시'],
		explain: '정답은 <b>하늘과 바람과 별과 시</b>예요. 윤동주는 광복을 몇 달 앞두고 옥사해 생전에 시집을 보지 못했어요. 원고는 친구 정병욱이 고향 집 마루 밑에 숨겨 지켰어요. 일제강점기에 한글 원고를 갖고 있는 것 자체가 위험한 일이었는데, 그 덕에 지금 우리가 읽고 있어요.'
	},
	{
		id: 'tv-208',
		trivia: true,
		category: '문학',
		grade: '고등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '카프카의 소설 「변신」에서 주인공 그레고르 잠자가 어느 날 아침 눈을 떠보니 변해 있던 모습은?' }],
		type: 'choice',
		choices: ['흉측한 벌레', '거대한 쥐', '투명인간', '그림자 인간'],
		answerIndex: 0,
		explain: '정답은 <b>흉측한 벌레</b>예요. 가족을 위해 헌신하던 주인공이 벌레로 변한 뒤 점차 소외되는 과정을 그려요. 카프카는 출판사에 벌레를 그림으로 그리지 말아 달라고 부탁했다고 해요. 원문의 단어도 어떤 벌레인지 특정하지 않아서, 무엇으로 변했는지는 끝까지 흐릿하게 남아요.'
	},
	{
		id: 'tv-209',
		trivia: true,
		category: '문학',
		grade: '어른',
		chip: '문학',
		blocks: [{ kind: 'text', html: '1913년 시집 「기탄잘리」로 노벨문학상을 받으며, 유럽인이 아닌 최초의 수상자가 된 인도의 시인은?' }],
		type: 'text',
		answers: ['타고르', '라빈드라나트 타고르', '라빈드라나트타고르'],
		explain: '정답은 <b>타고르</b>예요. 서양 밖에서 나온 최초의 노벨문학상 수상자이자 아시아인 첫 수상자이기도 해요. 인도와 방글라데시 두 나라의 국가를 모두 그가 지었어요. 한국과도 인연이 있어, 일제강점기에 조선을 동방의 등불이라 부른 짧은 시를 남긴 것으로 알려져 있어요.'
	},
	{
		id: 'tv-210',
		trivia: true,
		category: '문학',
		grade: '어른',
		chip: '문학',
		blocks: [{ kind: 'text', html: '무라카미 하루키의 소설 「노르웨이의 숲」이라는 제목은 어느 영국 밴드의 노래에서 따온 것일까요?' }],
		type: 'choice',
		choices: ['비틀즈', '롤링 스톤스', '퀸', '핑크 플로이드'],
		answerIndex: 0,
		explain: '정답은 비틀즈예요. 그들의 곡 \'Norwegian Wood(This Bird Has Flown)\'에서 제목을 가져왔어요.'
	},
	{
		id: 'tv-211',
		trivia: true,
		category: '문학',
		grade: '어른',
		chip: '문학',
		blocks: [{ kind: 'text', html: '다음 중 셰익스피어의 \'4대 비극\'에 속하지 않는 작품은?' }],
		type: 'choice',
		choices: ['베니스의 상인', '햄릿', '오셀로', '리어왕'],
		answerIndex: 0,
		explain: '정답은 베니스의 상인이에요. 셰익스피어의 4대 비극은 햄릿, 오셀로, 리어왕, 맥베스이고 베니스의 상인은 희극에 가까운 작품이에요.'
	},
	{
		id: 'tv-212',
		trivia: true,
		category: '문학',
		grade: '어른',
		chip: '문학',
		blocks: [{ kind: 'text', html: '노벨위원회가 헤밍웨이에게 노벨문학상을 수여하며 서사 기교의 예로 직접 언급한, 노인과 청새치의 사투를 그린 작품은?' }],
		type: 'choice',
		choices: ['노인과 바다', '무기여 잘 있거라', '누구를 위하여 종은 울리나', '태양은 다시 떠오른다'],
		answerIndex: 0,
		explain: '정답은 노인과 바다예요. 1954년 헤밍웨이의 노벨문학상 수상 사유에 이 작품에서 보여준 서사 기교가 직접 언급됐어요.'
	},
	{
		id: 'tv-215',
		trivia: true,
		category: '예술',
		grade: '초등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '다음 중 관악기가 아닌 것은?' }],
		type: 'choice',
		choices: ['트럼펫', '플루트', '클라리넷', '바이올린'],
		answerIndex: 3,
		explain: '<b>바이올린</b>은 활로 줄을 켜서 소리를 내는 현악기이고, 나머지는 입으로 불어서 소리를 내는 관악기예요. 관악기는 관 속 공기 기둥이 떨려 소리가 나는데, 관이 길수록 낮은 소리가 나요. 트롬본이 관을 밀고 당겨 음을 바꾸는 모습이 그 원리를 가장 눈에 보이게 드러내요.'
	},
	{
		id: 'tv-216',
		trivia: true,
		category: '예술',
		grade: '초등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '우리나라 전통 악기 중 손가락으로 줄을 뜯어 연주하는 대표적인 현악기는?' }],
		type: 'text',
		answers: ['가야금', '가얏고'],
		explain: '<b>가야금</b>은 삼국시대 가야에서 만들어졌다고 전해지며, 오동나무 판 위에 명주실로 된 줄을 얹어 연주해요. 비슷한 악기인 거문고와는 연주법이 달라요. 가야금은 손가락으로 뜯고, 거문고는 술대라는 막대로 쳐요. 소리도 가야금이 맑고 거문고가 낮고 굵어요.'
	},
	{
		id: 'tv-217',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '다음 중 인상주의 화가가 아닌 사람은?' }],
		type: 'choice',
		choices: ['모네', '르누아르', '드가', '렘브란트'],
		answerIndex: 3,
		explain: '렘브란트는 인상주의보다 약 200년 앞선 17세기 네덜란드 바로크 시대의 화가로, 빛과 그림자를 극적으로 표현한 초상화로 유명해요.'
	},
	{
		id: 'tv-218',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '완전히 청력을 잃은 상태에서 작곡하여, 초연 때 청중의 박수 소리조차 듣지 못했다는 일화로 유명한 베토벤의 교향곡은?' }],
		type: 'choice',
		choices: ['교향곡 9번 합창', '교향곡 5번 운명', '교향곡 6번 전원', '교향곡 3번 영웅'],
		answerIndex: 0,
		explain: '1824년 초연 당시 청중의 환호를 듣지 못한 베토벤을 위해 한 연주자가 그를 관객 쪽으로 돌려세워 박수를 보여줬다는 이야기가 전해져요.'
	},
	{
		id: 'tv-219',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '예전에 대한민국 \'국보 1호\'로 지정되었던(현재는 지정번호 제도가 폐지됨) 서울의 성문은?' }],
		type: 'text',
		answers: ['숭례문', '남대문'],
		explain: '<b>숭례문</b>은 조선시대 한양 도성의 정문으로, 흔히 남대문이라는 별칭으로 더 많이 불려요. 이름에는 뜻이 담겨 있어요. 유교의 다섯 덕목을 사대문에 하나씩 넣었는데 남쪽이 예(禮)를 맡아 숭례문이 됐어요. 동쪽은 인(仁)을 넣어 흥인지문이에요.'
	},
	{
		id: 'tv-220',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '입체주의(큐비즘) 화풍을 이끈 화가로, 대표작 \'아비뇽의 처녀들\'을 그린 사람은?' }],
		type: 'choice',
		choices: ['파블로 피카소', '앙리 마티스', '살바도르 달리', '피에트 몬드리안'],
		answerIndex: 0,
		explain: '<b>피카소</b>는 조르주 브라크와 함께 사물을 여러 시점에서 분해해 화면에 담는 입체주의를 개척했어요. 한 화면에 정면과 옆면이 함께 나오는 이유가 그거예요. 눈에 보이는 대로가 아니라 아는 대로 그린다는 발상이라, 사진이 등장한 뒤 회화가 찾아낸 새 길이기도 했어요.'
	},
	{
		id: 'tv-221',
		trivia: true,
		category: '예술',
		grade: '고등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '미켈란젤로가 바티칸 시스티나 성당 천장에 그린, \'아담의 창조\' 장면이 포함된 연작 벽화를 통틀어 무엇이라고 부를까요?' }],
		type: 'choice',
		choices: ['천지창조', '최후의 심판', '최후의 만찬', '수태고지'],
		answerIndex: 0,
		explain: '미켈란젤로는 4년에 걸쳐 높은 비계 위에 서서 고개를 젖힌 채 창세기 이야기를 그렸으며, 훗날 제단 벽에는 \'최후의 심판\'도 따로 그렸어요.'
	},
	{
		id: 'tv-222',
		trivia: true,
		category: '예술',
		grade: '고등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '빛과 어둠의 극적인 대비(키아로스쿠로)를 활용한 화풍으로 이탈리아 바로크 미술을 대표하는 화가는?' }],
		type: 'text',
		answers: ['카라바조'],
		explain: '<b>카라바조</b>는 인물을 어두운 배경 속에서 강한 빛으로 비추듯 그려 사실적이고 극적인 분위기를 만들어냈어요. 성인을 그릴 때도 거리에서 본 듯한 사람을 모델로 써서 당대에는 불경하다는 비난을 받았어요. 무대 조명 같은 그의 빛은 이후 렘브란트를 비롯한 여러 화가에게 이어졌어요.'
	},
	{
		id: 'tv-223',
		trivia: true,
		category: '예술',
		grade: '고등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '뾰족한 첨탑과 아치, 화려한 스테인드글라스로 대표되는 고딕 건축의 걸작으로, 프랑스 파리에 있는 대성당은?' }],
		type: 'text',
		answers: ['노트르담 대성당', '노트르담성당', '파리 노트르담 대성당', '노트르담'],
		explain: '노트르담 대성당은 1163년에 짓기 시작해 약 200년 만에 완성된 프랑스 고딕 건축의 대표작이에요. 「노트르담」은 「우리의 귀부인」, 곧 성모 마리아를 뜻해요. 높은 벽을 바깥에서 받쳐 주는 버팀벽(플라잉 버트레스) 덕분에 벽에 큰 스테인드글라스 창을 낼 수 있었어요. 빅토르 위고의 소설 『노트르담 드 파리』의 배경이기도 하고, 2019년 4월 화재로 첨탑과 지붕이 무너졌다가 2024년 12월 다시 문을 열었어요.'
	},
	{
		id: 'tv-224',
		trivia: true,
		category: '예술',
		grade: '고등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '다음 중 낭만주의 시대의 음악가가 아닌 사람은?' }],
		type: 'choice',
		choices: ['쇼팽', '슈만', '브람스', '바흐'],
		answerIndex: 3,
		explain: '바흐는 낭만주의보다 앞선 18세기 바로크 시대의 작곡가로, 오히려 낭만주의 작곡가들이 그의 음악을 재발견하며 존경을 표했어요.'
	},
	{
		id: 'tv-225',
		trivia: true,
		category: '예술',
		grade: '어른',
		chip: '예술',
		blocks: [{ kind: 'text', html: '공연이 끝난 뒤 관객이 외치는 \'앙코르\'는 어느 나라 말로 \'다시\'라는 뜻일까요?' }],
		type: 'choice',
		choices: ['프랑스어', '이탈리아어', '스페인어', '독일어'],
		answerIndex: 0,
		explain: '정작 프랑스 공연장에서는 앙코르 대신 비스(bis)라는 말을 더 많이 써요. 비스는 라틴어로 두 번이라는 뜻이에요. 영어권에서 프랑스어 앙코르를 가져다 쓰기 시작한 것이 굳어져, 본고장에서는 잘 쓰지 않는 말이 국제 표준처럼 된 셈이에요.'
	},
	{
		id: 'tv-226',
		trivia: true,
		category: '예술',
		grade: '어른',
		chip: '예술',
		blocks: [{ kind: 'text', html: '오페라나 뮤지컬에서 막이 오르기 전, 공연이 시작되기 전에 연주되는 관현악곡을 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['서곡', '간주곡', '소나타', '협주곡'],
		answerIndex: 0,
		explain: '서곡은 공연 전체의 분위기와 주요 선율을 미리 들려주는 역할을 하며, 막과 막 사이에 연주되는 곡은 \'간주곡\'이라 따로 불러요.'
	},
	{
		id: 'tv-227',
		trivia: true,
		category: '예술',
		grade: '어른',
		chip: '예술',
		blocks: [{ kind: 'text', html: '브로드웨이와 함께 세계 양대 공연 중심지로 꼽히는, 뮤지컬 극장이 밀집한 런던의 지역을 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['웨스트엔드', 'West End'],
		explain: '\'오페라의 유령\', \'레미제라블\' 같은 명작 뮤지컬들이 웨스트엔드의 극장에서 수십 년째 장기 공연되고 있어요.'
	},
	{
		id: 'tv-228',
		trivia: true,
		category: '예술',
		grade: '어른',
		chip: '예술',
		blocks: [{ kind: 'text', html: '1995년 시작되어 격년으로 열리는, 국내 최대 규모의 국제 현대미술 전시 행사는?' }],
		type: 'text',
		answers: ['광주비엔날레'],
		explain: '<b>비엔날레</b>는 이탈리아어로 2년마다라는 뜻으로, 격년제로 열리는 대규모 미술 전시를 가리키는 말이에요. 3년마다 열리면 트리엔날레라 불러요. 원조는 1895년 시작된 베네치아 비엔날레이고, 광주비엔날레는 아시아에서 손꼽히는 규모로 자리 잡았어요.'
	},
	{
		id: 'tv-229',
		trivia: true,
		category: '위인',
		grade: '중등',
		chip: '위인',
		blocks: [
			{
				kind: 'text',
				html: '조선의 장영실은 노비 신분에서 종3품 벼슬까지 올랐어요. 그가 만든 것으로 <b>거리에 두고 백성 누구나 시각을 보게 한</b> 물시계의 이름은?'
			}
		],
		type: 'choice',
		choices: ['자격루', '측우기', '혼천의', '앙부일구'],
		answerIndex: 0,
		explain:
			'정답은 자격루! 스스로(自) 시각을 알리는(擊) 물시계(漏)라는 뜻으로, 정해진 시각에 인형이 북과 종을 울려 사람이 지키고 있지 않아도 시간을 알려줬어요. 측우기는 비의 양을, 혼천의는 별의 움직임을, 앙부일구는 해그림자를 재는 기구예요.'
	},
	{
		id: 'tv-230',
		trivia: true,
		category: '위인',
		grade: '초등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '임진왜란 때 거북선을 만들어 왜적을 크게 무찌른 조선의 장군은?' }],
		type: 'choice',
		choices: ['이순신', '원균', '권율', '신립'],
		answerIndex: 0,
		explain: '<b>이순신</b> 장군은 학익진 전법과 거북선으로 한산도대첩, 명량대첩 등에서 왜적을 크게 무찔렀어요. 명량에서는 배 열두 척으로 백 척이 넘는 적을 상대했는데, 물살이 하루에 네 번 방향을 바꾸는 울돌목의 지형을 이용한 싸움이었어요. 무기보다 지형과 때를 읽은 것이 이긴 이유에 가까워요.'
	},
	{
		id: 'tv-231',
		trivia: true,
		category: '위인',
		grade: '초등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '사과나무에서 사과가 떨어지는 것을 보고 만유인력의 법칙을 발견했다고 전해지는 과학자는?' }],
		type: 'choice',
		choices: ['뉴턴', '아인슈타인', '에디슨', '갈릴레이'],
		answerIndex: 0,
		explain: '<b>뉴턴</b>의 사과 일화는 유명하지만 실제로 있었던 일인지는 논쟁이 있어요. 다만 사과가 떨어지는 것과 달이 지구를 도는 것이 같은 힘이라는 발상 자체가 핵심이었어요. 그때까지 하늘의 운동과 땅의 운동은 다른 법칙을 따른다고 믿었기 때문에, 둘을 하나로 묶은 것이 진짜 도약이었어요.'
	},
	{
		id: 'tv-232',
		trivia: true,
		category: '위인',
		grade: '초등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '전구와 축음기 등을 발명해 \'발명왕\'이라 불리는 미국의 발명가는?' }],
		type: 'choice',
		choices: ['에디슨', '테슬라', '벨', '라이트 형제'],
		answerIndex: 0,
		explain: '<b>에디슨</b>은 평생 1000개가 넘는 특허를 낸 것으로 유명해요. 다만 전구를 처음 발명한 사람은 아니에요. 그전에도 빛을 내는 장치는 있었지만 몇 시간 만에 타 버렸고, 에디슨이 한 일은 오래 견디는 필라멘트를 찾아내 실용화한 것이었어요. 수천 가지 재료를 시험한 끝에 나온 결과예요.'
	},
	{
		id: 'tv-233',
		trivia: true,
		category: '위인',
		grade: '중등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '임진왜란 당시 행주산성에서 왜군을 크게 무찌른 \'행주대첩\'을 이끈 조선의 장군은?' }],
		type: 'choice',
		choices: ['권율', '이순신', '김시민', '곽재우'],
		answerIndex: 0,
		explain: '행주대첩은 한산도대첩, 진주대첩과 함께 임진왜란 3대첩으로 꼽혀요. <b>권율</b>이 이끈 이 싸움에서는 성 안의 사람들이 모두 나섰어요. 부녀자들이 치마에 돌을 날라 던졌다는 이야기에서 행주치마라는 말이 나왔다는 설이 널리 알려져 있어요. 다만 그 말은 그전부터 쓰였다는 견해도 있어요.'
	},
	{
		id: 'tv-234',
		trivia: true,
		category: '위인',
		grade: '중등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '워털루 전투에서 패배한 뒤 대서양의 외딴 섬 세인트헬레나로 유배되어 그곳에서 생을 마친 프랑스의 황제는?' }],
		type: 'choice',
		choices: ['나폴레옹', '루이 16세', '루이 필리프', '샤를 10세'],
		answerIndex: 0,
		explain: '<b>나폴레옹</b>은 이전에도 엘바섬에 유배됐다가 탈출한 적이 있는데, 세인트헬레나는 그의 마지막 유배지였어요. 엘바는 이탈리아 앞바다여서 돌아오기 쉬웠지만, 세인트헬레나는 아프리카 서쪽 대서양 한가운데 있는 섬이에요. 같은 실수를 반복하지 않으려고 고른 자리였던 셈이에요.'
	},
	{
		id: 'tv-235',
		trivia: true,
		category: '위인',
		grade: '중등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '다이너마이트를 발명해 얻은 막대한 재산을 인류 공헌자에게 상으로 주라는 유언을 남긴 스웨덴의 발명가는?' }],
		type: 'choice',
		choices: ['노벨', '에디슨', '퀴리', '디젤'],
		answerIndex: 0,
		explain: '그의 유언에 따라 만들어진 상이 오늘날의 <b>노벨</b>상이에요. 유언을 남긴 계기로 알려진 이야기가 있어요. 형이 죽었을 때 신문이 그를 죽은 것으로 착각해 죽음의 상인이 죽었다는 부고를 실었고, 그것을 읽은 노벨이 자신이 어떻게 기억될지를 다시 생각했다고 해요.'
	},
	{
		id: 'tv-236',
		trivia: true,
		category: '위인',
		grade: '중등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '<목민심서>, <경세유표> 등을 지어 조선 후기 실학을 집대성한 인물은?' }],
		type: 'choice',
		choices: ['정약용', '박지원', '이이', '유형원'],
		answerIndex: 0,
		explain: '<b>정약용</b>은 유배지 강진에서 이 저서들을 남겼고, 거중기를 설계해 수원 화성 축조에도 기여했어요. 십팔 년의 유배가 오히려 저술의 시간이 된 셈인데, 남긴 책이 오백 권에 이르러요. 거중기는 도르래를 여러 개 겹쳐 적은 힘으로 무거운 돌을 들어 올리는 장치였어요.'
	},
	{
		id: 'tv-237',
		trivia: true,
		category: '위인',
		grade: '고등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '<종의 기원>을 발표해 자연선택에 의한 진화론을 주장한 영국의 생물학자는?' }],
		type: 'choice',
		choices: ['다윈', '멘델', '파스퇴르', '라마르크'],
		answerIndex: 0,
		explain: '<b>다윈</b>은 갈라파고스 제도를 탐사한 경험을 바탕으로 진화론을 정립했어요. 섬마다 핀치새의 부리 모양이 다른 것을 보고 같은 조상에서 갈라졌다고 생각한 것이 출발이었어요. 다만 책을 내기까지 이십 년을 미뤘는데, 다른 학자가 같은 결론에 이르렀다는 편지를 받고서야 발표를 서둘렀어요.'
	},
	{
		id: 'tv-238',
		trivia: true,
		category: '위인',
		grade: '고등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '프랑스 혁명 당시 공포정치를 주도했으나 결국 반대파에게 체포되어 자신이 보낸 단두대에서 처형된 인물은?' }],
		type: 'choice',
		choices: ['로베스피에르', '당통', '마라', '루이 16세'],
		answerIndex: 0,
		explain: '1794년 테르미도르 반동으로 실각한 <b>로베스피에르</b>는 재판 없이 처형되었어요. 그가 공포정치로 단두대에 보낸 사람이 만 명이 넘었는데, 자신도 같은 방식으로 생을 마쳤어요. 청렴하다는 뜻으로 부패할 수 없는 자라 불리던 인물이 어떻게 그렇게 됐는지가 프랑스 혁명의 오랜 물음이에요.'
	},
	{
		id: 'tv-239',
		trivia: true,
		category: '위인',
		grade: '고등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '살수에서 수나라의 대군을 물리친 \'살수대첩\'의 주인공인 고구려의 장군은?' }],
		type: 'choice',
		choices: ['을지문덕', '연개소문', '강감찬', '양만춘'],
		answerIndex: 0,
		explain: '<b>을지문덕</b>은 수나라 장수 우중문에게 보낸 시로도 유명해요. 그대의 신묘한 계책은 하늘의 이치를 다했다고 치켜세우다가 마지막에 이제 그만 만족하고 돌아가라고 끝맺는 조롱이었어요. 살수대첩에서 수나라 삼십만 대군 중 살아 돌아간 이가 이천여 명에 그쳤다고 전해져요.'
	},
	{
		id: 'tv-240',
		trivia: true,
		category: '위인',
		grade: '고등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '레오나르도 다빈치, 미켈란젤로와 함께 르네상스 3대 거장으로 꼽히며 <아테네 학당>을 그린 화가는?' }],
		type: 'choice',
		choices: ['라파엘로', '보티첼리', '카라바조', '티치아노'],
		answerIndex: 0,
		explain: '<b>라파엘로</b>가 그린 이 그림에는 플라톤과 아리스토텔레스를 비롯한 고대 철학자들이 그려져 있어요. 가운데 두 사람의 손짓이 다른데, 플라톤은 하늘을 가리키고 아리스토텔레스는 땅을 향해요. 이데아를 좇은 쪽과 현실을 관찰한 쪽의 차이를 손 하나로 보여 준 셈이에요.'
	},
	{
		id: 'tv-241',
		trivia: true,
		category: '위인',
		grade: '고등',
		chip: '위인',
		blocks: [{ kind: 'text', html: '우두(소의 천연두)에서 종두법을 개발해 백신의 시대를 연 영국의 의사는?' }],
		type: 'choice',
		choices: ['제너', '파스퇴르', '플레밍', '코흐'],
		answerIndex: 0,
		explain: '백신(vaccine)이라는 단어 자체가 소를 뜻하는 라틴어 vacca에서 유래했어요. <b>제너</b>는 소젖을 짜는 사람들이 천연두에 잘 걸리지 않는다는 소문에서 출발했어요. 소의 약한 천연두를 앓고 나면 사람의 천연두에도 견딘다는 것을 확인했는데, 면역이라는 개념이 세워지기 훨씬 전의 일이에요.'
	},
	{
		id: 'tv-242',
		trivia: true,
		category: '위인',
		grade: '어른',
		chip: '위인',
		blocks: [{ kind: 'text', html: '인간의 욕구가 생리적 욕구부터 자아실현 욕구까지 5단계로 이루어진다는 \'욕구단계설\'을 주장한 심리학자는?' }],
		type: 'choice',
		choices: ['매슬로', '융', '아들러', '스키너'],
		answerIndex: 0,
		explain: '<b>매슬로</b>의 욕구단계설은 흔히 피라미드 모양으로 표현돼요. 다만 매슬로 자신이 피라미드를 그린 적은 없고, 후대의 교재들이 그렇게 정리했어요. 아래 단계가 채워져야만 위로 올라간다는 해석도 원래 주장보다 딱딱하게 굳은 편이어서, 지금은 여러 욕구가 겹쳐 작동한다고 보는 쪽이 많아요.'
	},
	{
		id: 'tv-243',
		trivia: true,
		category: '위인',
		grade: '어른',
		chip: '위인',
		blocks: [{ kind: 'text', html: '대한민국 인물로는 최초로 UN(국제연합) 사무총장을 지낸 인물은?' }],
		type: 'choice',
		choices: ['반기문', '이종욱', '김용', '송상현'],
		answerIndex: 0,
		explain: '이종욱은 WHO 사무총장을, 김용은 세계은행 총재를, 송상현은 국제형사재판소(ICC) 소장을 지낸 한국인들로 반기문의 이력과 헷갈리기 쉬워요.'
	},
	{
		id: 'tv-244',
		trivia: true,
		category: '위인',
		grade: '어른',
		chip: '위인',
		blocks: [{ kind: 'text', html: '\'무의식\'이라는 개념을 이론화하고 정신분석학을 창시한 오스트리아의 정신과 의사는?' }],
		type: 'choice',
		choices: ['프로이트', '융', '아들러', '왓슨'],
		answerIndex: 0,
		explain: '<b>프로이트</b>의 제자였던 융은 이후 독자적인 노선을 걸으며 집단무의식 개념을 제시했어요. 둘이 갈라선 지점이 분명해요. 프로이트는 무의식을 개인이 억눌러 놓은 것으로 본 반면, 융은 인류가 공유하는 층이 그 아래 있다고 보았어요. 신화가 문화권을 넘어 닮아 있다는 것이 융의 근거였어요.'
	},
	{
		id: 'tv-245',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '화재나 응급 환자가 발생했을 때 신고하는 전화번호는?' }],
		type: 'text',
		answers: ['119', '119번'],
		explain: '정답은 119예요. 범죄 신고는 112, 화재·구급은 119로 번호가 나뉘어 있지만, 요즘은 둘 중 아무 번호로 신고해도 서로 연결해 줘요.'
	},
	{
		id: 'tv-246',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '은행에 돈을 저금하면 시간이 지난 뒤 원금에 더해 받는 돈을 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['이자', '세금', '수수료', '배당금'],
		answerIndex: 0,
		explain: '정답은 이자예요. 반대로 은행에서 돈을 빌리면 내가 은행에 이자를 내야 하는데, 보통 빌릴 때 이자율이 저금할 때 받는 이자율보다 훨씬 높아요.'
	},
	{
		id: 'tv-247',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '자동차 도로에서 사람이 안전하게 길을 건널 수 있도록 흰색 줄무늬로 그려 놓은 곳을 무엇이라고 부를까요?' }],
		type: 'choice',
		choices: ['횡단보도', '육교', '인도', '갓길'],
		answerIndex: 0,
		explain: '정답은 횡단보도예요. 신호등이 있는 횡단보도에서는 초록불일 때만 건너야 하고, 신호등이 없는 곳에서도 차가 멈춰 사람이 먼저 건너가도록 되어 있어요.'
	},
	{
		id: 'tv-248',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '국민이 자신을 대표할 사람을 직접 투표로 뽑는 것을 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['선거', '재판', '국무회의', '추첨'],
		answerIndex: 0,
		explain: '정답은 <b>선거</b>예요. 대통령, 국회의원, 시장·도지사 등을 모두 국민이 선거를 통해 직접 뽑아요. 우리 헌법은 선거의 네 원칙을 두고 있어요. 모든 성인이 투표하고(보통), 한 표의 값이 같고(평등), 대리인을 거치지 않고 직접 하며(직접), 누구를 뽑았는지 밝히지 않는다(비밀)는 원칙이에요.'
	},
	{
		id: 'tv-249',
		trivia: true,
		category: '상식',
		grade: '중등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '근로자에게 한 시간 일한 값으로 이보다 적게 줄 수 없는 금액을 국가가 해마다 정해 두는 제도는?' }],
		type: 'choice',
		choices: ['최저임금제', '주 52시간제', '4대보험제도', '연차유급휴가제'],
		answerIndex: 0,
		explain: '정답은 최저임금제예요. 매년 최저임금위원회의 심의를 거쳐 다음 해 최저시급이 새로 정해지며, 이를 어기고 그보다 적게 주면 사업주가 처벌받을 수 있어요.'
	},
	{
		id: 'tv-250',
		trivia: true,
		category: '상식',
		grade: '중등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '지역 주민이 직접 지역의 대표(지방자치단체장·지방의회의원)를 뽑아 그 지역의 살림을 스스로 꾸려나가는 제도를 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['지방자치제', '삼권분립', '다수결원칙', '국민투표제'],
		answerIndex: 0,
		explain: '정답은 지방자치제예요. 우리나라는 1991년 지방의회 선거로 지방자치가 부활했고, 1995년부터는 자치단체장까지 주민이 직접 뽑고 있어요.'
	},
	{
		id: 'tv-251',
		trivia: true,
		category: '상식',
		grade: '중등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '여러 사람이 돈(자본)을 나누어 투자하고, 그 몫만큼 \'주식\'을 나눠 갖는 회사 형태를 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['주식회사', '협동조합', '개인사업자', '다국적기업'],
		answerIndex: 0,
		explain: '정답은 주식회사예요. 회사 이름 앞이나 뒤에 흔히 붙는 \'(주)\'가 바로 주식회사라는 뜻이며, 주주는 투자한 만큼만 책임지는 \'유한책임\'이 원칙이에요.'
	},
	{
		id: 'tv-252',
		trivia: true,
		category: '상식',
		grade: '중등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '다음 중 법으로 정해진 대한민국의 \'국경일\'이 아닌 것은?' }],
		type: 'choice',
		choices: ['삼일절', '광복절', '개천절', '현충일'],
		answerIndex: 3,
		explain: '정답은 현충일이에요. 국경일은 삼일절·제헌절·광복절·개천절·한글날 5개뿐이고, 현충일은 나라를 위해 희생한 분들을 기리는 \'기념일\'로 국경일과는 법적으로 구분돼요.'
	},
	{
		id: 'tv-253',
		trivia: true,
		category: '상식',
		grade: '고등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '하나의 사건에 대해 급이 다른 법원에서 최대 세 번까지 재판을 받을 수 있도록 한 우리나라의 재판 제도는?' }],
		type: 'choice',
		choices: ['삼심제', '이심제', '단심제', '재심제'],
		answerIndex: 0,
		explain: '정답은 삼심제예요. 1심 판결에 불복하면 항소해 2심(고등법원 등)을, 2심에도 불복하면 상고해 3심인 대법원의 판단을 받을 수 있어요.'
	},
	{
		id: 'tv-254',
		trivia: true,
		category: '상식',
		grade: '고등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '법률이 헌법에 어긋나는지를 심판하고, 대통령 탄핵 심판 등을 담당하는 우리나라의 최고 헌법 수호기관은?' }],
		type: 'choice',
		choices: ['헌법재판소', '대법원', '국회', '감사원'],
		answerIndex: 0,
		explain: '정답은 헌법재판소예요. 일반 재판의 최종심은 대법원이 맡지만, \'법이 헌법에 맞는지\'를 따지는 위헌법률심판·탄핵심판 등은 헌법재판소의 몫이라 자주 헷갈려요.'
	},
	{
		id: 'tv-255',
		trivia: true,
		category: '상식',
		grade: '고등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '일정 기간이 지나면 국가가 특정 범죄에 대해 형사처벌(기소)할 권리를 잃게 되는 제도를 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['공소시효', '소멸시효', '취득시효', '제척기간'],
		answerIndex: 0,
		explain: '정답은 공소시효예요. 소멸시효는 오랫동안 권리를 행사하지 않으면 그 권리(주로 채권) 자체가 사라지는 민사상의 제도라, 이름은 비슷해도 적용 영역이 달라요.'
	},
	{
		id: 'tv-256',
		trivia: true,
		category: '상식',
		grade: '고등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '일반 국민이 배심원으로 참여해 형사재판에서 유·무죄에 대한 의견을 내지만, 그 평결에 법적 구속력은 없는 우리나라의 제도는?' }],
		type: 'choice',
		choices: ['국민참여재판', '국민소환제', '국민발안제', '국민투표제'],
		answerIndex: 0,
		explain: '정답은 국민참여재판이에요. 2008년 도입된 제도로, 미국 배심제와 달리 배심원의 평결은 판사를 구속하지 않는 \'권고적 효력\'만 가진다는 점이 큰 차이예요.'
	},
	{
		id: 'tv-257',
		trivia: true,
		category: '상식',
		grade: '어른',
		chip: '상식',
		blocks: [{ kind: 'text', html: '2023년 6월부터 법적으로 통일되어, 이제 실생활에서 나이를 셀 때 쓰이는 계산법은?' }],
		type: 'choice',
		choices: ['만 나이', '세는 나이', '연 나이', '띠 나이'],
		answerIndex: 0,
		explain: '정답은 만 나이예요. 태어난 날 0살로 시작해 생일마다 한 살씩 늘어나는 방식으로, 법 시행 전까지 쓰던 \'세는 나이\'보다 한두 살 어려지는 경우가 많았어요.'
	},
	{
		id: 'tv-258',
		trivia: true,
		category: '상식',
		grade: '어른',
		chip: '상식',
		blocks: [{ kind: 'text', html: '부가가치세처럼, 세금을 내는 사람과 실제로 그 부담을 지는 사람이 다른 세금을 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['간접세', '직접세', '목적세', '종합소득세'],
		answerIndex: 0,
		explain: '정답은 간접세예요. 물건을 살 때 가격에 포함된 부가가치세는 판매자가 대신 신고·납부하지만, 실제로 그 돈을 부담하는 건 물건을 산 소비자예요.'
	},
	{
		id: 'tv-259',
		trivia: true,
		category: '상식',
		grade: '어른',
		chip: '상식',
		blocks: [{ kind: 'text', html: '매년 초, 지난 한 해 동안 낸 근로소득세를 다시 계산해 더 낸 세금은 돌려받고 덜 낸 세금은 추가로 내는 절차를 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['연말정산', '년말정산'],
		explain: '정답은 연말정산이에요. 매달 월급에서 미리 뗀 세금은 대략적인 추정치라, 연말정산을 통해 실제 소득과 각종 공제를 반영해 세금을 정확히 다시 맞춰요.'
	},
	{
		id: 'tv-260',
		trivia: true,
		category: '상식',
		grade: '어른',
		chip: '상식',
		blocks: [{ kind: 'text', html: '공휴일이 토요일이나 다른 공휴일과 겹칠 때, 평일 하루를 대신 쉬게 해주는 제도를 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['대체공휴일제도', '임시공휴일제도', '탄력근무제', '선택적근로시간제'],
		answerIndex: 0,
		explain: '정답은 대체공휴일제도예요. 처음엔 설·추석·어린이날에만 적용됐지만, 이후 확대돼 대부분의 공휴일이 겹치면 대체공휴일이 지정돼요.'
	},
	{
		id: 'tv-261',
		trivia: true,
		category: '스포츠',
		grade: '초등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '올림픽은 몇 년마다 한 번씩 열릴까요?' }],
		type: 'choice',
		choices: ['2년', '4년', '6년', '8년'],
		answerIndex: 1,
		explain: '정답은 <b>4년</b>! 하계와 동계 올림픽이 번갈아 열려서 실제로는 2년마다 올림픽 소식을 들을 수 있어요. 원래는 같은 해에 함께 열렸는데 1994년부터 2년씩 어긋나게 바꿨어요. 고대 그리스에서도 4년마다 열었고, 그 4년 간격 자체를 올림피아드라 부르며 연도를 세는 단위로 썼어요.'
	},
	{
		id: 'tv-262',
		trivia: true,
		category: '스포츠',
		grade: '초등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '축구 경기에서 골키퍼를 포함해 한 팀은 몇 명이 뛸까요?' }],
		type: 'choice',
		choices: ['9명', '10명', '11명', '12명'],
		answerIndex: 2,
		explain: '정답은 <b>11명</b>! 그래서 축구를 일레븐이라고 부르기도 해요. 19세기 영국 기숙학교에서 한 방에 지내던 학생 수가 열 명에 사감 한 명이라 그 인원으로 팀을 짰다는 이야기가 전해져요. 확실한 기록은 아니지만, 크리켓도 11명이라 그 영향을 받았다는 설명이 더 유력해요.'
	},
	{
		id: 'tv-263',
		trivia: true,
		category: '스포츠',
		grade: '초등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '야구에서 투수가 던진 공에 스트라이크 판정을 3번 받으면 타자는 무엇이 될까요?' }],
		type: 'text',
		answers: ['삼진', '삼진아웃', '스트라이크아웃'],
		explain: '정답은 <b>삼진</b>! 스트라이크 3개가 모이면 타자는 아웃되고, 이를 삼진이라 불러요. 영어로는 스트라이크 아웃이라 하는데, 야구 기록지에는 K로 적어요. 스트라이크의 첫 글자 S는 희생번트 등 다른 기록에 이미 쓰이고 있어서 마지막 글자를 가져다 쓴 거예요.'
	},
	{
		id: 'tv-264',
		trivia: true,
		category: '스포츠',
		grade: '초등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '태권도는 어느 나라에서 만들어진 스포츠예요?' }],
		type: 'text',
		answers: ['한국', '대한민국', '코리아'],
		explain: '정답은 <b>한국</b>! 태권도는 우리나라에서 만들어져 올림픽 정식종목이 된 자랑스러운 무술이에요. 2000년 시드니 올림픽에서 처음 정식종목이 됐고, 그전 1988년 서울과 1992년 바르셀로나에서는 시범종목이었어요. 심판 구호를 우리말로 쓰는 몇 안 되는 국제 종목이기도 해요.'
	},
	{
		id: 'tv-265',
		trivia: true,
		category: '스포츠',
		grade: '중등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '고대 그리스에서 멈췄던 올림픽을 근대에 다시 부활시킨 프랑스인은 누구일까요?' }],
		type: 'text',
		answers: ['쿠베르탱', '피에르 드 쿠베르탱', '드 쿠베르탱', '피에르 쿠베르탱'],
		explain: '정답은 <b>피에르 드 쿠베르탱</b>! 그가 만든 국제올림픽위원회(IOC)는 지금도 올림픽을 주관하고 있어요. 프랑스가 전쟁에서 진 뒤 젊은이들의 체력을 길러야 한다고 생각한 것이 출발점이었어요. 1500년 가까이 끊겨 있던 대회를 1896년 아테네에서 다시 열었어요.'
	},
	{
		id: 'tv-266',
		trivia: true,
		category: '스포츠',
		grade: '중등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '배구에서 한 세트를 이기려면 몇 점을 먼저 얻어야 할까요? (2점차 필요, 마지막 5세트는 제외)' }],
		type: 'choice',
		choices: ['15점', '21점', '25점', '30점'],
		answerIndex: 2,
		explain: '정답은 <b>25점</b>! 다만 마지막 5세트는 15점만 먼저 내면 승리해요. 예전에는 서브권을 가진 팀만 점수를 낼 수 있어서 경기가 한없이 길어지곤 했는데, 1999년부터 누가 서브를 넣든 랠리를 이기면 점수가 나는 방식으로 바뀌면서 지금의 25점 제도가 자리 잡았어요.'
	},
	{
		id: 'tv-267',
		trivia: true,
		category: '스포츠',
		grade: '중등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '축구 경기의 전반전과 후반전은 각각 몇 분일까요?' }],
		type: 'choice',
		choices: ['30분', '40분', '45분', '50분'],
		answerIndex: 2,
		explain: '정답은 <b>45분</b>! 전후반 90분에 추가시간(인저리타임)이 더해져 경기가 조금씩 길어지기도 해요. 축구 시계는 부상이나 교체로 멈추지 않고 계속 흐르기 때문에, 그렇게 낭비된 시간을 심판이 재량으로 뒤에 붙여 줘요. 농구나 배구처럼 시계를 멈추는 종목과 다른 점이에요.'
	},
	{
		id: 'tv-268',
		trivia: true,
		category: '스포츠',
		grade: '중등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '마라톤의 정식 거리는 몇 km예요?' }],
		type: 'choice',
		choices: ['40km', '42.195km', '45km', '50km'],
		answerIndex: 1,
		explain: '정답은 <b>42.195km</b>! 1908년 런던 올림픽 때 정해진 거리가 이후 국제 표준으로 굳어졌어요. 원래 26마일로 계획했는데 왕실 가족이 출발을 보고 결승선도 관람석 앞에서 보고 싶어 해서 385야드를 더 늘렸다고 전해져요. 그 어정쩡한 숫자가 100년 넘게 세계 표준이 된 셈이에요.'
	},
	{
		id: 'tv-269',
		trivia: true,
		category: '스포츠',
		grade: '고등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '투수가 상대팀에게 안타는 하나도 내주지 않았지만 볼넷 등으로 출루를 허용해 퍼펙트게임을 놓친 경기를 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['노히트노런', '노히트 노런', '노히트노런 게임'],
		explain: '정답은 <b>노히트노런</b>! 안타 0개면 노히트노런, 여기에 출루까지 하나도 안 내줘야 퍼펙트게임이 돼요. 볼넷이나 몸에 맞는 공, 수비 실책으로 나간 주자가 하나라도 있으면 퍼펙트가 아니에요. 그래서 퍼펙트게임은 메이저리그 150년 역사에서도 스무 번 남짓밖에 나오지 않았어요.'
	},
	{
		id: 'tv-270',
		trivia: true,
		category: '스포츠',
		grade: '고등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '국제 규격 배드민턴 셔틀콕은 몇 개의 깃털로 만들어질까요?' }],
		type: 'choice',
		choices: ['12개', '14개', '16개', '18개'],
		answerIndex: 2,
		explain: '정답은 <b>16개</b>! 거위 깃털 16개를 코르크에 꽂아 만드는 게 정식 규격이에요. 깃털은 모두 한쪽 날개에서만 뽑아 써요. 왼쪽과 오른쪽 깃털은 휘어진 방향이 반대라 섞으면 회전이 흐트러지기 때문이에요. 셔틀콕이 날아가면서 스스로 도는 것도 이 덕분이에요.'
	},
	{
		id: 'tv-271',
		trivia: true,
		category: '스포츠',
		grade: '고등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '펜싱 종목 중 머리를 포함한 상반신 전체가 공격 대상인 종목은?' }],
		type: 'choice',
		choices: ['플뢰레', '에페', '사브르', '셋 다 해당'],
		answerIndex: 2,
		explain: '정답은 <b>사브르</b>! 플뢰레는 몸통만, 에페는 전신, 사브르는 상반신(머리 포함)이 공격 대상이에요. 사브르가 기병이 쓰던 휘어진 칼에서 왔기 때문이에요. 말을 탄 채로는 상대의 다리를 베기 어렵고 위쪽만 닿으니, 그 조건이 그대로 규칙으로 남았어요.'
	},
	{
		id: 'tv-272',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '복싱 체급 중 몸무게 제한이 없는 최중량급을 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['헤비급', '헤비급(최중량급)'],
		explain: '정답은 <b>헤비급</b>! 체급 중 유일하게 상한선이 없어서 몸집이 큰 선수들의 무대예요. 체급을 나누는 이유는 공정함 때문인데, 맨 위 칸만은 위를 열어 둔 셈이에요. 아래로는 라이트급·웰터급·미들급 순으로 촘촘히 나뉘어 몇 킬로그램 차이로도 급이 갈려요.'
	},
	{
		id: 'tv-273',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '골프에서 정해진 타수(파)보다 2타 적게 홀을 마치면 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['이글'],
		explain: '정답은 <b>이글</b>! 1타 적으면 버디, 2타 적으면 이글, 3타 적으면 앨버트로스라고 불러요. 새 이름이 붙은 데는 순서가 있어요. 20세기 초 미국에서 아주 좋은 샷을 새처럼 훌륭하다는 뜻으로 버디라 부른 것이 시작이었고, 더 좋은 결과에는 더 큰 새 이름을 붙여 나간 거예요.'
	},
	{
		id: 'tv-274',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '\'농구 황제\'라는 별명으로 불리는 은퇴한 미국 농구선수는 누구일까요?' }],
		type: 'text',
		answers: ['마이클 조던', '조던', '마이클조던'],
		explain: '정답은 <b>마이클 조던</b>! 시카고 불스에서 6번의 NBA 우승을 이끈 전설적인 선수예요. 우승 여섯 번을 두 번에 나눠 세 번씩 이뤘는데, 그 사이에 야구 선수로 전향했다가 돌아온 공백이 있었어요. 그가 신은 신발이 스포츠 브랜드의 판도를 바꿔 놓기도 했어요.'
	},
	{
		id: 'tv-275',
		trivia: true,
		category: '스포츠',
		grade: '중등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '한 선수가 한 경기에서 3골을 넣는 것을 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['해트트릭', '해트트릭골', '햇트릭'],
		explain: '정답은 <b>해트트릭</b>! 원래 크리켓에서 유래한 용어인데 지금은 축구에서 더 유명하게 쓰여요. 크리켓에서 공 세 개로 타자 셋을 연달아 잡아낸 선수에게 클럽이 모자(hat)를 선물하던 관습에서 나왔어요. 모자를 준다는 말이 그대로 기록 이름이 된 셈이에요.'
	},
	{
		id: 'tv-276',
		trivia: true,
		category: '영화드라마',
		grade: '초등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '애니메이션 영화 \'겨울왕국\'의 주인공 엘사가 가진 마법의 힘은?' }],
		type: 'choice',
		choices: ['불', '얼음과 눈', '바람', '물'],
		answerIndex: 1,
		explain: '엘사는 손끝에서 눈과 얼음을 만들어내는 마법의 힘을 갖고 태어났어요. 노래 \'Let It Go\'는 엘사가 이 힘을 더 이상 숨기지 않기로 결심하며 부르는 곡이에요.'
	},
	{
		id: 'tv-277',
		trivia: true,
		category: '영화드라마',
		grade: '초등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'알라딘\'에서 요술램프 속에 살며 주인의 소원을 들어주는 파란 요정의 이름은?' }],
		type: 'text',
		answers: ['지니', 'Genie'],
		explain: '지니는 램프의 주인에게 소원 세 가지를 들어주지만, 죽은 사람을 살리거나 누군가를 사랑에 빠지게 하는 소원은 들어줄 수 없다는 규칙이 있어요.'
	},
	{
		id: 'tv-278',
		trivia: true,
		category: '영화드라마',
		grade: '초등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'토이 스토리\'의 장난감들은 언제 살아 움직일까요?' }],
		type: 'choice',
		choices: ['사람이 보지 않을 때', '밤 12시가 되면', '비가 오는 날에만', '주인이 잠들었을 때만'],
		answerIndex: 0,
		explain: '장난감들은 사람이 지켜보지 않는 순간에만 움직이며, 사람이 나타나면 재빨리 원래 자리로 돌아가 가만히 있는 척해요.'
	},
	{
		id: 'tv-279',
		trivia: true,
		category: '영화드라마',
		grade: '초등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '한국 애니메이션 캐릭터 \'뽀로로\'는 어떤 동물이에요?' }],
		type: 'choice',
		choices: ['곰', '펭귄', '여우', '토끼'],
		answerIndex: 1,
		explain: '<b>뽀로로</b>는 헬리콥터를 타고 날아다니는 것을 좋아하는 아기 펭귄으로, 뽀롱뽀롱 뽀로로 주제가로도 유명해요. 남극에 사는 펭귄이 눈 덮인 숲마을에 산다는 설정인데, 친구들도 북극곰·비버·공룡으로 사는 곳이 제각각이에요. 2003년 첫 방영 이후 100개가 넘는 나라에 수출됐어요.'
	},
	{
		id: 'tv-280',
		trivia: true,
		category: '영화드라마',
		grade: '중등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'기생충\'으로 미국 아카데미 시상식에서 감독상을 받은 한국인 감독은?' }],
		type: 'text',
		answers: ['봉준호'],
		explain: '봉준호 감독은 \'기생충\'으로 아카데미 감독상뿐 아니라 작품상까지 받으며, 비영어 영화 최초로 작품상을 수상하는 역사를 썼어요.'
	},
	{
		id: 'tv-281',
		trivia: true,
		category: '영화드라마',
		grade: '중등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '조선시대 실존 의녀의 기록을 바탕으로 만든 2003년 사극에서, 궁중 최고의 의녀이자 요리 실력자로 성장하는 주인공의 이름은?' }],
		type: 'text',
		answers: ['장금', '서장금', '장금이'],
		explain: '\'대장금\'은 조선시대 실존 인물 \'장금\'의 짧은 기록을 바탕으로 상상력을 더해 만든 드라마로, 아시아 여러 나라에서 큰 인기를 끌었어요.'
	},
	{
		id: 'tv-282',
		trivia: true,
		category: '영화드라마',
		grade: '중등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'타이타닉\'에서 레오나르도 디카프리오와 함께 남녀 주인공을 연기한 배우는?' }],
		type: 'choice',
		choices: ['케이트 윈슬렛', '니콜 키드먼', '줄리아 로버츠', '메릴 스트립'],
		answerIndex: 0,
		explain: '케이트 윈슬렛은 이 영화에서 \'로즈\' 역을 맡았으며, 물속 촬영을 반복하며 저체온증에 시달릴 정도로 힘든 촬영을 소화했다고 알려져 있어요.'
	},
	{
		id: 'tv-283',
		trivia: true,
		category: '영화드라마',
		grade: '중등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'해리포터\' 시리즈에서 주인공 해리가 다니는 마법 학교의 이름은?' }],
		type: 'text',
		answers: ['호그와트'],
		explain: '호그와트는 그리핀도르, 슬리데린, 후플푸프, 래번클로 네 기숙사로 나뉘며, 학생들은 입학 시 \'기숙사 배정 모자\'를 통해 소속이 정해져요.'
	},
	{
		id: 'tv-284',
		trivia: true,
		category: '영화드라마',
		grade: '고등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'반지의 제왕\'에서 절대반지를 파괴하기 위해 원정대가 향하는 화산의 이름은?' }],
		type: 'choice',
		choices: ['운명의 산', '헬름 협곡', '모리아 광산', '깊은골'],
		answerIndex: 0,
		explain: '\'운명의 산\'(오로드루인)은 절대반지가 만들어진 곳으로, 오직 그곳의 불길에 던져야만 반지를 완전히 없앨 수 있어요.'
	},
	{
		id: 'tv-285',
		trivia: true,
		category: '영화드라마',
		grade: '고등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '샤워 장면 살인 신으로 유명한, 알프레드 히치콕 감독의 대표적인 스릴러 영화는?' }],
		type: 'choice',
		choices: ['싸이코', '이창', '현기증', '새'],
		answerIndex: 0,
		explain: '1960년 작 \'싸이코\'의 샤워실 살인 장면은 짧은 시간 동안 수십 개의 컷을 빠르게 편집해 만든 것으로, 영화사에서 가장 자주 연구되는 장면 중 하나예요.'
	},
	{
		id: 'tv-286',
		trivia: true,
		category: '영화드라마',
		grade: '고등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'대부\'에서 말론 브란도가 연기한 마피아 패밀리의 보스 이름은?' }],
		type: 'text',
		answers: ['비토 콜레오네', '돈 콜레오네', '비토 꼴레오네'],
		explain: '말론 브란도는 이 배역을 위해 볼 안에 솜을 넣어 특유의 걸걸한 목소리를 만들어냈고, 이 연기로 아카데미 남우주연상을 받았어요.'
	},
	{
		id: 'tv-287',
		trivia: true,
		category: '영화드라마',
		grade: '고등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '칸 영화제 최고상인 황금종려상을 한국 영화 최초로 수상한 작품은?' }],
		type: 'choice',
		choices: ['기생충', '올드보이', '박쥐', '시'],
		answerIndex: 0,
		explain: '\'기생충\'은 2019년 칸 영화제에서 황금종려상을 받았으며, 이는 한국 영화 최초의 수상 기록이에요. 참고로 \'올드보이\'는 심사위원대상을 받았어요.'
	},
	{
		id: 'tv-288',
		trivia: true,
		category: '영화드라마',
		grade: '초등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 시작 전, 앞으로 개봉할 영화를 짧게 소개하기 위해 상영하는 홍보 영상을 부르는 말은?' }],
		type: 'text',
		answers: ['예고편', '트레일러'],
		explain: '예고편(트레일러)이라는 이름은 과거 미국에서 본편 상영이 끝난 뒤(trail) 다음 영화 광고를 붙였던 관행에서 유래했다는 설이 있어요.'
	},
	{
		id: 'tv-289',
		trivia: true,
		category: '영화드라마',
		grade: '중등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화나 드라마의 결말·반전 등 중요한 내용을 미리 알려주어 재미를 떨어뜨리는 행위를 가리키는 말은?' }],
		type: 'text',
		answers: ['스포일러'],
		explain: '\'망치다(spoil)\'라는 단어에서 나온 말로, 요즘은 예고편조차 스포일러라며 꺼리는 관객이 늘면서 \'노 스포\' 문화가 자리 잡았어요.'
	},
	{
		id: 'tv-290',
		trivia: true,
		category: '영화드라마',
		grade: '어른',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '드라마나 영화 속에 특정 상품을 자연스럽게 등장시켜 광고 효과를 노리는 마케팅 기법은?' }],
		type: 'choice',
		choices: ['PPL', 'OTT', 'VOD', 'IP'],
		answerIndex: 0,
		explain: 'PPL은 \'Product Placement\'의 줄임말로, 등장인물이 마시는 음료나 타는 자동차 브랜드가 화면에 잘 보이도록 배치하는 것이 대표적인 예예요.'
	},
	{
		id: 'tv-291',
		trivia: true,
		category: '영화드라마',
		grade: '어른',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '한국에서 만 19세 미만은 관람할 수 없는 영화에 붙는 공식 등급 명칭은?' }],
		type: 'text',
		answers: ['청소년관람불가'],
		explain: '한국의 영화 등급은 전체관람가·12세이상관람가·15세이상관람가·청소년관람불가·제한상영가의 5단계로 나뉘며, 등급 분류는 영상물등급위원회가 담당해요.'
	},
	{
		id: 'tv-292',
		trivia: true,
		category: '음악',
		grade: '초등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '대한민국 애국가를 작곡한 사람은 누구일까요?' }],
		type: 'text',
		answers: ['안익태'],
		explain: '정답은 안익태예요. 원래는 스코틀랜드 민요 \'올드 랭 사인\' 곡조에 맞춰 부르다가, 안익태가 새로 작곡한 선율로 바뀌었어요.'
	},
	{
		id: 'tv-293',
		trivia: true,
		category: '음악',
		grade: '초등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '바이올린은 다음 중 어떤 종류의 악기에 속할까요?' }],
		type: 'choice',
		choices: ['현악기', '관악기', '타악기', '건반악기'],
		answerIndex: 0,
		explain: '정답은 <b>현악기</b>예요. 현을 활로 문질러 소리를 내며, 첼로·비올라도 같은 현악기 가족이에요. 넷은 크기만 다를 뿐 구조가 같은데, 몸통이 클수록 낮은 소리가 나요. 바이올린·비올라·첼로·콘트라베이스 순으로 커지고, 그 순서가 그대로 높은 음에서 낮은 음으로 이어져요.'
	},
	{
		id: 'tv-294',
		trivia: true,
		category: '음악',
		grade: '초등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '오선지 위에 그려서 음의 높낮이와 길이를 함께 나타내는 기호를 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['음표', '쉼표', '박자표', '조표'],
		answerIndex: 0,
		explain: '정답은 <b>음표</b>예요. 쉼표는 쉬는 길이만 나타낼 뿐 음의 높낮이는 나타내지 않는다는 점이 달라요. 음표는 위치로 높이를, 머리와 꼬리 모양으로 길이를 동시에 적어요. 한 기호에 두 정보를 담는 방식이라, 이것 하나로 악보가 성립해요.'
	},
	{
		id: 'tv-295',
		trivia: true,
		category: '음악',
		grade: '초등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '그룹 방탄소년단(BTS)은 모두 몇 명의 멤버로 이루어져 있을까요?' }],
		type: 'choice',
		choices: ['5명', '6명', '7명', '8명'],
		answerIndex: 2,
		explain: '정답은 <b>7명</b>이에요. RM, 진, 슈가, 제이홉, 지민, 뷔, 정국으로 구성되어 있어요. 팀 이름은 처음에 총알을 막아낸다는 뜻이었는데, 2017년부터 영어 이름을 Beyond the Scene으로 함께 쓰면서 뜻을 하나 더 얹었어요. 약자는 그대로 두고 의미만 넓힌 셈이에요.'
	},
	{
		id: 'tv-296',
		trivia: true,
		category: '음악',
		grade: '중등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '다음 중 \'고전주의\' 시대를 대표하는 작곡가는 누구일까요?' }],
		type: 'choice',
		choices: ['모차르트', '바흐', '쇼팽', '드뷔시'],
		answerIndex: 0,
		explain: '정답은 <b>모차르트</b>예요. 바흐는 바로크, 쇼팽은 낭만주의, 드뷔시는 인상주의 시대의 작곡가예요. 고전주의는 대략 18세기 후반으로, 형식의 균형을 중시한 시기예요. 베토벤은 그 끝자락에 서서 낭만주의로 넘어가는 다리 역할을 했기 때문에 어느 쪽으로도 분류되곤 해요.'
	},
	{
		id: 'tv-298',
		trivia: true,
		category: '음악',
		grade: '중등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '오케스트라에서 지휘자 다음으로 단원들을 이끄는, 제1바이올린 수석 연주자를 부르는 말은?' }],
		type: 'text',
		answers: ['악장', '콘서트마스터', '콘서트 마스터'],
		explain: '정답은 <b>악장(콘서트마스터)</b>예요. 지휘자와 단원 사이를 조율하며 연주 전 조율을 이끄는 역할도 해요. 연주 시작 전 오보에가 내는 라 음에 모두가 악기를 맞추는데, 그 신호를 주는 사람이 악장이에요. 오보에가 기준이 된 것은 온도나 습도에 음높이가 잘 흔들리지 않아서예요.'
	},
	{
		id: 'tv-299',
		trivia: true,
		category: '음악',
		grade: '중등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '다음 중 \'목관악기\'가 아닌 것은?' }],
		type: 'choice',
		choices: ['플루트', '클라리넷', '오보에', '트럼펫'],
		answerIndex: 3,
		explain: '정답은 <b>트럼펫</b>이에요. 트럼펫은 금속으로 만들어 입술 떨림으로 소리 내는 금관악기예요. 목관과 금관을 가르는 기준은 재료가 아니라 소리를 내는 방식이에요. 색소폰은 금속으로 만들지만 리드가 떨려 소리가 나므로 목관으로 분류돼요. 이름에 속기 쉬운 대목이에요.'
	},
	{
		id: 'tv-300',
		trivia: true,
		category: '음악',
		grade: '고등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '\'독일 음악의 3대 B\'로 불리는 작곡가가 아닌 사람은?' }],
		type: 'choice',
		choices: ['바흐', '베토벤', '브람스', '모차르트'],
		answerIndex: 3,
		explain: '정답은 <b>모차르트</b>예요. 바흐·베토벤·브람스는 성이 모두 B로 시작해 3대 B라 불려요. 19세기 지휘자 한스 폰 뷜로가 묶어 부른 것이 굳어졌어요. 세 사람이 활동한 시기는 바로크·고전·낭만으로 다 다른데, 독일 음악의 큰 줄기를 한 명씩 대표한다는 뜻이 담겨 있어요.'
	},
	{
		id: 'tv-301',
		trivia: true,
		category: '음악',
		grade: '고등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '1990년부터 함께 공연하며 \'세계 3대 테너\'로 불렸던 성악가가 아닌 사람은?' }],
		type: 'choice',
		choices: ['루치아노 파바로티', '플라시도 도밍고', '호세 카레라스', '안드레아 보첼리'],
		answerIndex: 3,
		explain: '정답은 <b>안드레아 보첼리</b>예요. 3대 테너는 파바로티·도밍고·카레라스이며, 보첼리는 이후 세대의 성악가예요. 셋이 함께 선 첫 무대는 1990년 이탈리아 월드컵 전야 공연이었어요. 백혈병에서 회복한 카레라스를 축하하려고 두 사람이 모인 자리가 시작이었어요.'
	},
	{
		id: 'tv-302',
		trivia: true,
		category: '음악',
		grade: '고등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '다음 중 현재까지 전승되는 판소리 5마당에 속하지 않는 것은?' }],
		type: 'choice',
		choices: ['춘향가', '흥보가', '적벽가', '배비장전'],
		answerIndex: 3,
		explain: '정답은 <b>배비장전</b>이에요. 원래 판소리 열두마당 중 하나였지만 소리(창)는 전해지지 않고 이야기만 남았어요. 지금 전승되는 다섯은 춘향가·심청가·흥부가·수궁가·적벽가예요. 열둘에서 다섯으로 줄어든 것은 소리를 이어 부를 사람이 끊기면 그대로 사라지는 구전 예술의 특성 때문이에요.'
	},
	{
		id: 'tv-303',
		trivia: true,
		category: '음악',
		grade: '고등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '국악기 해금은 몇 개의 줄로 연주하는 악기일까요?' }],
		type: 'text',
		answers: ['2개', '2줄', '두 개', '둘', '2'],
		explain: '정답은 <b>2개</b>예요. 활로 현 사이를 문질러 소리 내며, 서양 악기 중 첼로와 음역이 비슷해요. 활이 현 위를 지나지 않고 두 줄 사이에 끼워져 있는 것이 특징이에요. 그래서 활을 바깥으로 밀면 한 줄이, 안으로 당기면 다른 줄이 울려요. 지판이 없어 손가락 힘으로 음높이를 잡아요.'
	},
	{
		id: 'tv-305',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [{ kind: 'text', html: '우리나라 대중가요 장르인 \'트로트\'라는 이름은 영어의 어떤 단어에서 유래했을까요?' }],
		type: 'choice',
		choices: ['폭스트롯(foxtrot)', '스윙(swing)', '재즈(jazz)', '록(rock)'],
		answerIndex: 0,
		explain: '정답은 <b>폭스트롯</b>이에요. 20세기 초 유행한 사교댄스 폭스트롯의 리듬에서 이름을 따왔어요. 여우가 걷는 걸음처럼 경쾌하다고 해서 붙은 이름인데, 그 4박자 리듬이 일본을 거쳐 들어오며 우리 대중가요의 한 갈래가 됐어요. 쿵짝쿵짝 하는 박자가 그 흔적이에요.'
	},
	{
		id: 'tv-306',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [{ kind: 'text', html: '다음 중 비틀즈(The Beatles)의 멤버가 아닌 사람은?' }],
		type: 'choice',
		choices: ['존 레논', '폴 매카트니', '믹 재거', '링고 스타'],
		answerIndex: 2,
		explain: '정답은 <b>믹 재거</b>예요. 그는 라이벌 밴드로 꼽히는 롤링 스톤스의 보컬이에요. 비틀즈는 존 레논, 폴 매카트니, 조지 해리슨, 링고 스타 넷이에요. 두 밴드는 같은 시기 영국에서 활동했지만 서로 곡을 주고받기도 했을 만큼 실제로는 사이가 나쁘지 않았어요.'
	},
	{
		id: 'tv-307',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [{ kind: 'text', html: '뮤지컬 \'오페라의 유령\'을 작곡한 사람은 누구일까요?' }],
		type: 'choice',
		choices: ['앤드루 로이드 웨버', '스티븐 손드하임', '엘튼 존', '조지 거슈윈'],
		answerIndex: 0,
		explain: '정답은 <b>앤드루 로이드 웨버</b>예요. 가스통 르루의 소설을 원작으로 1986년 초연되었어요. 이 작품 하나로 그는 뮤지컬 역사에서 가장 오래 공연된 기록을 갖게 됐어요. 캐츠, 지저스 크라이스트 슈퍼스타도 같은 사람의 작품이라, 20세기 후반 뮤지컬의 상당 부분이 한 사람 손에서 나온 셈이에요.'
	},
	{
		id: 'tv-308',
		trivia: true,
		category: '음식',
		grade: '초등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '김치를 담글 때 가장 기본이 되는 채소는 무엇일까요?' }],
		type: 'choice',
		choices: ['배추', '양배추', '상추', '시금치'],
		answerIndex: 0,
		explain: '배추를 소금에 절여 갖은 양념과 버무리면 우리가 흔히 먹는 배추김치가 돼요. 절이는 과정이 핵심인데, 소금이 배추의 물을 빼내 아삭함을 남기고 잡균이 자라기 어려운 환경을 만들어요. 무·오이·갓으로도 김치를 담그지만 <b>배추</b>가 기본이 된 것은 잎이 넓어 양념이 고루 배고 겨울에 오래 두고 먹을 수 있어서예요.'
	},
	{
		id: 'tv-309',
		trivia: true,
		category: '음식',
		grade: '초등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '인절미와 가래떡을 만드는 데 쓰이는 곡물은 무엇일까요?' }],
		type: 'choice',
		choices: ['쌀', '보리', '옥수수', '감자'],
		answerIndex: 0,
		explain: '인절미도 가래떡도 <b>쌀</b>로 만들어요. 다만 같은 쌀은 아니에요. 인절미는 찹쌀을 쪄서 치대 찰기를 내고, 가래떡은 멥쌀가루를 쪄서 길게 뽑아요. 찹쌀에는 끈적임을 내는 전분이 거의 전부라 치댈수록 늘어나고, 멥쌀은 그 비율이 낮아 썰어도 모양이 유지돼요. 떡국떡이 인절미처럼 늘어지지 않는 이유예요.'
	},
	{
		id: 'tv-310',
		trivia: true,
		category: '음식',
		grade: '초등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '스파게티와 피자로 유명한, 지중해에 있는 나라는 어디일까요?' }],
		type: 'choice',
		choices: ['이탈리아', '프랑스', '스페인', '그리스'],
		answerIndex: 0,
		explain: '<b>이탈리아</b>예요. 파스타와 피자 모두 이탈리아에서 지금의 모습이 됐지만, 재료의 출발은 밖이었어요. 토마토는 원래 남아메리카에서 건너온 작물이고 한동안 관상용으로만 길렀어요. 그것이 나폴리에서 반죽 위에 올라가면서 오늘날의 피자가 됐으니, 이탈리아 음식의 상징이 된 것은 생각보다 최근 일이에요.'
	},
	{
		id: 'tv-311',
		trivia: true,
		category: '음식',
		grade: '초등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '겉은 바삭하고 속은 부드러우며, 길쭉한 막대 모양이 특징인 프랑스의 대표 빵은 무엇일까요?' }],
		type: 'choice',
		choices: ['바게트', '식빵', '도넛', '베이글'],
		answerIndex: 0,
		explain: '<b>바게트</b>는 프랑스어로 「막대기」라는 뜻이에요. 지휘봉이나 젓가락도 같은 단어를 써요. 길고 가는 모양이 이름이 된 셈인데, 그 모양 덕에 껍질과 속살의 비율이 커져 겉이 유난히 바삭해요. 밀가루·물·소금·이스트 넷만 쓰는 것이 원칙이라 재료로 숨길 데가 없는 빵이기도 해요.'
	},
	{
		id: 'tv-312',
		trivia: true,
		category: '음식',
		grade: '중등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '된장, 고추장, 간장 등 우리나라 전통 장류를 만들 때 공통으로 쓰이는 재료는 무엇일까요?' }],
		type: 'choice',
		choices: ['콩', '쌀', '보리', '팥'],
		answerIndex: 0,
		explain: '<b>콩</b>이에요. 삶은 콩을 찧어 덩어리로 띄운 것이 메주이고, 여기에 소금물을 부어 두면 위로 뜬 맑은 액체가 간장, 아래 가라앉은 건더기가 된장이 돼요. 즉 간장과 된장은 같은 항아리에서 갈라져 나온 형제예요. 고추장은 여기에 고춧가루와 엿기름을 더해 따로 담가요.'
	},
	{
		id: 'tv-313',
		trivia: true,
		category: '음식',
		grade: '중등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '숙주나물을 기르는 데 쓰이는 콩류는 무엇일까요?' }],
		type: 'choice',
		choices: ['녹두', '검은콩', '완두콩', '강낭콩'],
		answerIndex: 0,
		explain: '콩나물은 대두(콩)를, 숙주나물은 <b>녹두</b>를 길러 만든 것이라 헷갈리기 쉬워요. 숙주라는 이름에는 이야기가 붙어 있어요. 세조 때 변절했다고 여겨진 신숙주의 이름에서 왔다는 설이 널리 알려져 있는데, 이 나물이 쉽게 쉬어 버리는 성질을 빗댄 것이라고 해요.'
	},
	{
		id: 'tv-314',
		trivia: true,
		category: '음식',
		grade: '중등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '두부를 만들 때 콩물을 굳히기 위해 넣는 응고제는 무엇일까요?' }],
		type: 'choice',
		choices: ['간수', '식초', '설탕물', '베이킹소다'],
		answerIndex: 0,
		explain: '<b>간수</b>는 소금을 만들 때 나오는 짠 액체로, 콩 단백질을 굳혀 두부를 만드는 데 쓰여요. 실제로 일하는 것은 소금 자체보다 함께 남은 마그네슘 성분이에요. 우유에 산을 넣으면 치즈가 엉기는 것과 같은 원리로, 흩어져 있던 단백질이 서로 붙잡히면서 덩어리가 돼요.'
	},
	{
		id: 'tv-315',
		trivia: true,
		category: '음식',
		grade: '중등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '식혜를 만들 때 쌀을 삭혀 단맛을 내는 데 쓰는 재료는 무엇일까요?' }],
		type: 'choice',
		choices: ['엿기름', '누룩', '이스트', '메주'],
		answerIndex: 0,
		explain: '<b>엿기름</b> 속 효소가 쌀의 전분을 분해해 식혜 특유의 단맛을 만들어내요. 엿기름은 보리를 싹 틔워 말린 것인데, 싹이 트면서 씨앗 속 녹말을 분해하려고 만들어 둔 효소를 그대로 빌려 쓰는 셈이에요. 설탕을 넣지 않아도 단맛이 나는 것은 그 효소가 전분을 당으로 바꿔 놓기 때문이에요.'
	},
	{
		id: 'tv-316',
		trivia: true,
		category: '음식',
		grade: '고등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '김치가 발효되면서 새콤한 맛을 내는 데 주로 작용하는 미생물은 무엇일까요?' }],
		type: 'choice',
		choices: ['유산균', '효모균', '곰팡이균', '초산균'],
		answerIndex: 0,
		explain: '<b>유산균</b>이 배추 속 당을 분해해 젖산을 만들면서 김치 특유의 새콤한 맛이 생겨요. 이 젖산이 쌓이면서 국물이 시어지고, 동시에 다른 잡균이 살기 어려운 환경이 되어 김치가 오래가요. 맛과 보존이 같은 과정에서 나오는 셈이에요. 익을수록 시어지는 것은 유산균이 계속 일하고 있다는 뜻이에요.'
	},
	{
		id: 'tv-317',
		trivia: true,
		category: '음식',
		grade: '고등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '다음 중 흔히 \'세계 3대 진미\'로 꼽히지 않는 것은 무엇일까요?' }],
		type: 'choice',
		choices: ['푸아그라', '캐비아', '트러플', '관자'],
		answerIndex: 3,
		explain: '세계 3대 진미는 거위 간으로 만든 푸아그라, 철갑상어 알인 캐비아, 서양송로버섯인 트러플을 꼽아요. 셋의 공통점은 사람이 마음대로 늘릴 수 없다는 점이에요. 트러플은 땅속에서 나무뿌리와 함께 자라 재배가 어렵고, 캐비아는 철갑상어가 알을 밸 때까지 십 년 넘게 걸려요. 귀한 이유가 맛만은 아니에요.'
	},
	{
		id: 'tv-318',
		trivia: true,
		category: '음식',
		grade: '고등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '설탕을 고온으로 가열해 갈색으로 변하며 특유의 향이 나게 하는 반응을 무엇이라고 부를까요?' }],
		type: 'choice',
		choices: ['캐러멜화', '마이야르 반응', '발효', '산패'],
		answerIndex: 0,
		explain: '아미노산과 당이 함께 반응해 갈변을 일으키는 마이야르 반응과 달리, <b>캐러멜화</b>는 설탕만 가열해도 일어나요. 둘 다 갈색으로 변하고 향이 나서 헷갈려요. 고기를 구울 때 겉이 갈색이 되는 것은 단백질이 있으니 마이야르 쪽이고, 설탕만 녹여 만드는 캐러멜 소스가 캐러멜화예요.'
	},
	{
		id: 'tv-319',
		trivia: true,
		category: '음식',
		grade: '고등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '초밥용 밥(샤리)을 만들 때 식초, 설탕과 함께 넣는 조미료는 무엇일까요?' }],
		type: 'choice',
		choices: ['소금', '간장', '미림', '와사비'],
		answerIndex: 0,
		explain: '갓 지은 밥에 식초, 설탕, <b>소금</b>을 섞어 초밥용 밥을 만들어요. 식초가 맛만 내는 것은 아니에요. 산성 환경은 세균이 자라기 어렵게 만들어서, 냉장고가 없던 시절 생선을 얹어 두고 먹기 위한 방법이기도 했어요. 초밥이 원래 생선을 밥에 절여 오래 두고 먹던 음식에서 출발한 것과 이어져요.'
	},
	{
		id: 'tv-320',
		trivia: true,
		category: '음식',
		grade: '어른',
		chip: '음식',
		blocks: [{ kind: 'text', html: '삼겹살을 구워 먹을 때 곁들이는 쌈장은 기본적으로 어떤 두 가지 장을 섞어 만들까요?' }],
		type: 'choice',
		choices: ['된장과 고추장', '간장과 식초', '고춧가루와 참기름', '된장과 마늘장'],
		answerIndex: 0,
		explain: '<b>쌈장</b>은 된장과 고추장을 섞은 뒤 참기름, 마늘 등을 더해 만드는 쌈 전용 양념장이에요. 된장만 쓰면 짜고 텁텁하고 고추장만 쓰면 달고 맵기만 한데, 둘을 섞으면 짠맛과 단맛이 서로를 눌러 줘요. 비율에 정답은 없지만 된장을 조금 더 넣는 것이 일반적이에요.'
	},
	{
		id: 'tv-321',
		trivia: true,
		category: '음식',
		grade: '어른',
		chip: '음식',
		blocks: [{ kind: 'text', html: '맵고 새콤한 양념에 쫄깃한 면을 비벼 먹는 스타일로 유명한 냉면은 무엇일까요?' }],
		type: 'choice',
		choices: ['함흥냉면', '평양냉면', '얼음냉면', '칡냉면'],
		answerIndex: 0,
		explain: '평양냉면은 담백한 육수에 말아 먹는 물냉면으로, <b>함흥냉면</b>은 맵고 쫄깃하게 비벼 먹는 비빔냉면으로 유명해요. 면도 달라요. 평양은 메밀 비율이 높아 툭툭 끊기고, 함흥은 감자·고구마 전분을 써서 질기도록 쫄깃해요. 함흥냉면에 가위가 따라 나오는 이유가 여기 있어요.'
	},
	{
		id: 'tv-322',
		trivia: true,
		category: '음식',
		grade: '어른',
		chip: '음식',
		blocks: [{ kind: 'text', html: '초복·중복·말복, 이른바 삼복에 즐겨 먹는 대표적인 보양식은 무엇일까요?' }],
		type: 'choice',
		choices: ['삼계탕', '설렁탕', '갈비탕', '육개장'],
		answerIndex: 0,
		explain: '더위를 이겨내기 위해 삼복날 닭에 인삼, 대추 등을 넣고 끓인 <b>삼계탕</b>을 즐겨 먹는 풍습이 있어요. 더운 날 뜨거운 것을 먹는 게 이상해 보이지만, 여름에는 체온을 지키려고 몸 표면으로 피가 몰려 소화기 쪽이 약해진다고 보았어요. 속을 따뜻하게 해서 그것을 보충한다는 생각이 담긴 음식이에요.'
	},
	{
		id: 'tv-323',
		trivia: true,
		category: '음식',
		grade: '어른',
		chip: '음식',
		blocks: [{ kind: 'text', html: '서양식 코스 요리에서 식사 전에 입맛을 돋우기 위해 나오는 요리를 우리말로 무엇이라고 부를까요?' }],
		type: 'choice',
		choices: ['전채요리', '후식', '곁들이 요리', '메인요리'],
		answerIndex: 0,
		explain: '<b>전채요리</b>는 영어의 애피타이저(appetizer)에 해당하는 우리말 표현이에요. 앞 전(前)에 나물 채(菜)를 써서 「먼저 나오는 요리」라는 뜻이에요. 프랑스어로는 오르되브르라 하는데 「작품 밖」이라는 뜻으로, 정식 코스에 속하지 않는 곁들이라는 어감이 남아 있어요.'
	},
	{
		id: 'tv-324',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '캥거루가 주로 사는 나라는 어디일까요?' }],
		type: 'choice',
		choices: ['호주', '브라질', '인도', '캐나다'],
		answerIndex: 0,
		explain: '<b>캥거루</b>는 호주에서만 자연 서식하는 유대류로, 새끼를 배주머니(육아낭)에 넣어 키워요. 갓 태어난 새끼는 콩알만 해서 스스로 주머니까지 기어 올라가야 해요. 그 안에서 몇 달을 더 자란 뒤에야 밖으로 나오는데, 사실상 몸 밖에서 임신 후반부를 마치는 셈이에요.'
	},
	{
		id: 'tv-325',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '다음 중 알을 낳아 번식하는 동물은 무엇일까요?' }],
		type: 'choice',
		choices: ['닭', '개', '고양이', '토끼'],
		answerIndex: 0,
		explain: '<b>닭</b>은 조류로 알을 낳아 번식하고, 개·고양이·토끼는 새끼를 직접 낳는 포유류예요. 다만 포유류라고 모두 새끼를 낳는 것은 아니에요. 오리너구리와 바늘두더지는 젖을 먹이면서도 알을 낳는데, 포유류가 파충류에서 갈라져 나온 흔적으로 여겨져요.'
	},
	{
		id: 'tv-326',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '물고기가 물속에서 숨을 쉴 때 사용하는 기관은 무엇일까요?' }],
		type: 'choice',
		choices: ['아가미', '허파', '코', '피부'],
		answerIndex: 0,
		explain: '<b>아가미</b>는 물속에 녹아있는 산소를 걸러 흡수하는 물고기의 호흡기관이에요. 공기 중 산소가 21%인 데 비해 물에 녹은 산소는 1%도 안 되기 때문에, 물고기는 훨씬 많은 양을 통과시켜야 해요. 아가미가 잘게 접혀 표면적을 넓힌 구조인 이유가 여기 있어요.'
	},
	{
		id: 'tv-327',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '다음 중 목이 가장 긴 동물은 무엇일까요?' }],
		type: 'choice',
		choices: ['기린', '코끼리', '하마', '사자'],
		answerIndex: 0,
		explain: '<b>기린</b>은 목뼈 개수가 사람과 똑같이 7개지만, 뼈 하나하나가 매우 길어서 목 전체가 길어져요. 목이 길면 머리까지 피를 올리기 어려운데, 기린의 심장은 그만큼 강해 혈압이 사람의 두 배가 넘어요. 대신 물을 마시려 고개를 숙일 때 피가 몰리지 않도록 목 혈관에 판막이 있어요.'
	},
	{
		id: 'tv-328',
		trivia: true,
		category: '동물',
		grade: '중등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '낙타의 등에 있는 혹 속에는 무엇이 저장되어 있을까요?' }],
		type: 'choice',
		choices: ['지방', '물', '근육', '뼈'],
		answerIndex: 0,
		explain: '낙타 혹은 물탱크가 아니라 <b>지방</b> 저장고로, 이 지방이 분해될 때 에너지와 수분이 함께 만들어져요. 물을 견디는 진짜 비결은 따로 있어요. 낙타는 체온이 하루 사이 6도까지 오르내려도 버티는데, 그만큼 땀을 흘리지 않아도 되기 때문이에요. 오래 굶으면 혹이 옆으로 처져요.'
	},
	{
		id: 'tv-329',
		trivia: true,
		category: '동물',
		grade: '중등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '다음 중 곤충이 아닌 동물은 무엇일까요?' }],
		type: 'choice',
		choices: ['거미', '나비', '개미', '벌'],
		answerIndex: 0,
		explain: '<b>거미</b>는 다리가 8개인 절지동물로, 다리가 6개인 곤충이 아니라 거미강에 속해요. 다리 수 말고도 다른 점이 있어요. 곤충은 몸이 머리·가슴·배 셋으로 나뉘고 더듬이와 날개가 있지만, 거미는 머리가슴과 배 둘로 나뉘고 더듬이도 날개도 없어요.'
	},
	{
		id: 'tv-330',
		trivia: true,
		category: '동물',
		grade: '중등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '박쥐가 어두운 동굴에서 장애물을 피해 날아다닐 수 있는 이유는 무엇일까요?' }],
		type: 'choice',
		choices: ['초음파를 이용한 반향정위', '뛰어난 시력', '냄새로 위치 파악', '수염으로 감지'],
		answerIndex: 0,
		explain: '박쥐는 초음파를 쏘고 되돌아오는 메아리로 주변 물체의 위치를 파악하는데, 이를 반향정위(에콜로케이션)라고 해요.'
	},
	{
		id: 'tv-331',
		trivia: true,
		category: '동물',
		grade: '중등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '카멜레온이 몸의 색깔을 바꾸는 주된 이유로 알맞은 것은?' }],
		type: 'choice',
		choices: ['체온 조절과 감정·의사소통 표현', '위장을 위한 목적만', '먹이를 유인하기 위해', '짝짓기 색깔을 매번 무작위로 바꾸기 위해'],
		answerIndex: 0,
		explain: '흔히 주변에 숨기 위해 색을 바꾼다고 알려졌지만, 실제로는 체온 조절이나 기분·경계 표현 같은 의사소통 목적이 더 커요.'
	},
	{
		id: 'tv-332',
		trivia: true,
		category: '동물',
		grade: '고등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '문어는 심장을 몇 개 가지고 있을까요?' }],
		type: 'choice',
		choices: ['3개', '1개', '2개', '4개'],
		answerIndex: 0,
		explain: '<b>문어</b>는 온몸에 피를 보내는 심장 1개와 아가미로 피를 보내는 심장 2개, 총 3개의 심장을 가지고 있어요. 심장이 여럿인 이유는 피가 산소를 나르는 효율이 낮아서예요. 헤엄칠 때는 온몸용 심장이 멈추기 때문에 문어는 헤엄치는 것보다 걷는 쪽을 더 좋아해요.'
	},
	{
		id: 'tv-333',
		trivia: true,
		category: '동물',
		grade: '고등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '꿀벌이 동료에게 먹이가 있는 방향과 거리를 알려줄 때 사용하는 행동은 무엇일까요?' }],
		type: 'choice',
		choices: ['8자 춤(춤 언어)', '페로몬 분비만', '날개 소리의 크기', '더듬이로 직접 접촉하여 안내'],
		answerIndex: 0,
		explain: '꿀벌은 몸을 흔들며 8자 모양으로 도는 \'8자 춤\'으로 먹이의 방향과 거리를 동료에게 전달하며, 이를 발견한 칼 폰 프리슈는 노벨상을 받았어요.'
	},
	{
		id: 'tv-334',
		trivia: true,
		category: '동물',
		grade: '고등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '연어가 바다에서 지내다가 알을 낳을 때 돌아가는 곳은 어디일까요?' }],
		type: 'choice',
		choices: ['자신이 태어난 강', '아무 강이나 가까운 곳', '가장 수온이 낮은 강', '무리가 정한 새로운 강'],
		answerIndex: 0,
		explain: '연어는 자신이 태어난 강의 냄새를 기억했다가 산란기가 되면 그 강으로 돌아가는 <b>모천회귀</b> 습성을 가져요. 수천 킬로미터를 헤엄쳐 오는 동안 지구 자기장으로 큰 방향을 잡고, 강 어귀에 이르러서는 냄새로 자기 강을 찾는다고 알려져 있어요. 산란을 마친 뒤에는 대부분 그 자리에서 생을 마쳐요.'
	},
	{
		id: 'tv-335',
		trivia: true,
		category: '동물',
		grade: '고등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '코알라가 다른 동물은 먹지 못하는 유칼립투스 잎을 주식으로 삼을 수 있는 이유는?' }],
		type: 'choice',
		choices: ['독성을 해독할 수 있는 특수한 소화기관을 가지고 있어서', '유칼립투스에 독성이 전혀 없어서', '코알라는 후각이 없어 독을 느끼지 못해서', '다른 동물이 먹지 않는 잎이라 경쟁이 없어서'],
		answerIndex: 0,
		explain: '유칼립투스 잎에는 독성 물질이 있지만, 코알라는 간과 소화기관이 이를 해독하도록 특화되어 다른 동물이 먹지 못하는 잎을 주식으로 삼아요.'
	},
	{
		id: 'tv-336',
		trivia: true,
		category: '동물',
		grade: '어른',
		chip: '동물',
		blocks: [{ kind: 'text', html: '문어의 피는 무슨 색일까요?' }],
		type: 'choice',
		choices: ['파란색', '빨간색', '초록색', '투명한 색'],
		answerIndex: 0,
		explain: '<b>문어</b>의 피에는 철 대신 구리를 포함한 헤모시아닌이라는 성분이 있어 피가 파란색을 띠어요. 구리 기반의 이 성분은 차갑고 산소가 적은 물에서 더 잘 작동해요. 깊은 바다에 사는 문어와 오징어에게는 붉은 피보다 유리한 선택이었던 셈이에요.'
	},
	{
		id: 'tv-337',
		trivia: true,
		category: '동물',
		grade: '어른',
		chip: '동물',
		blocks: [{ kind: 'text', html: '코끼리가 몸 구조상 다른 동물과 달리 하지 못하는 동작으로 알려진 것은?' }],
		type: 'choice',
		choices: ['점프(도약)', '수영', '뒷걸음질', '소리내기'],
		answerIndex: 0,
		explain: '코끼리는 몸무게가 워낙 무거워 다리 구조상 네 다리를 동시에 땅에서 떼는 점프를 하지 못하는 것으로 알려져 있어요.'
	},
	{
		id: 'tv-338',
		trivia: true,
		category: '동물',
		grade: '어른',
		chip: '동물',
		blocks: [{ kind: 'text', html: '개는 몸의 어느 부위에 땀샘이 있어 땀을 흘릴까요?' }],
		type: 'choice',
		choices: ['발바닥', '등', '겨드랑이', '코'],
		answerIndex: 0,
		explain: '<b>개</b>는 주로 헐떡거림(패팅)으로 체온을 조절하며, 땀샘은 발바닥에 있어 더울 때 발자국이 촉촉해지기도 해요. 혀와 입안의 물기를 증발시켜 열을 내보내는 방식이라, 더울수록 숨이 가빠 보이는 것은 힘들어서가 아니라 식히는 중이라는 뜻이에요.'
	},
	{
		id: 'tv-339',
		trivia: true,
		category: '동물',
		grade: '어른',
		chip: '동물',
		blocks: [{ kind: 'text', html: '벌새가 다른 새와 구별되는 독특한 비행 능력은 무엇일까요?' }],
		type: 'choice',
		choices: ['제자리 정지 비행과 뒤로 날기', '물속에서 헤엄치며 날기', '눈을 감고 날기', '잠을 자면서 날기'],
		answerIndex: 0,
		explain: '<b>벌새</b>는 날개를 8자 모양으로 매우 빠르게 움직여 공중에서 정지하거나 뒤로 나는 것이 가능한 유일한 새예요. 초당 50번 넘게 날갯짓을 하느라 에너지 소모가 엄청나서, 하루에 제 몸무게만큼 꿀을 먹어요. 밤에는 체온을 떨어뜨려 잠시 겨울잠 같은 상태로 버텨요.'
	},
	{
		id: 'tv-340',
		trivia: true,
		category: '우주',
		grade: '초등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '지구 주위를 돌며 밤하늘에서 밝게 빛나는 천체의 이름은?' }],
		type: 'text',
		answers: ['달'],
		explain: '<b>달</b>은 지구의 유일한 자연위성으로, 스스로 빛을 내지 않고 태양빛을 반사해서 밝게 보여요. 반사율은 의외로 낮아서 받은 빛의 12% 정도만 되돌려 보내요. 아스팔트와 비슷한 수준인데도 밝게 보이는 건 주변이 그만큼 어둡기 때문이에요.'
	},
	{
		id: 'tv-342',
		trivia: true,
		category: '우주',
		grade: '초등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '아름다운 고리를 가진 것으로 유명한 태양계 행성은?' }],
		type: 'choice',
		choices: ['토성', '목성', '화성', '수성'],
		answerIndex: 0,
		explain: '<b>토성</b>의 고리는 수많은 얼음과 암석 조각들로 이루어져 있어요. 폭은 지구에서 달까지 거리보다 넓은데 두께는 대체로 수십 미터에 그쳐요. 종이 한 장처럼 얇은 셈이라, 옆에서 보면 고리가 사라진 것처럼 보이는 시기가 15년쯤마다 찾아와요.'
	},
	{
		id: 'tv-343',
		trivia: true,
		category: '우주',
		grade: '중등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '인류 최초로 달에 착륙한 우주선의 이름은?' }],
		type: 'choice',
		choices: ['아폴로 11호', '보이저 1호', '스푸트니크 1호', '소유즈 1호'],
		answerIndex: 0,
		explain: '1969년 <b>아폴로 11호</b>를 타고 간 닐 암스트롱이 인류 최초로 달에 발을 디뎠어요. 착륙선을 조종한 컴퓨터의 성능은 지금 계산기보다도 낮았어요. 착륙 직전 연료가 20초분밖에 남지 않은 상태에서 손으로 조종해 바위밭을 피한 것이 마지막 고비였어요.'
	},
	{
		id: 'tv-344',
		trivia: true,
		category: '우주',
		grade: '중등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '태양계 행성 중 표면 온도가 가장 높은 행성은?' }],
		type: 'text',
		answers: ['금성'],
		explain: '금성은 태양에서 더 먼데도, 두꺼운 이산화탄소 대기의 온실효과 때문에 수성보다 표면 온도가 훨씬 높아요(평균 약 465도).'
	},
	{
		id: 'tv-345',
		trivia: true,
		category: '우주',
		grade: '중등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '표면이 산화철(녹) 성분으로 붉게 보여 \'빨간 행성\'이라는 별명을 가진 행성은?' }],
		type: 'choice',
		choices: ['화성', '금성', '수성', '목성'],
		answerIndex: 0,
		explain: '<b>화성</b> 표면은 산화철 성분이 많아 붉게 보여서 빨간 행성이라 불려요. 산화철은 우리가 흔히 녹이라 부르는 그 물질이에요. 별명이 붉은 만큼 옛날부터 전쟁의 신 이름이 붙었는데, 마르스라는 이름이 3월(March)의 어원이기도 해요.'
	},
	{
		id: 'tv-346',
		trivia: true,
		category: '우주',
		grade: '중등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '빛이 진공에서 1년 동안 이동하는 거리를 나타내는 단위는?' }],
		type: 'choice',
		choices: ['광년', '파섹', '천문단위', '광속'],
		answerIndex: 0,
		explain: '1<b>광년</b>은 빛이 1년 동안 이동하는 거리로, 약 9조 4,600억 km에 달해요. 시간 단위처럼 들리지만 거리 단위예요. 태양 다음으로 가까운 별도 4광년 넘게 떨어져 있어서, 지금 보는 그 별빛은 4년 전에 출발한 빛이에요. 먼 곳을 본다는 것은 과거를 본다는 뜻이기도 해요.'
	},
	{
		id: 'tv-347',
		trivia: true,
		category: '우주',
		grade: '고등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '자전축이 거의 98도나 기울어져 있어, 다른 행성들과 달리 옆으로 누운 채 공전하는 행성은?' }],
		type: 'choice',
		choices: ['천왕성', '해왕성', '금성', '토성'],
		answerIndex: 0,
		explain: '<b>천왕성</b>은 자전축이 거의 옆으로 누울 만큼 기울어져 있어 다른 행성들과 확연히 다른 방식으로 공전해요. 그래서 극지방이 한 번에 42년씩 낮이 되고 다시 42년간 밤이 돼요. 아주 오래전 커다란 천체와 부딪혀 통째로 넘어졌다는 설명이 유력해요.'
	},
	{
		id: 'tv-348',
		trivia: true,
		category: '우주',
		grade: '고등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '행성이 태양에 가까울수록 공전 속도가 빨라진다는 \'면적속도 일정 법칙\'을 발견한 사람은?' }],
		type: 'choice',
		choices: ['케플러', '뉴턴', '코페르니쿠스', '갈릴레이'],
		answerIndex: 0,
		explain: '<b>케플러</b>의 제2법칙에 따르면 행성은 태양에 가까울 때 더 빠르게, 멀 때 더 느리게 공전해요. 같은 시간 동안 태양과 행성을 잇는 선이 쓸고 가는 넓이가 늘 같다는 뜻이에요. 스승 튀코 브라헤가 평생 눈으로 기록한 관측값을, 케플러가 수십 년간 계산해 찾아낸 규칙이에요.'
	},
	{
		id: 'tv-349',
		trivia: true,
		category: '우주',
		grade: '고등',
		chip: '우주',
		blocks: [
			{
				kind: 'text',
				html: '어떤 위성은 <b>행성인 수성보다도 덩치가 커요.</b> 목성을 돌고 있는 이 위성의 이름은?'
			}
		],
		type: 'choice',
		choices: ['가니메데', '타이탄', '이오', '트리톤'],
		answerIndex: 0,
		explain:
			'정답은 가니메데! 지름 약 5,270km로 수성(약 4,880km)보다 커요. 그래도 행성이 아니라 위성인 건 크기가 아니라 <b>무엇을 도는가</b>로 갈리기 때문이에요. 참고로 토성의 타이탄도 수성보다 커요.'
	},
	{
		id: 'tv-350',
		trivia: true,
		category: '우주',
		grade: '고등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '별이 일생의 마지막 단계에서 일으키는 대폭발 현상을 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['초신성', '초신성 폭발'],
		explain: '<b>초신성</b> 폭발은 무거운 별이 최후를 맞으며 일으키는 거대한 폭발로, 그 잔해에서 무거운 원소들이 만들어져요. 우리 몸속 철과 칼슘도 그렇게 만들어진 거예요. 별이 죽으면서 흩뿌린 재료가 다시 모여 행성과 생명이 됐으니, 사람이 별의 잔해로 이뤄졌다는 말이 비유만은 아니에요.'
	},
	{
		id: 'tv-351',
		trivia: true,
		category: '우주',
		grade: '어른',
		chip: '우주',
		blocks: [{ kind: 'text', html: '여러 나라가 공동으로 운영하는 국제우주정거장을 가리키는 영어 약자는?' }],
		type: 'text',
		answers: ['ISS', '아이에스에스'],
		explain: 'ISS는 International Space Station의 약자로, 지구 저궤도를 도는 다국적 우주정거장이에요.'
	},
	{
		id: 'tv-352',
		trivia: true,
		category: '우주',
		grade: '어른',
		chip: '우주',
		blocks: [{ kind: 'text', html: '세계 최초로 인공위성(스푸트니크 1호)을 쏘아 올린 나라는?' }],
		type: 'choice',
		choices: ['소련', '미국', '중국', '일본'],
		answerIndex: 0,
		explain: '1957년 <b>소련</b>이 최초의 인공위성 스푸트니크 1호를 발사하며 우주 경쟁의 시대를 열었어요. 지름 58cm 금속 공에 안테나를 단 것이 전부였고 하는 일이라곤 신호음을 보내는 것뿐이었지만, 그 소리가 라디오로 전 세계에 잡히면서 충격을 줬어요.'
	},
	{
		id: 'tv-353',
		trivia: true,
		category: '우주',
		grade: '어른',
		chip: '우주',
		blocks: [{ kind: 'text', html: '우주비행사가 우주선 안에서 둥둥 떠다니는 상태를 일상적으로 부르는 말은?' }],
		type: 'choice',
		choices: ['무중력', '진공상태', '저중력', '반중력'],
		answerIndex: 0,
		explain: '엄밀히는 자유낙하로 인한 미세중력 상태지만, 일상적으로는 <b>무중력</b>이라고 불러요. 우주정거장 높이에서도 지구 중력은 지상의 90% 가까이 작용해요. 다만 정거장과 사람이 함께 떨어지고 있어서 서로에 대해 뜬 것처럼 보일 뿐이에요. 끝없이 떨어지는 엘리베이터 안과 같은 상태죠.'
	},
	{
		id: 'tv-354',
		trivia: true,
		category: '우주',
		grade: '어른',
		chip: '우주',
		blocks: [{ kind: 'text', html: '태양계를 벗어나 성간 우주에 도달한 최초의 인공물체는?' }],
		type: 'choice',
		choices: ['보이저 1호', '보이저 2호', '뉴호라이즌스호', '허블 우주망원경'],
		answerIndex: 0,
		explain: '1977년 발사된 <b>보이저 1호</b>는 2012년 태양권을 벗어나 인류 최초로 성간 우주에 도달했어요. 지구의 소리와 사진을 담은 금박 레코드를 싣고 있는데, 언젠가 누군가 발견할 것을 염두에 둔 거예요. 지금도 하루 150만 km씩 멀어지며 신호를 보내오고 있어요.'
	},
	{
		id: 'tv-355',
		trivia: true,
		category: '게임',
		grade: '초등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '배관공 형제 마리오와 루이지가 주인공인 유명 게임 시리즈를 만든 회사는?' }],
		type: 'choice',
		choices: ['닌텐도', '세가', '소니', '캡콤'],
		answerIndex: 0,
		explain: '정답은 <b>닌텐도</b>예요. 사실 마리오는 원래 1981년 「동키콩」이라는 게임에 등장한 조연 캐릭터였어요. 당시엔 이름도 점프맨이었어요. 콧수염과 모자는 디자인 취향이 아니라 한계 때문이었는데, 화면이 거칠어서 입과 머리카락을 그릴 수 없자 대신 넣은 것이 특징이 됐어요.'
	},
	{
		id: 'tv-356',
		trivia: true,
		category: '게임',
		grade: '초등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '떨어지는 블록을 움직여 가로줄을 채우면 없애는 세계적인 게임 \'테트리스\'는 어떤 장르에 속할까요?' }],
		type: 'choice',
		choices: ['퍼즐', '슈팅', '레이싱', '스포츠'],
		answerIndex: 0,
		explain: '정답은 <b>퍼즐</b>이에요. 테트리스는 1984년 옛 소련의 프로그래머가 만든 게임이에요. 만든 사람은 알렉세이 파지트노프인데, 국영 연구소 소속이라 저작권이 국가에 있었어요. 그가 자기 게임으로 돈을 벌기 시작한 것은 소련이 무너진 뒤인 1996년부터였어요.'
	},
	{
		id: 'tv-357',
		trivia: true,
		category: '게임',
		grade: '초등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '네모난 블록들로 이루어진 세상에서 자유롭게 채굴하고 건축할 수 있는 샌드박스 게임의 이름은?' }],
		type: 'text',
		answers: ['마인크래프트', 'Minecraft', '마인크래프트게임', '마크'],
		explain: '정답은 <b>마인크래프트</b>예요. 스웨덴의 작은 게임사 모장에서 만든 게임이에요. 처음에는 한 사람이 취미로 만들어 미완성 상태로 팔았는데, 그렇게 모인 돈으로 회사를 세웠어요. 2014년 마이크로소프트가 25억 달러에 인수하면서 역대 손꼽히는 인디 게임 성공 사례가 됐어요.'
	},
	{
		id: 'tv-358',
		trivia: true,
		category: '게임',
		grade: '초등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '다음 중 닌텐도의 캐릭터가 아닌 것은?' }],
		type: 'choice',
		choices: ['마리오', '커비', '소닉', '요시'],
		answerIndex: 2,
		explain: '정답은 <b>소닉</b>이에요. 소닉은 닌텐도의 라이벌 회사였던 세가의 마스코트 캐릭터예요. 마리오가 점프로 밟아 나아간다면 소닉은 속도로 달려 나가는 식으로, 일부러 정반대 성격을 준 캐릭터였어요. 지금은 세가가 콘솔 사업에서 물러나 닌텐도 기기로도 소닉 게임이 나와요.'
	},
	{
		id: 'tv-359',
		trivia: true,
		category: '게임',
		grade: '중등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '한국에서 국민 게임으로 불렸던 \'스타크래프트\'를 개발한 미국 게임회사는?' }],
		type: 'choice',
		choices: ['블리자드', '밸브', 'EA', '닌텐도'],
		answerIndex: 0,
		explain: '정답은 <b>블리자드</b>예요. 1998년 출시된 스타크래프트는 한국 e스포츠 열풍의 시작점이 됐어요. 전 세계 판매량의 절반 가까이가 한국에서 나갔을 만큼 유독 한국에서 사랑받았는데, PC방이 빠르게 퍼진 시기와 겹친 것이 컸어요. 게임 방송이라는 장르 자체가 여기서 시작됐어요.'
	},
	{
		id: 'tv-360',
		trivia: true,
		category: '게임',
		grade: '중등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '\'리그 오브 레전드(LOL)\'를 개발한 게임회사는?' }],
		type: 'choice',
		choices: ['라이엇게임즈', '블리자드', '밸브', '넥슨'],
		answerIndex: 0,
		explain: '정답은 <b>라이엇게임즈</b>예요. 2009년 출시 이후 세계에서 가장 많이 플레이되는 게임 중 하나가 됐어요. 원래 워크래프트3의 이용자 제작 지도에서 출발한 장르인데, 그 지도를 만들던 사람들을 모아 정식 게임으로 만든 것이 이 회사예요.'
	},
	{
		id: 'tv-361',
		trivia: true,
		category: '게임',
		grade: '중등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '\'젤다의 전설\' 시리즈에서 플레이어가 직접 조종하는 실제 주인공 캐릭터의 이름은? (힌트: 젤다가 아니에요!)' }],
		type: 'text',
		answers: ['링크', 'Link', '링크(Link)'],
		explain: '정답은 <b>링크</b>예요. 정작 젤다는 링크가 구해야 하는 공주의 이름이에요. 주인공 이름이 링크인 데는 뜻이 있어요. 플레이어와 게임 세계를 잇는 연결 고리라는 의미로 붙였다고 해요. 시리즈마다 등장하는 링크가 같은 인물이 아니라는 점도 헷갈리기 쉬운 대목이에요. 2024년에 나온 「지혜의 투영」에서는 본편에서 처음으로 젤다가 주인공을 맡았어요.'
	},
	{
		id: 'tv-362',
		trivia: true,
		category: '게임',
		grade: '중등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '노란 동그라미가 점을 먹으며 미로를 탈출하는 고전 게임 \'팩맨\'을 개발한 일본 게임회사는?' }],
		type: 'choice',
		choices: ['남코', '세가', '코나미', '캡콤'],
		answerIndex: 0,
		explain: '정답은 <b>남코</b>예요. 1980년 출시된 팩맨은 지금까지도 사랑받는 아케이드 게임의 고전이에요. 당시 게임이 대부분 총 쏘기 일색이라 여성도 즐길 만한 것을 만들려 한 것이 출발이었어요. 피자 한 조각을 덜어낸 모양에서 캐릭터를 떠올렸다는 이야기가 유명해요.'
	},
	{
		id: 'tv-363',
		trivia: true,
		category: '게임',
		grade: '고등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '\'슈퍼마리오브라더스\'와 \'젤다의 전설\' 시리즈를 탄생시킨 닌텐도의 전설적인 게임 디자이너는?' }],
		type: 'text',
		answers: ['미야모토 시게루', '시게루 미야모토', '미야모토시게루', '미야모토'],
		explain: '정답은 미야모토 시게루예요. 어릴 적 동굴을 탐험했던 경험이 젤다의 전설 던전 디자인에 영감을 줬다고 해요.'
	},
	{
		id: 'tv-364',
		trivia: true,
		category: '게임',
		grade: '고등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '세계적인 퍼즐 게임 \'테트리스\'를 만든 알렉세이 파지트노프의 국적은?' }],
		type: 'choice',
		choices: ['러시아(구소련)', '미국', '일본', '독일'],
		answerIndex: 0,
		explain: '정답은 러시아(구소련)예요. 냉전 시기 소련에서 탄생한 게임이 훗날 전 세계를 휩쓸었다는 점에서 유명한 일화예요.'
	},
	{
		id: 'tv-365',
		trivia: true,
		category: '게임',
		grade: '고등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '1인칭 슈팅(FPS) 게임의 대표작 \'둠(DOOM)\'을 개발한 미국 게임회사는?' }],
		type: 'choice',
		choices: ['id Software', '밸브', '액티비전', '에픽게임즈'],
		answerIndex: 0,
		explain: '정답은 id Software예요. 이 회사는 앞서 \'울펜슈타인 3D\'로도 FPS 장르 발전에 크게 기여했어요.'
	},
	{
		id: 'tv-366',
		trivia: true,
		category: '게임',
		grade: '고등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '\'삼국지\', \'노부나가의 야망\' 시리즈로 유명한 일본 게임회사는?' }],
		type: 'choice',
		choices: ['코에이', '캡콤', '코나미', '스퀘어에닉스'],
		answerIndex: 0,
		explain: '정답은 <b>코에이</b>예요. 지금은 테크모와 합병해 코에이테크모라는 이름으로 활동하고 있어요. 창업자 부부가 시작한 회사인데, 역사 인물의 능력치를 숫자로 매겨 전략을 짜게 하는 방식을 처음 자리 잡게 했어요. 삼국지 시리즈가 40년 가까이 이어지고 있어요.'
	},
	{
		id: 'tv-367',
		trivia: true,
		category: '게임',
		grade: '어른',
		chip: '게임',
		blocks: [{ kind: 'text', html: '지금은 게임회사로 유명한 \'닌텐도\'가 1889년 창업 당시 원래 만들던 것은?' }],
		type: 'choice',
		choices: ['화투(카드)', '장난감', '시계', '라디오'],
		answerIndex: 0,
		explain: '정답은 <b>화투</b>예요. 130년 넘게 이어온 화투 제조사에서 출발해 오늘날 세계적인 게임회사가 됐어요. 그 사이 택시 회사와 즉석밥, 러브호텔까지 손을 댔다가 전부 실패했어요. 여러 번 업종을 바꾼 끝에 남은 것이 장난감과 게임이었어요.'
	},
	{
		id: 'tv-368',
		trivia: true,
		category: '게임',
		grade: '어른',
		chip: '게임',
		blocks: [{ kind: 'text', html: '한국 게임물 등급 중 \'청소년이용불가\' 등급은 몇 세 이상부터 이용할 수 있을까요?' }],
		type: 'choice',
		choices: ['15세', '18세', '19세', '21세'],
		answerIndex: 1,
		explain: '정답은 18세예요. 청소년이용불가는 만 18세 미만은 이용할 수 없는 국내 게임물 등급 중 최고 등급이에요.'
	},
	{
		id: 'tv-369',
		trivia: true,
		category: '게임',
		grade: '어른',
		chip: '게임',
		blocks: [{ kind: 'text', html: '부산에서 매년 열리는 국내 최대 규모의 게임 전시회 이름은?' }],
		type: 'choice',
		choices: ['지스타', 'E3', '게임스컴', '도쿄게임쇼'],
		answerIndex: 0,
		explain: '정답은 <b>지스타(G-STAR)</b>예요. 2009년부터 부산 벡스코에서 매년 개최되고 있어요. 첫 회는 일산에서 열렸는데 부산으로 옮긴 뒤 규모가 크게 늘었어요. 신작을 처음 공개하는 자리이자, 관람객이 직접 시연해 보고 반응이 그대로 드러나는 시험대이기도 해요.'
	},
	{
		id: 'tv-370',
		trivia: true,
		category: '게임',
		grade: '어른',
		chip: '게임',
		blocks: [{ kind: 'text', html: '게임 아이템이나 계정을 현금을 주고받으며 거래하는 행위를 흔히 뭐라고 부를까요?' }],
		type: 'text',
		answers: ['현금거래', '현거래', 'RMT', '아이템거래'],
		explain: '정답은 현금거래(현거래)예요. 영어로는 RMT(Real Money Trading)라고 하며 많은 게임 약관에서 금지하고 있어요.'
	},
	{
		id: 'tv-371',
		trivia: true,
		category: '유래',
		grade: '초등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '빵 사이에 고기나 채소를 끼워 먹는 음식 \'샌드위치\'라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['카드놀이를 즐긴 영국 귀족의 이름', '세계 최초로 샌드위치를 판 빵집의 상호명', '프랑스 왕의 전속 요리사 이름', '샌드위치를 즐겨 먹은 미국 대통령의 성'],
		answerIndex: 0,
		explain: '18세기 영국의 샌드위치 백작 존 몬터규가 카드 게임을 하다가 손을 더럽히지 않고 먹으려고 빵 사이에 고기를 끼워 먹은 데서 이름이 유래했어요. 그가 다스리던 영국 남동부 마을 이름도 \'샌드위치\'였어요.'
	},
	{
		id: 'tv-372',
		trivia: true,
		category: '유래',
		grade: '초등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '42.195km를 달리는 육상 종목 \'마라톤\'이라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['고대 그리스에서 전쟁 승전보를 전하려 병사가 달려간 지역 이름', '마라톤 경기를 처음 만든 선수의 이름', '그리스 신화 속 발이 빠른 신의 이름', '올림픽이 처음 열린 도시 이름'],
		answerIndex: 0,
		explain: '기원전 490년 그리스와 페르시아가 맞붙은 \'마라톤 전투\'에서 승리한 소식을 전하려고 병사가 마라톤 지역에서 아테네까지 쉬지 않고 달려갔다는 이야기에서 이름이 유래했어요.'
	},
	{
		id: 'tv-373',
		trivia: true,
		category: '유래',
		grade: '중등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '4년마다 열리는 세계 최대 스포츠 축제 \'올림픽\'이라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['신들이 산다고 믿었던 산 이름 올림포스산', '고대 그리스에서 제전이 열렸던 지역 이름 올림피아', '올림픽을 처음 제안한 사람의 이름', '그리스의 수도 이름'],
		answerIndex: 1,
		explain: '올림픽은 신들이 산다는 \'올림포스산\'이 아니라, 고대 그리스인들이 제우스를 기리는 제전을 열었던 지역 \'올림피아\'에서 이름을 따왔어요. 서로 다른 곳이라 헷갈리기 쉬워요.'
	},
	{
		id: 'tv-374',
		trivia: true,
		category: '유래',
		grade: '초등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '11월 11일이 \'빼빼로데이\'가 된 이유는 무엇일까요?' }],
		type: 'choice',
		choices: ['빼빼로 네 개를 나란히 놓으면 숫자 \'1111\'과 닮아서', '빼빼로를 만든 회사가 처음 세워진 날이라서', '겨울이 시작되는 절기라서', '정부가 빼빼로 판매 촉진의 날로 지정해서'],
		answerIndex: 0,
		explain: '길쭉한 막대 모양의 빼빼로 네 개를 나란히 놓으면 \'11/11\'과 닮았다고 해서 이날이 빼빼로를 주고받는 날이 됐어요.'
	},
	{
		id: 'tv-375',
		trivia: true,
		category: '유래',
		grade: '중등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '스포츠 브랜드 \'나이키(Nike)\'라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['그리스 신화 속 승리의 여신 이름', '창업자의 성(姓)', '처음 만든 운동화 모델명', '그리스의 지명'],
		answerIndex: 0,
		explain: '나이키는 날개를 달고 승리를 상징하는 그리스 신화의 여신 \'니케(Nike)\'에서 이름을 따왔어요. 나이키의 로고 \'스우시\'도 니케 여신의 날개를 형상화한 것이에요.'
	},
	{
		id: 'tv-376',
		trivia: true,
		category: '유래',
		grade: '중등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '탄산이 있는 고급 와인 \'샴페인\'이라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['처음 만든 수도사의 이름', '프랑스의 포도 산지 지역 이름 상파뉴', '프랑스 왕비의 이름', '포도 품종 이름'],
		answerIndex: 1,
		explain: '샴페인은 프랑스 북동부의 포도 산지 \'상파뉴(Champagne)\' 지방에서 만든 발포성 와인에만 붙일 수 있는 이름으로, 이 지역 이름에서 유래했어요. 같은 방식으로 만들어도 상파뉴산이 아니면 법적으로 \'샴페인\'이라 부를 수 없어요.'
	},
	{
		id: 'tv-377',
		trivia: true,
		category: '유래',
		grade: '중등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '청바지 원단을 가리키는 \'데님(denim)\'이라는 말은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['이 원단을 처음 만든 회사 이름', '프랑스의 도시 님(Nîmes)', '미국의 청바지 브랜드 리바이스', '이탈리아의 도시 제노바'],
		answerIndex: 1,
		explain: '데님은 프랑스 님(Nîmes) 지방에서 짜던 능직 천 \'세르 드 님(serge de Nîmes)\'이 줄어서 만들어진 말이에요. 참고로 \'진(jeans)\'이라는 말은 이 원단이 수출되던 이탈리아 도시 제노바(Genova)에서 유래했어요.'
	},
	{
		id: 'tv-378',
		trivia: true,
		category: '유래',
		grade: '중등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '크리스마스에 선물을 주는 \'산타클로스\'는 원래 어떤 존재였을까요?' }],
		type: 'choice',
		choices: ['소아시아 지역에 실제로 살았던 주교 성 니콜라스', '북유럽 신화에 나오는 겨울의 신', '한 회사가 광고를 위해 만들어낸 가상의 인물', '독일 동화 작가가 지어낸 캐릭터'],
		answerIndex: 0,
		explain: '산타클로스는 지금의 튀르키예 지역에 실제로 살았던 4세기 주교 \'성 니콜라스\'에서 비롯됐어요. 가난한 이들에게 몰래 선물을 나눠준 그의 선행이 전설이 되어 오늘날의 산타클로스로 이어졌어요.'
	},
	{
		id: 'tv-379',
		trivia: true,
		category: '유래',
		grade: '고등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '그림자처럼 윤곽만 그린 그림을 뜻하는 \'실루엣(silhouette)\'이라는 말은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['그림자를 이용해 초상화를 그린 화가의 이름', '긴축 정책으로 조롱받은 프랑스 재무장관의 이름', '실루엣이라는 이름의 프랑스 마을', '그림자놀이를 뜻하는 라틴어 단어'],
		answerIndex: 1,
		explain: '18세기 프랑스 재무장관 에티엔 드 실루엣은 지나친 긴축 정책으로 \'싸구려\'라는 조롱을 받았어요. 당시 유행하던, 물감 없이 윤곽만 그리는 값싼 그림자 초상화에 그의 이름이 비아냥으로 붙으면서 \'실루엣\'이라는 말이 생겼어요.'
	},
	{
		id: 'tv-380',
		trivia: true,
		category: '유래',
		grade: '고등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '커피 브랜드 \'스타벅스(Starbucks)\'라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['창업자의 고향 마을 이름', '소설 \'모비딕\'에 등장하는 항해사의 이름', '커피 원두의 품종 이름', '창업자가 키우던 개의 이름'],
		answerIndex: 1,
		explain: '스타벅스는 허먼 멜빌의 소설 \'모비딕\'에서 커피를 좋아하는 일등항해사 \'스타벅(Starbuck)\'의 이름을 따서 지어졌어요. 항해와 무역을 연상시키는 이름을 찾던 창업자들의 선택이었어요.'
	},
	{
		id: 'tv-381',
		trivia: true,
		category: '유래',
		grade: '고등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '단추로 여미는 니트 옷 \'가디건(cardigan)\'이라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['이 옷을 처음 만든 마을 이름', '이 옷을 즐겨 입은 영국 백작의 작위 이름', '스코틀랜드의 양털 산지 이름', '이 옷을 유행시킨 여배우의 이름'],
		answerIndex: 1,
		explain: '크림전쟁에서 활약한 영국의 카디건 백작이 즐겨 입던 니트 재킷 스타일에서 이름이 붙었어요. 같은 전쟁에서 활약한 래글런 남작의 이름을 딴 \'래글런 소매\'도 비슷한 방식으로 생긴 말이에요.'
	},
	{
		id: 'tv-382',
		trivia: true,
		category: '유래',
		grade: '고등',
		chip: '유래',
		blocks: [{ kind: 'text', html: '물건을 사지 않거나 관계를 끊는 방식의 저항을 뜻하는 \'보이콧(boycott)\'은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['프랑스 혁명 당시의 구호', '배척당한 아일랜드 주재 영국인 토지관리인의 이름', '보이콧이라는 이름의 노동조합', '영국의 불매운동 관련 법률 이름'],
		answerIndex: 1,
		explain: '19세기 아일랜드에서 소작농을 가혹하게 대한 영국인 토지관리인 찰스 보이콧이 마을 사람들에게 집단으로 배척당한 사건에서, 그의 이름이 \'조직적으로 배척하다\'라는 뜻의 단어가 됐어요.'
	},
	{
		id: 'tv-383',
		trivia: true,
		category: '유래',
		grade: '어른',
		chip: '유래',
		blocks: [{ kind: 'text', html: '스포츠 브랜드 \'아디다스(adidas)\'라는 이름은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['그리스 신화 속 신의 이름', '창업자의 애칭과 성을 합친 이름', '라틴어로 \'빠르다\'는 뜻의 단어', '창업자가 태어난 독일 마을 이름'],
		answerIndex: 1,
		explain: '아디다스는 창업자 아돌프 다슬러의 애칭 \'아디(Adi)\'와 성 \'다슬러(Dassler)\'의 앞부분을 합쳐 만든 이름이에요. 그의 형 루돌프 다슬러가 따로 세운 브랜드가 바로 \'푸마\'예요.'
	},
	{
		id: 'tv-384',
		trivia: true,
		category: '유래',
		grade: '어른',
		chip: '유래',
		blocks: [{ kind: 'text', html: '군복 색으로 익숙한 \'카키색\'이라는 말은 원래 무슨 뜻이었을까요?' }],
		type: 'choice',
		choices: ['카키라는 이름의 염료 회사', '\'흙먼지, 흙색\'을 뜻하는 페르시아어·우르두어 단어', '이 색을 처음 쓴 부대의 이름', '사막을 뜻하는 아랍어 단어'],
		answerIndex: 1,
		explain: '카키는 원래 페르시아어·우르두어로 \'흙먼지\'를 뜻하는 말이에요. 19세기 인도에 주둔하던 영국군이 눈에 잘 띄지 않도록 흰 군복을 흙색으로 물들이면서 군복 색 이름으로 굳어졌어요.'
	},
	{
		id: 'tv-385',
		trivia: true,
		category: '유래',
		grade: '어른',
		chip: '유래',
		blocks: [{ kind: 'text', html: '월급을 뜻하는 영어 단어 \'salary\'는 무엇과 관련된 라틴어에서 유래했을까요?' }],
		type: 'choice',
		choices: ['금', '소금', '곡물', '은'],
		answerIndex: 1,
		explain: 'salary는 소금을 뜻하는 라틴어 \'sal\'에서 나온 \'salarium(급여, 수당)\'에서 유래한 말이에요. 로마 병사에게 소금 살 돈을 따로 줬다는 이야기가 유명하지만, 이는 18세기 사전에서 덧붙여진 통설이고 확실한 역사적 근거는 없어요. 확실한 건 salary가 \'소금\'을 뜻하는 단어에서 갈라져 나왔다는 점이에요.'
	},
	{
		id: 'tv-386',
		trivia: true,
		category: '유래',
		grade: '어른',
		chip: '유래',
		blocks: [{ kind: 'text', html: '사업계의 거물을 뜻하는 영어 단어 \'타이쿤(tycoon)\'은 어디서 유래했을까요?' }],
		type: 'choice',
		choices: ['중국 상인 집단을 부르던 말', '일본어로 쇼군(将軍)을 가리키던 말', '영국의 재벌 가문 이름', '몽골어로 우두머리를 뜻하는 말'],
		answerIndex: 1,
		explain: '19세기 미국인들이 일본의 쇼군을 가리키는 일본어 \'타이쿤(大君)\'을 그대로 받아들여 쓰기 시작했고, 이후 사업계의 거물을 가리키는 말로 뜻이 넓어졌어요.'
	},
	{
		id: 'tv-387',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '잠비아와 짐바브웨 국경, 잠베지강에 걸쳐 있으며 세계 3대 폭포 중 하나로 꼽히는 폭포는?' }],
		type: 'choice',
		choices: ['빅토리아 폭포', '나이아가라 폭포', '이과수 폭포', '엔젤 폭포'],
		answerIndex: 0,
		explain: '정답은 빅토리아 폭포! 최대 폭 약 1,700m, 낙차 108m에 달하는 거대한 폭포로, 물보라와 굉음이 워낙 커서 현지에서는 \'천둥 치는 연기\'라는 뜻의 이름으로도 불려요.'
	},
	{
		id: 'tv-388',
		trivia: true,
		category: '지리',
		grade: '초등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '세계 최대의 산호초 지대로, 우주에서도 보인다고 알려진 \'그레이트 배리어 리프(대보초)\'가 있는 나라는?' }],
		type: 'choice',
		choices: ['호주', '인도네시아', '필리핀', '태국'],
		answerIndex: 0,
		explain: '정답은 호주! 호주 북동부 퀸즐랜드 앞바다를 따라 약 2,300km에 걸쳐 펼쳐진 세계 최대의 산호초 지대로, 유네스코 세계자연유산으로 등재돼 있어요.'
	},
	{
		id: 'tv-389',
		trivia: true,
		category: '지리',
		grade: '중등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '지구의 일곱 대륙 중 육지 면적이 가장 작은 대륙은?' }],
		type: 'choice',
		choices: ['오세아니아', '유럽', '남극', '남아메리카'],
		answerIndex: 0,
		explain: '정답은 오세아니아! 호주 대륙을 중심으로 한 오세아니아는 육지 면적이 약 850만km²로, 두 번째로 작은 유럽(약 1,018만km²)보다도 좁은 세계에서 가장 작은 대륙이에요.'
	},
	{
		id: 'tv-390',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '매년 가을, 인도를 비롯한 남아시아에서 집집마다 등불을 밝히며 지내는 힌두교 최대 명절로 \'빛의 축제\'라 불리는 것은?' }],
		type: 'choice',
		choices: ['디왈리', '홀리', '두세라', '나브라트리'],
		answerIndex: 0,
		explain: '정답은 디왈리! 어둠(악)이 빛(선)에게 패배한 것을 기리는 명절로, 작은 등불(디야)을 켜고 폭죽을 터뜨리며 축하해요. 참고로 \'홀리\'는 봄에 색색의 가루를 뿌리며 즐기는 전혀 다른 힌두 축제예요.'
	},
	{
		id: 'tv-391',
		trivia: true,
		category: '지리',
		grade: '고등',
		chip: '지리',
		blocks: [{ kind: 'text', html: '바다와 맞닿지 않은 내륙국(landlocked country) 가운데 국토 면적이 세계에서 가장 넓은 나라는?' }],
		type: 'choice',
		choices: ['카자흐스탄', '몽골', '볼리비아', '차드'],
		answerIndex: 0,
		explain: '정답은 카자흐스탄! 국토 면적이 약 272만km²로, 바다가 없는 나라 중에서는 세계에서 가장 넓어요. 두 번째로 넓은 내륙국은 몽골이에요.'
	},
	{
		id: 'tv-392',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1799년 나폴레옹의 이집트 원정 중 발견되어, 고대 이집트 상형문자를 해독하는 결정적 실마리가 된 유물은?' }],
		type: 'choice',
		choices: ['로제타석', '투탕카멘의 황금 가면', '스핑크스', '오벨리스크'],
		answerIndex: 0,
		explain: '정답은 로제타석! 같은 내용이 상형문자·민중문자·그리스어 세 가지 문자로 새겨져 있어, 이를 비교 분석한 프랑스 학자 샹폴리옹이 1822년 마침내 상형문자 해독에 성공했어요.'
	},
	{
		id: 'tv-393',
		trivia: true,
		category: '세계사',
		grade: '어른',
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1787년에 제정되어, 오늘날까지 시행 중인 성문헌법(국가 헌법) 가운데 세계에서 가장 오래된 것으로 꼽히는 것은 어느 나라의 헌법일까요?' }],
		type: 'choice',
		choices: ['미국', '영국', '프랑스', '스위스'],
		answerIndex: 0,
		explain: '정답은 미국! 1787년 필라델피아 제헌회의에서 만들어진 미국 헌법은 지금까지 효력을 유지하고 있는 성문헌법 중 세계에서 가장 오래됐어요. 참고로 영국은 아예 단일 성문헌법 문서 자체가 없는 나라예요.'
	},
	{
		id: 'tv-394',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '지구의 날짜가 하루 바뀌는 기준선으로, 태평양 한가운데를 대략 남북으로 지나는 가상의 선을 무엇이라 하나요?' }],
		type: 'text',
		answers: ['국제날짜변경선', '날짜변경선', '국제 날짜변경선', '날짜 변경선'],
		explain: '정답은 국제날짜변경선! 경도 180도 부근을 지나며, 이 선을 서에서 동으로 넘으면 날짜가 하루 뒤로, 동에서 서로 넘으면 하루 앞으로 바뀌어요. 나라별 영토 사정 때문에 일직선이 아니라 꺾인 모양으로 그어져 있죠.'
	},
	{
		id: 'tv-395',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '우리나라 화폐 중 5만 원권 지폐의 앞면에 그려진 인물은?' }],
		type: 'choice',
		choices: ['신사임당', '유관순', '명성황후', '선덕여왕'],
		answerIndex: 0,
		explain: '정답은 신사임당! 신사임당은 조선시대의 화가이자 문인으로, 학자 율곡 이이의 어머니이기도 해요. 우리나라 지폐 중 여성 인물이 그려진 것은 오만 원권이 유일해요.'
	},
	{
		id: 'tv-396',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '조선 세종 때 노비 출신에서 발탁되어, 자동으로 시간을 알려주는 물시계 \'자격루\'를 만든 과학자는?' }],
		type: 'text',
		answers: ['장영실'],
		explain: '정답은 장영실! 그는 노비 신분이었지만 뛰어난 재능을 인정받아 세종의 발탁으로 벼슬까지 올랐고, 자격루 외에 해시계인 앙부일구도 만들었어요.'
	},
	{
		id: 'tv-397',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '천체를 관측하기 위한 것으로 알려진 첨성대를 세운, 신라 최초의 여왕은?' }],
		type: 'choice',
		choices: ['선덕여왕', '진성여왕', '진덕여왕', '문무왕'],
		answerIndex: 0,
		explain: '정답은 선덕여왕! 신라 27대 왕으로 우리나라 최초의 여왕이며, 재위 기간 중 첨성대와 황룡사 9층 목탑 건립을 추진했어요. 이후 신라에는 진덕여왕, 훗날 진성여왕까지 두 명의 여왕이 더 등장했어요.'
	},
	{
		id: 'tv-398',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '1932년 중국 상하이 훙커우 공원에서 열린 일본의 기념식장에 폭탄을 던진 독립운동가는?' }],
		type: 'text',
		answers: ['윤봉길', '윤봉길 의사'],
		explain: '정답은 윤봉길! 이 의거로 일본군 사령관 등이 죽거나 크게 다쳤고, 이 사건을 계기로 중국 국민당 정부가 대한민국 임시정부를 적극 지원하기 시작했어요.'
	},
	{
		id: 'tv-399',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '1019년 귀주에서 거란(요)의 대군을 크게 물리친 고려의 장군은?' }],
		type: 'choice',
		choices: ['강감찬', '서희', '윤관', '척준경'],
		answerIndex: 0,
		explain: '정답은 강감찬! 귀주대첩은 살수대첩, 한산도대첩과 함께 우리 역사의 대표적인 대승리로 꼽혀요. 이 승리로 거란은 이후 고려를 다시 침략하지 못했어요.'
	},
	{
		id: 'tv-400',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '993년 거란의 1차 침입 당시, 소손녕과의 외교 담판으로 오히려 강동 6주를 얻어낸 고려의 문신은?' }],
		type: 'choice',
		choices: ['서희', '강감찬', '윤관', '정몽주'],
		answerIndex: 0,
		explain: '정답은 서희! 그는 뛰어난 언변으로 거란의 침입 명분을 무너뜨리고, 압록강 동쪽 강동 6주를 고려 영토로 편입시키는 외교적 성과를 거뒀어요.'
	},
	{
		id: 'tv-401',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '이방원의 \'하여가\'에 \'단심가\'로 화답하며 고려에 대한 절의를 지키다, 개경 선죽교에서 죽임을 당한 고려 말의 충신은?' }],
		type: 'text',
		answers: ['정몽주'],
		explain: '정답은 정몽주! 그는 새 왕조 건국에 반대하며 끝까지 고려에 충성했고, 결국 이방원 세력에게 선죽교에서 죽임을 당했어요. 그의 절의는 후대에 충절의 상징으로 크게 추앙받았어요.'
	},
	{
		id: 'tv-402',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [{ kind: 'text', html: '대한민국 임시정부 주석을 지냈으며, 호 \'백범\'으로 잘 알려진 인물로, 1949년 안두희에게 암살당한 독립운동가는?' }],
		type: 'choice',
		choices: ['김구', '안창호', '여운형', '김규식'],
		answerIndex: 0,
		explain: '정답은 김구! 그는 저서 <백범일지>를 남겼고, 광복 후에는 남북 분단을 막기 위한 남북협상을 시도했으나, 1949년 경교장에서 안두희에게 암살됐어요.'
	},
	{
		id: 'tv-403',
		trivia: true,
		category: '우주',
		grade: '초등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '태양계에서 태양에 가장 가까운 행성은 무엇일까요?' }],
		type: 'choice',
		choices: ['수성', '금성', '지구', '화성'],
		answerIndex: 0,
		explain: '정답은 수성이에요. 태양에서 평균 약 5,790만km 떨어져 가장 가까운 궤도를 돌아요. 낮과 밤의 온도차가 태양계에서 가장 커서, 낮엔 430도까지 오르고 밤엔 영하 180도까지 떨어져요.'
	},
	{
		id: 'tv-404',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '우리 몸에서 펌프처럼 뛰면서 온몸에 피를 보내는 기관은 무엇일까요?' }],
		type: 'choice',
		choices: ['심장', '폐', '간', '위'],
		answerIndex: 0,
		explain: '정답은 <b>심장</b>이에요. 하루에 약 10만 번 뛰면서 온몸 구석구석까지 혈액을 보내는 펌프 역할을 해요. 몸속 혈관을 모두 이으면 지구를 두 바퀴 반 돌 길이가 되는데, 주먹만 한 근육 하나가 그 전체에 피를 돌려요. 한 번 뛸 때 나가는 피는 종이컵 반 컵 정도예요.'
	},
	{
		id: 'tv-405',
		trivia: true,
		category: '동물',
		grade: '중등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '다음 중 새끼가 아니라 알을 낳는, 아주 드문 포유류는 무엇일까요?' }],
		type: 'choice',
		choices: ['오리너구리', '캥거루', '박쥐', '돌고래'],
		answerIndex: 0,
		explain: '정답은 오리너구리예요. 포유류인데도 알을 낳는 \'단공류\'에 속해요. 오리 같은 부리와 물갈퀴를 가졌고, 수컷은 독을 지닌 몇 안 되는 포유류이기도 해요.'
	},
	{
		id: 'tv-406',
		trivia: true,
		category: '동물',
		grade: '중등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '포유류 중에서 날개를 실제로 퍼덕여 날 수 있는 유일한 동물은 무엇일까요?' }],
		type: 'choice',
		choices: ['박쥐', '날다람쥐', '하늘다람쥐', '날치'],
		answerIndex: 0,
		explain: '정답은 박쥐예요. 날다람쥐나 하늘다람쥐는 피부막을 펼쳐 활강할 뿐이지만, 박쥐는 앞다리가 변한 날개를 실제로 퍼덕여 날아다녀요.'
	},
	{
		id: 'tv-407',
		trivia: true,
		category: '우주',
		grade: '고등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '태양계 행성 대부분은 같은 방향으로 자전하는데, 유독 이와 반대 방향으로 자전해 해가 서쪽에서 뜨는 행성은 무엇일까요?' }],
		type: 'choice',
		choices: ['금성', '화성', '목성', '토성'],
		answerIndex: 0,
		explain: '정답은 금성이에요. 대부분의 행성이 자전축을 기준으로 한 방향으로 자전하지만 금성은 정반대로 돌아요. 그래서 금성에서는 해가 서쪽에서 떠서 동쪽으로 져요.'
	},
	{
		id: 'tv-408',
		trivia: true,
		category: '동물',
		grade: '고등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '포유류 중 임신 기간이 가장 긴 편에 속하는 코끼리는, 새끼를 낳기까지 대략 몇 개월이 걸릴까요?' }],
		type: 'choice',
		choices: ['약 22개월', '약 9개월', '약 15개월', '약 30개월'],
		answerIndex: 0,
		explain: '정답은 약 22개월이에요. 코끼리는 육상 포유류 중 임신 기간이 가장 긴 동물로 꼽혀요. 그래서 새끼 코끼리는 태어날 때부터 이미 상당히 발달된 상태로 걷고 젖을 먹을 수 있어요.'
	},
	{
		id: 'tv-409',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '인체에서 가장 단단한 물질은 다음 중 무엇일까요?' }],
		type: 'choice',
		choices: ['치아 법랑질(에나멜)', '뼈', '손톱', '연골'],
		answerIndex: 0,
		explain: '정답은 치아 법랑질(에나멜)이에요. 치아 표면을 덮은 이 조직은 인체에서 가장 단단한 물질로, 뼈보다도 단단해서 음식을 씹고 부수는 힘을 견뎌내요.'
	},
	{
		id: 'tv-410',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '「인어공주」, 「미운 오리 새끼」 같은 아름다운 동화를 많이 남긴 덴마크의 동화작가는?' }],
		type: 'choice',
		choices: ['안데르센', '그림형제', '샤를 페로', '이솝'],
		answerIndex: 0,
		explain: '정답은 안데르센(한스 크리스티안 안데르센)이에요. 그는 평생 160편이 넘는 동화를 썼고, 고향 덴마크 코펜하겐 항구에는 「인어공주」를 기념하는 동상이 세워져 있어요.'
	},
	{
		id: 'tv-411',
		trivia: true,
		category: '문학',
		grade: '초등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '계모와 배다른 자매에게 구박받다가 두꺼비와 검은 소 등의 도움을 받아 결국 고을 원님과 혼인하게 되는 여인이 주인공인 한국 전래동화는? (동화 제목으로 답하세요)' }],
		type: 'text',
		answers: ['콩쥐팥쥐'],
		explain: '정답은 「콩쥐팥쥐」예요. 착한 콩쥐가 시련을 이겨내고 행복해지는 구조가 서양의 「신데렐라」와 비슷해 \'한국판 신데렐라\'로도 불려요.'
	},
	{
		id: 'tv-412',
		trivia: true,
		category: '문학',
		grade: '중등',
		chip: '문학',
		blocks: [{ kind: 'text', html: '산길을 걷는 장돌뱅이 허생원의 이야기를 서정적인 문체로 그린 소설 「메밀꽃 필 무렵」을 쓴 한국 작가는?' }],
		type: 'choice',
		choices: ['이효석', '김유정', '현진건', '채만식'],
		answerIndex: 0,
		explain: '정답은 이효석이에요. 1936년 발표된 이 작품은 강원도 봉평의 달빛 아래 메밀밭을 배경으로, 시적인 문장으로 한국 단편소설의 백미로 꼽혀요.'
	},
	{
		id: 'tv-413',
		trivia: true,
		category: '문학',
		grade: '어른',
		chip: '문학',
		blocks: [{ kind: 'text', html: '소설 「채식주의자」, 「소년이 온다」 등을 쓰고 2024년 아시아 여성 최초로 노벨 문학상을 수상한 한국 작가는? (이름으로 답하세요)' }],
		type: 'text',
		answers: ['한강'],
		explain: '정답은 한강이에요. 2016년 「채식주의자」로 세계 3대 문학상 중 하나인 인터내셔널 부커상을 받은 데 이어, 2024년에는 한국인 최초이자 아시아 여성 최초로 노벨 문학상을 수상했어요.'
	},
	{
		id: 'tv-414',
		trivia: true,
		category: '예술',
		grade: '중등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '턱을 괴고 깊은 생각에 잠긴 인물의 모습을 담은 조각 「생각하는 사람」을 만든 프랑스 조각가는?' }],
		type: 'choice',
		choices: ['미켈란젤로', '오귀스트 로댕', '콘스탄틴 브랑쿠시', '알베르토 자코메티'],
		answerIndex: 1,
		explain: '정답은 오귀스트 로댕이에요. 원래 「지옥의 문」이라는 대형 조각 작품의 일부로 구상됐던 인물상인데, 이후 독립된 작품으로 확대 제작돼 전 세계에서 가장 유명한 조각상 중 하나가 됐어요.'
	},
	{
		id: 'tv-415',
		trivia: true,
		category: '예술',
		grade: '고등',
		chip: '예술',
		blocks: [{ kind: 'text', html: '흐물흐물 녹아내리는 시계들이 그려져 유명한 초현실주의 그림 「기억의 지속」을 그린 스페인 화가는?' }],
		type: 'choice',
		choices: ['호안 미로', '살바도르 달리', '파블로 피카소', '르네 마그리트'],
		answerIndex: 1,
		explain: '정답은 살바도르 달리예요. 1931년에 그린 이 작품은 초현실주의를 대표하는 그림으로, 흘러내리는 시계는 절대적이라 여겨지던 시간 개념이 무너지는 모습을 상징해요.'
	},
	{
		id: 'tv-416',
		trivia: true,
		category: '음악',
		grade: '고등',
		chip: '음악',
		blocks: [{ kind: 'text', html: '괴테의 시에 곡을 붙인 가곡 「마왕(Erlkönig)」을 작곡했으며, \'가곡의 왕\'이라 불리는 오스트리아 작곡가는?' }],
		type: 'choice',
		choices: ['로베르트 슈만', '프란츠 슈베르트', '요하네스 브람스', '프란츠 리스트'],
		answerIndex: 1,
		explain: '정답은 프란츠 슈베르트예요. 그는 짧은 생애 동안 600곡이 넘는 가곡(리트)을 남겨 \'가곡의 왕\'이라는 별명을 얻었으며, 「마왕」은 18세의 나이에 작곡한 초기 걸작이에요.'
	},
	{
		id: 'tv-417',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [{ kind: 'text', html: '2012년 유네스코 인류무형문화유산으로 등재된, 한국을 대표하는 민요는? (곡명으로 답하세요)' }],
		type: 'text',
		answers: ['아리랑'],
		explain: '정답은 아리랑이에요. 지역마다 가사와 선율이 다른 수많은 버전이 전해지며, 특정 원작자 없이 오랜 세월 구전으로 전해 내려온 점이 높이 평가돼 유네스코 인류무형문화유산으로 등재됐어요.'
	},
	{
		id: 'tv-418',
		trivia: true,
		category: '속담',
		grade: '초등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'발 없는 말이 천 리 간다\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['말은 순식간에 멀리까지 퍼지니 항상 말조심해야 한다', '말을 타지 않아도 먼 길을 갈 수 있다', '거짓말은 결국 밝혀지기 마련이다', '빠른 말일수록 값이 비싸다'],
		answerIndex: 0,
		explain: '정답은 「항상 말조심해야 한다」예요.\'말(言)\'과 동물 \'말(馬)\'의 소리가 같다는 데서 나온 재치있는 속담으로, 말은 발이 없어도 순식간에 멀리 퍼지니 늘 말조심하라는 뜻이에요. 서양 속담 \'Walls have ears\'와 통해요.'
	},
	{
		id: 'tv-419',
		trivia: true,
		category: '속담',
		grade: '초등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'개구리 ___ 적 생각 못한다\'에서 빈칸에 들어갈 말은? (형편이 나아진 뒤 예전 어려웠던 때를 잊고 잘난 체하는 사람을 가리키는 속담)' }],
		type: 'text',
		answers: ['올챙이'],
		explain: '정답은 \'올챙이\'예요. 개구리가 올챙이였던 시절을 까맣게 잊고 우쭐댄다는 데서, 처지가 나아진 뒤 예전 어려움을 잊고 거만해지는 사람을 꾸짖을 때 쓰는 말이에요.'
	},
	{
		id: 'tv-420',
		trivia: true,
		category: '속담',
		grade: '중등',
		chip: '속담',
		blocks: [{ kind: 'text', html: '\'수박 겉 핥기\'의 뜻으로 가장 알맞은 것은?' }],
		type: 'choice',
		choices: ['속은 모른 채 겉만 대충 훑는다', '겉보기와 달리 속이 알차다', '애써 한 일이 헛수고가 된다', '작은 것을 탐내다 큰 것을 놓친다'],
		answerIndex: 0,
		explain: '수박은 속을 먹어야 참맛을 알 수 있는데 겉만 핥아서는 맛을 알 길이 없다는 데서 나온 말이에요. 내용의 핵심은 모른 채 겉만 대충 살피고 넘어가는 태도를 가리켜요.'
	},
	{
		id: 'tv-421',
		trivia: true,
		category: '사자성어',
		grade: '중등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '말의 귀에 봄바람이 스쳐도 아무 느낌이 없다는 데서 유래한, \'남의 말을 귀담아듣지 않고 그냥 흘려버린다\'는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['마이동풍', '역지사지', '자화자찬', '유언비어'],
		answerIndex: 0,
		explain: '馬耳東風. 말(馬) 귀(耳)에 동풍(東風)이 스친다는 뜻으로, 중국 당나라 시인 이백의 시에서 유래했다고 전해져요. 아무리 좋은 말을 해줘도 귀담아듣지 않는 사람을 가리킬 때 써요.'
	},
	{
		id: 'tv-422',
		trivia: true,
		category: '사자성어',
		grade: '고등',
		chip: '사자성어',
		blocks: [{ kind: 'text', html: '부정한 방법으로 잠시 이득을 보더라도 모든 일은 결국 바른 이치대로 돌아간다는 뜻의 사자성어는?' }],
		type: 'choice',
		choices: ['사필귀정', '자업자득', '권선징악', '새옹지마'],
		answerIndex: 0,
		explain: '事必歸正. 일(事)은 반드시(必) 바른 데로(正) 돌아간다(歸)는 뜻으로, 부정이나 거짓이 한때 통하는 듯해도 결국 진실과 정의가 이긴다는 의미로 쓰여요.'
	},
	{
		id: 'tv-423',
		trivia: true,
		category: '상식',
		grade: '중등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '\'남이 모르는 사이에 조금씩\'이라는 뜻을 가진 순우리말은?' }],
		type: 'choice',
		choices: ['시나브로', '두런두런', '아등바등', '너울너울'],
		answerIndex: 0,
		explain: '\'시나브로\'는 눈치채지 못하는 사이에 조금씩 진행되는 모습을 나타내는 순우리말이에요. \'낙엽이 시나브로 쌓였다\'처럼 쓰이며, 노래 제목으로도 자주 쓰여 익숙한 단어예요.'
	},
	{
		id: 'tv-424',
		trivia: true,
		category: '상식',
		grade: '어른',
		chip: '상식',
		blocks: [{ kind: 'text', html: '두 팔을 둥글게 벌려 껴안은 만큼의 둘레를 뜻하는 순우리말은? (\'___드리 나무\'처럼 쓰인다)' }],
		type: 'text',
		answers: ['아름'],
		explain: '정답은 \'아름\'이에요. 두 팔을 둥글게 모아 만든 둘레의 길이를 세는 단위이자 그 정도 크기를 뜻하는 순우리말로, \'아름드리 나무\'는 한 아름이 넘을 만큼 굵은 나무를 가리켜요.'
	},
	{
		id: 'tv-425',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '다음 중 한글 맞춤법에 맞는 표기는?' }],
		type: 'choice',
		choices: ['며칠', '몇일', '멫일', '몇 일'],
		answerIndex: 0,
		explain: '\'몇 일\'처럼 소리 나는 대로 적을 것 같지만, 표준 표기는 \'며칠\'이에요. 실제 발음이 [며칠]로 굳어져 하나의 단어로 인정되기 때문에 \'몇+일\' 구조로 띄어 적거나 \'몇일\'로 붙여 적으면 틀려요.'
	},
	{
		id: 'tv-426',
		trivia: true,
		category: '스포츠',
		grade: '초등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '농구 경기에서 한 팀은 코트 위에 몇 명의 선수가 뛸까요?' }],
		type: 'choice',
		choices: ['4명', '5명', '6명', '7명'],
		answerIndex: 1,
		explain: '정답은 5명! 농구는 한 팀 5명이 코트 위에서 뛰고, 나머지는 벤치에서 교체 출전을 기다려요. 1891년 미국의 체육 교사 제임스 네이스미스가 겨울철 실내 운동으로 만든 스포츠예요.'
	},
	{
		id: 'tv-427',
		trivia: true,
		category: '스포츠',
		grade: '고등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '씨름에서 선수가 허리와 다리에 둘러 상대를 잡는 손잡이로 쓰는 천 벨트를 무엇이라고 할까요?' }],
		type: 'text',
		answers: ['샅바'],
		explain: '정답은 샅바! 삼베나 무명으로 만든 긴 천으로, 허리와 한쪽 다리에 둘러 상대 선수가 이를 붙잡고 힘을 겨루도록 만들어졌어요. 우리 민족 고유의 전통 스포츠인 씨름의 상징 같은 도구예요.'
	},
	{
		id: 'tv-428',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '국제 규격 탁구공의 지름은 몇 mm일까요?' }],
		type: 'choice',
		choices: ['38mm', '40mm', '42mm', '44mm'],
		answerIndex: 1,
		explain: '정답은 40mm! 원래는 38mm였지만, 랠리를 더 느리고 잘 보이게 만들기 위해 2000년 국제탁구연맹(ITTF)이 지름을 40mm로 키웠어요.'
	},
	{
		id: 'tv-429',
		trivia: true,
		category: '스포츠',
		grade: '중등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '컬링 경기에서 선수들이 빙판 위로 미끄러뜨리는, 손잡이가 달린 둥글고 무거운 화강암 덩어리를 무엇이라고 부를까요?' }],
		type: 'text',
		answers: ['스톤', '컬링 스톤', '컬링스톤'],
		explain: '정답은 스톤! 화강암으로 만든 원반형 돌에 손잡이를 달아 빙판 위로 미끄러뜨려 표적(하우스) 안에 넣는 경기예요. 2018 평창 동계올림픽에서 한국 여자 컬링 대표팀이 은메달을 따며 큰 인기를 얻었죠.'
	},
	{
		id: 'tv-430',
		trivia: true,
		category: '게임',
		grade: '초등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '스마트폰 카메라로 비친 실제 거리 위에 포켓몬 캐릭터를 겹쳐 보여주는 게임 \'포켓몬 GO\'는 어떤 기술을 활용한 게임일까요?' }],
		type: 'choice',
		choices: ['증강현실(AR)', '가상현실(VR)', '인공지능(AI)', '블록체인'],
		answerIndex: 0,
		explain: '정답은 증강현실(AR)! 현실 화면 위에 가상의 포켓몬을 겹쳐 보여주는 기술을 이용해요. 2016년 출시 직후 전 세계에서 폭발적인 인기를 끌며 AR 게임을 대중화시킨 작품이에요.'
	},
	{
		id: 'tv-431',
		trivia: true,
		category: '게임',
		grade: '중등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '전 세계적으로 흥행한 배틀로얄 게임 \'배틀그라운드(PUBG)\'를 개발한 한국 게임회사는?' }],
		type: 'choice',
		choices: ['크래프톤', '넥슨', '엔씨소프트', '스마일게이트'],
		answerIndex: 0,
		explain: '정답은 크래프톤! 원래 사명은 블루홀이었는데, 2017년 출시한 배틀그라운드가 전 세계적으로 크게 흥행하면서 배틀로얄 장르를 대중화시켰어요.'
	},
	{
		id: 'tv-432',
		trivia: true,
		category: '게임',
		grade: '어른',
		chip: '게임',
		blocks: [{ kind: 'text', html: '1972년 미국 아타리(Atari)가 출시한, 탁구를 본떠 만든 세계 최초의 상업적으로 성공한 비디오게임은?' }],
		type: 'text',
		answers: ['퐁', 'Pong', '퐁(Pong)'],
		explain: '정답은 퐁(Pong)! 화면 위의 막대(패들) 두 개로 공을 주고받는 단순한 게임이었지만, 오락실 비디오게임 산업의 문을 연 기념비적인 작품으로 평가받아요.'
	},
	{
		id: 'tv-433',
		trivia: true,
		category: '음식',
		grade: '초등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '세계 최초의 인스턴트 라면이 처음 만들어진 나라는?' }],
		type: 'choice',
		choices: ['일본', '중국', '한국', '대만'],
		answerIndex: 0,
		explain: '정답은 일본! 1958년 닛신식품의 안도 모모후쿠가 세계 최초의 인스턴트 라면인 \'치킨라멘\'을 개발했어요. 한국은 이후 1963년 삼양라면을 시작으로 독자적인 라면 문화를 키워왔어요.'
	},
	{
		id: 'tv-434',
		trivia: true,
		category: '우주',
		grade: '중등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '하루가 1년보다 긴 행성은?' }],
		type: 'choice',
		choices: ['수성', '금성', '화성', '목성'],
		answerIndex: 1,
		explain:
			'정답은 금성! 금성이 제자리에서 한 바퀴 도는 데는 약 243일이 걸리는데, 태양을 한 바퀴 도는 데는 약 225일밖에 안 걸려요. 자전이 공전보다 느려서 하루가 1년보다 길어요.'
	},
	{
		id: 'tv-435',
		trivia: true,
		category: '유래',
		grade: '어른',
		chip: '유래',
		blocks: [{ kind: 'text', html: '\'시치미를 떼다\'의 시치미는 원래 무엇이었을까요?' }],
		type: 'choice',
		choices: ['매의 주인을 적은 이름표', '도장을 찍는 인주', '죄인의 얼굴을 가리던 천', '상인이 쓰던 저울추'],
		answerIndex: 0,
		explain:
			'정답은 매의 주인을 적은 이름표! 고려시대에 매사냥이 크게 유행하면서, 길들인 매의 꽁지에 주인 이름을 적은 뿔이나 뼈 조각을 매달았는데 그것이 시치미예요. 남의 매를 주워 놓고 이 시치미를 떼어버리면 누구 매인지 알 수가 없죠. 여기서 알고도 모르는 척한다는 뜻이 나왔어요.'
	},
	{
		id: 'tv-436',
		trivia: true,
		category: '음식',
		grade: '고등',
		chip: '음식',
		blocks: [{ kind: 'text', html: '초콜릿의 원료인 카카오 콩은 옛 중앙아메리카에서 무엇으로도 쓰였을까요?' }],
		type: 'choice',
		choices: ['화폐', '염료', '비료', '건축 자재'],
		answerIndex: 0,
		explain:
			'정답은 화폐! 마야와 아즈텍에서는 카카오 콩을 돈처럼 주고받았어요. 아보카도 한 개가 카카오 콩 세 알, 칠면조 한 마리가 백 알쯤 했다는 기록이 남아 있어요. 나무에서 돈이 열린 셈이라, 가짜 콩을 만들어 쓰는 위조범까지 있었대요.'
	},
	{
		id: 'tv-437',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [{ kind: 'text', html: '비틀즈의 명곡 \'Yesterday\'가 완성되기 전 붙어 있던 가제는?' }],
		type: 'choice',
		choices: ['스크램블드 에그', '블루 먼데이', '롱 웨이 홈', '옐로 서브마린'],
		answerIndex: 0,
		explain:
			'정답은 스크램블드 에그! 폴 매카트니가 꿈에서 멜로디를 듣고 깼는데 가사가 없어서, 임시로 "Scrambled eggs, oh my baby how I love your legs"라고 붙여 부르고 다녔대요. 남의 곡을 무의식중에 베낀 게 아닌지 몇 주 동안 주변에 들려주며 확인했다는 이야기도 유명해요.'
	},
	{
		id: 'tv-438',
		trivia: true,
		category: '영화드라마',
		grade: '고등',
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '영화 \'죠스\'에서 상어가 좀처럼 화면에 나오지 않는 진짜 이유는?' }],
		type: 'choice',
		choices: ['기계 상어가 자꾸 고장 나서', '제작비가 모자라서', '심의에 걸려서', '원작 소설에 안 나와서'],
		answerIndex: 0,
		explain:
			'정답은 기계 상어가 자꾸 고장 나서! 바닷물에 넣으면 고장 나는 통에 스필버그는 상어를 보여주는 대신 수면 아래 시점과 음악으로 존재를 암시했어요. 어쩔 수 없이 택한 방법이 오히려 공포를 키웠고, 그 뒤로 \'보여주지 않는 것이 더 무섭다\'는 공식이 자리 잡았어요.'
	},
	{
		id: 'tv-439',
		trivia: true,
		category: '게임',
		grade: '중등',
		chip: '게임',
		blocks: [{ kind: 'text', html: '마리오가 세상에 처음 등장한 게임은?' }],
		type: 'choice',
		choices: ['동키콩', '슈퍼 마리오브라더스', '마리오 카트', '젤다의 전설'],
		answerIndex: 0,
		explain:
			'정답은 동키콩! 1981년 동키콩에서 통을 피해 사다리를 오르던 주인공이 마리오였는데, 그때 이름은 그냥 \'점프맨\'이었어요. 콧수염과 모자는 당시 낮은 해상도에서 코와 머리카락을 그리기 어려워 넣은 것이라고 해요.'
	},
	{
		id: 'tv-440',
		trivia: true,
		category: '음식',
		grade: '어른',
		chip: '음식',
		blocks: [{ kind: 'text', html: '케첩(ketchup)은 원래 무엇으로 만든 소스였을까요?' }],
		type: 'choice',
		choices: ['생선', '토마토', '버섯', '고추'],
		answerIndex: 0,
		explain:
			'정답은 생선! 케첩의 어원은 중국 남부의 생선 젓갈 소스 \'꿰짭\'이에요. 유럽으로 건너가 버섯 케첩 같은 변형을 거쳤고, 지금의 토마토 케첩은 19세기 미국에서야 만들어졌어요.'
	},
	{
		id: 'tv-441',
		trivia: true,
		category: '우주',
		grade: '고등',
		chip: '우주',
		blocks: [
			{
				kind: 'text',
				html: '밀도가 물보다 낮아서, 담을 수 있는 욕조만 있다면 물에 뜨는 유일한 태양계 행성은?'
			}
		],
		type: 'choice',
		choices: ['토성', '목성', '천왕성', '해왕성'],
		answerIndex: 0,
		explain:
			'정답은 토성! 평균 밀도가 약 0.69로 물(1)보다 낮은 유일한 행성이에요. 대부분 수소와 헬륨으로 되어 있어서인데, 물론 그만한 욕조도 없고 넣으면 형체를 잃겠지만 계산상으로는 둥둥 떠요.'
	},
	{
		id: 'tv-442',
		trivia: true,
		category: '유래',
		grade: '어른',
		chip: '유래',
		blocks: [
			{
				kind: 'text',
				html: '아주 짧은 순간을 뜻하는 <b>\'찰나\'</b>는 원래 어디서 온 말일까요?'
			}
		],
		type: 'choice',
		choices: ['불교 경전의 시간 단위', '조선의 물시계 눈금', '중국 한나라의 관직 이름', '일본어에서 온 외래어'],
		answerIndex: 0,
		explain:
			'정답은 불교 경전의 시간 단위! 산스크리트어 크샤나(kṣaṇa)를 음역한 말로, 경전에서는 대략 75분의 1초쯤으로 쳐요. 손가락을 한 번 튕기는 사이에 예순 번이 넘는 찰나가 지나간다고 하죠. 무심코 쓰는 \'찰나\'가 사실 꽤 정밀한 단위였던 셈이에요.'
	},
	{
		id: 'tv-443',
		trivia: true,
		category: '영화드라마',
		grade: '어른',
		chip: '영화드라마',
		blocks: [
			{
				kind: 'text',
				html: '흑백 영화 \'사이코\'(1960)의 그 유명한 샤워 장면에서, 피 대신 쓰인 것은?'
			}
		],
		type: 'choice',
		choices: ['초콜릿 시럽', '케첩', '포도 주스', '붉은 물감'],
		answerIndex: 0,
		explain:
			'정답은 초콜릿 시럽! 흑백 화면에서는 색보다 농도가 중요한데, 초콜릿 시럽이 진짜 피보다 더 피처럼 걸쭉하게 흘렀다고 해요. 45초짜리 장면을 위해 일주일 넘게 촬영했다는 이야기도 유명해요.'
	},
	{
		id: 'tv-444',
		trivia: true,
		category: '음악',
		grade: '고등',
		chip: '음악',
		blocks: [
			{
				kind: 'text',
				html: '연주자가 무대에서 아무 소리도 내지 않는 것으로 유명한 존 케이지의 곡 제목은?'
			}
		],
		type: 'choice',
		choices: ['4분 33초', '무음 교향곡', '침묵의 소리', '0번 소나타'],
		answerIndex: 0,
		explain:
			'정답은 4분 33초! 1952년 초연에서 피아니스트는 4분 33초 동안 건반을 한 번도 누르지 않고 악장 사이에 뚜껑만 여닫았어요. 그 시간 동안 들리는 관객의 기침, 바람, 웅성거림, 그 소리들이 곧 음악이라는 작품이에요.'
	},
	{
		id: 'tv-445',
		trivia: true,
		category: '우주',
		grade: '어른',
		chip: '우주',
		blocks: [
			{
				kind: 'text',
				html: '우주 유영을 마치고 돌아온 우주비행사들이 우주복에서 맡았다고 공통적으로 말하는 \'우주의 냄새\'는?'
			}
		],
		type: 'choice',
		choices: ['탄 스테이크·뜨거운 금속 냄새', '바다 냄새', '꽃향기', '아무 냄새도 없다'],
		answerIndex: 0,
		explain:
			'정답은 탄 스테이크·뜨거운 금속 냄새! 우주 자체는 진공이라 냄새를 맡을 수 없지만, 유영을 마친 우주복과 장비에 밴 냄새를 비행사들이 하나같이 \'그을린 고기, 용접할 때 나는 금속 냄새\'로 묘사해요. 원자 상태의 산소가 우주복 표면에서 반응해 생기는 것으로 추정돼요.'
	},
	{
		id: 'tv-446',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [
			{
				kind: 'text',
				html: '생일마다 부르는 노래 \'Happy Birthday to You\'가 오랫동안 영화나 드라마에 잘 나오지 못했던 이유는?'
			}
		],
		type: 'choice',
		choices: ['저작권료를 내야 해서', '가사가 나라마다 달라서', '박자가 방송 규격과 안 맞아서', '작곡가 유족이 사용을 금지해서'],
		answerIndex: 0,
		explain:
			'정답은 저작권료! 세상에서 제일 많이 불리는 이 노래는 2016년까지 저작권이 살아 있다고 주장돼 방송·영화에 쓰려면 사용료를 내야 했어요. 그래서 생일 장면에서 엉뚱한 노래를 부르거나 노래 직전에 장면을 끊는 작품이 많았어요. 2015년 소송에서 저작권 주장이 무효가 되면서 지금은 누구나 자유롭게 쓸 수 있어요.'
	},
	{
		id: 'tv-447',
		trivia: true,
		category: '영화드라마',
		grade: '어른',
		chip: '영화드라마',
		blocks: [
			{
				kind: 'text',
				html: '영화 \'매트릭스\'에서 화면을 타고 흘러내리는 그 유명한 초록색 코드, 원본은 무엇일까요?'
			}
		],
		type: 'choice',
		choices: ['일본 초밥 요리책', '실제 해킹 프로그램 코드', '성경 구절', '원주율 숫자열'],
		answerIndex: 0,
		explain:
			'정답은 초밥 요리책! 프로덕션 디자이너가 아내의 일본 요리책에서 글자들을 스캔해 뒤집고 변형해 만들었다고 밝혔어요. 세상에서 가장 유명한 \'디지털 코드\'의 정체가 초밥 레시피였던 셈이에요.'
	},
	{
		id: 'tv-448',
		trivia: true,
		category: '유래',
		grade: '고등',
		chip: '유래',
		blocks: [
			{
				kind: 'text',
				html: '쏟아지는 광고 메일을 \'스팸(spam)\'이라고 부르게 된 유래는?'
			}
		],
		type: 'choice',
		choices: ['같은 말을 끝없이 반복하는 코미디 콩트', '광고 문구 영어 표현의 약자', '통조림 공장의 대량 우편 광고', '최초로 광고 메일을 보낸 사람의 아이디'],
		answerIndex: 0,
		explain:
			'정답은 코미디 콩트! 영국 코미디 \'몬티 파이선\'의 1970년 콩트에서 식당 메뉴가 온통 스팸(통조림)뿐이라 "스팸, 스팸, 스팸" 하는 합창이 대화를 뒤덮어요. 초창기 인터넷에서 같은 글을 도배하는 행위를 이 콩트에 빗대면서 지금의 뜻이 됐어요. 통조림 스팸 입장에선 억울한 일이죠.'
	},
	{
		id: 'tv-449',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '올림픽 금메달의 주재료는 무엇일까요?' }],
		type: 'choice',
		choices: ['은', '금', '구리', '철'],
		answerIndex: 0,
		explain:
			'정답은 은! 규정상 금메달은 은이 대부분(92.5% 이상)이고, 표면에 금 6g 이상을 입힌 것이에요. 순금 메달은 1912년 스톡홀름 대회가 마지막이었어요. 그래도 이름은 여전히 금메달이죠.'
	},
	{
		id: 'tv-450',
		trivia: true,
		category: '음식',
		grade: '어른',
		chip: '음식',
		blocks: [
			{ kind: 'text', html: '파인애플을 올린 \'하와이안 피자\'가 처음 만들어진 나라는?' }
		],
		type: 'choice',
		choices: ['캐나다', '미국', '이탈리아', '브라질'],
		answerIndex: 0,
		explain:
			'정답은 캐나다예요. 1962년 캐나다 온타리오의 식당에서 그리스계 이민자 샘 파노풀로스가 처음 만들었어요. 통조림 파인애플의 상표가 \'하와이안\'이라 그 이름이 붙었을 뿐, 하와이와는 관계가 없어요. 피자의 본고장 이탈리아에서는 지금도 논쟁거리고요.'
	},
	{
		id: 'tv-451',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [
			{ kind: 'text', html: '사람 지문과 헷갈릴 만큼 닮은 지문을 가진 동물은 무엇일까요?' }
		],
		type: 'choice',
		choices: ['코알라', '고양이', '수달', '너구리'],
		answerIndex: 0,
		explain:
			'정답은 코알라! 코알라의 지문은 현미경으로 봐도 사람 지문과 구별하기 어려울 정도로 닮았어요. 사람과 아주 먼 동물인데도 나뭇가지를 꽉 잡는 생활을 하다 보니 비슷한 모양으로 따로 진화한 것으로 봐요.'
	},
	{
		id: 'tv-452',
		trivia: true,
		category: '우주',
		grade: '고등',
		chip: '우주',
		blocks: [
			{
				kind: 'text',
				html: '국제우주정거장(ISS)의 우주비행사는 하루 동안 해가 뜨는 것을 몇 번쯤 볼까요?'
			}
		],
		type: 'choice',
		choices: ['약 16번', '1번', '2번', '약 365번'],
		answerIndex: 0,
		explain:
			'정답은 약 16번! ISS는 약 90분에 한 바퀴씩 지구를 돌아서, 24시간 동안 일출과 일몰을 각각 16번쯤 만나요. 우주비행사들이 수면 리듬을 지키기 어려운 이유 중 하나예요.'
	},
	{
		id: 'tv-453',
		trivia: true,
		category: '유래',
		grade: '어른',
		chip: '유래',
		blocks: [
			{
				kind: 'text',
				html: '마감 시한을 뜻하는 \'데드라인(deadline)\'은 원래 무엇을 가리키는 말이었을까요?'
			}
		],
		type: 'choice',
		choices: [
			'포로수용소에서 넘으면 총살당하던 경계선',
			'신문 인쇄가 멈추는 시각',
			'전신 요금이 바뀌는 시각',
			'경마의 결승선'
		],
		answerIndex: 0,
		explain:
			'정답은 포로수용소의 경계선! 미국 남북전쟁 때 포로수용소 울타리 안쪽에 그어진 선으로, 이 선을 넘는 포로는 사살됐어요. 말 그대로 \'죽음의 선\'이었죠. 훗날 신문업계가 원고 마감 시각을 이 말로 부르면서 지금의 뜻으로 굳었어요.'
	},
	{
		id: 'tv-454',
		trivia: true,
		category: '영화드라마',
		grade: '어른',
		chip: '영화드라마',
		blocks: [
			{
				kind: 'text',
				html: '영화 \'쥬라기 공원\'에서 랩터의 울음소리를 만드는 데 실제로 쓰인 소리는?'
			}
		],
		type: 'choice',
		choices: [
			'짝짓기하는 거북이 소리',
			'사자 울음을 느리게 재생한 것',
			'금속을 긁는 소리',
			'악어가 물을 치는 소리'
		],
		answerIndex: 0,
		explain:
			'정답은 거북이! 음향 디자이너가 짝짓기 중인 거북이 소리를 녹음해 랩터 울음의 재료로 썼다고 밝혔어요. 말·거위·돌고래 소리도 다른 공룡 소리에 쓰였어요. 진짜 공룡 소리를 아는 사람은 아무도 없으니까요.'
	},
	{
		id: 'tv-455',
		trivia: true,
		category: '한국사',
		grade: '초등',
		chip: '한국사',
		blocks: [
			{
				kind: 'text',
				html: '정조 때 수원 화성을 쌓으면서 무거운 돌을 들어 올리는 데 쓴 기구는 무엇일까요?'
			}
		],
		type: 'choice',
		choices: ['거중기', '자격루', '앙부일구', '혼천의'],
		answerIndex: 0,
		explain:
			'정답은 거중기! 정약용이 중국을 통해 들어온 『기기도설』을 참고해 도르래를 여러 겹 겹쳐 고안했고, 그림과 설명을 『기중도설』에 남겼어요. 나머지 셋은 물시계·해시계·천체 관측기로, 정조보다 300년 이상 앞선 세종 때 만들어진 것들이에요.'
	},
	{
		id: 'tv-456',
		trivia: true,
		category: '한국사',
		grade: '중등',
		chip: '한국사',
		blocks: [
			{
				kind: 'text',
				html: '삼국시대라고 부르지만, 6세기 중반까지 낙동강 유역에서 삼국과 나란히 이어진 나라는 무엇일까요?'
			}
		],
		type: 'choice',
		choices: ['가야', '발해', '부여', '동예'],
		answerIndex: 0,
		explain:
			'정답은 가야! 여러 소국이 모인 연맹으로 철기 문화가 발달했고, 금관가야가 532년, 대가야가 562년 신라에 병합되면서 사라졌어요. 발해는 삼국이 끝난 뒤 698년에 세워진 나라라 시기가 아예 겹치지 않아요.'
	},
	{
		id: 'tv-457',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [
			{
				kind: 'text',
				html: '병자호란 때 인조가 청의 군대에 포위된 채 버티다 끝내 성을 나와 항복한 곳은 어디일까요?'
			}
		],
		type: 'choice',
		choices: ['남한산성', '강화도', '행주산성', '진주성'],
		answerIndex: 0,
		explain:
			'정답은 남한산성! 인조는 강화도로 피난하려 했지만 길목이 이미 막혀 남한산성으로 들어갔고, 오랜 농성 끝에 성을 나와 삼전도에서 청 태종에게 항복했어요. 행주산성과 진주성은 40여 년 앞선 임진왜란의 격전지라 전쟁 자체가 달라요.'
	},
	{
		id: 'tv-458',
		trivia: true,
		category: '한국사',
		grade: '고등',
		chip: '한국사',
		blocks: [
			{
				kind: 'text',
				html: '지금 남아 있는 것 가운데 세계에서 가장 오래된 <b>금속활자</b> 인쇄본은 무엇일까요?'
			}
		],
		type: 'choice',
		choices: ['직지심체요절', '무구정광대다라니경', '팔만대장경', '상정고금예문'],
		answerIndex: 0,
		explain:
			'정답은 직지심체요절! 1377년 청주 흥덕사에서 금속활자로 찍은 책으로, 구텐베르크의 금속활자본보다 70여 년 앞서요. 무구정광대다라니경과 팔만대장경은 목판 인쇄물이고, 상정고금예문은 1234년에 금속활자로 찍었다는 기록만 남고 책은 전해지지 않아요.'
	},
	{
		id: 'tv-459',
		trivia: true,
		category: '한국사',
		grade: '어른',
		chip: '한국사',
		blocks: [
			{
				kind: 'text',
				html: '1953년 7월 27일 6·25 전쟁 정전협정문에 서명하지 <b>않은</b> 나라는 어디일까요?'
			}
		],
		type: 'choice',
		choices: ['대한민국', '미국', '중국', '북한'],
		answerIndex: 0,
		explain:
			'정답은 대한민국! 협정문에 이름을 올린 것은 유엔군 총사령관 클라크(미국), 북한의 김일성, 중국인민지원군 사령원 펑더화이 셋이고 대한민국 대표는 배석만 했어요. 당시 전시작전권이 유엔군 총사령관에게 있어 협정은 그대로 효력을 가졌어요.'
	},
	{
		id: 'tv-460',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [
			{ kind: 'text', html: '위험을 느낀 타조가 실제로 하는 행동은 무엇일까요?' }
		],
		type: 'choice',
		choices: [
			'땅에 납작 엎드려 목을 눕힌다',
			'모래에 머리를 파묻는다',
			'물속으로 뛰어들어 숨는다',
			'나무 위로 올라간다'
		],
		answerIndex: 0,
		explain:
			'정답은 「땅에 납작 엎드려 목을 눕힌다」예요. 타조는 달아나기 어려우면 몸을 낮춰 땅빛에 섞여 들려고 하지, 모래에 머리를 파묻지는 않아요. 둥지의 알을 부리로 하루에 몇 번씩 굴려 주는 모습이 멀리서 보면 머리를 묻는 것처럼 보여 생긴 오해예요.'
	},
	{
		id: 'tv-461',
		trivia: true,
		category: '동물',
		grade: '중등',
		chip: '동물',
		blocks: [
			{ kind: 'text', html: '북극곰의 털가죽이 하얗게 보이는 까닭은 무엇일까요?' }
		],
		type: 'choice',
		choices: [
			'털에 색소가 없고 속이 빈 투명한 관이라 빛을 흩뿌려서',
			'털에 흰색 색소가 많이 들어 있어서',
			'피부가 하얘서 털 사이로 비쳐서',
			'주변의 눈과 얼음이 털에 비쳐서'
		],
		answerIndex: 0,
		explain:
			'정답은 털에 색소가 없고 속이 빈 투명한 관이라 빛을 흩뿌려서! 북극곰의 털에는 흰 색소가 아예 없고, 속이 빈 털이 모든 색의 빛을 고루 흩뿌려 하얗게 보여요. 털을 걷어 낸 피부는 오히려 검은색인데, 햇볕의 열을 잘 빨아들이기 위해서예요.'
	},
	{
		id: 'tv-462',
		trivia: true,
		category: '동물',
		grade: '고등',
		chip: '동물',
		blocks: [
			{
				kind: 'text',
				html: '바다거북 새끼가 수컷으로 태어날지 암컷으로 태어날지는 무엇으로 정해질까요?'
			}
		],
		type: 'choice',
		choices: ['알이 묻힌 모래의 온도', '수정될 때 받은 염색체', '어미가 알을 낳은 순서', '알의 크기'],
		answerIndex: 0,
		explain:
			'정답은 알이 묻힌 모래의 온도! 바다거북은 수정될 때 암수가 정해지지 않고, 알이 자라는 동안의 온도로 갈려요. 27.7도보다 차가우면 수컷, 31도보다 따뜻하면 암컷이 되고 그 사이에서는 섞여 나와요.'
	},
	{
		id: 'tv-463',
		trivia: true,
		category: '동물',
		grade: '고등',
		chip: '동물',
		blocks: [
			{ kind: 'text', html: '돌고래가 헤엄치면서도 잠을 잘 수 있는 이유는 무엇일까요?' }
		],
		type: 'choice',
		choices: [
			'뇌를 한쪽씩 번갈아 재우기 때문',
			'잠을 전혀 자지 않기 때문',
			'물 위에 떠서 온몸이 완전히 잠들기 때문',
			'바다 밑바닥에 가라앉아 잠깐씩 자기 때문'
		],
		answerIndex: 0,
		explain:
			'정답은 뇌를 한쪽씩 번갈아 재우기 때문! 한쪽 뇌가 잠든 동안 반대쪽 뇌가 깨어 있어서 헤엄치고 숨 쉬러 올라오는 일을 계속해요. 잠든 뇌의 반대쪽 눈만 감기기 때문에, 잠을 안 자는 것도 온몸이 잠드는 것도 아니에요.'
	},
	{
		id: 'tv-464',
		trivia: true,
		category: '동물',
		grade: '어른',
		chip: '동물',
		blocks: [
			{ kind: 'text', html: '하마의 피부에서 배어 나오는 붉은 액체의 정체는 무엇일까요?' }
		],
		type: 'choice',
		choices: [
			'자외선을 막고 세균을 억제하는 분비물',
			'피부가 갈라져 나온 피',
			'붉은 색소가 섞인 땀',
			'진흙탕의 붉은 흙이 물에 풀린 것'
		],
		answerIndex: 0,
		explain:
			'정답은 자외선을 막고 세균을 억제하는 분비물! 처음 나올 때는 색이 없다가 공기 중에서 붉게 변하는데, 이 색소가 자외선을 흡수하고 병을 일으키는 세균이 자라는 것을 막아요. 하마에게는 땀을 내는 샘이 없어서 흔히 \'피땀\'이라 불려도 피도 땀도 아니에요.'
	},
	{
		id: 'tv-465',
		trivia: true,
		category: '세계사',
		grade: '초등',
		chip: '세계사',
		blocks: [
			{
				kind: 'text',
				html: '미국 뉴욕의 자유의 여신상은 원래 어느 나라가 미국에 선물한 것일까요?'
			}
		],
		type: 'choice',
		choices: ['프랑스', '영국', '에스파냐', '네덜란드'],
		answerIndex: 0,
		explain:
			'정답은 프랑스! 미국 독립 때 맺은 두 나라의 동맹을 기념해 프랑스 국민이 모금해 만들어 보냈고, 조각가도 프랑스인 바르톨디예요. 1886년에 제막식을 했어요. 영국은 미국이 독립해 나온 상대라 선물을 보낼 처지가 아니었어요.'
	},
	{
		id: 'tv-466',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [
			{
				kind: 'text',
				html: "우리가 쓰는 1, 2, 3 같은 숫자를 '아라비아 숫자'라고 불러요. 이 숫자가 처음 만들어진 곳은 어디일까요?"
			}
		],
		type: 'choice',
		choices: ['인도', '아라비아반도', '고대 이집트', '고대 그리스'],
		answerIndex: 0,
		explain:
			'정답은 인도! 0을 포함한 열 개 기호로 자릿수를 나타내는 이 방식은 인도에서 만들어져, 아랍 수학자들의 책을 거쳐 12세기쯤 유럽에 전해졌어요. 유럽이 아랍에서 받아 썼기 때문에 붙은 이름이라, 이름은 만든 곳이 아니라 전해진 길을 가리켜요.'
	},
	{
		id: 'tv-467',
		trivia: true,
		category: '세계사',
		grade: '중등',
		chip: '세계사',
		blocks: [
			{
				kind: 'text',
				html: '페루 안데스산맥 높은 곳에 남아 있는 옛 도시 유적 마추픽추를 세운 문명은 무엇일까요?'
			}
		],
		type: 'choice',
		choices: ['잉카', '마야', '아스테카', '올메카'],
		answerIndex: 0,
		explain:
			'정답은 잉카! 15세기 중반 황제 파차쿠티가 왕실 별궁 겸 의례 공간으로 세웠고, 16세기에 버려졌다가 1911년에 다시 알려졌어요. 마야·아스테카·올메카는 안데스가 아니라 멕시코·과테말라 쪽 중앙아메리카 문명이라 대륙부터 달라요.'
	},
	{
		id: 'tv-468',
		trivia: true,
		category: '세계사',
		grade: '고등',
		chip: '세계사',
		blocks: [
			{ kind: 'text', html: '아메리카 대륙의 이름은 누구의 이름에서 비롯됐을까요?' }
		],
		type: 'choice',
		choices: ['아메리고 베스푸치', '크리스토퍼 콜럼버스', '페르디난드 마젤란', '바스코 다 가마'],
		answerIndex: 0,
		explain:
			'정답은 아메리고 베스푸치! 독일 지도 제작자 발트제뮐러가 1507년 세계지도에서 그 땅에 처음 <b>아메리카</b>라는 이름을 붙였는데, 베스푸치의 라틴어 이름을 유럽·아시아처럼 바꾼 것이에요. 먼저 닿은 사람은 콜럼버스지만 그는 죽을 때까지 그곳을 인도라 믿었어요.'
	},
	{
		id: 'tv-469',
		trivia: true,
		category: '세계사',
		grade: '어른',
		chip: '세계사',
		blocks: [
			{
				kind: 'text',
				html: '제1차 세계대전 뒤 1920년에 생긴 국제연맹에 끝내 가입하지 <b>않은</b> 나라는 어디일까요?'
			}
		],
		type: 'choice',
		choices: ['미국', '영국', '프랑스', '일본'],
		answerIndex: 0,
		explain:
			'정답은 미국! 국제연맹을 처음 제안한 사람이 미국 대통령 윌슨인데, 정작 상원이 베르사유 조약 비준을 두 번 거부해 미국은 끝내 회원국이 되지 못했어요. 영국·프랑스·일본은 모두 가입했고, 일본은 1933년에 탈퇴했을 뿐이에요.'
	},
	{
		id: 'tv-470',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '엄마에게 허락을 받았으니 이제 놀러 가도 <b>___</b>.' }],
		type: 'choice',
		choices: ['돼요', '되요', '되여', '돼여'],
		answerIndex: 0,
		explain:
			'\'돼요\'는 \'되어요\'가 줄어든 말이에요. \'되\'는 혼자 문장을 끝낼 수 없어서 \'되요\'로 쓰면 틀려요. 헷갈리면 \'되\' 자리에 \'하\', \'돼\' 자리에 \'해\'를 넣어 보세요. \'가도 해요\'가 자연스러우니 \'돼요\'가 맞아요.'
	},
	{
		id: 'tv-471',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '숙제를 하지 않았다는 뜻으로 맞춤법에 맞게 쓴 것은?' }],
		type: 'choice',
		choices: ['숙제를 안 했어요', '숙제를 않 했어요', '숙제를 하지 안았어요', '숙제를 하지 않 했어요'],
		answerIndex: 0,
		explain:
			'\'안\'은 \'아니\'가 줄어든 말이라 움직임을 나타내는 말 앞에 와요. \'않\'은 \'아니하\'가 줄어든 말이라 \'하지 않았어요\'처럼 \'-지\' 뒤에 와요. \'않 했어요\'는 \'아니하 했어요\'가 되어 말이 안 돼요.'
	},
	{
		id: 'tv-472',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '길에서 십 년 만에 옛 친구를 만나다니, 이게 <b>___</b>이야?' }],
		type: 'choice',
		choices: ['웬일', '왠일', '웬닐', '왠닐'],
		answerIndex: 0,
		explain:
			'\'웬\'은 \'어찌 된, 어떠한\'이라는 뜻이라 \'웬일, 웬만큼, 웬 떡\'처럼 써요. \'왠\'은 \'왜인지\'가 줄어든 \'왠지\' 하나에만 나와요. 그래서 \'왠일\'은 틀리고 \'웬일\'이 맞아요.'
	},
	{
		id: 'tv-473',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '방금 끓인 라면을 창가에 두었더니 <b>___</b> 식어 버렸어요.' }],
		type: 'choice',
		choices: ['금세', '금새', '금쌔', '긍새'],
		answerIndex: 0,
		explain:
			'\'금세\'는 \'금시에\'가 줄어든 말이라 \'에\'가 남아 \'세\'로 적어요. 하늘을 나는 새를 떠올려 \'금새\'로 쓰기 쉬운데, \'금새\'는 물건의 값을 뜻하는 전혀 다른 낱말이에요.'
	},
	{
		id: 'tv-474',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '준비물을 집에 두고 왔어. 이제 <b>___</b>?' }],
		type: 'choice',
		choices: ['어떡해', '어떻해', '어떡케', '어떻케'],
		answerIndex: 0,
		explain:
			'\'어떡해\'는 \'어떻게 해\'가 줄어든 말이에요. \'어떻해\'는 \'어떻게\'에서 \'게\'만 빠진 꼴이라 맞춤법에 없어요. 줄이지 않고 쓰려면 \'어떻게 해\'로 띄어 써야 해요.'
	},
	{
		id: 'tv-475',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '첫 출근 날 아침, 긴장과 <b>___</b>으로 잠을 설쳤어요.' }],
		type: 'choice',
		choices: ['설렘', '설레임', '설래임', '설램'],
		answerIndex: 0,
		explain:
			'기본형이 \'설레다\'라서 명사는 \'설렘\'이에요. \'설레이다\'는 표준어가 아니어서 \'설레임\'도 틀려요. 같은 이유로 \'설레요, 설레는\'을 \'설레여요, 설레이는\'으로 쓰면 틀려요.'
	},
	{
		id: 'tv-476',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '대학에 합격하는 것이 나의 오랜 <b>___</b>이에요.' }],
		type: 'choice',
		choices: ['바람', '바램', '바래임', '발함'],
		answerIndex: 0,
		explain:
			'기본형이 \'바라다\'라서 명사는 \'바람\'이에요. \'바래다\'는 색이 희미해진다는 뜻이라 \'바램\'으로 쓰면 빛이 바랜 것이 돼요. 노래 가사에 \'바램\'이 많아 익숙하지만 표준 표기는 \'바람\'이에요.'
	},
	{
		id: 'tv-477',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '세상에, 고양이가 문을 열고 나가다니 이런 <b>___</b> 일이 다 있네.' }],
		type: 'choice',
		choices: ['희한한', '희안한', '히한한', '희한안'],
		answerIndex: 0,
		explain:
			'\'희한하다\'는 드물 희(稀)와 드물 한(罕)을 써서 매우 드물다는 뜻이에요. 소리가 [히안하다]로 나서 \'희안하다\'로 쓰기 쉽지만, 한자를 떠올리면 \'한\'이 맞는 걸 알 수 있어요.'
	},
	{
		id: 'tv-478',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '정말 <b>___</b>이야! 그동안 잘 지냈어?' }],
		type: 'choice',
		choices: ['오랜만', '오랫만', '오렌만', '오랬만'],
		answerIndex: 0,
		explain:
			'\'오랜만\'은 \'오래간만\'이 줄어든 말이에요. 사이시옷이 들어갈 자리가 아니라서 \'오랫만\'은 틀려요. 반대로 \'오랫동안\'은 사이시옷이 들어간 한 낱말이라 둘이 자주 헷갈려요.'
	},
	{
		id: 'tv-479',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '약속을 세 번이나 미루다니 정말 <b>___</b>.' }],
		type: 'choice',
		choices: ['어이없어', '어의없어', '어히없어', '어이업어'],
		answerIndex: 0,
		explain:
			'\'어이없다\'는 너무 뜻밖이라 기가 막힌다는 뜻으로 \'어처구니없다\'와 같은 말이에요. \'어의\'는 임금의 옷이나 임금을 돌보던 의원을 가리키는 말이라 \'어의없다\'로 쓰면 뜻이 엉뚱해져요.'
	},
	{
		id: 'tv-480',
		trivia: true,
		category: '맞춤법',
		grade: '고등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '선생님, 그럼 다음 주 월요일에 교무실에서 <b>___</b>.' }],
		type: 'choice',
		choices: ['봬요', '뵈요', '뵈여', '뵤요'],
		answerIndex: 0,
		explain:
			'\'봬요\'는 \'뵈어요\'가 줄어든 말이에요. \'뵈\'는 혼자 문장을 끝낼 수 없어서 \'뵈요\'는 틀려요. \'되/돼\'와 같은 원리라 \'뵈\' 자리에 \'하\', \'봬\' 자리에 \'해\'를 넣어 보면 \'해요\'가 자연스러우니 \'봬요\'가 맞아요.'
	},
	{
		id: 'tv-481',
		trivia: true,
		category: '맞춤법',
		grade: '고등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '그는 반장<b>___</b> 친구들의 의견을 하나하나 모았어요.' }],
		type: 'choice',
		choices: ['으로서', '으로써', '으로서써', '으로써서'],
		answerIndex: 0,
		explain:
			'\'으로서\'는 자격이나 신분을, \'으로써\'는 수단이나 도구를 나타내요. 반장이라는 자격으로 한 일이니 \'반장으로서\'가 맞아요. \'대화로써 갈등을 풀었다\'처럼 방법을 말할 때 \'써\'를 써요.'
	},
	{
		id: 'tv-482',
		trivia: true,
		category: '맞춤법',
		grade: '고등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '받아쓰기 열 문제 중에 일곱 문제를 <b>___</b>.' }],
		type: 'choice',
		choices: ['맞혔어요', '맞췄어요', '맞쳤어요', '맞혓어요'],
		answerIndex: 0,
		explain:
			'\'맞히다\'는 정답을 골라내거나 과녁에 닿게 하는 것이고, \'맞추다\'는 둘을 견주어 보거나 꼭 들어맞게 하는 거예요. 문제를 풀어 정답을 낸 것이니 \'맞혔어요\'예요. 답을 친구 것과 견주어 볼 때는 \'맞춰 봐요\'가 맞아요.'
	},
	{
		id: 'tv-483',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '학교 끝나고 편의점에 잠깐 <b>___</b> 갈게.' }],
		type: 'choice',
		choices: ['들렀다', '들렸다', '들럿다', '들렀따'],
		answerIndex: 0,
		explain:
			'지나는 길에 잠깐 들어가는 건 \'들르다\'라서 \'들러, 들렀다\'로 바뀌어요. \'들리다\'는 소리가 귀에 닿는다는 뜻이라 \'편의점에 들렸다\'로 쓰면 편의점이 소리처럼 들렸다는 말이 돼요.'
	},
	{
		id: 'tv-484',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '할아버지가 손가락으로 저 멀리 산꼭대기를 <b>___</b>.' }],
		type: 'choice',
		choices: ['가리키셨어요', '가르치셨어요', '가르키셨어요', '가리치셨어요'],
		answerIndex: 0,
		explain:
			'손가락으로 방향이나 물건을 짚는 건 \'가리키다\', 지식이나 기술을 알려 주는 건 \'가르치다\'예요. 둘을 섞은 \'가르키다\'는 없는 말이에요. 손가락이 가리키는 쪽, 선생님이 가르치는 내용으로 나눠 기억하면 돼요.'
	},
	{
		id: 'tv-485',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '공사 중이라 외부인 출입을 <b>___</b> 막고 있어요.' }],
		type: 'choice',
		choices: ['일절', '일체', '일쩔', '일채'],
		answerIndex: 0,
		explain:
			'같은 한자 一切를 뜻에 따라 다르게 읽어요. \'아주, 전혀\'라는 뜻으로 금지하거나 부정할 때는 \'일절\', \'모든 것, 전부\'라는 뜻일 때는 \'일체\'예요. 출입을 전혀 허락하지 않는다는 말이니 \'일절\'이 맞아요.'
	},
	{
		id: 'tv-486',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '오늘 점심값은 제가 카드로 <b>___</b>할게요.' }],
		type: 'choice',
		choices: ['결제', '결재', '결쩨', '겔제'],
		answerIndex: 0,
		explain:
			'돈을 치러 거래를 끝내는 건 \'결제(決濟)\', 윗사람이 서류를 살펴 승인하는 건 \'결재(決裁)\'예요. 카드로 값을 치르는 것이니 \'결제\'예요. 회사에서 부장님께 올리는 서류는 \'결재\'를 받아요.'
	},
	{
		id: 'tv-487',
		trivia: true,
		category: '맞춤법',
		grade: '고등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '손님이 오시기 전에 거실을 <b>___</b> 치웠어요.' }],
		type: 'choice',
		choices: ['깨끗이', '깨끗히', '깨끄시', '깨끋이'],
		answerIndex: 0,
		explain:
			'끝소리가 [이]로만 나는 말은 \'-이\'로, [히]로 나거나 [이]와 [히] 둘 다로 나는 말은 \'-히\'로 적어요. \'ㅅ\' 받침 뒤에서는 [이]로만 나서 \'깨끗이, 느긋이, 버젓이\'로 적고, \'꼼꼼히, 조용히\'는 \'-히\'로 적어요.'
	},
	{
		id: 'tv-488',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '지난주에 인생에서 가장 중요한 시험을 <b>___</b>.' }],
		type: 'choice',
		choices: ['치렀어요', '치뤘어요', '치루었어요', '치럿어요'],
		answerIndex: 0,
		explain:
			'기본형이 \'치르다\'라서 \'치러, 치렀어요\'로 바뀌어요. \'치루다\'는 표준어가 아니라 \'치뤘어요, 치루었어요\'는 모두 틀려요. \'잔치를 치르다, 대가를 치르다\'도 같은 낱말이에요.'
	},
	{
		id: 'tv-489',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '나가기 전에 현관문을 꼭 <b>___</b>.' }],
		type: 'choice',
		choices: ['잠갔어요', '잠궜어요', '잠구었어요', '잠갓어요'],
		answerIndex: 0,
		explain:
			'기본형이 \'잠그다\'라서 \'잠가, 잠갔어요\'예요. \'잠구다\'라는 말은 없어서 \'잠궈, 잠궜어요\'는 틀려요. \'담그다\'도 같아서 김치는 \'담갔어요\'가 맞고 \'담궜어요\'는 틀려요.'
	},
	{
		id: 'tv-490',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '상자 안에 든 사과의 <b>___</b>를 하나씩 세어 보세요.' }],
		type: 'choice',
		choices: ['개수', '갯수', '객수', '개쑤'],
		answerIndex: 0,
		explain:
			'\'개수(個數)\'는 한자어끼리 만난 말이라 사이시옷을 넣지 않아요. 한자어 사이에 사이시옷을 쓰는 건 곳간, 셋방, 숫자, 찻간, 툇간, 횟수 여섯 개뿐이에요. 소리가 [개쑤]로 나도 \'갯수\'는 틀려요.'
	},
	{
		id: 'tv-491',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '단짝 친구와 매일 <b>___</b>에서 만나요.' }],
		type: 'choice',
		choices: ['등굣길', '등교길', '등곳길', '등교낄'],
		answerIndex: 0,
		explain:
			'\'등교\'는 한자어, \'길\'은 고유어라서 둘이 합쳐지며 뒷말이 [낄]처럼 된소리가 나면 사이시옷을 받쳐 적어요. 그래서 \'등굣길, 하굣길, 귀갓길\'이 맞아요. 한자어끼리 만난 \'개수\'와 달리 고유어가 섞여 있는 게 차이예요.'
	},
	{
		id: 'tv-492',
		trivia: true,
		category: '맞춤법',
		grade: '고등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '아침에 일어나 세수하며 <b>___</b>을 뗐어요.' }],
		type: 'choice',
		choices: ['눈곱', '눈꼽', '눈꼼', '눈곰'],
		answerIndex: 0,
		explain:
			'\'눈곱\'은 \'눈\'과 \'곱\'이 합쳐진 말이에요. 소리는 [눈꼽]으로 나지만, 두 말이 합쳐지며 생기는 된소리는 원래 꼴대로 적어서 \'눈곱\'이 맞아요. \'눈꼽\'은 틀린 표기예요.'
	},
	{
		id: 'tv-493',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '걱정 마. 그 일은 내가 <b>___</b>.' }],
		type: 'choice',
		choices: ['할게', '할께', '할깨', '핼게'],
		answerIndex: 0,
		explain:
			'\'-ㄹ게\'는 소리가 [께]로 나도 \'게\'로 적어요. 된소리로 나더라도 적을 때는 예사소리로 쓰는 말끝이라 \'할게, 갈게, 먹을게\'가 맞아요. 다만 물을 때 쓰는 \'-ㄹ까\'는 된소리 그대로 적어요.'
	},
	{
		id: 'tv-494',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '이 마을은 <b>___</b> 인심 좋기로 이름났어요.' }],
		type: 'choice',
		choices: ['예부터', '옛부터', '옜부터', '예쩍부터'],
		answerIndex: 0,
		explain:
			'\'옛\'은 \'옛날, 옛 친구\'처럼 뒤에 오는 말을 꾸미기만 해서 조사를 바로 붙일 수 없어요. 조사 \'부터\'는 명사 \'예\'에 붙어야 해서 \'예부터\'가 맞아요. \'예로부터\'도 같은 짜임이에요.'
	},
	{
		id: 'tv-495',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '공연 중에는 사진 촬영을 <b>___</b> 주세요.' }],
		type: 'choice',
		choices: ['삼가', '삼가해', '삼가하여', '삼카'],
		answerIndex: 0,
		explain:
			'기본형이 \'삼가다\'라서 \'삼가 주세요, 삼가세요\'가 맞아요. \'삼가하다\'라는 말은 없어서 \'삼가해 주세요\'는 틀려요. 안내문에 자주 틀리게 쓰여 오히려 익숙해진 표현이에요.'
	},
	{
		id: 'tv-496',
		trivia: true,
		category: '맞춤법',
		grade: '고등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '전학 온 짝꿍과 금방 친하게 <b>___</b>.' }],
		type: 'choice',
		choices: ['사귀었어요', '사겼어요', '사궜어요', '사귀였어요'],
		answerIndex: 0,
		explain:
			'기본형이 \'사귀다\'인데 \'귀\'와 \'어\'는 한 글자로 줄여 적을 방법이 없어요. 그래서 \'사귀어, 사귀었어요\'처럼 줄이지 않고 적어요. \'바뀌었어요, 뛰었어요\'도 같은 이유로 줄이지 않아요.'
	},
	{
		id: 'tv-497',
		trivia: true,
		category: '맞춤법',
		grade: '어른',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '전국에서 <b>___</b>하는 요리사들이 한자리에 모였어요.' }],
		type: 'choice',
		choices: ['내로라', '내노라', '내로나', '네로라'],
		answerIndex: 0,
		explain:
			'\'내로라하다\'는 어떤 분야를 대표할 만하다는 뜻이에요. 「내가 바로 그 사람이로라」 하고 나선다는 데서 온 말이라 \'내놓다\'와는 상관이 없어요. 그래서 \'내노라\'는 틀려요.'
	},
	{
		id: 'tv-498',
		trivia: true,
		category: '맞춤법',
		grade: '초등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '급식 반찬으로 매콤달콤한 <b>___</b>가 나왔어요.' }],
		type: 'choice',
		choices: ['떡볶이', '떡볶기', '떡복이', '떡뽁이'],
		answerIndex: 0,
		explain:
			'\'떡볶이\'는 떡을 볶은 음식이라 \'볶다\'에 명사를 만드는 \'-이\'를 붙여요. 그래서 \'볶기\'가 아니라 \'볶이\'예요. 같은 짜임으로 \'구두닦이, 때밀이\'도 \'-이\'로 적어요.'
	},
	{
		id: 'tv-499',
		trivia: true,
		category: '맞춤법',
		grade: '중등',
		chip: '맞춤법',
		blocks: [{ kind: 'text', html: '비 오는 날엔 뜨끈하고 얼큰한 <b>___</b>이 최고예요.' }],
		type: 'choice',
		choices: ['육개장', '육계장', '육게장', '육개짱'],
		answerIndex: 0,
		explain:
			'\'육개장\'은 쇠고기(육)를 개장국처럼 끓인 음식이라 \'개장\'이 들어가요. 닭고기를 뜻하는 \'계(鷄)\'를 떠올려 \'육계장\'으로 쓰기 쉽지만 틀린 표기예요. 개장국은 개고기로 끓인 국을 말해요.'
	},
	// 10/21 상식 「고수」(딸깍 5단계 5번) 첫 다섯 — 대부분이 확신하는 오답이 있는 문제(널리 퍼진 오해 뒤집기 · 두 지식 잇기).
	// 출처 확인(에이전트): 근일점 NatGeo · EarthSky / 바이킹 투구 Doepler 1876 · 기에르문부 투구 / 옥스퍼드 1096 · 테노치티틀란 1325 Smithsonian ·
	// Britannica / 그린란드 2,166,086km² · 아프리카 약 3,037만km² WorldAtlas / 혀 맛 지도 Hänig 1901 · Boring 1942 오역(PMC8956797)
	{
		id: 'tv-500',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '1년 중 지구가 태양에 <b>가장 가까워지는</b> 때는 언제일까요?' }],
		type: 'choice',
		choices: ['4월 초', '7월 초', '1월 초', '10월 초'],
		answerIndex: 2,
		explain:
			'정답은 <b>1월 초</b>! 지구는 1월 초에 태양과 가장 가깝고(근일점) 7월 초에 가장 멀어요(원일점). 여름엔 태양이 가까워서 덥다고 믿기 쉬워서 7월을 많이 골라요. 계절은 거리가 아니라 자전축이 기울어서 생기기 때문에, 남반구는 1월이 여름이에요.'
	},
	{
		id: 'tv-501',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '<b>뿔 달린 투구</b>를 쓴 바이킹 전사의 모습에 대한 설명으로 맞는 것은?' }],
		type: 'choice',
		choices: [
			'적을 겁주려고 전투 때 뿔 투구를 썼다',
			'족장처럼 지위가 높은 사람만 뿔 투구를 썼다',
			'사냥한 짐승의 뿔을 달아 용맹을 자랑했다',
			'뿔 투구를 썼다는 증거는 없고, 19세기 오페라 의상으로 퍼진 모습이다'
		],
		answerIndex: 3,
		explain:
			'바이킹 시대 투구 중 거의 온전하게 발견된 노르웨이 기에르문부 투구는 뿔 없는 둥근 쇠 모자예요. 뿔 투구는 1876년 바그너의 오페라 「니벨룽의 반지」 무대 의상에 쓰이면서 널리 퍼졌어요. 그 뒤로 만화·영화·광고가 같은 모습을 되풀이해서, 진짜 역사라고 믿는 사람이 많아요.'
	},
	{
		id: 'tv-502',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '다음 중 <b>가장 먼저</b> 일어난 일은?' }],
		type: 'choice',
		choices: ['칭기즈칸의 몽골 제국 건국', '옥스퍼드 대학의 강의 시작', '아즈텍의 수도 테노치티틀란 건설', '조선 건국'],
		answerIndex: 1,
		explain:
			'정답은 <b>옥스퍼드 대학</b>! 옥스퍼드에서는 1096년에 이미 강의가 열렸어요. 칭기즈칸의 몽골 제국은 1206년, 테노치티틀란은 1325년, 조선은 1392년이에요. 아즈텍은 아주 오래된 고대 문명 같고 대학은 근대 기관 같아서, 순서를 거꾸로 짐작하기 쉬워요.'
	},
	{
		id: 'tv-503',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '흔히 보는 세계지도에서 비슷한 크기로 보이는 <b>그린란드와 아프리카</b>, 실제 넓이는?' }],
		type: 'choice',
		choices: ['아프리카가 약 14배 넓다', '둘이 거의 비슷하다', '그린란드가 약 2배 넓다', '아프리카가 약 2배 넓다'],
		answerIndex: 0,
		explain:
			'그린란드는 약 217만km², 아프리카는 약 3,037만km²라서 아프리카가 14배쯤 넓어요. 흔히 보는 메르카토르 도법 지도는 극지방으로 갈수록 땅을 크게 부풀려 그려요. 그래서 지도 모습만 기억하는 사람은 비슷하거나 기껏해야 두 배쯤이라고 생각해요.'
	},
	{
		id: 'tv-504',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '혀에서 맛을 느끼는 자리에 대한 설명으로 맞는 것은?' }],
		type: 'choice',
		choices: [
			'단맛은 혀끝에서만 느낀다',
			'다섯 가지 맛 모두 혀 거의 모든 곳에서 느낀다',
			'쓴맛은 혀 안쪽에서만 느낀다',
			'신맛은 혀 양옆에서만 느낀다'
		],
		answerIndex: 1,
		explain:
			'혀의 「맛 지도」는 잘못 알려진 거예요. 맛봉오리는 혀 전체에 퍼져 있어서 어느 자리에서든 다섯 가지 맛을 다 느껴요. 자리마다 조금 더 예민한 맛이 있을 뿐이에요. 1901년 독일 논문의 「조금 더 예민하다」는 결과를 1942년에 「그 맛만 느낀다」로 잘못 옮겼고, 이 그림이 교과서에까지 실려 많은 사람이 그대로 믿어요.'
	},
	{
		id: 'tv-505',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '금붕어의 기억력에 대한 설명으로 가장 맞는 것은?' }],
		type: 'choice',
		choices: ['3초가 지나면 잊어버린다', '하루쯤 기억한다', '몇 달 동안 기억할 수 있다', '아무것도 기억하지 못한다'],
		answerIndex: 2,
		explain:
			'「금붕어 기억력은 3초」는 근거 없는 말이에요. 먹이를 주기 전에 소리를 들려주거나 레버를 누르게 가르치면, 금붕어는 그걸 몇 달 뒤에도 기억한다는 실험 결과가 여럿 있어요. 어항 앞에 사람이 오면 먹이 주는 시간인 줄 알고 몰려드는 것도 그래서예요.'
	},
	{
		id: 'tv-506',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [
			{ kind: 'text', html: '「번개는 같은 곳에 두 번 치지 않는다」는 말이 있어요. 미국 뉴욕 엠파이어스테이트빌딩에는 번개가 1년에 대략 몇 번 칠까요?' }
		],
		type: 'choice',
		choices: ['한 번도 치지 않는다', '20번 남짓', '1~2번', '300번 넘게'],
		answerIndex: 1,
		explain:
			'정답은 <b>20번 남짓</b>! 미국 기상청 자료로 엠파이어스테이트빌딩에는 해마다 번개가 20~25번쯤 쳐요. 번개는 주변에서 가장 높고 전기가 잘 통하는 곳으로 떨어지기 때문에, 한 번 친 곳은 오히려 또 맞기 쉬워요. 「같은 곳에 두 번 안 친다」는 말은 사실과 정반대예요.'
	},
	{
		id: 'tv-507',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '1893년 미국 대법원이 수입 관세를 매기려고 「과일이 아니라 채소」라고 판결한 것은?' }],
		type: 'choice',
		choices: ['수박', '딸기', '오이', '토마토'],
		answerIndex: 3,
		explain:
			'정답은 <b>토마토</b>! 씨가 든 열매라 식물학으로는 과일이지만, 당시 미국은 채소에만 관세를 매겼어요. 수입업자가 「토마토는 과일」이라며 소송을 냈고, 대법원은 「식탁에서 디저트가 아니라 반찬으로 먹는다」며 채소로 봤어요(닉스 대 헤든 사건). 과학이 아니라 쓰임새로 내린 판결이에요.'
	},
	{
		id: 'tv-508',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '바나나가 열리는 「바나나 나무」는 사실 무엇으로 분류될까요?' }],
		type: 'choice',
		choices: ['풀(여러해살이풀)', '키 큰 나무', '덩굴 식물', '선인장'],
		answerIndex: 0,
		explain:
			'정답은 <b>풀</b>! 바나나는 몇 미터까지 자라지만 줄기에 나무처럼 단단한 목질이 없어요. 줄기처럼 보이는 것은 잎자루가 겹겹이 말려 선 「헛줄기」예요. 열매를 맺고 나면 그 줄기는 시들고, 뿌리줄기에서 새 싹이 올라와 다시 자라요. 그래서 바나나는 세상에서 가장 큰 풀 가운데 하나로 꼽혀요.'
	},
	{
		id: 'tv-509',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '뒤뚱뒤뚱 걷는 펭귄의 무릎에 대한 설명으로 맞는 것은?' }],
		type: 'choice',
		choices: ['무릎이 없다', '무릎이 있는데 몸 안쪽에 숨어 있다', '무릎이 거꾸로 굽는다', '물속에서만 무릎을 쓴다'],
		answerIndex: 1,
		explain:
			'펭귄도 <b>무릎이 있어요</b>. 다리뼈 대부분이 깃털과 지방층 속, 몸 안쪽에 들어가 있어서 밖으로는 짧은 발목 아래만 보여요. 엑스레이로 보면 무릎을 구부린 채 쪼그려 앉은 자세에 가까워요. 짧아 보이는 다리 때문에 뒤뚱거리며 걷지만, 헤엄칠 때는 그 다리로 방향을 잡아요.'
	},
	{
		id: 'tv-510',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '사람이 처음 밭에서 기르기 시작한 당근은 무슨 색이었을까요?' }],
		type: 'choice',
		choices: ['주황색', '보라색과 노란색', '흰색', '초록색'],
		answerIndex: 1,
		explain:
			'정답은 <b>보라색과 노란색</b>! 당근은 지금의 아프가니스탄 근처에서 처음 길렀는데, 그때 당근은 보라색이나 노란색이었어요. 우리가 아는 주황색 당근은 16~17세기 네덜란드에서 품종을 고르고 골라 퍼진 거예요. 지금도 보라색 당근을 파는 곳이 있어요.'
	},
	{
		id: 'tv-511',
		trivia: true,
		category: '상식',
		grade: '어른',
		tier: 5,
		chip: '상식',
		blocks: [{ kind: 'text', html: '비행기 사고가 나면 찾는 「블랙박스」는 실제로 무슨 색일까요?' }],
		type: 'choice',
		choices: ['검은색', '은색', '주황색', '하얀색'],
		answerIndex: 2,
		explain:
			'정답은 <b>주황색</b>! 이름은 블랙박스지만 사고 현장의 잔해 속에서도 눈에 잘 띄도록 밝은 주황색으로 칠해요. 안에는 비행 기록과 조종실 대화가 담기고, 불과 충격에 견디도록 아주 튼튼하게 만들어요. 이름이 왜 「블랙」인지는 여러 설이 있어서 딱 하나로 정해져 있지 않아요.'
	},
	{
		id: 'tv-512',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '꿀이 아주 오랫동안 상하지 않는 가장 큰 이유는?' }],
		type: 'choice',
		choices: ['벌이 방부제를 섞어서', '물이 아주 적고 산성이라 세균이 살기 어려워서', '설탕을 따로 넣어서', '늘 차가운 곳에 두어서'],
		answerIndex: 1,
		explain:
			'꿀은 수분이 20% 안팎으로 아주 적고 당이 진해서, 세균이 들어와도 오히려 몸의 물을 빼앗겨 살지 못해요. 산성인 데다 벌이 넣은 효소 덕에 균을 막는 성분도 조금 생겨요. 그래서 뚜껑만 잘 닫아 두면 냉장고에 넣지 않아도 오래가요. 하얗게 굳는 건 상한 게 아니라 당이 결정으로 뭉친 거예요.'
	},
	{
		id: 'tv-513',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '지구가 먼 별을 기준으로 딱 한 바퀴 자전하는 데 걸리는 시간은?' }],
		type: 'choice',
		choices: ['정확히 24시간', '약 23시간 56분', '약 24시간 4분', '약 25시간'],
		answerIndex: 1,
		explain:
			'정답은 <b>약 23시간 56분</b>! 우리가 쓰는 하루 24시간은 태양이 다시 같은 자리에 올 때까지의 시간이에요. 지구는 자전하는 동안 태양 둘레를 조금 나아가기 때문에, 태양을 다시 마주하려면 약 4분을 더 돌아야 해요. 먼 별을 기준으로 하면 그 4분이 빠져 23시간 56분이에요.'
	},
	{
		id: 'tv-514',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '국기가 직사각형이 아니라 <b>정사각형</b>인 나라는?' }],
		type: 'choice',
		choices: ['오스트리아', '덴마크', '스위스', '핀란드'],
		answerIndex: 2,
		explain:
			'정답은 <b>스위스</b>! 빨간 바탕에 흰 십자가 있는 스위스 국기는 가로세로가 같은 정사각형이에요. 정사각형 국기는 스위스와 바티칸 두 나라뿐이에요. 덴마크와 핀란드도 십자 무늬지만 직사각형이고, 국제 행사에서는 스위스 국기도 다른 나라와 맞추려고 직사각형으로 걸 때가 있어요.'
	},
	{
		id: 'tv-515',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '1년 열두 달 가운데 날수가 가장 적은 달은?' }],
		type: 'choice',
		choices: ['1월', '2월', '6월', '12월'],
		answerIndex: 1,
		explain:
			'정답은 <b>2월</b>! 2월은 보통 28일이고, 4년에 한 번 돌아오는 윤년에만 29일이에요. 다른 달은 30일이나 31일이라 2월이 가장 짧아요.'
	},
	{
		id: 'tv-516',
		trivia: true,
		category: '스포츠',
		grade: '초등',
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '올림픽 깃발(오륜기)에 그려진 고리는 몇 개일까요?' }],
		type: 'choice',
		choices: ['3개', '4개', '5개', '6개'],
		answerIndex: 2,
		explain:
			'정답은 <b>5개</b>! 파랑·노랑·검정·초록·빨강 다섯 고리가 서로 맞물려 있어요. 다섯 대륙이 올림픽으로 하나가 된다는 뜻을 담았어요.'
	},
	{
		id: 'tv-517',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '우리나라를 대표하는 꽃, 「나라꽃」으로 여기는 꽃은?' }],
		type: 'choice',
		choices: ['진달래', '무궁화', '개나리', '장미'],
		answerIndex: 1,
		explain:
			'정답은 <b>무궁화</b>! 애국가 후렴의 「무궁화 삼천리 화려 강산」에도 나와요. 「다함이 없다」는 이름처럼 여름부터 가을까지 꽃이 지고 피기를 오래 되풀이해요.'
	},
	{
		id: 'tv-518',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '꿀벌이 만든 벌집의 작은 칸은 어떤 모양일까요?' }],
		type: 'choice',
		choices: ['동그라미', '세모', '네모', '육각형'],
		answerIndex: 3,
		explain:
			'정답은 <b>육각형</b>! 여섯 모난 칸을 붙이면 빈틈이 하나도 생기지 않고, 같은 크기의 방을 만들 때 밀랍도 가장 적게 들어요. 그래서 벌집은 튼튼하면서도 아주 가벼워요.'
	},
	{
		id: 'tv-519',
		trivia: true,
		category: '상식',
		grade: '초등',
		chip: '상식',
		blocks: [{ kind: 'text', html: '태극기 한가운데 있는 태극 무늬는 어떤 두 색으로 되어 있을까요?' }],
		type: 'choice',
		choices: ['빨강과 파랑', '빨강과 노랑', '검정과 하양', '파랑과 초록'],
		answerIndex: 0,
		explain:
			'정답은 <b>빨강과 파랑</b>! 위쪽 빨강은 양, 아래쪽 파랑은 음을 뜻해요. 서로 맞물려 돌아가는 모양으로 음과 양이 어울려 조화를 이룬다는 뜻을 담았어요. 네 모서리의 검은 괘는 하늘·땅·물·불을 나타내요.'
	},
	{
		id: 'tv-520',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '다음 가운데 지구에 <b>가장 먼저</b> 나타난 것은?' }],
		type: 'choice',
		choices: ['나무', '상어', '공룡', '꽃 피는 식물'],
		answerIndex: 1,
		explain:
			'정답은 <b>상어</b>! 상어(또는 아주 가까운 친척)의 비늘 화석은 약 4억 5천만 년 전 바위에서 나와요. 가장 오래된 나무 화석은 약 3억 8,500만 년 전이라, 상어는 나무보다 수천만 년 먼저 바다를 헤엄쳤어요. 공룡은 약 2억 3천만 년 전, 꽃 피는 식물은 그보다 한참 뒤에 나타났어요.'
	},
	{
		id: 'tv-521',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '바다에 떠다니는 해파리, 몸무게의 몇 %쯤이 물일까요?' }],
		type: 'choice',
		choices: ['약 30%', '약 50%', '약 70%', '약 95%'],
		answerIndex: 3,
		explain:
			'정답은 <b>약 95%</b>! 미국 해양대기청(NOAA)에 따르면 해파리 몸은 95% 안팎이 물이고 단단한 부분은 5%쯤뿐이에요. 사람 몸의 물(약 60~70%)보다 훨씬 많아요. 그래서 해변에 밀려온 해파리는 햇볕에 마르면 거의 흔적만 남아요.'
	},
	{
		id: 'tv-522',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '마당에서 흔히 보는 달팽이의 입에는 이빨이 몇 개쯤 있을까요?' }],
		type: 'choice',
		choices: ['이빨이 없다', '4개', '약 100개', '1만 개가 넘는다'],
		answerIndex: 3,
		explain:
			'정답은 <b>1만 개가 넘어요</b>! 달팽이 입 속에는 「치설」이라는 띠가 있고, 그 위에 아주 작은 이빨이 줄줄이 박혀 있어요. 정원 달팽이는 1만 4천 개쯤으로 알려져 있어요. 이 띠를 줄칼처럼 문질러 잎을 갉아 먹고, 닳은 앞줄은 뒤에서 새 줄이 자라 나오며 바뀌어요.'
	},
	{
		id: 'tv-523',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '번개가 지나가는 길의 공기는 순간 얼마나 뜨거워질까요? <b>태양 표면</b>과 견주어 보세요.' }],
		type: 'choice',
		choices: ['태양 표면의 10분의 1쯤', '태양 표면과 비슷하다', '태양 표면보다 약 5배 뜨겁다', '태양 표면보다 100배 넘게 뜨겁다'],
		answerIndex: 2,
		explain:
			'정답은 <b>태양 표면보다 약 5배 뜨거워요</b>! 미국 기상청에 따르면 번개는 지나가는 공기를 화씨 5만 도(섭씨 약 2만 7천 도)까지 달궈요. 태양 표면은 섭씨 5,500도 안팎이에요. 이렇게 달궈진 공기가 한꺼번에 터지듯 부풀면서 나는 소리가 천둥이에요. 태양 한가운데(약 1,500만 도)보다는 훨씬 낮아요.'
	},
	{
		id: 'tv-524',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '무당벌레를 손으로 건드리면 다리 마디에서 노란 물이 배어 나와요. 이 물의 정체는?' }],
		type: 'choice',
		choices: ['더워서 흘리는 땀', '쓴맛이 나는 제 피', '먹고 남은 꽃가루', '알을 감싸는 끈끈이'],
		answerIndex: 1,
		explain:
			'정답은 <b>쓴맛이 나는 제 피</b>! 무당벌레는 위험하면 다리 마디로 피(혈림프)를 일부러 내보내요. 이 피에는 쓰고 독한 성분이 들어 있어서 새나 개미가 한 번 맛보면 다시는 건드리지 않아요. 눈에 띄는 빨간 등과 검은 점도 「나 맛없어」라는 경고 색이에요.'
	},
	{
		id: 'tv-525',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '판다가 하루 대부분을 쓰며 먹는 것은?' }],
		type: 'choice',
		choices: ['바나나', '물고기', '대나무', '당근'],
		answerIndex: 2,
		explain:
			'정답은 <b>대나무</b>! 판다가 먹는 것은 거의 다 대나무예요. 대나무는 영양이 적어서 하루에 10시간 넘게 먹어야 배가 차요. 앞발에 엄지처럼 튀어나온 뼈가 있어서 대나무를 꽉 쥘 수 있어요.'
	},
	{
		id: 'tv-526',
		trivia: true,
		category: '우주',
		grade: '초등',
		chip: '우주',
		blocks: [{ kind: 'text', html: '밤하늘의 국자 모양 별자리 「북두칠성」은 별이 몇 개일까요?' }],
		type: 'choice',
		choices: ['5개', '6개', '7개', '9개'],
		answerIndex: 2,
		explain:
			'정답은 <b>7개</b>! 이름 속 「칠」이 일곱이에요. 일곱 별이 국자 모양으로 늘어서 있고, 국자 끝 두 별을 이어 다섯 배쯤 늘리면 북쪽을 알려 주는 북극성이 나와요.'
	},
	{
		id: 'tv-527',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '컵에 담긴 물에 얼음을 넣으면 어떻게 될까요?' }],
		type: 'choice',
		choices: ['바닥으로 가라앉는다', '물 위에 뜬다', '바로 사라진다', '물이 얼음으로 바뀐다'],
		answerIndex: 1,
		explain:
			'정답은 <b>물 위에 떠요</b>! 물은 얼면 부피가 늘어나서 같은 크기라면 얼음이 물보다 가벼워요. 그래서 얼음은 물 위에 뜨고, 겨울에도 호수는 위쪽만 얼어서 그 아래 물고기가 살 수 있어요.'
	},
	{
		id: 'tv-528',
		trivia: true,
		category: '동물',
		grade: '초등',
		chip: '동물',
		blocks: [{ kind: 'text', html: '달팽이의 눈은 어디에 있을까요?' }],
		type: 'choice',
		choices: ['긴 더듬이 끝', '등껍데기 위', '배 아래쪽', '눈이 없다'],
		answerIndex: 0,
		explain:
			'정답은 <b>긴 더듬이 끝</b>! 달팽이 머리에는 더듬이가 두 쌍 있는데, 위쪽 긴 더듬이 끝의 까만 점이 눈이에요. 건드리면 더듬이를 쏙 집어넣어 눈을 지켜요. 아래쪽 짧은 더듬이로는 냄새를 맡고 길을 더듬어요.'
	},
	{
		id: 'tv-529',
		trivia: true,
		category: '과학',
		grade: '초등',
		chip: '과학',
		blocks: [{ kind: 'text', html: '「해바라기」라는 이름은 무엇을 바라본다는 뜻일까요?' }],
		type: 'choice',
		choices: ['달', '해', '비', '바다'],
		answerIndex: 1,
		explain:
			'정답은 <b>해</b>! 어린 해바라기는 낮 동안 해를 따라 동쪽에서 서쪽으로 고개를 돌려요. 그런데 꽃이 활짝 피고 나면 더는 돌지 않고 대부분 동쪽을 바라본 채 멈춰요. 아침 햇살을 먼저 받아 꽃이 따뜻해지면 벌이 더 많이 찾아오기 때문이에요.'
	},
	{
		id: 'tv-530',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '바다 건너 영토까지 합쳐, 쓰는 <b>표준시(시간대)가 가장 많은</b> 나라는?' }],
		type: 'choice',
		choices: ['러시아', '미국', '프랑스', '영국'],
		answerIndex: 2,
		explain:
			'정답은 <b>프랑스</b>! 본토는 시간대가 하나뿐이지만 태평양의 폴리네시아, 카리브해의 섬들, 인도양의 레위니옹처럼 지구 곳곳에 영토가 흩어져 있어 모두 12개의 시간대를 써요. 땅이 가장 넓은 러시아는 11개, 미국도 괌 같은 영토까지 합쳐 11개예요.'
	},
	{
		id: 'tv-531',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '식물학에서 말하는 <b>베리(장과)</b>에 드는 열매는?' }],
		type: 'choice',
		choices: ['딸기', '라즈베리', '블랙베리', '바나나'],
		answerIndex: 3,
		explain:
			'정답은 <b>바나나</b>! 식물학에서 베리는 꽃의 씨방 하나가 통째로 자라 과육 속에 씨를 품은 열매예요. 바나나 · 포도 · 토마토가 여기에 들어요. 딸기는 씨처럼 보이는 겉의 알갱이가 진짜 열매이고, 라즈베리와 블랙베리는 작은 알갱이 열매 여러 개가 뭉친 것이라 이름과 달리 베리가 아니에요.'
	},
	{
		id: 'tv-532',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '이집트 여왕 <b>클레오파트라</b>가 살았던 때와 시간상 가장 가까운 일은?' }],
		type: 'choice',
		choices: ['기자의 대피라미드 완공', '사람이 처음 달에 내림', '스톤헨지 완성', '쐐기 문자의 탄생'],
		answerIndex: 1,
		explain:
			'정답은 <b>사람이 처음 달에 내림</b>! 클레오파트라는 기원전 30년에 세상을 떠났어요. 달 착륙(1969년)과는 약 2,000년 떨어져 있지만, 기자의 대피라미드(기원전 2560년쯤)와는 약 2,500년이나 떨어져 있어요. 클레오파트라에게도 피라미드는 까마득한 옛 유적이었어요.'
	},
	{
		id: 'tv-533',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>지구 중심에서 가장 먼</b> 땅은 어느 산의 꼭대기일까요?' }],
		type: 'choice',
		choices: ['에베레스트산', '침보라소산', '킬리만자로산', '마우나케아산'],
		answerIndex: 1,
		explain:
			'정답은 <b>침보라소산</b>! 지구는 자전 때문에 적도 쪽이 불룩한 공 모양이에요. 적도 바로 아래 에콰도르에 있는 침보라소산(해발 6,263m)은 불룩한 자리 위에 서 있어서, 꼭대기가 지구 중심에서 에베레스트(해발 8,849m)보다 약 2km 더 멀어요. 해발고도는 바다 높이에서 재기 때문에 에베레스트가 1등이에요.'
	},
	{
		id: 'tv-534',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '1846년에 발견된 <b>해왕성</b>이 그 뒤 태양을 처음 한 바퀴 다 돈 해는?' }],
		type: 'choice',
		choices: ['1912년', '1946년', '2011년', '아직 못 돎'],
		answerIndex: 2,
		explain:
			'정답은 <b>2011년</b>! 해왕성은 태양에서 아주 멀어 한 바퀴 도는 데 약 165년이 걸려요. 그래서 1846년 발견된 자리로 돌아온 것이 2011년 7월이었어요. 사람이 해왕성을 안 지 165년 만에 비로소 해왕성의 1년이 한 번 지나간 셈이에요.'
	},
	{
		id: 'tv-535',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '<b>적도</b>와 <b>남회귀선</b>이 둘 다 지나가는 나라는 세계에 딱 하나예요. 어느 나라일까요?' }],
		type: 'choice',
		choices: ['인도네시아', '케냐', '브라질', '호주'],
		answerIndex: 2,
		explain:
			'정답은 <b>브라질</b>! 적도는 북쪽 아마존강 하구 근처를, 남회귀선은 남쪽 상파울루 근처를 지나요. 인도네시아와 케냐는 적도만, 호주는 남회귀선만 지나가요. 남북으로 그만큼 길게 뻗은 나라라서 가능한 일이에요.'
	},
	{
		id: 'tv-536',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '사람 몸에서 <b>핏줄이 없어</b> 산소를 공기에서 직접 받아들이는 곳은?' }],
		type: 'choice',
		choices: ['입술', '귓불', '혀', '눈의 각막'],
		answerIndex: 3,
		explain:
			'정답은 <b>눈의 각막</b>! 각막은 빛이 그대로 지나가야 해서 투명해야 하는데, 핏줄이 있으면 앞을 가려요. 그래서 핏줄 없이 공기 중의 산소를 눈물막을 통해 직접 녹여 받아요. 렌즈를 낀 채 오래 자면 눈이 충혈되는 것도 각막이 산소를 못 받아서예요.'
	},
	{
		id: 'tv-537',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '「작은 키」로 유명한 <b>나폴레옹</b>, 실제 키는 그 시절 프랑스 남자들과 견주면?' }],
		type: 'choice',
		choices: ['150cm 남짓의 아주 작은 키', '평균과 비슷하거나 조금 큰 키', '180cm가 넘는 큰 키', '기록이 전혀 없음'],
		answerIndex: 1,
		explain:
			'정답은 <b>평균과 비슷하거나 조금 큰 키</b>! 나폴레옹의 키는 약 168~170cm로, 당시 프랑스 남자 평균(약 165cm)보다 오히려 조금 컸어요. 프랑스식 길이 단위(5피에 2푸스)가 영국식 5피트 2인치로 잘못 읽힌 데다, 영국 신문의 풍자 만화가 그를 꼬마로 그리면서 「작은 나폴레옹」이 굳어졌어요.'
	},
	{
		id: 'tv-538',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '견과류 <b>캐슈너트</b>는 나무에 어떻게 열릴까요?' }],
		type: 'choice',
		choices: ['솔방울처럼 생긴 껍질 속에', '콩처럼 꼬투리 속에', '사과처럼 생긴 열매 밑에 하나씩 매달려', '포도처럼 송이로 주렁주렁'],
		answerIndex: 2,
		explain:
			'정답은 <b>사과처럼 생긴 열매 밑에 하나씩 매달려</b>! 캐슈나무에는 「캐슈 애플」이라는 말랑한 열매가 열리는데, 그 끝에 콩팥 모양의 딱딱한 껍질이 하나씩 붙어 있어요. 그 껍질 속 씨가 캐슈너트예요. 껍질에는 피부를 상하게 하는 진이 있어서 볶거나 쪄서 조심히 까요.'
	},
	{
		id: 'tv-539',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '호주에 사는 <b>웜뱃</b>의 똥은 어떤 모양일까요?' }],
		type: 'choice',
		choices: ['동그란 구슬 모양', '네모난 주사위 모양', '길쭉한 끈 모양', '납작한 동전 모양'],
		answerIndex: 1,
		explain:
			'정답은 <b>네모난 주사위 모양</b>! 웜뱃의 창자 끝부분은 벽의 두께와 탄력이 군데군데 달라서, 똥이 지나가며 모서리가 잡혀 네모나게 빚어져요. 이 연구는 2019년 이그노벨상을 받았어요. 웜뱃은 바위나 통나무 위에 똥을 눠 영역을 표시하는데, 네모나서 잘 굴러떨어지지 않아요.'
	},
	{
		id: 'tv-540',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '<b>러시아</b> 땅과 <b>미국</b> 땅이 가장 가까운 곳은 얼마나 떨어져 있을까요?' }],
		type: 'choice',
		choices: ['약 4km', '약 85km', '약 400km', '약 1,500km'],
		answerIndex: 0,
		explain:
			'정답은 <b>약 4km</b>! 알래스카와 시베리아 사이 베링 해협 한가운데에 다이오메드 섬 두 개가 나란히 있는데, 큰 섬은 러시아 땅, 작은 섬은 미국 땅이에요. 두 섬 사이는 약 3.8km라 맑은 날엔 건너편이 보여요. 그 사이로 날짜 변경선이 지나가서, 두 섬은 4km 떨어져 있지만 날짜는 하루 차이가 나요. 알래스카 본토와 러시아 본토 사이는 약 85km예요.'
	},
	{
		id: 'tv-541',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '<b>달의 지름</b>과 길이가 가장 비슷한 것은?' }],
		type: 'choice',
		choices: ['서울에서 부산까지', '호주 대륙의 동쪽 끝에서 서쪽 끝까지', '지구의 반지름', '지구 한 바퀴'],
		answerIndex: 1,
		explain:
			'정답은 <b>호주 대륙의 동쪽 끝에서 서쪽 끝까지</b>! 달의 지름은 약 3,474km이고, 호주 대륙의 동서 폭은 약 4,000km예요. 서울에서 부산까지는 약 325km, 지구의 반지름은 약 6,371km, 지구 한 바퀴는 약 40,000km예요. 하늘에서 작아 보이는 달도 대륙 하나쯤 되는 크기예요.'
	},
	{
		id: 'tv-542',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>물</b>이 가장 무거워지는(같은 부피일 때 가장 묵직한) 온도는 몇 도일까요?' }],
		type: 'choice',
		choices: ['0도', '약 4도', '영하 4도', '100도'],
		answerIndex: 1,
		explain:
			'정답은 <b>약 4도</b>! 물은 대부분의 물질과 달리 4도쯤에서 가장 빽빽하고, 그보다 차가워지면 오히려 부피가 늘어나 가벼워져요. 그래서 겨울 호수는 위에서부터 얼고, 바닥에는 4도쯤의 물이 가라앉아 남아요. 얼음이 뚜껑처럼 덮여 있어도 물고기가 바닥에서 겨울을 날 수 있는 까닭이에요.'
	},
	{
		id: 'tv-543',
		trivia: true,
		category: '예술',
		grade: '어른',
		tier: 5,
		chip: '예술',
		blocks: [{ kind: 'text', html: '지금 루브르 박물관에 걸린 <b>모나리자</b> 그림에서 볼 수 <b>없는</b> 것은?' }],
		type: 'choice',
		choices: ['눈썹', '두 손', '뒤쪽 풍경', '어깨에 걸친 옷'],
		answerIndex: 0,
		explain:
			'정답은 <b>눈썹</b>! 모나리자에는 눈썹도 속눈썹도 보이지 않아요. 원래 그렸는데 세월이 흐르며 지워졌다는 말도 있고, 그 시절 유행대로 처음부터 그리지 않았다는 말도 있어요. 2007년 프랑스 기술자 파스칼 코트가 그림을 아주 높은 해상도로 찍어 왼쪽 눈썹의 붓 자국 흔적을 찾았다고 발표하기도 했어요. 두 손은 배 앞에 포개져 있고, 뒤로는 길과 강이 있는 풍경이 펼쳐져요.'
	},
	{
		id: 'tv-544',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '분홍빛으로 유명한 <b>홍학</b>, 갓 깨어난 새끼의 깃털은 무슨 색일까요?' }],
		type: 'choice',
		choices: ['회색', '분홍색', '빨간색', '노란색'],
		answerIndex: 0,
		explain:
			'정답은 <b>회색</b>! 홍학 새끼는 회색이나 흰색 솜털을 입고 태어나요. 분홍빛은 타고나는 게 아니라 먹이에서 와요. 홍학이 먹는 작은 새우와 조류에 든 붉은 색소(카로티노이드)가 몸에 쌓이면서 2~3년에 걸쳐 차츰 분홍색이 돼요. 그래서 먹이가 부족하면 어른 홍학도 빛이 바래요.'
	},
	{
		id: 'tv-545',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '파리의 <b>에펠탑</b>, 한여름과 한겨울에 높이가 어떻게 다를까요?' }],
		type: 'choice',
		choices: ['여름에 10cm 넘게 높아진다', '여름에 10cm 넘게 낮아진다', '여름에 1m 넘게 높아진다', '1mm도 변하지 않는다'],
		answerIndex: 0,
		explain:
			'정답은 <b>여름에 10cm 넘게 높아져요</b>. 에펠탑은 쇠로 만들어서 더우면 늘어나고 추우면 줄어들어요. 한여름 햇볕을 받으면 겨울보다 12~15cm쯤 높아져요. 330m 탑에 비하면 아주 조금이라 눈으로는 알 수 없어요. 철길 이음매에 틈을 남겨 두는 것도 같은 까닭이에요.'
	},
	{
		id: 'tv-546',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '우리 몸에서 <b>가장 작은 뼈</b>는 어디에 있을까요?' }],
		type: 'choice',
		choices: ['새끼발가락', '귓속', '손가락 끝', '코'],
		answerIndex: 1,
		explain:
			'정답은 <b>귓속</b>! 가운데귀에 있는 <b>등자뼈</b>가 우리 몸에서 가장 작은 뼈로, 길이가 3mm쯤이에요. 말 탈 때 발을 거는 등자처럼 생겨서 붙은 이름이에요. 망치뼈 · 모루뼈와 함께 고막의 떨림을 안쪽으로 전해서 소리를 듣게 해 줘요.'
	},
	{
		id: 'tv-547',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '나무에 매달려 사는 <b>나무늘보</b>, 일주일에 한 번쯤 땅으로 내려와요. 무엇을 하러 내려올까요?' }],
		type: 'choice',
		choices: ['물 마시러', '똥 누러', '잠자러', '먹이 찾으러'],
		answerIndex: 1,
		explain:
			'정답은 <b>똥 누러</b>! 나무늘보는 먹고 자는 것은 모두 나무 위에서 하는데, 똥만은 일주일에 한 번쯤 땅에 내려와 눠요. 몸이 느려서 땅에 있을 때가 가장 위험한데도 꼭 내려와요. 왜 그러는지는 아직 학자들 사이에서도 의견이 갈려요.'
	},
	{
		id: 'tv-548',
		trivia: true,
		category: '상식',
		grade: '어른',
		tier: 5,
		chip: '상식',
		blocks: [{ kind: 'text', html: '<b>스코틀랜드</b>를 대표하는 나라 동물은 무엇일까요?' }],
		type: 'choice',
		choices: ['사자', '유니콘', '붉은사슴', '독수리'],
		answerIndex: 1,
		explain:
			'정답은 <b>유니콘</b>! 상상 속 동물이지만 스코틀랜드는 수백 년 전부터 유니콘을 나라 동물로 삼아 왔어요. 길들여지지 않는 힘과 순수함을 뜻한대요. 영국 왕실 문장에도 잉글랜드의 사자 맞은편에 스코틀랜드의 유니콘이 서 있어요.'
	},
	{
		id: 'tv-549',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '지구의 <b>산소</b>는 절반쯤이 한곳에서 만들어져요. 어디일까요?' }],
		type: 'choice',
		choices: ['아마존 열대우림', '바다', '시베리아 숲', '아프리카 초원'],
		answerIndex: 1,
		explain:
			'지구 산소의 절반쯤은 <b>바다에서</b> 나와요. 바닷물에 떠다니는 아주 작은 식물성 플랑크톤이 햇빛으로 광합성으로 그만큼을 만들어요. 「지구의 허파」라 불리는 아마존도 큰 몫을 하지만, 숲은 만든 산소를 스스로 많이 써서 남는 양은 생각보다 적어요.'
	},
	{
		id: 'tv-550',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '지금 지구에 사는 새 가운데 <b>마릿수가 가장 많은</b> 새는?' }],
		type: 'choice',
		choices: ['참새', '비둘기', '닭', '갈매기'],
		answerIndex: 2,
		explain:
			'정답은 <b>닭</b>! 사람이 기르는 닭이 늘 200억 마리 넘게 살고 있어서, 들새 가운데 가장 흔한 새들(수십억 마리 안팎)보다 훨씬 많아요. 사람 한 명당 두세 마리꼴이에요. 닭은 동남아시아 숲에 사는 들닭(적색야계)을 수천 년 전부터 길들인 새예요.'
	},
	{
		id: 'tv-551',
		trivia: true,
		category: '위인',
		grade: '어른',
		tier: 5,
		chip: '위인',
		blocks: [{ kind: 'text', html: '진화론을 세운 <b>찰스 다윈</b>과 <b>태어난 해와 날이 똑같은</b> 사람은?' }],
		type: 'choice',
		choices: ['에이브러햄 링컨', '나폴레옹', '베토벤', '모차르트'],
		answerIndex: 0,
		explain:
			'정답은 <b>에이브러햄 링컨</b>! 두 사람 모두 <b>1809년 2월 12일</b>에 태어났어요. 다윈은 영국에서, 링컨은 미국 켄터키의 통나무집에서요. 나폴레옹은 1769년, 베토벤은 1770년, 모차르트는 1756년에 태어나 다윈보다 한 세대쯤 앞서요.'
	},
	{
		id: 'tv-552',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '붉은 행성 <b>화성</b>에서 해가 질 때, 해 둘레의 하늘은 무슨 빛을 띨까요?' }],
		type: 'choice',
		choices: ['더 진한 붉은빛', '푸른빛', '초록빛', '보랏빛'],
		answerIndex: 1,
		explain:
			'정답은 <b>푸른빛</b>! 화성 탐사 로버 큐리오시티가 찍은 화성의 노을은 해 둘레가 파랗게 보여요. 화성 대기에 떠 있는 고운 먼지가 파란빛을 해가 있는 쪽으로 더 잘 보내기 때문이에요. 낮 하늘은 먼지 때문에 누르스름한데 노을은 거꾸로 푸르러서, 지구와 정반대예요.'
	},
	{
		id: 'tv-553',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1896년 영국과 아프리카 동쪽 바닷가의 <b>잔지바르</b> 사이에 벌어진 전쟁은 얼마나 걸렸을까요?' }],
		type: 'choice',
		choices: ['40분쯤', '사흘쯤', '두 주쯤', '1년쯤'],
		answerIndex: 0,
		explain:
			'정답은 <b>40분쯤</b>! 영국 함대가 잔지바르 궁전을 포격하자 38~45분 만에 항복해서, 역사에 기록된 가장 짧은 전쟁으로 꼽혀요. 새로 오른 술탄을 영국이 인정하지 않으면서 벌어진 일이었어요.'
	},
	{
		id: 'tv-554',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>사과 · 배 · 복숭아 · 딸기</b>는 식물 분류에서 모두 어느 꽃과 같은 집안(과)일까요?' }],
		type: 'choice',
		choices: ['백합', '국화', '장미', '무궁화'],
		answerIndex: 2,
		explain:
			'정답은 <b>장미</b>! 사과 · 배 · 복숭아 · 딸기는 모두 <b>장미과</b> 식물이에요. 자두 · 체리 · 살구 · 비파도 같은 집안이라, 봄에 피는 꽃잎 다섯 장짜리 꽃 모양이 서로 닮았어요. 우리가 먹는 과일 가운데 아주 많은 수가 장미의 친척이에요.'
	},
	{
		id: 'tv-555',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '이집트의 남쪽 이웃 나라로, 나일강을 따라 <b>이집트보다 더 많은 피라미드</b>가 남아 있다고 알려진 나라는?' }],
		type: 'choice',
		choices: ['수단', '리비아', '에티오피아', '케냐'],
		answerIndex: 0,
		explain:
			'정답은 <b>수단</b>! 옛 쿠시 왕국이 세운 피라미드가 200기 넘게 남아 있어 이집트(100여 기)의 두 배쯤이라고 해요. 세는 기준에 따라 숫자는 달라지지만, 왕뿐 아니라 귀족 무덤으로도 지어 작고 가파른 것이 많아요.'
	},
	{
		id: 'tv-556',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '미국 중국 음식점에서 후식으로 주는 <b>포춘 쿠키</b>. 그 뿌리로 꼽히는 과자는 어느 나라 것일까요?' }],
		type: 'choice',
		choices: ['중국', '일본', '베트남', '태국'],
		answerIndex: 1,
		explain:
			'정답은 <b>일본</b>! 교토 근처에서 팔던 쪽지 든 전병 「쓰지우라 센베이」가 1878년 책 그림에 남아 있어요. 캘리포니아의 일본계 이민자가 내놓던 것이, 2차 대전 때 일본계가 강제 수용된 뒤 중국계 공장으로 넘어가며 중국 음식처럼 굳어졌다고 해요.'
	},
	{
		id: 'tv-557',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '다음 네 새 가운데, <b>자기 몸무게에 견줘</b> 가장 큰 알을 낳는 새는?' }],
		type: 'choice',
		choices: ['타조', '키위', '닭', '황제펭귄'],
		answerIndex: 1,
		explain:
			'정답은 <b>키위</b>! 뉴질랜드의 닭만 한 새인데, 알 하나가 어미 몸무게의 15~20%나 돼요. 알 자체는 타조가 가장 크지만 몸무게에 견주면 1~2%뿐이에요.'
	},
	{
		id: 'tv-558',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '아침에 잰 키가 저녁보다 1cm쯤 크게 나오는 까닭은, 낮 동안 몸의 어느 부분이 눌려 얇아지기 때문일까요?' }],
		type: 'choice',
		choices: ['발바닥 근육', '허벅지뼈', '척추 사이 디스크', '머리뼈'],
		answerIndex: 2,
		explain:
			'정답은 <b>척추 사이 디스크</b>! 서고 앉아 있는 동안 체중에 눌려 디스크의 물기가 빠지며 조금씩 얇아지고, 누워 자는 동안 다시 물을 머금어 도톰해져요. 그래서 키는 아침에 재는 쪽이 조금 더 크게 나와요.'
	},
	{
		id: 'tv-559',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '바다로 나가려면 나라를 <b>두 개 이상</b> 지나야 하는 「이중 내륙국」은 세계에 둘뿐이에요. 유럽의 리히텐슈타인과, 아시아의 이 나라는?' }],
		type: 'choice',
		choices: ['몽골', '네팔', '라오스', '우즈베키스탄'],
		answerIndex: 3,
		explain:
			'정답은 <b>우즈베키스탄</b>! 둘러싼 이웃 나라들도 모두 바다가 없어서, 어느 쪽으로 가든 국경을 두 번은 넘어야 대양에 닿아요. 몽골은 러시아 · 중국 한 나라만 지나면 바다라 여기에 들지 않아요.'
	},
	// 11/3 상식 고수 5 · 근거: 전형필 — 간송미술문화재단 소장 국보(금액·연도는 자료마다 달라 안 적음) / 크루아상 — 킵펠 · 아우구스트 창 1830년대 말 파리, 빈 공방전설은 전설로 적음 / 그린란드 상어 — Science 2016(Nielsen 외) / 빵 — pão → パン / −40 — 식으로 검산
	{
		id: 'tv-560',
		trivia: true,
		category: '한국사',
		grade: '어른',
		tier: 5,
		chip: '한국사',
		blocks: [{ kind: 'text', html: '일제강점기, 세상에서 사라진 줄 알았던 <b>훈민정음 해례본</b>을 큰돈을 치르고 사들여 끝까지 지켜 낸 수집가는?' }],
		type: 'choice',
		choices: ['주시경', '최현배', '오세창', '전형필'],
		answerIndex: 3,
		explain:
			'정답은 <b>전형필</b>! 호가 간송인 문화재 수집가로, 해방 뒤까지 해례본을 숨기다시피 지켰어요. 한글을 만든 원리가 적힌 이 책은 지금 간송미술문화재단이 소장한 국보예요.'
	},
	{
		id: 'tv-561',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '프랑스 빵집의 얼굴 같은 <b>크루아상</b>, 그 뿌리로 꼽히는 초승달 모양 빵은 어느 나라 빵일까요?' }],
		type: 'choice',
		choices: ['이탈리아', '오스트리아', '튀르키예', '벨기에'],
		answerIndex: 1,
		explain:
			'정답은 <b>오스트리아</b>! 뿌리는 오스트리아의 킵펠이에요. 1830년대 말 오스트리아 사람 아우구스트 창이 파리에 빈 빵집을 열면서 프랑스에 퍼졌다고 해요. 오스만 군대의 초승달 깃발에서 나왔다는 이야기는 근거가 약한 전설이에요.'
	},
	{
		id: 'tv-562',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '척추동물 가운데 가장 오래 사는 것으로 알려진 동물은?' }],
		type: 'choice',
		choices: ['갈라파고스땅거북', '북극고래', '그린란드 상어', '철갑상어'],
		answerIndex: 2,
		explain:
			'정답은 <b>그린란드 상어</b>! 2016년 「사이언스」에 실린 연구가 눈 수정체의 방사성 탄소로 나이를 재 보니, 가장 큰 개체가 약 392년(오차 ±120년)으로 나왔어요. 북극고래의 약 211년보다도 훨씬 길어요.'
	},
	{
		id: 'tv-563',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '우리가 매일 쓰는 낱말 <b>「빵」</b>, 일본어를 거쳐 들어왔는데 처음 뿌리는 어느 나라 말일까요?' }],
		type: 'choice',
		choices: ['포르투갈어', '영어', '프랑스어', '네덜란드어'],
		answerIndex: 0,
		explain:
			'정답은 <b>포르투갈어</b>! 포르투갈어 pão가 일본어 パン을 거쳐 들어온 말이에요. 16세기에 일본을 찾은 포르투갈 사람들이 빵과 함께 이름을 전했어요. 영어 bread와 닮지 않은 까닭이 여기 있어요.'
	},
	{
		id: 'tv-564',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '화씨 온도계와 섭씨 온도계의 숫자가 <b>똑같아지는</b> 온도가 딱 하나 있어요. 몇 도일까요?' }],
		type: 'choice',
		choices: ['0도', '영하 40도', '100도', '영하 273도'],
		answerIndex: 1,
		explain:
			'정답은 <b>영하 40도</b>! 화씨는 「섭씨 × 1.8 + 32」예요. 두 값이 같다고 놓고 풀면 x = 1.8x + 32에서 x = −40이 나와요. 섭씨 0도는 화씨 32도, 섭씨 100도는 화씨 212도라 다른 보기는 맞지 않아요.'
	},
	// 11/4 상식 고수 5 · 근거: 생각하는 사람 — 로댕 미술관(musee-rodin.fr) 「The Thinker」 작품 설명 / 오스카 — 아카데미 공식 「The Statuette」(oscars.org) / 스승의 날 — 문체부 「세종대왕 나신 날」 보도자료 · 언론(날짜 바뀐 해는 자료마다 달라 안 적음), 대만 교사절 9/28 — Taipei Times / 작은 별 — 브리태니커 「Did Mozart Write Twinkle, Twinkle, Little Star?」 / 딤플 — 미국물리학회(APS DFD) 2008 보도자료
	{
		id: 'tv-565',
		trivia: true,
		category: '예술',
		grade: '어른',
		tier: 5,
		chip: '예술',
		blocks: [{ kind: 'text', html: '턱을 괴고 앉은 로댕의 조각 <b>「생각하는 사람」</b>, 로댕이 처음 만들 때 이 인물은 누구였을까요?' }],
		type: 'choice',
		choices: ['로댕 자신', '소크라테스', '단테', '아담'],
		answerIndex: 2,
		explain:
			'정답은 <b>단테</b>! 원래는 「신곡」에서 따온 큰 청동문 <b>「지옥의 문」</b> 꼭대기에 앉아 지옥을 내려다보는 시인 단테였고, 처음 이름도 「시인」이었어요. 1888년 따로 전시되면서 「생각하는 사람」이 됐어요. 철학자 소크라테스처럼 보이지만, 로댕 미술관은 이 인물을 단테라고 설명해요.'
	},
	{
		id: 'tv-566',
		trivia: true,
		category: '영화드라마',
		grade: '어른',
		tier: 5,
		chip: '영화드라마',
		blocks: [{ kind: 'text', html: '2차 세계대전 때 금속이 모자라자, 미국 아카데미상 트로피 <b>오스카</b>는 몇 년 동안 무엇으로 만들었을까요?' }],
		type: 'choice',
		choices: ['나무', '석고', '유리', '도자기'],
		answerIndex: 1,
		explain:
			'정답은 <b>석고</b>! 아카데미에 따르면 전쟁 중 세 해 동안 크기는 그대로인 채 석고에 칠을 해서 줬어요. 전쟁이 끝난 뒤 받은 사람들은 금도금한 금속 트로피로 바꿔 받을 수 있었어요. 나무로 만들었다는 이야기도 널리 퍼져 있지만, 아카데미 공식 설명은 석고예요.'
	},
	{
		id: 'tv-567',
		trivia: true,
		category: '한국사',
		grade: '어른',
		tier: 5,
		chip: '한국사',
		blocks: [{ kind: 'text', html: '우리나라 <b>스승의 날</b>은 5월 15일이에요. 이날로 정한 까닭은 누구의 생일이기 때문일까요?' }],
		type: 'choice',
		choices: ['공자', '이황', '세종대왕', '방정환'],
		answerIndex: 2,
		explain:
			'정답은 <b>세종대왕</b>! 한글을 만들어 백성을 깨우친 「민족의 스승」이라는 뜻으로, 세종이 태어난 1397년 음력 4월 10일을 양력으로 바꾼 5월 15일을 골랐어요. 공자 생일은 대만의 교사절(9월 28일)이고, 방정환은 5월 5일 어린이날과 이어진 인물이에요.'
	},
	{
		id: 'tv-568',
		trivia: true,
		category: '음악',
		grade: '어른',
		tier: 5,
		chip: '음악',
		blocks: [{ kind: 'text', html: '동요 <b>「반짝반짝 작은 별」</b>의 멜로디는 원래 어떤 곡이었을까요?' }],
		type: 'choice',
		choices: ['모차르트가 지은 피아노곡', '프랑스에서 불리던 노래', '영국의 자장가', '독일 민요'],
		answerIndex: 1,
		explain:
			'정답은 <b>프랑스에서 불리던 노래</b>! 「아, 어머니께 말씀드릴게요」라는 프랑스 노래로, 1761년 악보집에 실려 있고 누가 지었는지는 몰라요. 모차르트는 이 곡을 바탕으로 변주곡을 썼을 뿐이에요. 영어 가사는 영국 시인 제인 테일러의 시(1806)를 나중에 붙인 거라 영국 노래로 착각하기 쉬워요.'
	},
	{
		id: 'tv-569',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		tier: 5,
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '겉이 오목오목한 <b>골프공</b>을 겉이 매끈한 공과 견주면 어떨까요?' }],
		type: 'choice',
		choices: ['공기 저항이 줄어 더 멀리 난다', '공기 저항은 커지지만 회전이 좋아 더 멀리 난다', '공기 저항이 커져 덜 날지만 방향이 곧다', '거의 차이가 없다'],
		answerIndex: 0,
		explain:
			'정답은 <b>「공기 저항이 줄어 더 멀리 난다」</b>예요! 매끈한 공은 공기가 공 뒤에서 일찍 떨어져 나가 큰 소용돌이가 생기고, 이게 공을 뒤로 끌어요. 홈(딤플)이 있으면 공기가 표면에 더 오래 붙어 흘러 뒤쪽 소용돌이가 작아지고, 저항이 절반쯤으로 줄어요. 울퉁불퉁하면 저항이 커질 것 같지만 거꾸로예요.'
	},
	{
		id: 'tv-570',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '배가 위험할 때 보내는 조난 신호 <b>SOS</b>는 원래 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['Save Our Souls(우리 영혼을 구하라)의 줄임말', 'Save Our Ship(우리 배를 구하라)의 줄임말', '특별한 뜻이 없는 신호', '라틴어 기도문의 첫 글자'],
		answerIndex: 2,
		explain:
			'정답은 <b>특별한 뜻이 없는 신호</b>! 1906년 베를린 국제무선전신회의에서 정해 1908년부터 썼어요. 모스 부호로 「짧게 셋 · 길게 셋 · 짧게 셋」이라 치기도 쉽고 잡음 속에서도 알아듣기 쉬워서 골랐어요. Save Our Souls 같은 풀이는 나중에 사람들이 글자에 맞춰 붙인 말이에요.'
	},
	{
		id: 'tv-571',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '<b>아프리카</b>에서 땅이 가장 넓은 나라는 어디일까요?' }],
		type: 'choice',
		choices: ['이집트', '알제리', '콩고민주공화국', '수단'],
		answerIndex: 1,
		explain:
			'정답은 <b>알제리</b>! 넓이가 약 238만 km²로 아프리카 1위예요. 원래는 수단이 가장 넓었지만 2011년 남수단이 떨어져 나가면서 알제리가 1위가 됐어요. 2위 콩고민주공화국(약 234만 km²)과는 차이가 크지 않아요.'
	},
	{
		id: 'tv-572',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '이탈리아 디저트 <b>티라미수</b>라는 이름은 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['나를 끌어올려 줘', '하얀 구름', '엄마의 케이크', '커피 한 잔'],
		answerIndex: 0,
		explain:
			'정답은 <b>「나를 끌어올려 줘」</b>! 이탈리아어 「tira mi sù」에서 왔어요. 에스프레소에 적신 과자와 마스카르포네 치즈, 코코아 가루가 기운을 끌어올려 준다는 뜻으로, 우리말로는 「힘 나게 해 줘」쯤이에요.'
	},
	{
		id: 'tv-573',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '<b>달</b>과 지구 사이의 거리는 해마다 어떻게 변하고 있을까요?' }],
		type: 'choice',
		choices: ['약 3.8cm씩 멀어진다', '약 3.8cm씩 가까워진다', '거의 변하지 않는다', '약 3.8m씩 멀어진다'],
		answerIndex: 0,
		explain:
			'정답은 <b>「약 3.8cm씩 멀어진다」</b>예요! 아폴로 우주인들이 달에 두고 온 반사판에 레이저를 쏘아 재어 보니 해마다 3.8cm쯤 멀어지고 있어요. 달이 일으키는 밀물 · 썰물이 지구의 자전을 조금씩 늦추고, 그 힘이 달을 바깥으로 밀어내기 때문이에요. 그래서 지구의 하루도 아주 조금씩 길어지고 있어요.'
	},
	{
		id: 'tv-574',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		tier: 5,
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '<b>테니스</b>에서 점수 0점을 부르는 말은 무엇일까요?' }],
		type: 'choice',
		choices: ['제로', '러브', '듀스', '에이스'],
		answerIndex: 1,
		explain:
			'정답은 <b>러브</b>! 테니스는 0 · 15 · 30 · 40 순서로 점수를 세는데, 0점은 「러브」라고 불러요. 0이 달걀 모양이라 프랑스어 「뢰프(달걀)」에서 왔다는 설이 유명하지만 확실하지는 않아요. 듀스는 40 대 40으로 비긴 것, 에이스는 받지 못한 서브예요.'
	},
	// 11/6 상식 고수 5 · 근거: 에펠탑 — toureiffel.paris(20년 허가, 무선 전신 실험으로 남음) / 호치키스 — 표준국어대사전 「호치키스」(상표명 Hotchkiss), 1903년 일본 이토키 상점이 E.H.Hotchkiss사 제품 수입
	//   / ISS — NASA(시속 약 2만 8천 km, 하루 약 16바퀴) / 고양이 — Li 외 2005 PLoS Genetics(단맛 수용체 유전자 Tas1r2가 망가짐) / 세균 — Sender · Fuchs · Milo 2016 PLoS Biology(약 38조 대 30조)
	{
		id: 'tv-575',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1889년에 세운 <b>에펠탑</b>은 원래 20년 뒤 헐기로 되어 있었어요. 헐리지 않고 남은 가장 큰 까닭은 무엇일까요?' }],
		type: 'choice',
		choices: ['무선 통신 안테나로 쓰여서', '파리 시민 투표로 지켜서', '헐 돈이 모자라서', '전쟁 기념물로 정해져서'],
		answerIndex: 0,
		explain:
			'정답은 <b>무선 통신 안테나로 쓰여서</b>! 에펠탑은 1889년 파리 만국박람회 때 20년만 세워 두기로 하고 지었어요. 에펠은 탑을 남기려고 과학 실험에 내줬고, 꼭대기가 높아 <b>무선 전신</b>을 멀리 보내기에 좋다는 것이 알려지면서 군대가 쓰는 통신 시설이 됐어요. 지금도 라디오 · 텔레비전 안테나가 달려 있어요.'
	},
	{
		id: 'tv-576',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '종이를 찍어 묶는 <b>호치키스</b>, 이 이름은 원래 무엇이었을까요?' }],
		type: 'choice',
		choices: ['미국 회사 이름', '찍을 때 나는 소리', '일본어로 「누르다」', '영어로 「종이 집게」'],
		answerIndex: 0,
		explain:
			'정답은 <b>미국 회사 이름</b>! 1900년대 초 일본에 처음 들어온 제품이 미국 <b>E.H.Hotchkiss사</b>의 것이어서, 회사 이름이 그대로 물건 이름이 됐어요. 그 말이 우리나라에도 건너왔어요. 영어로는 <b>스테이플러</b>(stapler)라고 해요.'
	},
	{
		id: 'tv-577',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '<b>국제우주정거장(ISS)</b>은 하루에 지구를 몇 바퀴쯤 돌까요?' }],
		type: 'choice',
		choices: ['1바퀴', '4바퀴', '16바퀴', '60바퀴'],
		answerIndex: 2,
		explain:
			'정답은 <b>16바퀴</b>쯤! 국제우주정거장은 약 400km 높이에서 시속 2만 8천 km쯤으로 날아서 지구 한 바퀴를 <b>90분</b> 남짓에 돌아요. 그래서 안에 있는 우주인은 하루에 해 뜨는 것과 지는 것을 16번씩 봐요.'
	},
	{
		id: 'tv-578',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '<b>고양이</b>가 느끼지 못하는 맛은 무엇일까요?' }],
		type: 'choice',
		choices: ['짠맛', '신맛', '쓴맛', '단맛'],
		answerIndex: 3,
		explain:
			'정답은 <b>단맛</b>! 단맛을 느끼는 혀의 받개를 만드는 유전자가 고양이에게는 망가져 있다는 것이 2005년 연구로 밝혀졌어요. 고기만 먹는 동물이라 단맛이 쓸모없었던 거예요. 사자 · 호랑이 같은 고양잇과 동물도 마찬가지예요. 쓴맛은 오히려 잘 느껴요.'
	},
	{
		id: 'tv-579',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '사람 몸에 사는 <b>세균</b>의 수는 사람 몸 <b>세포</b>의 수와 비교하면 어떨까요?' }],
		type: 'choice',
		choices: ['세포보다 100배 많다', '세포보다 10배 많다', '세포와 비슷하다', '세포의 10분의 1이다'],
		answerIndex: 2,
		explain:
			'정답은 <b>「세포와 비슷하다」</b>예요! 오랫동안 「세균이 10배 많다」는 말이 퍼져 있었지만, 2016년 다시 셈한 연구에서 세균은 약 38조, 사람 세포는 약 30조로 거의 1 대 1이었어요. 세균은 대부분 대장에 살고, 다 합쳐도 무게는 0.2kg쯤이에요.'
	},
	{
		id: 'tv-580',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '1년 내내 평균을 내면, 지구에서 <b>가장 가까이</b> 있는 행성은 무엇일까요?' }],
		type: 'choice',
		choices: ['금성', '화성', '수성', '목성'],
		answerIndex: 2,
		explain:
			'정답은 <b>수성</b>! 가장 가까이 올 때만 보면 금성이 1등이지만, 금성은 태양 건너편으로 가면 아주 멀어져요. 수성은 태양 가까이에서 작게 돌아서 늘 그리 멀어지지 않아요. 2019년 미국 물리학 잡지 『피직스 투데이』에 실린 계산으로는, 평균 거리로 따지면 수성이 지구뿐 아니라 <b>모든 행성에게</b> 가장 가까운 이웃이에요.'
	},
	{
		id: 'tv-581',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '<b>달</b>은 해마다 지구에서 조금씩 멀어지고 있어요. 1년에 얼마쯤일까요?' }],
		type: 'choice',
		choices: ['약 3.8mm', '약 3.8cm', '약 3.8m', '약 38m'],
		answerIndex: 1,
		explain:
			'정답은 <b>약 3.8cm</b>! 1969년 아폴로 우주인들이 달에 놓고 온 거울에 지구에서 레이저를 쏘아, 빛이 돌아오는 시간으로 거리를 재요. 손톱이 자라는 빠르기와 비슷해요. 달이 바닷물을 당겨 생긴 밀물 · 썰물이 지구의 자전을 아주 조금씩 늦추고, 그만큼 달은 바깥으로 밀려나요.'
	},
	{
		id: 'tv-582',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '지금으로부터 약 <b>1만 2천 년 뒤</b>, 북쪽 하늘에서 지금의 북극성 노릇을 할 별은 무엇일까요?' }],
		type: 'choice',
		choices: ['지금 북극성 그대로', '직녀성(베가)', '시리우스', '견우성(알타이르)'],
		answerIndex: 1,
		explain:
			'정답은 <b>직녀성(베가)</b>! 지구의 자전축은 팽이처럼 천천히 원을 그리며 흔들려서, 한 바퀴 도는 데 약 2만 6천 년이 걸려요. 그래서 축이 가리키는 별이 바뀌어요. 약 1만 2천 년 뒤에는 거문고자리의 밝은 별 직녀성 근처를 가리키고, 그 뒤 다시 돌아와 지금의 북극성을 가리켜요.'
	},
	{
		id: 'tv-583',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>바닷물</b>이 짠 소금기는 대부분 어디에서 왔을까요?' }],
		type: 'choice',
		choices: ['바다 생물이 내놓은 것', '빗물이 하늘에서 실어 온 것', '강물이 육지의 바위에서 녹여 온 것', '처음부터 바다에 들어 있던 것'],
		answerIndex: 2,
		explain:
			'정답은 <b>강물이 바위에서 녹여 온 것</b>! 빗물은 공기 속 이산화탄소가 조금 녹아 약한 산성이라, 땅 위 바위를 아주 조금씩 녹여요. 녹은 성분이 강을 따라 바다로 가는데, 바닷물은 증발할 때 물만 날아가서 소금기가 남아 쌓여요. 바다 밑 화산 · 뜨거운 샘에서 나오는 성분도 보태요. 강물이 짜지 않은 것은 녹은 양이 아주 적고 늘 흘러가기 때문이에요.'
	},
	{
		id: 'tv-584',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '<b>얼룩말</b>의 털을 모두 밀면 드러나는 피부는 무슨 색일까요?' }],
		type: 'choice',
		choices: ['흰색', '분홍색', '검은색', '털처럼 줄무늬'],
		answerIndex: 2,
		explain:
			'정답은 <b>검은색</b>! 얼룩말의 피부는 거의 온통 짙은 색이에요. 줄무늬는 털에서 생겨요. 검은 줄은 털을 만드는 세포가 검은 색소를 넣은 곳이고, 흰 줄은 색소를 넣지 않은 곳이에요. 그래서 얼룩말은 「흰 바탕에 검은 줄」보다 「검은 바탕에 흰 줄」에 가깝다고 말하기도 해요.'
	},
	// 11/11 상식 고수 5 · 근거: 지구 자극(siyavula · windows2universe) · 주기매미(PMC2690011 · Scientific American) · 훈몽자회 자모 이름(한국민족문화대백과 · 뉴시스) · 민부리고래 2,992m(PLoS ONE 2014 · 기네스 · JEB 2020) · 올림푸스산(NASA 26km)
	{
		id: 'tv-585',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '나침반 바늘의 <b>N극</b>은 북쪽을 가리켜요. 그렇다면 북극 근처에 있는 <b>지구 자석의 극</b>은 무엇일까요?' }],
		type: 'choice',
		choices: ['N극', 'S극', '극이 없다', '계절마다 바뀐다'],
		answerIndex: 1,
		explain:
			'정답은 <b>S극</b>! 자석은 같은 극끼리 밀고 다른 극끼리 끌어요. 나침반의 N극이 북쪽으로 끌려가니, 북극 근처에 있는 지구 자석의 극은 S극이어야 해요. 다만 이름은 「북자극」이라고 불러요. 이 자극은 북극점과 수백 km 떨어져 있고 해마다 조금씩 움직여요.'
	},
	{
		id: 'tv-586',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '미국 동부의 어떤 <b>매미</b>는 땅속에서 애벌레로 지내다가 정해진 해에 한꺼번에 수십억 마리가 나와요. 가장 긴 무리는 땅속에서 몇 년을 지낼까요?' }],
		type: 'choice',
		choices: ['3년', '7년', '17년', '30년'],
		answerIndex: 2,
		explain:
			'정답은 <b>17년</b>! 「주기매미」라고 불러요. 17년 무리와 13년 무리가 있는데, 둘 다 1과 자기 자신으로만 나누어지는 소수예요. 2년 · 3년마다 늘어나는 천적과 겹치는 해가 드물어져서 소수 주기가 살아남는 데 유리했다는 설명이 유력해요. 13년 무리와 17년 무리가 같은 해에 나오는 일은 221년에 한 번뿐이에요.'
	},
	{
		id: 'tv-587',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: 'ㄱ을 <b>「기역」</b>, ㄷ을 <b>「디귿」</b>, ㅅ을 <b>「시옷」</b>이라고 부르는 이름을 처음 적어 남긴 책은 무엇일까요?' }],
		type: 'choice',
		choices: ['훈민정음 해례본', '용비어천가', '훈몽자회', '동국정운'],
		answerIndex: 2,
		explain:
			'정답은 <b>훈몽자회</b>! 1527년 최세진이 아이들 한자 공부용으로 쓴 책이에요. 「기역」은 한자 其(기)와 役(역)으로 적었는데, ㄱ이 「기」의 첫소리와 「역」의 끝소리에 쓰인다는 뜻이에요. 그런데 「윽 · 읃 · 읏」으로 끝나는 한자가 없어서, ㄷ은 池(디)에 末(끝 → 귿), ㅅ은 時(시)에 衣(옷)의 뜻을 빌렸어요. 그래서 셋만 「기윽 · 디읃 · 시읏」이 아닌 모양이 됐어요.'
	},
	{
		id: 'tv-588',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '숨을 참고 바닷속으로 <b>가장 깊이</b> 내려간 기록을 가진 포유류는 무엇일까요?' }],
		type: 'choice',
		choices: ['향유고래', '민부리고래', '범고래', '웨델물범'],
		answerIndex: 1,
		explain:
			'정답은 <b>민부리고래</b>! 2014년에 발표된 연구에서 몸에 기록 장치를 붙인 민부리고래가 약 <b>2,992m</b>까지 내려갔어요. 같은 연구에서 137분 넘게 잠수한 기록도 나왔고, 뒤에 나온 연구에서는 222분(3시간 42분)짜리 잠수도 잡혔어요. 깊은 잠수로 유명한 향유고래는 보통 1,000~2,000m쯤이에요.'
	},
	{
		id: 'tv-589',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '태양계에서 <b>가장 큰 화산</b>인 올림푸스산은 어디에 있을까요?' }],
		type: 'choice',
		choices: ['금성', '지구의 태평양 밑', '화성', '목성의 위성 이오'],
		answerIndex: 2,
		explain:
			'정답은 <b>화성</b>! 올림푸스산은 주변 평원에서 약 26km 솟아 있어 에베레스트의 세 배쯤 되고, 밑동 너비는 600km가 넘어 서울에서 부산까지 거리의 두 배쯤 돼요. 화성은 판이 움직이지 않아 한 자리에서 용암이 오래 쌓였고, 중력이 약해 이렇게 높이 쌓여도 무너지지 않았어요.'
	},
	{
		id: 'tv-590',
		trivia: true,
		category: '수도',
		grade: '초등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '만리장성과 자금성으로 유명한 중국의 수도는?' }],
		type: 'choice',
		choices: ['상하이', '베이징', '홍콩', '난징'],
		answerIndex: 1,
		explain:
			'정답은 <b>베이징</b>! 이름부터 「북쪽의 수도(北京)」예요. 명나라 초기에는 「남쪽의 수도」 난징이 수도였는데, 영락제가 1421년 베이징으로 옮겼어요. 자금성은 그때부터 명·청 황제가 살던 궁궐이에요.'
	},
	{
		id: 'tv-591',
		trivia: true,
		category: '수도',
		grade: '초등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '캐나다의 수도는? (가장 큰 도시는 토론토예요)' }],
		type: 'choice',
		choices: ['토론토', '밴쿠버', '오타와', '몬트리올'],
		answerIndex: 2,
		explain:
			'정답은 <b>오타와</b>! 1857년 빅토리아 여왕이 골랐어요. 영어를 쓰는 온타리오주와 프랑스어를 쓰는 퀘벡주의 경계에 있어서 어느 한쪽 편을 들지 않는 자리였어요. 토론토·몬트리올처럼 큰 도시끼리 다투는 것도 피했죠.'
	},
	{
		id: 'tv-592',
		trivia: true,
		category: '수도',
		grade: '초등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '베트남의 수도는? (가장 큰 도시는 호찌민시예요)' }],
		type: 'choice',
		choices: ['호찌민시', '하노이', '다낭', '후에'],
		answerIndex: 1,
		explain:
			'정답은 <b>하노이</b>! 북쪽에 있는 하노이가 수도이고, 남쪽의 호찌민시(옛 이름 사이공)가 인구는 더 많아요. 보기의 후에는 베트남 마지막 왕조인 응우옌 왕조(1802~1945)의 수도였어요.'
	},
	{
		id: 'tv-593',
		trivia: true,
		category: '수도',
		grade: '초등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '세계에서 가장 높은 빌딩 부르즈 할리파는 두바이에 있어요. 그럼 아랍에미리트의 수도는?' }],
		type: 'choice',
		choices: ['두바이', '아부다비', '도하', '리야드'],
		answerIndex: 1,
		explain:
			'정답은 <b>아부다비</b>! 아랍에미리트는 일곱 토후국이 모인 나라인데, 그중 땅이 가장 넓고 석유가 가장 많이 나는 아부다비가 수도예요. 도하는 카타르, 리야드는 사우디아라비아의 수도예요.'
	},
	{
		id: 'tv-594',
		trivia: true,
		category: '수도',
		grade: '중등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '뉴질랜드의 수도는? (가장 큰 도시는 오클랜드예요)' }],
		type: 'choice',
		choices: ['오클랜드', '크라이스트처치', '웰링턴', '퀸스타운'],
		answerIndex: 2,
		explain:
			'정답은 <b>웰링턴</b>! 1865년 북섬 위쪽의 오클랜드에서 옮겨 왔어요. 북섬 남쪽 끝이라 남섬에서도 오가기 쉬운 가운데 자리였죠. 독립국 수도 가운데 가장 남쪽에 있는 수도로도 꼽혀요.'
	},
	{
		id: 'tv-595',
		trivia: true,
		category: '수도',
		grade: '중등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '튀르키예의 수도는? (가장 큰 도시는 이스탄불이에요)' }],
		type: 'choice',
		choices: ['이스탄불', '앙카라', '이즈미르', '안탈리아'],
		answerIndex: 1,
		explain:
			'정답은 <b>앙카라</b>! 1923년 공화국을 세운 아타튀르크가 아나톨리아 고원 한가운데의 앙카라를 수도로 정했어요. 이스탄불은 그전 1,500년 넘게 동로마 제국과 오스만 제국의 수도였어요.'
	},
	{
		id: 'tv-596',
		trivia: true,
		category: '수도',
		grade: '중등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '영화 제목으로도 유명한 카사블랑카는 모로코에서 가장 큰 도시예요. 그럼 모로코의 수도는?' }],
		type: 'choice',
		choices: ['카사블랑카', '마라케시', '라바트', '탕헤르'],
		answerIndex: 2,
		explain:
			'정답은 <b>라바트</b>! 카사블랑카에서 대서양 해안을 따라 북쪽으로 조금 올라간 도시예요. 1912년 프랑스 보호령 시절 행정 중심이 되었고, 1956년 독립한 뒤에도 수도로 남았어요.'
	},
	{
		id: 'tv-597',
		trivia: true,
		category: '수도',
		grade: '중등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '몽골의 수도 울란바토르, 이름의 뜻은?' }],
		type: 'choice',
		choices: ['푸른 하늘', '붉은 영웅', '넓은 초원', '황금 말'],
		answerIndex: 1,
		explain:
			'정답은 <b>붉은 영웅</b>! 몽골어로 「울란」은 붉은, 「바타르」는 영웅이에요. 1924년 몽골인민공화국이 세워질 때 붙은 이름이고, 그전에는 「우르가」라고 불렸어요. 겨울 평균 기온이 영하 20도 안팎이라 가장 추운 수도로도 꼽혀요.'
	},
	{
		id: 'tv-598',
		trivia: true,
		category: '수도',
		grade: '중등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '독립국의 수도 가운데 가장 북쪽에 있는 수도는?' }],
		type: 'choice',
		choices: ['헬싱키', '오슬로', '레이캬비크', '모스크바'],
		answerIndex: 2,
		explain:
			'정답은 <b>레이캬비크</b>(아이슬란드)! 북위 64도쯤이에요. 헬싱키와 오슬로는 북위 60도 언저리라 그보다 남쪽이에요. 이름은 「연기 나는 만」이라는 뜻인데, 처음 온 사람들이 온천에서 피어오르는 김을 연기로 봤대요.'
	},
	{
		id: 'tv-599',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '필리핀의 수도는 마닐라예요. 그럼 1948년부터 1976년까지 필리핀의 공식 수도였던 도시는?' }],
		type: 'choice',
		choices: ['세부', '케손시티', '다바오', '바기오'],
		answerIndex: 1,
		explain:
			'정답은 <b>케손시티</b>! 마닐라 바로 옆 도시로, 1948년 수도로 정해졌다가 1976년에 마닐라가 다시 수도가 됐어요. 지금도 필리핀에서 인구가 가장 많은 도시는 마닐라가 아니라 케손시티예요.'
	},
	{
		id: 'tv-600',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '아프리카에서 인구가 가장 많은 나라 나이지리아. 1991년 라고스에서 옮겨 간 지금의 수도는?' }],
		type: 'choice',
		choices: ['라고스', '아부자', '카노', '이바단'],
		answerIndex: 1,
		explain:
			'정답은 <b>아부자</b>! 나라 한가운데에 새로 지은 계획도시예요. 이슬람교도가 많은 북쪽과 기독교인이 많은 남쪽, 어느 쪽에도 치우치지 않는 자리를 골랐어요. 라고스는 지금도 나이지리아에서 가장 큰 도시예요.'
	},
	{
		id: 'tv-601',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '파키스탄의 수도는? (가장 큰 도시는 카라치예요)' }],
		type: 'choice',
		choices: ['카라치', '라호르', '이슬라마바드', '페샤와르'],
		answerIndex: 2,
		explain:
			'정답은 <b>이슬라마바드</b>! 1960년대에 새로 지은 계획도시로, 이름은 「이슬람의 도시」라는 뜻이에요. 1947년 독립 직후의 첫 수도는 항구 도시 카라치였어요.'
	},
	{
		id: 'tv-602',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '행정·입법·사법 수도가 세 도시로 나뉘어 있는 나라는?' }],
		type: 'choice',
		choices: ['남아프리카공화국', '인도', '케냐', '칠레'],
		answerIndex: 0,
		explain:
			'정답은 <b>남아프리카공화국</b>! 정부는 프리토리아, 의회는 케이프타운, 최고항소법원은 블룸폰테인에 있어요. 1910년 네 식민지가 하나로 합칠 때 어느 한 곳에 몰아주지 않으려고 나눈 것이 지금까지 이어졌어요.'
	},
	{
		id: 'tv-603',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '네덜란드 헌법에 수도로 적힌 도시는? (의회와 정부는 다른 도시에 있어요)' }],
		type: 'choice',
		choices: ['헤이그', '암스테르담', '로테르담', '위트레흐트'],
		answerIndex: 1,
		explain:
			'정답은 <b>암스테르담</b>! 헌법이 정한 수도는 암스테르담이지만 의회·정부·대법원은 모두 헤이그에 있고, 국왕이 일하는 궁전도 헤이그에 있어요. 그래도 새 국왕의 즉위식은 암스테르담에서 열려요.'
	},
	{
		id: 'tv-604',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '1990년 통일 전, 서독의 수도는?' }],
		type: 'choice',
		choices: ['베를린', '프랑크푸르트', '본', '뮌헨'],
		answerIndex: 2,
		explain:
			'정답은 <b>본</b>! 서독은 분단을 임시로 여겨 큰 도시 대신 작은 대학 도시 본을 수도로 골랐어요. 통일 뒤 1991년 의회 투표로 베를린 이전을 정했고, 의회는 1999년에 옮겨 갔어요. 베토벤이 태어난 도시이기도 해요.'
	},
	{
		id: 'tv-605',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '794년부터 1869년까지, 천 년 넘게 일본 천황이 머문 도시는?' }],
		type: 'choice',
		choices: ['나라', '오사카', '교토', '가마쿠라'],
		answerIndex: 2,
		explain:
			'정답은 <b>교토</b>! 794년 헤이안쿄라는 이름으로 세워졌어요. 메이지 유신 뒤 천황이 에도로 옮겨 가면서 에도의 이름이 「동쪽의 수도」 도쿄가 됐어요. 나라는 교토 바로 전의 수도, 가마쿠라는 무사 정권(막부)이 있던 곳이에요.'
	},
	{
		id: 'tv-606',
		trivia: true,
		category: '수도',
		grade: '고등',
		chip: '수도',
		blocks: [{ kind: 'text', html: '1712년부터 1918년까지 러시아의 수도였던 도시는?' }],
		type: 'choice',
		choices: ['모스크바', '상트페테르부르크', '노보시비르스크', '카잔'],
		answerIndex: 1,
		explain:
			'정답은 <b>상트페테르부르크</b>! 표트르 대제가 「유럽으로 열린 창」으로 늪지 위에 지은 도시예요. 1918년 혁명 정부가 수도를 모스크바로 옮겼고, 도시 이름은 페트로그라드·레닌그라드를 거쳐 1991년에 옛 이름을 되찾았어요.'
	},
	{
		id: 'tv-607',
		trivia: true,
		category: '수도',
		grade: '어른',
		chip: '수도',
		blocks: [{ kind: 'text', html: '2005년 미얀마 군사 정부가 양곤에서 옮긴 새 수도는?' }],
		type: 'choice',
		choices: ['양곤', '만달레이', '네피도', '바간'],
		answerIndex: 2,
		explain:
			'정답은 <b>네피도</b>! 「왕의 도읍」이라는 뜻으로, 거의 빈 땅에 새로 지은 도시예요. 차선이 스무 개 가까운 큰길에 차가 거의 안 다니는 풍경으로 유명해요. 양곤은 지금도 미얀마에서 가장 큰 도시예요.'
	},
	{
		id: 'tv-608',
		trivia: true,
		category: '수도',
		grade: '어른',
		chip: '수도',
		blocks: [{ kind: 'text', html: '헌법상 수도는 수크레지만, 정부와 의회는 라파스에 있는 나라는?' }],
		type: 'choice',
		choices: ['페루', '볼리비아', '에콰도르', '파라과이'],
		answerIndex: 1,
		explain:
			'정답은 <b>볼리비아</b>! 라파스는 해발 약 3,600m로, 정부가 있는 도시 가운데 세계에서 가장 높아요. 수크레에는 대법원이 남아 있어요. 19세기 말 두 도시가 수도 자리를 놓고 내전까지 벌인 끝에 이렇게 나뉘었어요.'
	},
	{
		id: 'tv-609',
		trivia: true,
		category: '수도',
		grade: '어른',
		chip: '수도',
		blocks: [{ kind: 'text', html: '스리랑카의 공식 수도는? (가장 큰 도시는 콜롬보예요)' }],
		type: 'choice',
		choices: ['콜롬보', '캔디', '스리자야와르데네푸라코테', '갈레'],
		answerIndex: 2,
		explain:
			'정답은 <b>스리자야와르데네푸라코테</b>! 콜롬보 바로 옆 도시로, 1977년 새 수도로 정해졌고 1982년에 새 의사당이 문을 열었어요. 다만 정부 부처 상당수는 지금도 콜롬보에 있어서, 두 도시가 수도 노릇을 나눠 하고 있어요. 캔디는 옛 싱할라 왕국의 마지막 수도예요.'
	},
	{
		id: 'tv-610',
		trivia: true,
		category: '국기',
		grade: '초등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '흰 바탕 한가운데 <b>빨간 원 하나</b>만 그려진 국기를 쓰는 나라는?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 200" role="img" aria-label="흰 바탕에 빨간 원 하나인 국기"><rect width="300" height="200" fill="#fff"/><circle cx="150" cy="100" r="60" fill="#BC002D"/><rect x="0" y="0" width="300" height="200" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>' }],
		type: 'choice',
		choices: ['방글라데시', '일본', '팔라우', '대한민국'],
		answerIndex: 1,
		explain:
			'정답은 <b>일본</b>! 해를 그린 국기라 「히노마루(해의 동그라미)」라고 불러요. 방글라데시는 <b>초록</b> 바탕에 빨간 원, 팔라우는 <b>파란</b> 바탕에 노란 원이라 바탕색만 보면 바로 갈려요.'
	},
	{
		id: 'tv-611',
		trivia: true,
		category: '국기',
		grade: '초등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '미국 국기(성조기)의 빨강·흰 <b>줄무늬</b>는 모두 몇 줄?' }],
		type: 'choice',
		choices: ['7줄', '10줄', '13줄', '50줄'],
		answerIndex: 2,
		explain:
			'정답은 <b>13줄</b>! 1776년 독립을 선언한 처음 13개 주를 뜻해요. 주가 늘 때마다 바뀐 것은 줄이 아니라 <b>별</b>이에요. 지금은 주가 50개라 별도 50개예요. 그래서 50을 고르면 별과 줄을 헷갈린 거예요.'
	},
	{
		id: 'tv-612',
		trivia: true,
		category: '국기',
		grade: '초등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '영국 국기를 부르는 이름은?' }, { kind: 'figure', svg: '<svg viewBox="0 0 60 30" role="img" aria-label="영국 국기"><clipPath id="uj-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#uj-t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/><rect x="0" y="0" width="60" height="30" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>' }],
		type: 'choice',
		choices: ['유니언 잭', '성조기', '단네브로', '삼색기'],
		answerIndex: 0,
		explain:
			'정답은 <b>유니언 잭</b>! 잉글랜드(성 조지의 빨간 십자), 스코틀랜드(성 앤드루의 흰 X자), 아일랜드(성 패트릭의 빨간 X자) 깃발을 겹친 거예요. 영국을 이루는 웨일스는 그때 이미 잉글랜드에 묶여 있어서 국기에 들어가지 못했어요. 성조기는 미국, 단네브로는 덴마크 국기예요.'
	},
	{
		id: 'tv-613',
		trivia: true,
		category: '국기',
		grade: '초등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '국기 한가운데에 <b>나라 땅 모양(지도)</b>이 그대로 그려진 섬나라는?' }],
		type: 'choice',
		choices: ['그리스', '키프로스', '일본', '몰타'],
		answerIndex: 1,
		explain:
			'정답은 <b>키프로스</b>! 흰 바탕 위에 주황빛 섬 모양과 그 아래 올리브 가지 두 개가 있어요. 섬 색은 <b>구리</b>를 뜻해요. 옛날부터 구리가 많이 나서, 구리를 가리키는 말(copper)이 이 섬 이름에서 왔다는 이야기도 있어요. 국기에 지도가 있는 나라는 키프로스와 코소보 둘뿐이에요.'
	},
	{
		id: 'tv-614',
		trivia: true,
		category: '국기',
		grade: '초등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '브라질 국기 한가운데 <b>파란 원</b> 안에 그려진 것은?' }, { kind: 'figure', svg: '<svg viewBox="0 0 200 140" role="img" aria-label="브라질 국기, 파란 원 안은 가림"><rect width="200" height="140" fill="#009C3B"/><polygon points="17,70 100,17 183,70 100,123" fill="#FFDF00"/><circle cx="100" cy="70" r="35" fill="#002776"/><text x="100" y="70" font-family="Pretendard, sans-serif" font-size="40" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">?</text><rect x="0" y="0" width="200" height="140" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '파란 원 안은 가렸어요' }],
		type: 'choice',
		choices: ['축구공', '아마존강', '별이 뜬 밤하늘', '커피나무'],
		answerIndex: 2,
		explain:
			'정답은 <b>별이 뜬 밤하늘</b>! 공화국이 선포된 1889년 11월 15일 아침, 리우데자네이루 하늘의 별자리를 옮겼어요. 별 27개는 26개 주와 수도가 있는 연방 특구를 하나씩 뜻해요. 가로 띠에는 「질서와 진보(ORDEM E PROGRESSO)」라고 적혀 있어요.'
	},
	{
		id: 'tv-615',
		trivia: true,
		category: '국기',
		grade: '중등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '이 나라 국기는 <b>앞면과 뒷면의 그림이 달라요</b>. 앞에는 나라 문장, 뒤에는 재무부 인장이 있어요. 어느 나라 국기일까요?' }, { kind: 'figure', svg: '<svg viewBox="0 0 200 110" role="img" aria-label="빨강·하양·파랑 가로 세 줄 국기, 가운데 둥근 문장"><rect width="200" height="36.666666666666664" fill="#D52B1E"/><rect y="36.666666666666664" width="200" height="36.666666666666664" fill="#fff"/><rect y="73.33333333333333" width="200" height="36.666666666666664" fill="#0038A8"/><circle cx="100" cy="55" r="15" fill="#fff" stroke="#3a7d2c" stroke-width="3"/><polygon points="100.0,47.0 101.9,52.4 107.6,52.5 103.0,56.0 104.7,61.5 100.0,58.2 95.3,61.5 97.0,56.0 92.4,52.5 98.1,52.4" fill="#F4C430"/><rect x="0" y="0" width="200" height="110" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '앞면 — 가운데 문장은 간단히 그렸어요' }],
		type: 'choice',
		choices: ['아르헨티나', '우루과이', '칠레', '파라과이'],
		answerIndex: 3,
		explain:
			'정답은 <b>파라과이</b>! 빨강·하양·파랑 세 줄은 같고, 가운데 둥근 그림만 앞뒤가 달라요. 앞은 별이 있는 나라 문장, 뒤는 사자와 「평화와 정의」 글귀가 있는 재무부 인장이에요. 앞뒤가 다른 국기는 지금 세계에서 파라과이 하나뿐이에요.'
	},
	{
		id: 'tv-616',
		trivia: true,
		category: '국기',
		grade: '중등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '국기가 직사각형도 정사각형도 아닌, <b>삼각형 두 개를 위아래로 겹친 모양</b>인 나라는?' }, { kind: 'figure', svg: '<svg viewBox="-6 -6 110 136" role="img" aria-label="삼각형 두 개를 위아래로 겹친 모양의 국기"><polygon points="0,0 92,58 34,58 92,122 0,122" fill="#DC143C" stroke="#003893" stroke-width="6" stroke-linejoin="miter"/><circle cx="24" cy="36" r="10" fill="#fff"/><circle cx="24" cy="31" r="10" fill="#DC143C"/><circle cx="24" cy="94" r="11" fill="#fff"/></svg>', caption: '간단히 그린 그림' }],
		type: 'choice',
		choices: ['네팔', '부탄', '스위스', '몽골'],
		answerIndex: 0,
		explain:
			'정답은 <b>네팔</b>! 히말라야의 두 봉우리, 또는 힌두교와 불교를 뜻한다고 해요. 위 삼각형에는 달, 아래에는 해가 있어요. 스위스는 직사각형이 아닌 국기지만 <b>정사각형</b>이고, 부탄은 용이 그려진 보통의 직사각형이에요.'
	},
	{
		id: 'tv-617',
		trivia: true,
		category: '국기',
		grade: '중등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '지금도 쓰는 국기 가운데 <b>가장 오래 써 온 국기</b>로 알려진 것은? 빨간 바탕에 흰 십자가 옆으로 치우쳐 있어요.' }, { kind: 'figure', svg: '<svg viewBox="0 0 370 280" role="img" aria-label="빨간 바탕에 깃대 쪽으로 치우친 흰 십자 국기"><rect width="370" height="280" fill="#C8102E"/><rect x="120" width="40" height="280" fill="#fff"/><rect y="120" width="370" height="40" fill="#fff"/><rect x="0" y="0" width="370" height="280" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>' }],
		type: 'choice',
		choices: ['스웨덴', '덴마크', '영국', '스위스'],
		answerIndex: 1,
		explain:
			'정답은 <b>덴마크</b>! 「단네브로(덴마크의 천)」라고 불러요. 1219년 전투 중 하늘에서 떨어졌다는 전설이 있고, 늦어도 14세기부터 써 왔어요. 십자가 깃대 쪽으로 치우친 모양을 스웨덴·노르웨이·핀란드·아이슬란드가 따라 해서 「북유럽 십자」가 됐어요. 스위스는 십자가 한가운데에 있어요.'
	},
	{
		id: 'tv-618',
		trivia: true,
		category: '국기',
		grade: '중등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '위는 빨강, 아래는 흰색인 두 줄 국기. <b>인도네시아</b>와 이 나라 국기는 가로세로 비율만 달라요. 이 나라는?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 200" role="img" aria-label="인도네시아 국기, 위 빨강 아래 흰색"><rect width="300" height="200" fill="#fff"/><rect width="300" height="100" fill="#CE1126"/><rect x="0" y="0" width="300" height="200" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '인도네시아 국기 (세로:가로 = 2:3)' }],
		type: 'choice',
		choices: ['폴란드', '모나코', '싱가포르', '오스트리아'],
		answerIndex: 1,
		explain:
			'정답은 <b>모나코</b>! 색과 순서가 똑같고 인도네시아는 2:3, 모나코는 4:5로 비율만 달라요. 폴란드는 색이 같지만 <b>흰색이 위</b>, 빨강이 아래라 뒤집힌 모양이에요. 싱가포르는 위 빨강에 초승달과 별이 있고, 오스트리아는 빨강·흰·빨강 세 줄이에요.'
	},
	{
		id: 'tv-619',
		trivia: true,
		category: '국기',
		grade: '중등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '초록·하양·빨강 세로 세 줄인 <b>멕시코</b> 국기, 가운데 흰 칸의 그림은?' }, { kind: 'figure', svg: '<svg viewBox="0 0 280 160" role="img" aria-label="멕시코 국기, 가운데 그림은 가림"><rect width="93.33333333333333" height="160" fill="#006847"/><rect x="93.33333333333333" width="93.33333333333333" height="160" fill="#fff"/><rect x="186.66666666666666" width="93.33333333333333" height="160" fill="#CE1126"/><text x="140" y="80" font-family="Pretendard, sans-serif" font-size="56" font-weight="800" fill="#9b9184" text-anchor="middle" dominant-baseline="central">?</text><rect x="0" y="0" width="280" height="160" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '가운데 그림은 가렸어요' }],
		type: 'choice',
		choices: ['떠오르는 태양', '뱀을 문 독수리', '피라미드', '재규어'],
		answerIndex: 1,
		explain:
			'정답은 <b>뱀을 문 독수리</b>! 선인장 위에 앉은 독수리가 뱀을 물고 있어요. 「독수리가 선인장 위에서 뱀을 먹는 곳에 도시를 세우라」는 아스테카 전설에 따라 세운 도시가 테노치티틀란, 지금의 멕시코시티예요.'
	},
	{
		id: 'tv-620',
		trivia: true,
		category: '국기',
		grade: '중등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '오스트레일리아와 뉴질랜드 국기에 <b>함께</b> 그려진 별자리는?' }],
		type: 'choice',
		choices: ['북두칠성', '오리온자리', '남십자자리', '카시오페이아자리'],
		answerIndex: 2,
		explain:
			'정답은 <b>남십자자리</b>! 남반구 하늘에서만 보이는 별자리라 두 나라 모두 국기에 넣었어요. 오스트레일리아는 흰 별 다섯 개, 뉴질랜드는 흰 테를 두른 빨간 별 네 개로 그려서 별 색과 개수로 구별해요. 북두칠성은 북반구 하늘의 별이라 두 나라에서는 잘 보이지 않아요.'
	},
	{
		id: 'tv-621',
		trivia: true,
		category: '국기',
		grade: '고등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '파랑·노랑·빨강 세로 세 줄. <b>차드</b> 국기와 거의 똑같아서 파랑의 짙기로만 구별되는 유럽 나라는?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 200" role="img" aria-label="차드 국기, 파랑·노랑·빨강 세로 세 줄"><rect width="100" height="200" fill="#002664"/><rect x="100" width="100" height="200" fill="#FECB00"/><rect x="200" width="100" height="200" fill="#C60C30"/><rect x="0" y="0" width="300" height="200" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '차드 국기' }],
		type: 'choice',
		choices: ['몰도바', '루마니아', '안도라', '벨기에'],
		answerIndex: 1,
		explain:
			'정답은 <b>루마니아</b>! 색과 순서가 같고, 차드 쪽 파랑이 아주 조금 더 짙을 뿐이에요. 몰도바와 안도라도 파랑·노랑·빨강이지만 가운데에 문장이 그려져 있어서 구별돼요. 벨기에는 검정·노랑·빨강이에요.'
	},
	{
		id: 'tv-622',
		trivia: true,
		category: '국기',
		grade: '고등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '이슬람 신앙고백 글귀와 칼이 그려져 있어, 슬픈 일이 있어도 <b>조기(반기)로 내려 달지 않는</b> 국기는?' }],
		type: 'choice',
		choices: ['이란', '이집트', '사우디아라비아', '튀르키예'],
		answerIndex: 2,
		explain:
			'정답은 <b>사우디아라비아</b>! 초록 바탕에 「알라 외에 신은 없고 무함마드는 그의 사도」라는 글귀가 있어요. 신의 이름을 낮출 수 없어서 조기로 달지 않고, 글귀가 바르게 읽히도록 앞뒤를 같은 방향으로 만들어요.'
	},
	{
		id: 'tv-623',
		trivia: true,
		category: '국기',
		grade: '고등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '국기에 <b>자동소총</b>이 그려진 나라는? 총 옆에는 괭이와 책도 있어요.' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 200" role="img" aria-label="초록·검정·노랑 가로줄에 깃대 쪽 빨간 삼각형과 노란 별, 별 안 그림은 가림"><rect width="300" height="200" fill="#fff"/><rect width="300" height="62" fill="#007168"/><rect y="68" width="300" height="64" fill="#000"/><rect y="138" width="300" height="62" fill="#FCE100"/><polygon points="0,0 140,100 0,200" fill="#D21034"/><polygon points="48.0,62.0 56.9,87.7 84.1,88.3 62.5,104.7 70.3,130.7 48.0,115.2 25.7,130.7 33.5,104.7 11.9,88.3 39.1,87.7" fill="#FCE100"/><text x="48" y="104" font-family="Pretendard, sans-serif" font-size="26" font-weight="800" fill="#000" text-anchor="middle" dominant-baseline="central">?</text><rect x="0" y="0" width="300" height="200" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '별 안의 그림은 가렸어요' }],
		type: 'choice',
		choices: ['앙골라', '케냐', '모잠비크', '짐바브웨'],
		answerIndex: 2,
		explain:
			'정답은 <b>모잠비크</b>! 총검을 단 AK-47 소총은 독립을 위한 싸움과 나라 지키기, 괭이는 농업, 책은 교육을 뜻해요. 앙골라 국기에는 칼(마체테)과 톱니바퀴, 케냐 국기에는 방패와 창이 그려져 있어요.'
	},
	{
		id: 'tv-624',
		trivia: true,
		category: '국기',
		grade: '고등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '초록·노랑·빨강을 「범아프리카 색」이라고 불러요. 이 세 색이 처음 쓰인 나라 국기는?' }],
		type: 'choice',
		choices: ['가나', '이집트', '에티오피아', '남아프리카공화국'],
		answerIndex: 2,
		explain:
			'정답은 <b>에티오피아</b>! 아프리카 대부분이 식민지가 됐을 때 오랫동안 독립을 지킨 나라라서, 그 국기 색이 독립의 상징이 됐어요. 1957년 가나가 이 색을 국기에 쓴 뒤 세네갈·말리·카메룬 등 많은 나라가 따라 썼어요.'
	},
	{
		id: 'tv-625',
		trivia: true,
		category: '국기',
		grade: '고등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '국기에 실제 <b>건물(사원)</b>이 그려진 나라는?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 200" role="img" aria-label="파랑·빨강·파랑 가로줄 국기, 가운데 그림은 가림"><rect width="300" height="200" fill="#032EA1"/><rect y="50" width="300" height="100" fill="#E00025"/><text x="150" y="100" font-family="Pretendard, sans-serif" font-size="56" font-weight="800" fill="#fff" text-anchor="middle" dominant-baseline="central">?</text><rect x="0" y="0" width="300" height="200" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '가운데 그림은 가렸어요' }],
		type: 'choice',
		choices: ['태국', '미얀마', '라오스', '캄보디아'],
		answerIndex: 3,
		explain:
			'정답은 <b>캄보디아</b>! 가운데 흰 건물은 12세기에 지은 사원 <b>앙코르와트</b>예요. 나라가 바뀔 때마다 국기도 여러 번 바뀌었는데, 앙코르와트는 거의 모든 국기에 빠지지 않고 들어갔어요.'
	},
	{
		id: 'tv-626',
		trivia: true,
		category: '국기',
		grade: '고등',
		chip: '국기',
		blocks: [{ kind: 'text', html: '부탄 국기에 그려진 동물은?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 200" role="img" aria-label="노랑과 주황으로 대각선으로 나뉜 국기, 가운데 그림은 가림"><rect width="300" height="200" fill="#FF4E12"/><polygon points="0,0 300,0 0,200" fill="#FFD520"/><text x="150" y="100" font-family="Pretendard, sans-serif" font-size="64" font-weight="800" fill="#fff" stroke="#00000080" stroke-width="2" paint-order="stroke" text-anchor="middle" dominant-baseline="central">?</text><rect x="0" y="0" width="300" height="200" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '가운데 그림은 가렸어요' }],
		type: 'choice',
		choices: ['호랑이', '코끼리', '용', '눈표범'],
		answerIndex: 2,
		explain:
			'정답은 <b>용</b>! 부탄을 그 나라 말로 「드루크 율(천둥 용의 나라)」이라고 불러요. 히말라야에 울리는 천둥을 용의 울음으로 여겼대요. 용이 발톱에 쥔 구슬은 나라의 부와 번영을 뜻해요.'
	},
	{
		id: 'tv-627',
		trivia: true,
		category: '국기',
		grade: '어른',
		chip: '국기',
		blocks: [{ kind: 'text', html: '1977년부터 2011년까지 <b>무늬 하나 없는 초록 한 색</b> 국기를 썼던 나라는?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 150" role="img" aria-label="무늬 없는 초록 한 색 국기"><rect width="300" height="150" fill="#009A3D"/><rect x="0" y="0" width="300" height="150" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>' }],
		type: 'choice',
		choices: ['사우디아라비아', '리비아', '파키스탄', '방글라데시'],
		answerIndex: 1,
		explain:
			'정답은 <b>리비아</b>! 카다피 정권이 자기 사상을 담은 책 『녹색서』의 색으로 정했어요. 세계에서 유일하게 무늬가 전혀 없는 국기였는데, 2011년 정권이 무너지며 빨강·검정·초록에 초승달과 별이 있는 옛 국기로 돌아갔어요.'
	},
	{
		id: 'tv-628',
		trivia: true,
		category: '국기',
		grade: '어른',
		chip: '국기',
		blocks: [{ kind: 'text', html: '방글라데시 국기의 빨간 원은 한가운데가 아니라 <b>깃대 쪽으로 조금 치우쳐</b> 있어요. 그 까닭은?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 180" role="img" aria-label="초록 바탕에 깃대 쪽으로 치우친 빨간 원 국기"><rect width="300" height="180" fill="#006A4E"/><circle cx="135" cy="90" r="60" fill="#F42A41"/><line x1="150" y1="20" x2="150" y2="160" stroke="#fff" stroke-width="1" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/><rect x="0" y="0" width="300" height="180" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '점선이 국기의 정가운데' }],
		type: 'choice',
		choices: ['깃발이 펄럭일 때 가운데로 보이게', '해가 뜨는 동쪽을 가리키려고', '독립한 날짜를 숫자로 나타내려고', '처음 만들 때 잘못 그린 것을 그대로 써서'],
		answerIndex: 0,
		explain:
			'정답은 <b>깃발이 펄럭일 때 가운데로 보이게</b>! 바람에 날리면 깃대 반대쪽 끝이 접히고 늘어져서, 정가운데 원은 깃대 쪽으로 쏠려 보여요. 그래서 처음부터 깃대 쪽으로 옮겨 그렸어요. 파란 바탕에 노란 원이 있는 팔라우 국기도 같은 이유로 원이 치우쳐 있어요.'
	},
	{
		id: 'tv-629',
		trivia: true,
		category: '국기',
		grade: '어른',
		chip: '국기',
		blocks: [{ kind: 'text', html: '평소에는 파랑이 위, 빨강이 아래지만 <b>전쟁 중에는 국기를 뒤집어</b> 빨강을 위로 다는 나라는?' }, { kind: 'figure', svg: '<svg viewBox="0 0 300 150" role="img" aria-label="위 파랑 아래 빨강, 깃대 쪽 흰 삼각형에 해와 별 셋"><rect width="300" height="75" fill="#0038A8"/><rect y="75" width="300" height="75" fill="#CE1126"/><polygon points="0,0 129.9,75 0,150" fill="#fff"/><line x1="55.0" y1="75.0" x2="67.0" y2="75.0" stroke="#FCD116" stroke-width="4"/><line x1="51.5" y1="83.5" x2="60.0" y2="92.0" stroke="#FCD116" stroke-width="4"/><line x1="43.0" y1="87.0" x2="43.0" y2="99.0" stroke="#FCD116" stroke-width="4"/><line x1="34.5" y1="83.5" x2="26.0" y2="92.0" stroke="#FCD116" stroke-width="4"/><line x1="31.0" y1="75.0" x2="19.0" y2="75.0" stroke="#FCD116" stroke-width="4"/><line x1="34.5" y1="66.5" x2="26.0" y2="58.0" stroke="#FCD116" stroke-width="4"/><line x1="43.0" y1="63.0" x2="43.0" y2="51.0" stroke="#FCD116" stroke-width="4"/><line x1="51.5" y1="66.5" x2="60.0" y2="58.0" stroke="#FCD116" stroke-width="4"/><circle cx="43" cy="75" r="12" fill="#FCD116"/><polygon points="13.0,8.0 14.9,13.4 20.6,13.5 16.0,17.0 17.7,22.5 13.0,19.2 8.3,22.5 10.0,17.0 5.4,13.5 11.1,13.4" fill="#FCD116"/><polygon points="13.0,126.0 14.9,131.4 20.6,131.5 16.0,135.0 17.7,140.5 13.0,137.2 8.3,140.5 10.0,135.0 5.4,131.5 11.1,131.4" fill="#FCD116"/><polygon points="108.0,67.0 109.9,72.4 115.6,72.5 111.0,76.0 112.7,81.5 108.0,78.2 103.3,81.5 105.0,76.0 100.4,72.5 106.1,72.4" fill="#FCD116"/><rect x="0" y="0" width="300" height="150" fill="none" stroke="#00000040" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>', caption: '평소에 다는 모습 (간단히 그림)' }],
		type: 'choice',
		choices: ['인도네시아', '태국', '필리핀', '말레이시아'],
		answerIndex: 2,
		explain:
			'정답은 <b>필리핀</b>! 파랑은 평화, 빨강은 용기를 뜻해서, 전쟁이 나면 빨강을 위로 올려 달도록 법으로 정해 두었어요. 그래서 필리핀 국기를 거꾸로 다는 실수는 「전쟁을 선포했다」는 뜻이 되어 외교 문제가 된 일도 있어요.'
	},
	// 11/12 상식 고수 5 · 근거: 브랑겔섬 매머드 약 4,000년 전(Current Biology 2017 · Nature) · 대피라미드 기원전 2560년경 · 텔스타 1970 오각형 12 · 육각형 20(오일러 공식) · 아폴로 17호 1972.12(NASA) · 해시계 그림자와 시계 방향(그리니치 왕립천문대) · 번데기 속 조직 분해와 성충 원기(Scientific American 2012 · Blackiston PLoS ONE 2008)
	{
		id: 'tv-630',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '이집트 기자의 <b>대피라미드</b>를 짓던 무렵(약 4,500년 전), 지구 어딘가에 <b>아직 살아 있던</b> 동물은?' }],
		type: 'choice',
		choices: ['티라노사우루스', '삼엽충', '털매머드', '암모나이트'],
		answerIndex: 2,
		explain:
			'정답은 <b>털매머드</b>! 대륙의 매머드는 약 1만 년 전에 거의 사라졌지만, 북극해의 외딴 <b>브랑겔섬</b>에 남은 무리는 약 4,000년 전까지 살았어요. 대피라미드는 기원전 2560년쯤 지어졌으니, 피라미드를 쌓던 때에도 매머드가 살아 있었던 셈이에요. 티라노사우루스는 6,600만 년 전, 삼엽충과 암모나이트는 그보다도 훨씬 전에 사라졌어요.'
	},
	{
		id: 'tv-631',
		trivia: true,
		category: '스포츠',
		grade: '어른',
		tier: 5,
		chip: '스포츠',
		blocks: [{ kind: 'text', html: '흰 육각형과 <b>검은 오각형</b>을 이어 붙인 전통 축구공. 검은 오각형은 모두 몇 개일까요?' }],
		type: 'choice',
		choices: ['10개', '12개', '20개', '32개'],
		answerIndex: 1,
		explain:
			'정답은 <b>12개</b>! 1970년 멕시코 월드컵 공 「텔스타」에서 굳어진 모양으로, 오각형 12개와 육각형 20개, 모두 32조각이에요. 재미있는 점은 오각형과 육각형만으로 꼭짓점마다 세 조각이 만나는 공을 만들면, 크기와 상관없이 <b>오각형은 반드시 12개</b>가 된다는 거예요. 수학자 오일러의 공식으로 증명할 수 있어요.'
	},
	{
		id: 'tv-632',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '사람이 <b>마지막으로</b> 달 표면을 걸은 해는 언제일까요?' }],
		type: 'choice',
		choices: ['1969년', '1972년', '1989년', '2008년'],
		answerIndex: 1,
		explain:
			'정답은 <b>1972년</b>! 그해 12월 아폴로 17호의 유진 서넌이 마지막으로 달에서 걸어 나왔어요. 지금까지 달을 걸은 사람은 모두 12명인데, 전부 1969년부터 1972년까지 3년 반 사이에 다녀왔어요. 그 뒤로 50년 넘게 사람이 달에 내린 적은 없어요.'
	},
	{
		id: 'tv-633',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '시곗바늘이 <b>지금 방향(오른쪽)</b>으로 돌게 된 까닭으로 가장 널리 꼽히는 것은?' }],
		type: 'choice',
		choices: ['북반구 해시계의 그림자가 도는 방향이라서', '오른손잡이가 태엽을 감기 편해서', '나침반 바늘이 도는 방향을 따라서', '처음 만든 장인이 정한 규칙이라서'],
		answerIndex: 0,
		explain:
			'정답은 <b>북반구 해시계의 그림자</b>! 북반구에서는 해가 동쪽에서 떠서 남쪽 하늘을 지나 서쪽으로 지는 동안, 막대 그림자가 서쪽 → 북쪽 → 동쪽으로 돌아요. 위에서 내려다보면 바로 지금의 시계 방향이에요. 기계 시계를 처음 만든 유럽이 북반구라 해시계에 익숙한 방향을 그대로 따랐다는 설명이에요. 남반구의 해시계 그림자는 반대로 돌아요.'
	},
	{
		id: 'tv-634',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '애벌레가 <b>번데기</b> 속에서 나비가 되는 동안, 번데기 안은 어떤 모습일까요?' }],
		type: 'choice',
		choices: ['애벌레 몸에 날개만 새로 자란다', '겨울잠처럼 아무 변화 없이 잔다', '얇은 허물을 수십 번 벗는다', '몸의 대부분이 녹아 걸쭉해진다'],
		answerIndex: 3,
		explain:
			'번데기 속에서는 <b>몸의 대부분이 녹아 걸쭉해져요</b>! 애벌레는 번데기 안에서 소화 효소로 자기 몸을 거의 다 녹여요. 그 속에 남은 작은 세포 덩어리(성충 원기)가 녹은 영양분을 써서 날개 · 다리 · 더듬이를 새로 만들어요. 그런데도 애벌레 때 배운 냄새 기억이 나비가 된 뒤까지 남는다는 실험 결과가 있어 과학자들을 놀라게 했어요.'
	},
	// 11/13 상식 고수 5 · 근거: 달의 동주기 자전 27.3일 · 루나 3호 1959 뒷면 첫 사진(NASA) / 다이아몬드 · 흑연 모두 탄소 동소체 / 번개 약 5만°F = 태양 표면의 약 5배(미국 기상청 NWS) / orange 과일 이름 14세기 · 색 이름 1502년 첫 기록(Etymonline · OED) / 음속 공기 약 343m/s · 물 약 1,480m/s(20°C)
	{
		id: 'tv-635',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '지구에서는 달의 <b>뒷면</b>을 볼 수 없어요. 그 까닭은?' }],
		type: 'choice',
		choices: ['달이 제자리에서 돌지 않아서', '달이 한 바퀴 도는 시간과 지구를 한 바퀴 도는 시간이 같아서', '뒷면은 늘 밤이라 어두워서', '지구 그림자가 뒷면을 가려서'],
		answerIndex: 1,
		explain:
			'정답은 <b>스스로 도는 시간과 지구를 도는 시간이 같아서</b>! 달은 약 27.3일에 한 바퀴 스스로 돌고, 같은 27.3일에 지구를 한 바퀴 돌아요. 그래서 늘 같은 얼굴만 지구를 향해요. 달이 안 도는 것이 아니에요. 뒷면도 낮과 밤이 똑같이 오고, 사람이 처음 본 것은 1959년 소련 탐사선 루나 3호가 찍은 사진이었어요.'
	},
	{
		id: 'tv-636',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>다이아몬드</b>와 똑같은 원소 하나로만 이루어진 것은?' }],
		type: 'choice',
		choices: ['유리', '진주', '연필심의 흑연', '소금'],
		answerIndex: 2,
		explain:
			'정답은 <b>연필심의 흑연</b>! 다이아몬드와 흑연은 모두 <b>탄소</b>로만 되어 있어요. 다른 것은 원자가 늘어선 모양뿐이에요. 다이아몬드는 탄소가 사방으로 단단히 손을 잡아 가장 단단한 물질이 되고, 흑연은 얇은 판이 겹겹이 쌓여 있어 종이에 문지르면 판이 미끄러지며 글씨가 써져요. 유리는 규소와 산소, 진주는 탄산칼슘, 소금은 나트륨과 염소예요.'
	},
	{
		id: 'tv-637',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>번개</b> 한 줄기가 지나가는 공기의 온도는 태양 표면과 비교하면?' }],
		type: 'choice',
		choices: ['태양 표면의 10분의 1쯤', '태양 표면과 비슷하다', '태양 표면의 100배쯤', '태양 표면의 5배쯤'],
		answerIndex: 3,
		explain:
			'정답은 <b>태양 표면의 5배쯤</b>! 미국 기상청에 따르면 번개는 지나가는 공기를 순간적으로 약 2만 7천°C까지 달궈요. 태양 표면은 약 5,500°C예요. 이렇게 뜨거워진 공기가 한꺼번에 부풀어 터지는 소리가 바로 천둥이에요.'
	},
	{
		id: 'tv-638',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '영어 <b>orange</b>는 과일 이름이기도 하고 색 이름이기도 해요. 어느 쪽이 먼저였을까요?' }],
		type: 'choice',
		choices: ['과일 이름이 먼저, 색 이름은 과일에서', '색 이름이 먼저, 과일은 색에서', '둘이 같은 해에 함께', '원래 사람 이름이었다'],
		answerIndex: 0,
		explain:
			'정답은 <b>과일 이름이 먼저</b>! 오렌지 열매와 그 이름은 산스크리트어 · 페르시아어 · 아랍어를 거쳐 14세기쯤 영어에 들어왔어요. 색 이름으로 쓴 기록은 그보다 늦은 1502년에야 처음 나와요. 그 전에는 영어에 주황을 따로 부르는 말이 없어서 「노란빛 빨강」이라고 불렀어요.'
	},
	{
		id: 'tv-639',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>소리</b>는 공기 속보다 물속에서 어떻게 전해질까요?' }],
		type: 'choice',
		choices: ['물속에서 약 4배 빠르다', '물속에서 절반쯤 느리다', '빠르기는 같고 작게만 들린다', '물속에서는 전해지지 않는다'],
		answerIndex: 0,
		explain:
			'정답은 <b>「물속에서 약 4배 빠르다」</b>! 소리는 공기 속에서 1초에 약 343m를 가지만, 물속에서는 약 1,480m를 가요. 물 분자가 공기보다 훨씬 촘촘해 떨림을 이웃에게 빨리 넘겨주기 때문이에요. 고래가 수백 km 밖의 동료와 소리로 이야기할 수 있는 것도 이 덕분이에요.'
	},
	{
		id: 'tv-640',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '세계 어디서나 쓰는 말 <b>「OK」</b>는 어디서 나왔을까요?' }],
		type: 'choice',
		choices: ['그리스어 「ola kala(다 좋다)」의 머리글자', '「all correct」를 일부러 틀리게 쓴 「oll korrect」의 머리글자', '전신 부호에서 「이상 없음」을 뜻하던 약속', '미국 첫 대통령 이름의 머리글자'],
		answerIndex: 1,
		explain:
			'정답은 <b>「oll korrect」의 머리글자</b>! 1830년대 미국 보스턴 신문들 사이에 낱말을 일부러 틀리게 써서 머리글자로 줄이는 장난이 유행했어요. 「all correct(다 맞다)」를 「oll korrect」로 비틀어 쓴 O.K.가 그때 처음 신문에 실렸어요(1839년). 언어학자 앨런 워커 리드가 옛 신문을 뒤져 밝혀낸 것이에요. 다른 장난 말들은 다 사라졌는데 OK만 살아남아 세계로 퍼졌어요.'
	},
	{
		id: 'tv-641',
		trivia: true,
		category: '상식',
		grade: '어른',
		tier: 5,
		chip: '상식',
		blocks: [{ kind: 'text', html: '가게 계산대에서 <b>바코드</b>로 처음 계산된 물건은 무엇일까요?' }],
		type: 'choice',
		choices: ['우유 한 팩', '통조림 한 캔', '껌 한 통', '신문 한 부'],
		answerIndex: 2,
		explain:
			'정답은 <b>껌 한 통</b>! 1974년 6월 미국 오하이오주의 한 슈퍼마켓에서 리글리 껌 한 통이 바코드 스캐너로 처음 계산됐어요. 첫 상품으로 일부러 껌을 골랐다는 이야기도 있어요. 작고 납작해서 스캐너가 읽기 어려운 물건도 된다는 걸 보여 주려고요. 그 껌 통은 지금 미국 스미스소니언 박물관에 있어요.'
	},
	{
		id: 'tv-642',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '<b>「로봇」</b>이라는 말이 처음 쓰인 곳은 어디일까요?' }],
		type: 'choice',
		choices: ['고대 그리스 신화의 청동 거인 이야기', '1950년대 미국 자동차 공장의 기계 이름', '1920년에 쓰인 체코 작가 카렐 차페크의 희곡', '일본 만화 『철완 아톰』'],
		answerIndex: 2,
		explain:
			'정답은 <b>카렐 차페크의 희곡 『R.U.R.』</b>! 1920년에 쓰여 1921년 처음 무대에 오른 이 연극에는 사람 대신 일하도록 만든 인조인간이 나오는데, 그 이름이 「로봇」이었어요. 체코어 「robota」는 「억지로 하는 일, 강제 노동」이라는 뜻이에요. 이 이름은 차페크의 형 요제프가 지어 줬다고 해요.'
	},
	{
		id: 'tv-643',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '풍선에 넣는 가스 <b>헬륨</b>은 처음에 어디서 발견됐을까요?' }],
		type: 'choice',
		choices: ['태양 빛', '미국 텍사스의 천연가스', '깊은 바닷속 화산', '달에서 가져온 돌'],
		answerIndex: 0,
		explain:
			'정답은 <b>태양 빛</b>! 1868년 개기일식 때 과학자들이 태양 빛을 무지개처럼 펼쳐 보다가, 지구에서 알려진 어떤 원소와도 맞지 않는 노란 줄을 찾았어요. 그래서 이름도 그리스어로 태양을 뜻하는 「헬리오스」에서 따 왔어요. 지구에서 헬륨을 실제로 찾아낸 것은 그로부터 27년 뒤인 1895년이에요. 땅보다 하늘에서 먼저 찾은 원소예요.'
	},
	{
		id: 'tv-644',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '공룡이 살던 시대 <b>「쥐라기」</b>의 이름은 어디서 왔을까요?' }],
		type: 'choice',
		choices: ['그 시대 가장 큰 공룡의 이름', '라틴어로 「도마뱀」', '처음 화석을 찾은 학자의 이름', '프랑스와 스위스 사이의 쥐라 산맥'],
		answerIndex: 3,
		explain:
			'정답은 <b>쥐라 산맥</b>! 프랑스와 스위스 사이에 있는 쥐라 산맥에 이 시대에 쌓인 석회암 지층이 잘 드러나 있어서, 그 산 이름을 따 「쥐라기」라고 불렀어요. 영화 제목 「쥬라기 공원」도 같은 말이에요. 지질 시대 이름에는 이처럼 땅 이름에서 온 것이 많아요. 「캄브리아기」는 영국 웨일스의 옛 이름에서, 「데본기」는 영국 데번 지방에서 왔어요.'
	},
	{
		id: 'tv-645',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '불을 붙이는 도구 <b>라이터</b>와 긁어서 켜는 <b>성냥</b>, 먼저 나온 것은?' }],
		type: 'choice',
		choices: ['성냥이 100년쯤 먼저', '성냥이 10년쯤 먼저', '라이터가 몇 년 먼저', '둘이 같은 해에 나왔다'],
		answerIndex: 2,
		explain:
			'정답은 <b>라이터가 몇 년 먼저</b>! 1823년 독일의 화학자 되베라이너가 수소 가스를 백금에 닿게 해 불꽃을 일으키는 「되베라이너 램프」를 만들었어요. 라이터의 조상으로 불려요. 긁어서 켜는 마찰 성냥은 영국의 약사 존 워커가 1826년쯤 만들어 1827년부터 팔았어요. 지금처럼 주머니에 넣는 작은 라이터는 훨씬 뒤에 나왔지만, 「불 붙이는 장치」 자체는 라이터 쪽이 먼저예요.'
	},
	{
		id: 'tv-646',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '바닷물이 얼어서 생긴 <b>바다 얼음</b>을 떠다 녹이면, 그 물맛은 어떨까요?' }],
		type: 'choice',
		choices: ['바닷물만큼 짜다', '바닷물보다 더 짜다', '바닷물보다 훨씬 덜 짜다', '바닷물은 얼지 않아 바다 얼음은 없다'],
		answerIndex: 2,
		explain:
			'<b>바닷물보다 훨씬 덜 짜요</b>! 물이 얼 때 소금은 얼음 알갱이 사이에 끼지 못하고 밖으로 밀려나요. 밀려난 짠물은 대부분 얼음 밑으로 빠져나가서, 바다 얼음은 바닷물보다 70~90% 덜 짜요. 오래된 바다 얼음은 거의 맹물에 가까워 북극 탐험가들이 녹여 마시기도 했어요. 바닷물은 소금 때문에 0도가 아니라 영하 2도쯤에서 얼어요.'
	},
	{
		id: 'tv-647',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '<b>「알파벳」</b>이라는 말은 어디서 왔을까요?' }],
		type: 'choice',
		choices: ['그리스 문자 첫 두 글자의 이름', '로마 글자를 만든 학자의 이름', '라틴어로 「글자를 적는 판」', '아랍어로 「소리의 표」'],
		answerIndex: 0,
		explain:
			'정답은 <b>그리스 문자 첫 두 글자의 이름</b>! 그리스 문자는 α(알파), β(베타)로 시작해요. 이 두 이름을 붙여 「알파벳」이 됐어요. 우리말로 글자 차례를 「가나다」라고 부르는 것과 같은 방식이에요. 알파와 베타는 다시 더 오래된 페니키아 문자의 「알레프(소)」, 「베트(집)」에서 왔어요.'
	},
	{
		id: 'tv-648',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '지금 세계가 쓰는 <b>「1초」</b>의 길이는 무엇으로 정해져 있을까요?' }],
		type: 'choice',
		choices: ['하루를 86,400으로 나눈 길이', '세슘 원자가 내는 전자기파의 진동 횟수', '1미터 진자가 한 번 흔들리는 시간', '지구가 태양을 한 바퀴 도는 시간을 나눈 길이'],
		answerIndex: 1,
		explain:
			'정답은 <b>세슘 원자의 진동</b>! 1967년부터 1초는 「세슘-133 원자가 내는 전자기파가 9,192,631,770번 진동하는 시간」이에요. 예전에는 하루를 86,400으로 나눴지만, 지구의 자전이 조금씩 들쭉날쭉해서 정확하지 않았어요. 원자는 언제 어디서나 똑같이 진동해서, 세슘 원자시계는 수백만 년을 가도 1초가 채 틀리지 않을 만큼 정확해요.'
	},
	{
		id: 'tv-649',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '<b>「에스컬레이터」</b>라는 말에 얽힌 이야기로 맞는 것은?' }],
		type: 'choice',
		choices: ['원래 한 회사의 상표 이름이었다', '처음 만든 사람의 이름이다', '프랑스어로 「움직이는 길」이다', '처음 설치된 백화점 이름이다'],
		answerIndex: 0,
		explain:
			'정답은 <b>원래 상표 이름</b>! 「에스컬레이터」는 라틴어 「스칼라(계단)」와 「엘리베이터」를 합쳐 지은 말로, 1900년 상표로 등록되어 엘리베이터 회사 오티스의 것이 됐어요. 그런데 사람들이 움직이는 계단을 모두 그렇게 부르고, 오티스도 광고에서 흔한 말처럼 쓰는 바람에 1950년 미국 특허청이 「누구나 쓰는 말」이라며 상표 등록을 취소했어요.'
	},
	// 11/17 상식 고수 5 · 근거: 비키니 1946 루이 레아르 · 비키니 환초 핵실험(1946.7.1) / 샴푸 힌디어 chāmpo · 1814 딘 마호메드 브라이턴
	// / 1947.9.9 하버드 마크 II 일지의 나방(스미스소니언 소장) / 해발 8,849m 기압 약 3분의 1 · 끓는점 약 70도 / 해와 지구 평균 1억 4,960만 km ÷ 빛 30만 km/s ≈ 499초
	{
		id: 'tv-650',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '수영복 <b>「비키니」</b>의 이름은 어디서 왔을까요?' }],
		type: 'choice',
		choices: ['처음 입은 모델의 이름', '태평양의 작은 섬무리 이름', '이탈리아어로 「작은 천 조각」', '프랑스 해변 마을 이름'],
		answerIndex: 1,
		explain:
			'정답은 <b>태평양의 섬무리 이름</b>! 1946년 7월 1일 미국이 태평양의 비키니 환초에서 핵실험을 했어요. 나흘 뒤 프랑스의 디자이너 루이 레아르가 아주 작은 투피스 수영복을 내놓으면서, 핵폭탄만큼 세상을 놀라게 하겠다는 뜻으로 그 섬 이름을 붙였어요. 비키니 환초는 마셜 제도에 있는 산호섬들이에요.'
	},
	{
		id: 'tv-651',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '머리를 감는 <b>「샴푸」</b>라는 말은 원래 무슨 뜻이었을까요?' }],
		type: 'choice',
		choices: ['프랑스어로 「거품」', '인도 말로 「꾹꾹 누르다 · 주무르다」', '라틴어로 「깨끗한 머리」', '처음 판 회사의 이름'],
		answerIndex: 1,
		explain:
			'정답은 <b>인도 말로 「누르다 · 주무르다」</b>! 힌디어 「참포(chāmpo)」에서 왔어요. 처음에는 몸을 주물러 주는 안마를 뜻했어요. 1814년 인도 출신 딘 마호메드가 영국 브라이턴에 「샴푸 목욕탕」을 열어 큰 인기를 끌었는데, 이때도 증기 목욕과 안마를 말했어요. 「머리를 감는다」는 뜻은 1800년대 중반에야 붙었어요.'
	},
	{
		id: 'tv-652',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '1947년 미국 하버드 대학의 컴퓨터 작업 일지에는 고장 기록과 함께 <b>무엇</b>이 테이프로 붙어 있을까요?' }],
		type: 'choice',
		choices: ['끊어진 전선 한 토막', '타 버린 진공관 조각', '기계 속에서 나온 나방', '고장 난 부품의 사진'],
		answerIndex: 2,
		explain:
			'정답은 <b>나방</b>! 1947년 9월 9일, 컴퓨터 「마크 II」가 멈춰서 속을 열어 보니 부품 사이에 나방이 끼어 있었어요. 연구원들은 그 나방을 일지에 붙이고 「진짜 벌레(bug)를 찾은 첫 사례」라고 적었어요. 기계의 결함을 「버그」라고 부르는 말은 에디슨 때부터 있었지만, 이 일지 덕분에 진짜 벌레가 나온 이야기로 널리 알려졌어요. 이 일지는 지금 미국 스미스소니언 박물관에 있어요.'
	},
	{
		id: 'tv-653',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>에베레스트산 꼭대기</b>에서 물을 끓이면, 물은 몇 도쯤에서 끓을까요?' }],
		type: 'choice',
		choices: ['땅에서와 같은 100도', '약 120도', '약 70도', '약 40도'],
		answerIndex: 2,
		explain:
			'정답은 <b>약 70도</b>! 물이 끓는 온도는 물을 누르는 공기의 힘(기압)에 따라 달라져요. 높이 8,849m의 에베레스트 꼭대기는 기압이 땅의 3분의 1쯤이라, 물이 약 70도에서 부글부글 끓어요. 그래서 높은 산에서는 물이 끓어도 라면이 잘 익지 않아요. 반대로 압력솥은 안의 압력을 높여 물이 120도 가까이 되어야 끓게 만들어 음식을 빨리 익혀요.'
	},
	{
		id: 'tv-654',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '지금 내 얼굴에 닿은 <b>햇빛</b>은 태양을 떠난 지 얼마나 됐을까요?' }],
		type: 'choice',
		choices: ['방금, 거의 동시에', '약 8분 전', '약 1시간 전', '약 하루 전'],
		answerIndex: 1,
		explain:
			'정답은 <b>약 8분 전</b>! 태양과 지구 사이는 평균 1억 4,960만 km이고, 빛은 1초에 약 30만 km를 가요. 나누면 약 499초, 8분 20초쯤 걸려요. 그러니 우리가 보는 태양은 언제나 8분쯤 전의 모습이에요. 태양이 갑자기 사라져도 우리는 8분 동안 모르고 햇빛을 쬐고 있을 거예요.'
	},
	{
		id: 'tv-655',
		trivia: true,
		category: '순우리말',
		grade: '초등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「비가 <b>사흘</b> 동안 내렸다」에서 사흘은 며칠일까요?' }],
		type: 'choice',
		choices: ['2일', '3일', '4일', '10일'],
		answerIndex: 1,
		explain:
			'정답은 <b>3일</b>! 사흘은 「세 날」을 뜻하는 순우리말이에요. 하루 · 이틀 · 사흘 · 나흘 · 닷새 · 엿새 · 이레 · 여드레 · 아흐레 · 열흘로 이어져요. 「사」가 숫자 4처럼 들려 4일로 헷갈리기 쉬운데, 4일은 「나흘」이에요.'
	},
	{
		id: 'tv-656',
		trivia: true,
		category: '순우리말',
		grade: '초등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '오늘이 <b>월요일</b>이라면 「글피」는 무슨 요일일까요?' }],
		type: 'choice',
		choices: ['수요일', '목요일', '금요일', '토요일'],
		answerIndex: 1,
		explain:
			'정답은 <b>목요일</b>! 오늘(월) 다음이 내일(화), 그다음이 모레(수), 모레의 다음 날이 글피(목)예요. 표준국어대사전도 글피를 「모레의 다음 날」로 풀이해요. 「모레」에서 멈추면 수요일로 헷갈리기 쉬워요.'
	},
	{
		id: 'tv-657',
		trivia: true,
		category: '순우리말',
		grade: '초등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '<b>해가 쨍쨍한데</b> 잠깐 내리다가 그치는 비를 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['장대비', '이슬비', '여우비', '단비'],
		answerIndex: 2,
		explain:
			'정답은 <b>여우비</b>! 표준국어대사전은 여우비를 「볕이 나 있는 날 잠깐 오다가 그치는 비」로 풀이해요. 장대비는 빗줄기가 굵고 거세게 쏟아지는 비, 이슬비는 아주 가늘게 내리는 비, 단비는 꼭 필요한 때 알맞게 내리는 비예요. 비 이름은 굵기 · 내리는 모습 · 때에 따라 이렇게 갈려요.'
	},
	{
		id: 'tv-658',
		trivia: true,
		category: '순우리말',
		grade: '초등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '옛날 손 펌프로 물을 길을 때, 땅속 물을 끌어 올리려고 <b>위에서 먼저 붓는 물</b>을 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['빗물', '허드렛물', '단물', '마중물'],
		answerIndex: 3,
		explain:
			'정답은 <b>마중물</b>! 표준국어대사전 뜻풀이 그대로 「펌프질을 할 때 물을 끌어 올리기 위하여 위에서 붓는 물」이에요. 손님을 맞으러 나가는 「마중」처럼 먼저 들어가 물을 데려온다고 기억하면 쉬워요. 허드렛물은 별로 중요하지 않은 일에 쓰는 물, 단물은 염분이 없는 민물이에요.'
	},
	{
		id: 'tv-659',
		trivia: true,
		category: '순우리말',
		grade: '초등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '갓난아기가 <b>두 팔을 머리 위로 벌리고</b> 자는 잠을 무엇이라고 할까요?' }],
		type: 'choice',
		choices: ['나비잠', '새우잠', '쪽잠', '칼잠'],
		answerIndex: 0,
		explain:
			'정답은 <b>나비잠</b>! 날개를 편 나비를 떠올리면 외우기 쉬워요. 새우잠은 새우처럼 등을 구부리고 자는 잠, 쪽잠은 짧은 틈을 타서 불편하게 자는 잠, 칼잠은 좁은 데서 바로 눕지 못하고 옆으로 끼어 자는 잠이에요. 잠 이름만 모아도 자는 모습이 그려져요.'
	},
	{
		id: 'tv-660',
		trivia: true,
		category: '순우리말',
		grade: '중등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '<b>개밥바라기</b>는 무엇을 이르는 말일까요?' }],
		type: 'choice',
		choices: ['새벽 동쪽 하늘의 금성', '한밤 북쪽 하늘의 북극성', '저녁 남쪽 하늘의 달', '저녁 서쪽 하늘의 금성'],
		answerIndex: 3,
		explain:
			'정답은 <b>저녁 서쪽 하늘의 금성</b>! 표준국어대사전 뜻풀이 그대로 「저녁 무렵 서쪽 하늘에 보이는 금성」이에요. 같은 금성이라도 저녁에 서쪽에 뜰 때만 이 이름으로 불러요. 금성을 두루 이르는 말로는 「샛별」이 있어요.'
	},
	{
		id: 'tv-661',
		trivia: true,
		category: '순우리말',
		grade: '중등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「<b>마파람</b>에 게 눈 감추듯」에서 마파람은 어느 쪽에서 불어오는 바람일까요?' }],
		type: 'choice',
		choices: ['동쪽', '서쪽', '남쪽', '북쪽'],
		answerIndex: 2,
		explain:
			'정답은 <b>남쪽</b>! 표준국어대사전은 마파람을 뱃사람들의 은어로 「남풍」을 이르는 말로 풀이해요. 같은 식으로 샛바람은 동풍, 하늬바람은 서풍, 높새바람은 동북풍이에요. 바람 이름만 알아도 옛사람들이 방향을 어떻게 불렀는지 보여요.'
	},
	{
		id: 'tv-662',
		trivia: true,
		category: '순우리말',
		grade: '중등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '시장에서 <b>고등어 한 손</b>을 사면 몇 마리일까요?' }],
		type: 'choice',
		choices: ['1마리', '2마리', '10마리', '20마리'],
		answerIndex: 1,
		explain:
			'정답은 <b>2마리</b>! 「손」은 한 손에 잡을 만한 분량을 세는 단위예요. 표준국어대사전은 조기 · 고등어 · 배추 따위의 한 손을 「큰 것 하나와 작은 것 하나를 합한 것」으로 풀이해요. 한 손에 하나씩이 아니라, 한 번에 쥐는 두 마리가 한 손이에요.'
	},
	{
		id: 'tv-663',
		trivia: true,
		category: '순우리말',
		grade: '중등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「<b>터울</b>」은 누구와 누구 사이의 나이 차이를 이르는 말일까요?' }],
		type: 'choice',
		choices: ['같은 학교에 다니는 선후배', '결혼해서 함께 사는 부부', '한 회사에 다니는 동료', '한 어머니가 낳은 형제자매'],
		answerIndex: 3,
		explain:
			'정답은 <b>한 어머니가 낳은 형제자매</b>! 표준국어대사전은 터울을 「한 어머니로부터 먼저 태어난 아이와 그다음에 태어난 아이와의 나이 차이」로 풀이해요. 그래서 친구나 직장 선후배 사이의 나이 차에는 터울을 쓰지 않아요. 그럴 때는 「연배」처럼 다른 말을 써요. 연배는 어떤 범위에 속하는 나이, 또는 그런 나이의 사람이에요.'
	},
	{
		id: 'tv-664',
		trivia: true,
		category: '순우리말',
		grade: '중등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '다음 중 <b>순우리말이 아닌</b> 낱말은?' }],
		type: 'choice',
		choices: ['하마터면', '도무지', '도대체', '아무튼'],
		answerIndex: 2,
		explain:
			'정답은 <b>도대체</b>! 표준국어대사전에 원어가 都大體로 올라 있는 한자어예요. 입에 너무 붙어서 우리말처럼 들리죠. 뜻이 비슷한 「도무지」는 순우리말이라 둘을 나란히 놓으면 더 헷갈려요. 하마터면 · 아무튼도 원어 표시가 없는 순우리말이에요.'
	},
	{
		id: 'tv-665',
		trivia: true,
		category: '순우리말',
		grade: '중등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「<b>해거름</b>이 되자 아이들이 하나둘 집으로 돌아갔다」. 해거름은 하루 중 언제일까요?' }],
		type: 'choice',
		choices: ['해 뜰 무렵', '한낮 무렵', '해 질 무렵', '한밤중'],
		answerIndex: 2,
		explain:
			'정답은 <b>해 질 무렵</b>! 표준국어대사전은 해거름을 「해가 서쪽으로 넘어가는 일. 또는 그런 때」로 풀이해요. 줄여서 「해름」이라고도 해요. 「거름」이 밭에 주는 거름처럼 들려 낮이나 아침으로 짐작하기 쉬운데, 해가 지는 때예요.'
	},
	{
		id: 'tv-666',
		trivia: true,
		category: '순우리말',
		grade: '고등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '<b>범(호랑이)의 새끼</b>를 이르는 순우리말은?' }],
		type: 'choice',
		choices: ['꺼병이', '개호주', '능소니', '고도리'],
		answerIndex: 1,
		explain:
			'정답은 <b>개호주</b>! 표준국어대사전은 개호주를 「범의 새끼」로 풀이해요. 나머지도 모두 새끼 이름이에요. 꺼병이는 꿩, 능소니는 곰, 고도리는 고등어의 새끼예요. 다 자란 이름과 달라서 따로 외워야 하는 말들이에요.'
	},
	{
		id: 'tv-667',
		trivia: true,
		category: '순우리말',
		grade: '고등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '나무나 풀에 내려 <b>눈처럼 된 서리</b>를 이르는 말은?' }],
		type: 'choice',
		choices: ['서릿발', '무서리', '진눈깨비', '상고대'],
		answerIndex: 3,
		explain:
			'정답은 <b>상고대</b>! 표준국어대사전은 상고대를 「나무나 풀에 내려 눈처럼 된 서리」로 풀이해요. 무서리는 늦가을에 처음 내리는 묽은 서리, 서릿발은 땅속의 물이 얼어 기둥 모양으로 솟아오른 것, 진눈깨비는 비가 섞여 내리는 눈이에요. 겨울 산 나뭇가지가 하얗게 핀 사진이 바로 상고대예요.'
	},
	{
		id: 'tv-668',
		trivia: true,
		category: '순우리말',
		grade: '고등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '나무의 <b>맨 꼭대기 줄기</b>를 이르는 말은?' }],
		type: 'choice',
		choices: ['우듬지', '고갱이', '둥치', '삭정이'],
		answerIndex: 0,
		explain:
			'정답은 <b>우듬지</b>! 표준국어대사전은 우듬지를 「나무의 꼭대기 줄기」로 풀이해요. 고갱이는 줄기 한가운데의 연한 심, 둥치는 큰 나무의 밑동, 삭정이는 말라 죽은 가지예요. 위에서 아래까지, 겉에서 속까지 나무 한 그루가 순우리말로 다 불려요.'
	},
	{
		id: 'tv-669',
		trivia: true,
		category: '순우리말',
		grade: '고등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「그 소문이 <b>짜장</b> 사실이었다」에서 「짜장」의 뜻은?' }],
		type: 'choice',
		choices: ['겨우 간신히', '뜻밖에 우연히', '과연 정말로', '어쩌면 아마도'],
		answerIndex: 2,
		explain:
			'정답은 <b>과연 정말로</b>! 표준국어대사전에 부사 「짜장」이 「과연 정말로」라는 뜻으로 올라 있어요. 중국 음식의 짜장(炸醬)과는 소리만 같은 다른 낱말이에요. 「짜장 맛있다」라고 하면 진짜로 맛있다는 말이 돼요.'
	},
	{
		id: 'tv-670',
		trivia: true,
		category: '순우리말',
		grade: '고등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '안개비보다 조금 굵고 <b>이슬비보다 가는</b> 비를 이르는 말은?' }],
		type: 'choice',
		choices: ['는개', '먼지잼', '장대비', '가랑비'],
		answerIndex: 0,
		explain:
			'정답은 <b>는개</b>! 표준국어대사전 뜻풀이 그대로 「안개비보다는 조금 굵고 이슬비보다는 가는 비」예요. 가는 것부터 늘어놓으면 안개비 → 는개 → 이슬비 → 가랑비 순이라, 가랑비는 이슬비보다 굵어요. 비가 겨우 먼지나 날리지 않을 만큼 조금 오는 것은 먼지잼이라고 해요.'
	},
	{
		id: 'tv-671',
		trivia: true,
		category: '순우리말',
		grade: '고등',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「<b>길섶</b>에 들꽃이 피었다」에서 길섶은 어디일까요?' }],
		type: 'choice',
		choices: ['길의 가장자리', '길이 갈라지는 곳', '마을의 좁은 골목', '길의 한가운데'],
		answerIndex: 0,
		explain:
			'정답은 <b>길의 가장자리</b>! 표준국어대사전은 길섶을 「길의 가장자리」로 풀이해요. 그래서 들꽃이 피는 자리로 잘 어울려요. 시골 마을의 좁은 골목은 「고샅」이라고 해요.'
	},
	{
		id: 'tv-672',
		trivia: true,
		category: '순우리말',
		grade: '어른',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '자다가 깬 뒤에 <b>다시 든 잠</b>을 이르는 말은?' }],
		type: 'choice',
		choices: ['귀잠', '한뎃잠', '등걸잠', '그루잠'],
		answerIndex: 3,
		explain:
			'정답은 <b>그루잠</b>! 표준국어대사전은 그루잠을 「깨었다가 다시 든 잠」으로 풀이해요. 같은 뜻으로 「두벌잠」도 있어요. 귀잠은 아주 깊이 든 잠, 한뎃잠은 한데(바깥)에서 자는 잠, 등걸잠은 옷을 입은 채 아무것도 덮지 않고 아무 데나 쓰러져 자는 잠이에요.'
	},
	{
		id: 'tv-673',
		trivia: true,
		category: '순우리말',
		grade: '어른',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「밥을 <b>안다미로</b> 담았다」에서 「안다미로」의 뜻은?' }],
		type: 'choice',
		choices: ['모르는 사이에 조금씩', '그릇에 넘치도록 많이', '마음과 달리 일부러', '두 사이가 썩 가깝게'],
		answerIndex: 1,
		explain:
			'정답은 <b>그릇에 넘치도록 많이</b>! 표준국어대사전은 안다미로를 「담은 것이 그릇에 넘치도록 많이」로 풀이해요. 나머지 보기도 모두 순우리말 부사의 뜻이에요. 모르는 사이에 조금씩은 시나브로, 마음과 달리 일부러는 짐짓, 썩 가깝게는 바투예요.'
	},
	{
		id: 'tv-674',
		trivia: true,
		category: '순우리말',
		grade: '어른',
		chip: '순우리말',
		blocks: [{ kind: 'text', html: '「비가 그치지 않아 소풍을 <b>하릴없이</b> 미뤘다」에서 「하릴없이」의 뜻은?' }],
		type: 'choice',
		choices: ['달리 어떻게 할 도리가 없이', '할 일이 없어 심심하고 한가하게', '서두르지 않고 느긋하게 천천히', '일부러 그런 척 꾸며서'],
		answerIndex: 0,
		explain:
			'정답은 <b>달리 어떻게 할 도리가 없이</b>! 표준국어대사전은 하릴없이를 그렇게 풀이해요. 소리가 「할 일 없이」와 닮아서 「심심하게」로 잘못 쓰기 쉬운데, 할 일이 없다는 말은 띄어 쓴 「할 일 없이」예요. 그래서 「하릴없이 빈둥거렸다」보다 「하릴없이 기다렸다」가 사전 뜻에 맞아요.'
	},
	{
		// 출처: 국립생물자원관 · 브리태니커 「seahorse」 — 암컷이 수컷의 육아낭에 알을 넣고 수컷이 품어 새끼를 낳는다.
		id: 'tv-675',
		trivia: true,
		category: '동물',
		grade: '어른',
		chip: '동물',
		blocks: [{ kind: 'text', html: '<b>해마</b>는 누가 배 속 주머니에 새끼를 품었다가 낳을까요?' }],
		type: 'choice',
		choices: ['암컷', '수컷', '암컷과 수컷이 번갈아', '알만 낳고 둘 다 떠난다'],
		answerIndex: 1,
		explain:
			'정답은 <b>수컷</b>! 암컷이 수컷 배의 주머니(육아낭)에 알을 넣으면, 수컷이 그 안에서 알을 품어 2~4주 뒤 새끼 해마를 내보내요. 배가 불룩해진 수컷이 몸을 움찔거리며 새끼를 쏟아내는 모습이 마치 출산 같아서 「아빠가 낳는 동물」로 알려져 있어요.'
	},
	{
		// 출처: 국립국어원 표준국어대사전 「덩이줄기」(감자 · 토란 예시) · 「덩이뿌리」(고구마 · 달리아 예시).
		id: 'tv-676',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '우리가 먹는 <b>감자</b>는 식물의 어느 부분일까요?' }],
		type: 'choice',
		choices: ['뿌리', '줄기', '열매', '씨앗'],
		answerIndex: 1,
		explain:
			'정답은 <b>줄기</b>! 감자는 땅속 줄기 끝이 양분을 모아 불룩해진 「덩이줄기」예요. 감자 표면의 오목한 눈에서 싹이 트는 것도 줄기라서 그래요. 비슷해 보이는 <b>고구마</b>는 뿌리가 굵어진 「덩이뿌리」라 둘은 다른 부분이에요.'
	},
	{
		// 출처: 서울아산병원 질환백과 「간이식」 · 미국 국립보건원(NIH) — 간은 일부를 떼어 내도 다시 자라 원래 크기에 가깝게 돌아온다(생체 간이식의 근거).
		id: 'tv-677',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '일부를 떼어 내도 <b>다시 자라</b> 원래 크기에 가깝게 돌아오는 우리 몸의 장기는?' }],
		type: 'choice',
		choices: ['간', '심장', '콩팥', '이자'],
		answerIndex: 0,
		explain:
			'정답은 <b>간</b>! 간은 절반 넘게 잘라 내도 남은 세포가 다시 불어나 몇 달이면 원래 크기에 가깝게 자라요. 그래서 살아 있는 사람이 간의 일부를 떼어 가족에게 주는 생체 간이식이 가능해요. 심장 · 콩팥은 한 번 잃은 부분이 다시 자라지 않아요.'
	},
	{
		// 출처: 양리웨이(중국 첫 우주인, 2003년 선저우 5호) 「만리장성을 보지 못했다」 · NASA Earth Observatory(2005) 「궤도에서 맨눈으로는 거의 보이지 않는다」.
		id: 'tv-678',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '「우주에서 맨눈으로 보이는 유일한 건축물」이라는 말이 있는 <b>만리장성</b>. 실제로 지구 궤도를 도는 우주인의 맨눈에는 어떨까요?' }],
		type: 'choice',
		choices: ['또렷하게 잘 보인다', '밤에만 불빛으로 보인다', '알아보기 매우 어렵다', '달에서도 보인다'],
		answerIndex: 2,
		explain:
			'우주에서 맨눈으로는 <b>알아보기 매우 어려워요</b>! 만리장성은 길이는 길어도 폭이 몇 미터뿐이고 색이 주변 흙과 비슷해요. 2003년 중국의 첫 우주인 양리웨이도 궤도에서 만리장성을 보지 못했다고 말했어요. NASA도 사진기 망원 렌즈로는 찍히지만 맨눈으로는 거의 보이지 않는다고 설명해요. 오히려 넓은 고속도로나 공항이 더 잘 보여요.'
	},
	{
		// 출처: 브리태니커 「penguin」 · 국립생물자원관 — 펭귄은 남반구에만 산다. 갈라파고스펭귄(적도) · 아프리카펭귄(남아공) · 쇠푸른펭귄(호주 남부).
		id: 'tv-679',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '다음 중 <b>야생 펭귄</b>이 살지 않는 곳은?' }],
		type: 'choice',
		choices: ['남아프리카공화국 해안', '갈라파고스 제도', '북극', '호주 남부 해안'],
		answerIndex: 2,
		explain:
			'정답은 <b>북극</b>! 야생 펭귄은 모두 남반구에 살아요. 추운 남극뿐 아니라 남아공 해안에는 아프리카펭귄, 적도 바로 아래 갈라파고스에는 갈라파고스펭귄, 호주 남부에는 몸길이 30cm 남짓한 쇠푸른펭귄이 살아요. 북극에는 펭귄이 없고, 그래서 북극곰과 펭귄이 함께 있는 그림은 실제로는 볼 수 없는 장면이에요.'
	},
	{
		// 출처: 국제천문연맹(IAU) 2006년 8월 24일 프라하 총회 결의 B5 · B6 — 행성 정의를 새로 정하고 명왕성을 왜소행성으로 분류.
		id: 'tv-680',
		trivia: true,
		category: '우주',
		grade: '어른',
		chip: '우주',
		blocks: [{ kind: 'text', html: '한때 태양계 아홉 번째 행성이던 <b>명왕성</b>이 행성에서 빠져 「왜소행성」이 된 해는?' }],
		type: 'choice',
		choices: ['1986년', '1996년', '2006년', '2016년'],
		answerIndex: 2,
		explain:
			'정답은 <b>2006년</b>! 그해 국제천문연맹(IAU) 총회가 행성의 조건을 처음 정했어요. 태양을 돌 것, 스스로 둥근 모양일 것, 그리고 자기 궤도 둘레를 깨끗이 정리했을 것. 명왕성은 궤도 근처에 비슷한 얼음 천체가 많아 세 번째 조건을 채우지 못해 왜소행성이 됐어요. 그 뒤로 태양계 행성은 여덟 개예요.'
	},
	{
		// 출처: 국립해양조사원 「이어도는 섬이 아니라 수면 아래 약 4.6m에 잠긴 수중 암초」 · 제주특별자치도 — 마라도는 국토 최남단 섬(유인도).
		id: 'tv-681',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '우리나라 국토에서 <b>가장 남쪽에 있는 섬</b>은?' }],
		type: 'choice',
		choices: ['우도', '가파도', '마라도', '이어도'],
		answerIndex: 2,
		explain:
			'정답은 <b>마라도</b>! 제주 모슬포에서 남쪽으로 약 11km 떨어진 작은 섬으로, 「국토 최남단」 비석이 서 있어요. 이어도는 더 남쪽에 있지만 섬이 아니라 바닷속 약 4.6m 아래 잠긴 암초라 해양과학기지가 그 위에 세워져 있어요. 가파도는 마라도 바로 북쪽, 우도는 제주 동쪽에 있어요.'
	},
	{
		// 출처: 브리태니커 「oboe」 — 음이 안정적이고 잘 들려 관현악단이 오보에의 A(라)음에 맞춰 조율한다.
		id: 'tv-682',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [{ kind: 'text', html: '관현악단이 공연 직전 무대에서 음을 맞출 때, 보통 <b>어느 악기의 「라」음</b>에 모두 맞출까요?' }],
		type: 'choice',
		choices: ['피아노', '오보에', '첫째 바이올린', '트럼펫'],
		answerIndex: 1,
		explain:
			'정답은 <b>오보에</b>! 공연 시작 전 오보에가 「라」음을 길게 불면 다른 악기들이 차례로 따라 맞춰요. 오보에는 소리가 또렷해 큰 무대에서도 잘 들리고 음높이가 잘 흔들리지 않거든요. 단 피아노 협주곡처럼 피아노가 함께 무대에 오르면 음을 바꾸기 어려운 피아노에 맞추기도 해요.'
	},
	{
		// 출처: 미국 50개 주 이름 전수 대조 — Z(Arizona) · X(Texas, New Mexico) · J(New Jersey)는 있고 Q는 어느 주 이름에도 없다.
		id: 'tv-683',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '미국 50개 주의 영어 이름을 모두 적었을 때, <b>한 번도 나오지 않는 알파벳</b>은?' }],
		type: 'choice',
		choices: ['J', 'Q', 'X', 'Z'],
		answerIndex: 1,
		explain:
			'정답은 <b>Q</b>! 드문 글자들도 찾아보면 다 있어요. J는 뉴저지(New Jersey), X는 텍사스(Texas)와 뉴멕시코(New Mexico), Z는 애리조나(Arizona)에 들어 있어요. Q만은 50개 주 어디에도 없어 알파벳 26자 가운데 유일하게 빠지는 글자예요.'
	},
	{
		// 출처: 미국 지질조사국(USGS) 「Water Density」 — 순수한 물은 약 4℃(3.98℃)에서 밀도가 가장 크다.
		id: 'tv-684',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '같은 양의 맑은 물이 <b>가장 무거워지는(밀도가 가장 큰)</b> 온도는?' }],
		type: 'choice',
		choices: ['0℃', '약 4℃', '약 −4℃', '약 20℃'],
		answerIndex: 1,
		explain:
			'정답은 <b>약 4℃</b>! 대부분의 물질은 차가울수록 빽빽해지지만, 물은 4℃ 아래로 내려가면 오히려 조금씩 부풀어요. 그래서 겨울 호수는 4℃의 무거운 물이 바닥에 깔리고 더 차가운 물이 위로 올라와 표면부터 얼어요. 얼음 아래 바닥 물이 4℃ 안팎으로 남아 물고기가 겨울을 날 수 있어요.'
	},
	{
		// 출처: 영국 왕립화학회(RSC) 주기율표 「Tungsten」 — 녹는점 3422℃로 금속 가운데 가장 높아 백열전구 필라멘트에 쓰였다.
		id: 'tv-685',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '백열전구 속에서 하얗게 달아오르는 가느다란 <b>필라멘트</b>는 주로 어떤 금속으로 만들까요?' }],
		type: 'choice',
		choices: ['구리', '텅스텐', '알루미늄', '니켈'],
		answerIndex: 1,
		explain:
			'정답은 <b>텅스텐</b>! 필라멘트는 2000℃가 넘게 달아올라야 빛을 내요. 텅스텐은 녹는점이 약 3422℃로 금속 가운데 가장 높아서 그 열을 버텨요. 구리는 약 1085℃, 알루미늄은 약 660℃에서 녹아 버려 필라멘트로는 못 써요.'
	},
	{
		// 출처: 영국 왕립화학회(RSC) 주기율표 「Gallium」 — 녹는점 29.76℃, 손바닥 위에서 녹는다.
		id: 'tv-686',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '은빛 금속 덩어리를 <b>손바닥에 올려 두기만 해도 녹아내리는</b> 금속은?' }],
		type: 'choice',
		choices: ['갈륨', '주석', '납', '마그네슘'],
		answerIndex: 0,
		explain:
			'정답은 <b>갈륨</b>! 갈륨은 약 29.8℃에서 녹아요. 사람 손은 30℃가 넘으니 쥐고 있으면 은색 물방울처럼 녹아내려요. 주석은 약 232℃, 납은 약 327℃, 마그네슘은 약 650℃가 되어야 녹아요.'
	},
	{
		// 출처: 미국보석학회(GIA) 「Sapphire」 · 브리태니커 「corundum」 — 루비와 사파이어는 모두 강옥(산화알루미늄)이고 색만 다르다.
		id: 'tv-687',
		trivia: true,
		category: '과학',
		grade: '어른',
		chip: '과학',
		blocks: [{ kind: 'text', html: '빨간 <b>루비</b>와 같은 광물(강옥)이고, 빨간색이 아니면 이 이름으로 불리는 보석은?' }],
		type: 'choice',
		choices: ['에메랄드', '사파이어', '자수정', '토파즈'],
		answerIndex: 1,
		explain:
			'정답은 <b>사파이어</b>! 루비와 사파이어는 둘 다 강옥이라는 같은 광물이에요. 크롬이 섞여 빨갛게 되면 루비, 그 밖의 색이면 사파이어라고 불러요. 흔히 아는 파란 사파이어 말고 노란 · 분홍 사파이어도 있어요. 에메랄드는 녹주석, 자수정은 석영으로 전혀 다른 광물이에요.'
	},
	{
		// 출처: 스타인웨이 앤드 선스(Steinway & Sons) 피아노 사양 — 표준 피아노는 흰 건반 52개 · 검은 건반 36개, 모두 88개.
		id: 'tv-688',
		trivia: true,
		category: '음악',
		grade: '어른',
		chip: '음악',
		blocks: [{ kind: 'text', html: '요즘 흔히 쓰는 표준 피아노의 건반은 흰 건반과 검은 건반을 합쳐 <b>모두 몇 개</b>일까요?' }],
		type: 'choice',
		choices: ['76개', '84개', '88개', '96개'],
		answerIndex: 2,
		explain:
			'정답은 <b>88개</b>! 흰 건반 52개와 검은 건반 36개예요. 가장 낮은 라부터 가장 높은 도까지 일곱 옥타브 남짓을 덮어요. 1880년대 후반에 88건반이 자리 잡은 뒤로 지금까지 표준이에요.'
	},
	{
		// 출처: 미국 해양대기청(NOAA) 「Null Island」 · 브리태니커 「Gulf of Guinea」 — 위도 0° · 경도 0°는 아프리카 서쪽 기니만 바다 위.
		id: 'tv-689',
		trivia: true,
		category: '지리',
		grade: '어른',
		chip: '지리',
		blocks: [{ kind: 'text', html: '적도(위도 0°)와 본초 자오선(경도 0°)이 만나는 <b>위도 0° · 경도 0°</b> 지점은 어디에 있을까요?' }],
		type: 'choice',
		choices: ['영국 런던', '아프리카 서쪽 바다', '남아메리카 브라질', '태평양 한가운데'],
		answerIndex: 1,
		explain:
			'정답은 <b>아프리카 서쪽 바다(기니만)</b>! 본초 자오선은 영국 그리니치를 지나 남쪽으로 내려가고, 적도와는 가나 남쪽 바다 위에서 만나요. 그 자리엔 땅이 없어 바다 위 부표 하나만 떠 있어요. 런던은 경도 0°지만 위도가 약 51°예요.'
	},
	{
		// 출처: NASA 「Aurora」 · NOAA 우주기상예보센터(SWPC) 「Aurora」 — 가장 흔한 초록빛은 고도 약 100~300km 산소 원자가 내는 557.7nm 빛.
		id: 'tv-690',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '오로라에서 가장 흔하게 보이는 <b>초록빛</b>은 어떤 기체가 내는 빛일까요?' }],
		type: 'choice',
		choices: ['산소', '질소', '수소', '헬륨'],
		answerIndex: 0,
		explain:
			'정답은 <b>산소</b>! 태양에서 날아온 알갱이가 하늘 높이(약 100~300km)의 산소 원자와 부딪치면 초록빛을 내요. 더 높은 곳의 산소는 붉은빛을, 질소는 파란빛이나 보랏빛을 내요. 공기에는 질소가 더 많지만 오로라의 대표 색은 산소의 초록이에요.'
	},
	{
		// 출처: 브리태니커 「Caesar salad」 — 1924년 멕시코 티후아나에서 식당을 하던 이탈리아 출신 요리사 카이사르(시저) 카르디니가 만들었다.
		id: 'tv-691',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '<b>시저 샐러드</b>의 「시저」는 어디에서 온 이름일까요?' }],
		type: 'choice',
		choices: ['로마의 장군', '멕시코의 식당 주인', '영국의 왕', '뉴욕의 호텔'],
		answerIndex: 1,
		explain:
			'정답은 <b>멕시코의 식당 주인</b>! 1924년 멕시코 티후아나에서 식당을 하던 요리사 카이사르(시저) 카르디니가 처음 만들었다고 알려져 있어요. 이름이 같아 로마의 율리우스 카이사르를 떠올리기 쉽지만, 샐러드와는 관계가 없어요.'
	},
	{
		// 출처: 브리태니커 「wasabi」 — 진짜 고추냉이는 비싸고 기르기 어려워, 시판 제품 대부분은 서양고추냉이(호스래디시)에 색을 낸 것.
		id: 'tv-692',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '마트에서 파는 <b>튜브 와사비</b> 대부분은 무엇을 주재료로 만들까요?' }],
		type: 'choice',
		choices: ['서양고추냉이', '고추', '생강', '마늘'],
		answerIndex: 0,
		explain:
			'정답은 <b>서양고추냉이</b>! 진짜 와사비(고추냉이)는 맑은 물가에서 오래 길러야 해서 비싸요. 그래서 시판 제품은 대부분 매운맛이 비슷한 서양고추냉이(호스래디시)에 초록색을 입혀 만들어요. 성분표에서 「서양고추냉이」나 「호스래디시」를 찾아보세요.'
	},
	{
		// 출처: 브리태니커 「fulgurite」 — 번개가 모래나 흙에 떨어지며 녹였다가 굳힌 유리질 관. 우리말로 섬전암(閃電巖).
		id: 'tv-693',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '번개가 모래밭에 떨어지면 모래가 녹았다 굳어 <b>속이 빈 유리 관</b>이 생기기도 해요. 이것을 무엇이라고 부를까요?' }],
		type: 'choice',
		choices: ['섬전암', '흑요석', '호박', '운석'],
		answerIndex: 0,
		explain:
			'정답은 <b>섬전암</b>! 영어로는 풀거라이트(fulgurite), 「번개 돌」이라는 뜻이에요. 번개의 열이 순간적으로 모래를 녹여 번개가 지나간 길 모양 그대로 굳어요. 흑요석은 화산의 용암이, 호박은 나뭇진이 굳은 것이고, 운석은 우주에서 떨어진 돌이에요.'
	},
	{
		// 출처: 브리태니커 「László Bíró」 — 헝가리 출신 신문 기자 라슬로 비로가 1938년 영국에서 볼펜 특허를 냈다.
		id: 'tv-694',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1938년 <b>볼펜</b> 특허를 낸 라슬로 비로는 어느 나라 사람이었을까요?' }],
		type: 'choice',
		choices: ['헝가리', '독일', '미국', '프랑스'],
		answerIndex: 0,
		explain:
			'정답은 <b>헝가리</b>! 신문 기자였던 라슬로 비로는 신문 잉크가 빨리 마르는 것을 보고, 펜 끝에 작은 공을 넣어 끈적한 잉크를 굴려 쓰는 볼펜을 만들었어요. 그래서 지금도 영국 등에서는 볼펜을 「바이로(biro)」라고 불러요.'
	},
	{
		// 출처: NOAA 「How deep is the ocean?」 — 마리아나 해구 챌린저 해연 약 10,935m.
		id: 'tv-695',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '지구 바다에서 가장 깊은 곳(약 1만 900m)이 있는 <b>해구</b>는?' }],
		type: 'choice',
		choices: ['마리아나 해구', '통가 해구', '자바 해구', '푸에르토리코 해구'],
		answerIndex: 0,
		explain:
			'정답은 <b>마리아나 해구</b>! 태평양 서쪽 괌 근처에 있고, 가장 깊은 곳 「챌린저 해연」은 약 1만 900m예요. 에베레스트산(약 8,849m)을 거꾸로 넣어도 2km 넘게 물에 잠겨요.'
	},
	{
		// 출처: 브리태니커 「Penny Black」 — 1840년 영국에서 나온 세계 최초의 접착식 우표.
		id: 'tv-696',
		trivia: true,
		category: '세계사',
		grade: '어른',
		tier: 5,
		chip: '세계사',
		blocks: [{ kind: 'text', html: '1840년 세계 최초의 <b>접착식 우표</b>를 낸 나라는?' }],
		type: 'choice',
		choices: ['영국', '프랑스', '미국', '독일'],
		answerIndex: 0,
		explain:
			'정답은 <b>영국</b>! 이름은 「페니 블랙」, 검은 바탕에 빅토리아 여왕 옆얼굴이 그려진 1페니짜리 우표예요. 처음 우표를 만든 나라라서 지금도 영국 우표에는 나라 이름이 없고, 그 대신 국왕의 옆얼굴을 작게 넣어요.'
	},
	{
		// 출처: 브리태니커 「kiwi (fruit)」 — 원산지는 중국 양쯔강 유역, 1900년대 초 뉴질랜드로 건너가 개량, 1959년 수출하며 키위프루트로 이름 붙임.
		id: 'tv-697',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '과일 <b>키위</b>가 처음 자라던 고향은 어느 나라일까요?' }],
		type: 'choice',
		choices: ['중국', '뉴질랜드', '호주', '브라질'],
		answerIndex: 0,
		explain:
			'정답은 <b>중국</b>! 양쯔강 유역에서 자라던 덩굴 열매로, 영어로는 원래 「차이니즈 구스베리(중국 구스베리)」라고 불렸어요. 1900년대 초 뉴질랜드로 건너가 크게 키운 뒤, 1950년대 끝 무렵 수출하면서 뉴질랜드의 새 키위를 닮았다고 「키위」라는 이름을 붙였어요.'
	},
	{
		// 출처: 브리태니커 「goose bumps」 — 털뿌리의 털세움근(arrector pili)이 오그라들어 털이 서고 살갗이 솟는다. 털 많은 조상이 털을 부풀리던 반응의 흔적.
		id: 'tv-698',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '춥거나 무서울 때 살갗에 <b>소름</b>(닭살)이 돋는 것은 무엇 때문일까요?' }],
		type: 'choice',
		choices: ['털뿌리의 작은 근육이 털을 세워서', '땀구멍이 꽉 닫혀서', '피가 살갗으로 몰려서', '살갗이 추위에 얼어서'],
		answerIndex: 0,
		explain:
			'정답은 <b>털을 세우는 작은 근육</b>! 털뿌리마다 「털세움근」이라는 아주 작은 근육이 붙어 있어, 춥거나 놀라면 오그라들며 털을 세우고 그 자리가 오돌토돌 솟아요. 털 많은 동물은 털을 세워 공기층을 두껍게 하거나 몸을 커 보이게 해요. 사람에게는 그 흔적만 남았어요.'
	},
	{
		// 출처: NOAA · 사이언티픽 아메리칸 — 번개의 전기가 산소 분자를 쪼개 오존이 생기고 톡 쏘는 냄새가 난다.
		id: 'tv-699',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '번개가 친 뒤 공기에서 나는 <b>톡 쏘는(소독약 같은)</b> 냄새는 어떤 기체 때문일까요?' }],
		type: 'choice',
		choices: ['오존', '질소', '이산화탄소', '수소'],
		answerIndex: 0,
		explain:
			'정답은 <b>오존</b>! 번개의 센 전기가 공기 속 산소 분자를 쪼개면, 떨어진 산소 원자가 다른 산소와 붙어 오존이 돼요. 오존(ozone)이라는 이름도 그리스어 「냄새를 맡다」에서 왔어요.'
	},
	{
		// 출처: 브리태니커 · 미국화학회(ACS) — 양파를 자르면 효소 반응으로 황이 든 휘발성 기체(syn-propanethial-S-oxide)가 생겨 눈의 신경을 자극하고 눈물이 난다.
		id: 'tv-700',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '양파를 썰면 <b>눈물</b>이 나는 까닭은 무엇일까요?' }],
		type: 'choice',
		choices: ['양파즙이 눈으로 튀어서', '황이 든 기체가 눈을 자극해서', '매운 향이 코를 막아서', '칼날의 쇠 냄새 때문에'],
		answerIndex: 1,
		explain:
			'정답은 <b>황이 든 기체</b>! 양파 세포가 칼에 터지면 그 안의 효소가 황 성분과 만나 공기 중으로 날아가는 기체를 만들어요. 이 기체가 눈의 신경을 건드리면 눈이 씻어 내려고 눈물을 흘려요. 양파를 차게 해 두고 썰면 기체가 덜 날아요.'
	},
	{
		// 출처: 뉴멕시코주립대 칠리페퍼 연구소(Chile Pepper Institute) — 캡사이신은 씨를 붙잡고 있는 하얀 심(태좌)의 분비샘에서 만들어져 가장 많이 모여 있다. 씨앗 자체에는 거의 없다.
		id: 'tv-701',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '고추에서 매운맛 성분(캡사이신)이 <b>가장 많은</b> 곳은 어디일까요?' }],
		type: 'choice',
		choices: ['씨앗', '빨간 껍질 끝', '꼭지', '씨가 붙은 하얀 심'],
		answerIndex: 3,
		explain:
			'정답은 <b>씨가 붙은 하얀 심</b>! 캡사이신은 씨를 붙잡고 있는 하얀 심(태좌)에서 만들어져요. 씨앗이 매운 것은 그 심에 붙어 있다가 묻은 것이고, 씨앗 자체에는 거의 없어요. 덜 맵게 먹으려면 씨보다 하얀 심을 긁어내는 게 효과가 커요.'
	},
	{
		// 출처: 미국 농무부 · 식품과학 교재 — 생 파인애플의 단백질 분해 효소 브로멜라인이 젤라틴(단백질)을 끊어 젤리가 굳지 않는다. 통조림은 가열로 효소가 망가져 괜찮다.
		id: 'tv-702',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '젤라틴 젤리에 <b>생</b> 파인애플을 넣으면 젤리가 잘 굳지 않아요. 왜 그럴까요?' }],
		type: 'choice',
		choices: ['산이 너무 세서', '단백질을 끊는 효소가 있어서', '당이 너무 많아서', '물이 너무 많아서'],
		answerIndex: 1,
		explain:
			'정답은 <b>단백질을 끊는 효소</b>! 젤라틴은 단백질인데, 생 파인애플에 든 브로멜라인이라는 효소가 이 단백질을 잘게 끊어 그물처럼 엉기지 못하게 해요. 통조림이나 익힌 파인애플은 열에 효소가 망가져서 넣어도 잘 굳어요. 키위 · 파파야도 같은 효소를 가졌어요.'
	},
	{
		// 출처: 국제연합(UN) 회원국 목록 — 193개국 중 아프리카 54개국, 아시아 약 47개국, 유럽 약 44개국, 남아메리카 12개국.
		id: 'tv-703',
		trivia: true,
		category: '지리',
		grade: '어른',
		tier: 5,
		chip: '지리',
		blocks: [{ kind: 'text', html: '<b>유엔 회원국 기준</b>으로 나라 수가 가장 많은 대륙은 어디일까요?' }],
		type: 'choice',
		choices: ['아시아', '아프리카', '유럽', '남아메리카'],
		answerIndex: 1,
		explain:
			'정답은 <b>아프리카</b>! 유엔 회원국 193개 가운데 54개가 아프리카 나라예요. 아시아는 마흔 개 남짓, 유럽은 마흔 개 조금 넘고, 남아메리카는 12개예요. 땅 넓이는 아시아가 가장 크지만 나라 수는 아프리카가 가장 많아요.'
	},
	{
		// 출처: 브리태니커 「coffee」 — 커피나무의 빨간 열매(커피 체리) 속에 든 씨앗 두 개를 꺼내 말리고 볶은 것이 커피콩이다. 콩과 식물이 아니다.
		id: 'tv-704',
		trivia: true,
		category: '음식',
		grade: '어른',
		tier: 5,
		chip: '음식',
		blocks: [{ kind: 'text', html: '커피를 만드는 <b>커피콩</b>은 원래 식물의 어느 부분일까요?' }],
		type: 'choice',
		choices: ['빨간 열매 속 씨앗', '콩 꼬투리', '뿌리', '꽃봉오리'],
		answerIndex: 0,
		explain:
			'정답은 <b>빨간 열매 속 씨앗</b>! 커피나무에는 앵두처럼 빨간 열매(커피 체리)가 열리고, 그 속에 마주 붙은 씨앗 두 개가 들어 있어요. 이 씨앗을 꺼내 말리고 볶은 것이 커피콩이에요. 이름만 「콩」이지 콩과 식물은 아니에요.'
	},
	{
		// 출처: 브리태니커 「honeybee」 — 일벌의 침에는 미늘(갈고리)이 있어 포유류 피부에 박히면 빠지지 않고, 침과 독주머니가 몸에서 떨어져 나가 벌이 죽는다. 말벌은 미늘이 거의 없어 여러 번 쏜다.
		id: 'tv-705',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '사람을 쏜 <b>꿀벌</b>은 곧 죽어요. 왜 그럴까요?' }],
		type: 'choice',
		choices: ['독을 다 써 버려서', '침에 갈고리가 있어 빠지지 않아서', '사람 피가 독이 돼서', '너무 힘을 많이 써서'],
		answerIndex: 1,
		explain:
			'정답은 <b>침에 갈고리가 있어 빠지지 않아서</b>! 사람을 쏜 꿀벌 일벌은 침이 피부에 걸려 빠지지 않고, 침이 몸에서 떨어져 나가면서 죽어요. 말벌은 침에 갈고리가 거의 없어 쏜 뒤 침을 도로 뺄 수 있으니 여러 번 쏠 수 있어요.'
	},
	{
		// 출처: 연필 경도 표기(유럽식 H/B 체계) — H는 Hard(단단함), B는 Black(진함). HB는 그 중간, 2B · 4B로 갈수록 무르고 진하다.
		id: 'tv-706',
		trivia: true,
		category: '상식',
		grade: '어른',
		tier: 5,
		chip: '상식',
		blocks: [{ kind: 'text', html: '연필에 적힌 <b>HB</b>, <b>2B</b>의 <b>B</b>는 무엇을 뜻할까요?' }],
		type: 'choice',
		choices: ['굵기(Bold)', '진하기(Black)', '만든 회사(Brand)', '심 길이(Bar)'],
		answerIndex: 1,
		explain:
			'정답은 <b>진하기(Black)</b>! 연필의 H는 Hard(단단함), B는 Black(진함)이에요. HB는 그 중간이고, 2B · 4B처럼 B 앞 숫자가 클수록 심이 무르고 진하게 써져요. 반대로 2H · 4H는 단단하고 흐리게 써져요.'
	},
	{
		// 출처: https://www.faa.gov/lessons_learned/transport_airplane/accidents/G-ALYV — 코멧 사고 조사에서 창 · 문 같은 구멍 모서리의 응력 집중과 금속 피로가 드러났다.
		id: 'tv-707',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '여객기 <b>창문 모서리</b>가 둥근 이유는 무엇일까요?' }],
		type: 'choice',
		choices: ['바깥이 더 넓게 보이게', '모서리에 힘이 몰려 금이 가지 않게', '공기 저항을 줄이려고', '만들기가 더 쉬워서'],
		answerIndex: 1,
		explain:
			'정답은 <b>모서리에 힘이 몰려 금이 가지 않게</b>! 하늘에서는 객실 안팎 기압 차로 동체가 부풀었다 줄었다를 되풀이해요. 각진 모서리에는 힘이 몰려 금속이 지쳐 금이 가기 쉬워요. 1950년대 첫 제트 여객기 코멧의 공중 분해 사고 조사에서 창 · 문 같은 구멍 모서리의 응력 집중과 금속 피로가 드러났어요. 그래서 여객기 창은 모서리를 크게 둥글려 만들어요.'
	},
	{
		// 출처: NASA 「Why do stars twinkle?」 — 별빛이 흔들리는 대기층을 지나며 굴절이 계속 바뀌어 반짝인다. 행성은 점이 아니라 작은 원판이라 덜 반짝인다.
		id: 'tv-708',
		trivia: true,
		category: '우주',
		grade: '어른',
		tier: 5,
		chip: '우주',
		blocks: [{ kind: 'text', html: '밤하늘의 <b>별</b>이 반짝반짝 깜빡이는 까닭은 무엇일까요?' }],
		type: 'choice',
		choices: ['별이 실제로 켜졌다 꺼져서', '지구 대기가 흔들려 빛이 꺾여서', '별이 빙글빙글 돌아서', '구름이 지나가서'],
		answerIndex: 1,
		explain:
			'정답은 <b>지구 대기가 흔들려 빛이 꺾여서</b>! 별빛은 온도와 밀도가 계속 바뀌는 공기층을 지나오며 이리저리 꺾여, 밝기와 자리가 조금씩 흔들려 보여요. 우주정거장에서 보면 별은 반짝이지 않아요. 금성 · 목성 같은 행성은 별보다 가까워 작은 원판처럼 보이기 때문에 덜 반짝여요.'
	},
	{
		// 출처: 미국 질병통제예방센터(CDC) 「Mosquitoes」 — 알을 만들 단백질이 필요한 암컷만 피를 빤다. 수컷은 꽃꿀 · 식물즙만 먹는다.
		id: 'tv-709',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '사람 피를 빠는 <b>모기</b>는 어떤 모기일까요?' }],
		type: 'choice',
		choices: ['수컷만', '암컷만', '암수 모두', '어린 모기만'],
		answerIndex: 1,
		explain:
			'정답은 <b>암컷만</b>! 암컷 모기는 알을 만드는 데 필요한 단백질을 얻으려고 피를 빨아요. 수컷 모기는 피를 빨지 않고 꽃꿀이나 식물즙을 먹고 살아요. 평소에는 암컷도 단물을 먹다가 알을 낳을 때 피를 찾아요.'
	},
	{
		// 출처: Levine, Lopez, Bhatt(2004, Canadian Journal of Zoology, 캘거리대) — 개구리는 삼킬 때 눈알을 입 안쪽으로 당겨 먹이를 목구멍으로 민다. 눈을 못 쓰게 하면 삼키는 횟수가 늘었다.
		id: 'tv-710',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '<b>개구리</b>는 먹이를 삼킬 때 눈을 꾹 감아요. 왜 그럴까요?' }],
		type: 'choice',
		choices: ['눈알로 먹이를 목구멍 쪽으로 밀어 넣으려고', '먹이가 무서워서', '눈물로 먹이를 적시려고', '맛을 더 잘 느끼려고'],
		answerIndex: 0,
		explain:
			'정답은 <b>눈알로 먹이를 목구멍 쪽으로 밀어 넣으려고</b>! 개구리 눈알 아래에는 단단한 뼈가 없어서, 눈을 감으며 눈알을 입 안쪽으로 쑥 당길 수 있어요. 이 눈알이 혀를 도와 먹이를 목구멍으로 밀어요. 2004년 캐나다 캘거리대 연구에서 눈알을 쓰지 못한 개구리는 먹이를 삼키려고 훨씬 여러 번 꿀꺽거렸어요.'
	},
	{
		// 출처: 브리태니커 「cricket (insect)」 — 귀뚜라미의 청각 기관(고막)은 앞다리 종아리마디에 있다.
		id: 'tv-711',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '<b>귀뚜라미</b>의 귀는 몸 어디에 있을까요?' }],
		type: 'choice',
		choices: ['머리 양옆', '더듬이 끝', '앞다리', '꽁무니'],
		answerIndex: 2,
		explain:
			'정답은 <b>앞다리</b>! 귀뚜라미는 앞다리 무릎 바로 아래에 얇은 막으로 된 귀(고막)가 있어요. 다리를 이리저리 움직이며 짝이 우는 소리가 어느 쪽에서 오는지 찾아내요. 더듬이는 귀가 아니라 냄새와 촉감을 느끼는 곳이에요.'
	},
	{
		// 출처: 존스홉킨스대 연구(de Kok-Mercado 외, Science 2013) — 올빼미는 눈이 대롱 모양으로 머리뼈에 고정돼 눈알을 굴리지 못하고, 대신 목을 한쪽으로 약 270도까지 돌린다.
		id: 'tv-712',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '<b>올빼미</b>가 고개를 뒤까지 휙 돌려 보는 까닭은 무엇일까요?' }],
		type: 'choice',
		choices: ['목이 다른 새보다 길어서', '눈알을 굴릴 수 없어서', '귀가 목에 붙어 있어서', '몸의 열을 식히려고'],
		answerIndex: 1,
		explain:
			'정답은 <b>눈알을 굴릴 수 없어서</b>! 올빼미 눈은 동그란 공이 아니라 길쭉한 대롱 모양이고, 머리뼈에 꼭 끼어 있어 사람처럼 눈알만 굴리지 못해요. 그래서 고개를 한쪽으로 약 270도까지 돌려 둘레를 살펴요. 목뼈가 사람(7개)의 두 배쯤인 14개라 이렇게 많이 돌아가요.'
	},
	{
		// 출처: 미국 식품의약국(FDA) 「Microwave Oven Radiation」 — 마이크로파가 음식 속 물 분자를 흔들어 열이 난다. 겉에서 안쪽으로 몇 cm까지 데우고 나머지는 열이 전해져 익는다.
		id: 'tv-713',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '<b>전자레인지</b>는 어떻게 음식을 데울까요?' }],
		type: 'choice',
		choices: ['안쪽 벽의 열선이 달궈져서', '음식 속 물 분자를 흔들어서', '뜨거운 바람을 불어 넣어서', '음식 한가운데부터 불을 붙여서'],
		answerIndex: 1,
		explain:
			'정답은 <b>음식 속 물 분자를 흔들어서</b>! 전자레인지는 마이크로파라는 전파를 쏘아요. 이 전파가 음식 속 물 분자를 1초에 수십억 번 이리저리 흔들고, 분자끼리 부딪치며 열이 나요. 그래서 물기가 없는 빈 그릇은 잘 데워지지 않아요. 음식 한가운데부터 익는다는 말은 사실이 아니에요. 겉에서 몇 cm까지 데우고 그 안쪽은 열이 전해져 익어요.'
	},
	{
		// 출처: 리바이스(Levi Strauss & Co.) 공식 역사 「The Invention of the Blue Jean」 — 재단사 제이컵 데이비스가 작업복 주머니가 찢어지지 않게 모서리에 구리 리벳을 박았고, 1873년 리바이 스트라우스와 함께 특허를 받았다(미국 특허 139,121).
		id: 'tv-714',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '청바지 주머니 모서리에 박힌 작은 <b>금속 단추(리벳)</b>는 처음에 왜 달았을까요?' }],
		type: 'choice',
		choices: ['멋을 내려고', '주머니가 찢어지지 않게', '단추 대신 앞을 여미려고', '진짜 상표인지 알아보게'],
		answerIndex: 1,
		explain:
			'정답은 <b>주머니가 찢어지지 않게</b>! 1870년대 미국 광부들은 무거운 연장을 주머니에 넣다 보니 바지 주머니가 자꾸 찢어졌어요. 재단사 제이컵 데이비스가 주머니 모서리에 구리 리벳을 박아 튼튼하게 만들었고, 1873년 리바이 스트라우스와 함께 특허를 받았어요. 이것이 오늘날 청바지의 시작이에요.'
	},
	{
		// 출처: Thewissen & Fish (1997) 「Locomotor evolution in the earliest cetaceans」, Paleobiology 23(4) — 고래의 위아래 꼬리 움직임은 달리는 포유류 조상의 등뼈를 위아래로 굽히는 움직임에서 왔다.
		id: 'tv-715',
		trivia: true,
		category: '동물',
		grade: '어른',
		tier: 5,
		chip: '동물',
		blocks: [{ kind: 'text', html: '물고기는 꼬리를 좌우로 흔들지만 <b>고래</b>는 위아래로 흔들어요. 고래의 이 움직임은 어디서 물려받았을까요?' }],
		type: 'choice',
		choices: ['바다 밑 가오리의 헤엄', '땅에서 달리던 조상의 몸짓', '하늘을 날던 새의 날갯짓', '강에 살던 악어의 헤엄'],
		answerIndex: 1,
		explain:
			'정답은 <b>땅에서 달리던 조상의 몸짓</b>! 고래의 조상은 네 발로 땅을 달리던 포유류예요. 개나 말이 달릴 때 등뼈를 위아래로 굽혔다 폈다 하는 것처럼, 고래도 그 등뼈 움직임을 그대로 물려받아 꼬리를 위아래로 쳐요. 물고기는 처음부터 물에 살아 등뼈를 좌우로 휘어요. 그래서 고래가 헤엄치는 모습은 물속에서 질주하는 네발짐승과 같은 자세예요.'
	},
	{
		// 출처: 브리태니커 「zipper」 — 1923년 B.F. 굿리치가 잠금장치를 단 고무 덧신을 「Zipper」라는 상품명으로 팔았고, 이 이름이 잠금장치를 부르는 말이 됐다. 잠금장치는 기디언 선드백의 「hookless fastener」(1917 특허).
		id: 'tv-716',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '<b>「지퍼(Zipper)」</b>라는 이름은 처음에 어떤 물건에 붙은 상품 이름이었을까요?' }],
		type: 'choice',
		choices: ['군용 침낭', '고무 덧신', '여행 가방', '가죽 지갑'],
		answerIndex: 1,
		explain:
			'정답은 <b>고무 덧신</b>! 1923년 타이어 회사 B.F. 굿리치가 신발 위에 덧신는 고무 덧신에 이 잠금장치를 달아 「지퍼」라는 이름으로 팔았어요. 지퍼를 올릴 때 나는 「집(zip)」 소리에서 따온 이름이에요. 잠금장치 자체는 몇 해 전 기디언 선드백이 만든 「갈고리 없는 잠금장치」였는데, 덧신보다 그 이름이 더 유명해졌어요.'
	},
	{
		// 출처: USDA Forest Service 「Why Leaves Change Color」 — 노란 색소(카로티노이드)는 여름에도 잎에 있지만 엽록소에 가려져 있다가, 가을에 엽록소가 분해되면 드러난다. 붉은 색소(안토시아닌)는 가을에 새로 만든다.
		id: 'tv-717',
		trivia: true,
		category: '과학',
		grade: '어른',
		tier: 5,
		chip: '과학',
		blocks: [{ kind: 'text', html: '가을에 <b>은행잎</b>이 노랗게 되는 까닭은 무엇일까요?' }],
		type: 'choice',
		choices: ['가을에 노란 색소를 새로 만들어서', '원래 있던 노란 색소가 드러나서', '엽록소가 추위에 노랗게 변해서', '햇볕에 초록이 바래서'],
		answerIndex: 1,
		explain:
			'정답은 <b>원래 있던 노란 색소가 드러나서</b>! 잎에는 여름에도 노란 색소(카로티노이드)가 들어 있어요. 다만 초록 엽록소가 훨씬 많아 가려져 있을 뿐이에요. 가을에 날이 차지면 나무가 엽록소를 분해해 거둬들이고, 그제야 숨어 있던 노란색이 보여요. 단풍잎의 붉은색은 다르게 생겨요. 붉은 색소(안토시아닌)는 가을에 잎이 새로 만들어요.'
	},
	{
		// 출처: 미국 특허 743,801(1903, 메리 앤더슨) 「Window-cleaning device」 — 운전석 안의 손잡이를 돌려 고무 날을 움직였고, 날씨가 좋을 때는 떼어 둘 수 있었다.
		id: 'tv-718',
		trivia: true,
		category: '유래',
		grade: '어른',
		tier: 5,
		chip: '유래',
		blocks: [{ kind: 'text', html: '1903년 메리 앤더슨이 특허를 받은 자동차 <b>와이퍼</b>는 무엇으로 움직였을까요?' }],
		type: 'choice',
		choices: ['바퀴가 구르는 힘으로', '차 안의 손잡이를 돌려서', '엔진의 뜨거운 바람으로', '창문에 달린 태엽으로'],
		answerIndex: 1,
		explain:
			'정답은 <b>차 안의 손잡이를 돌려서</b>! 메리 앤더슨은 눈 오는 날 전차 운전사가 창문을 열고 몸을 내밀어 유리를 닦는 모습을 보고 이 장치를 떠올렸어요. 운전석 안의 손잡이를 돌리면 바깥의 고무 날이 유리를 쓸었고, 날씨가 좋을 때는 떼어 둘 수 있었어요. 모터로 저절로 움직이는 와이퍼는 그 뒤에 나왔어요.'
	},
	{
		// 출처: ISO 11540 「Caps for writing and marking instruments intended for use by children up to 14 years of age」 — 삼킬 만한 크기의 뚜껑이면 일정량 이상 공기가 통하게 하도록 정했다. BIC 공식 FAQ도 뚜껑 구멍이 안전을 위한 것이라 밝힌다.
		id: 'tv-719',
		trivia: true,
		category: '상식',
		grade: '어른',
		tier: 5,
		chip: '상식',
		blocks: [{ kind: 'text', html: '<b>볼펜 뚜껑</b> 끝에 뚫린 작은 구멍은 무엇을 위한 것일까요?' }],
		type: 'choice',
		choices: ['잉크가 마르지 않게 숨 쉬라고', '삼켰을 때 숨이 막히지 않게', '뚜껑을 가볍게 하려고', '플라스틱을 아끼려고'],
		answerIndex: 1,
		explain:
			'정답은 <b>삼켰을 때 숨이 막히지 않게</b>! 아이가 뚜껑을 삼켜 목에 걸려도 그 구멍으로 공기가 지나가게 한 거예요. 국제 표준 ISO 11540은 아이가 삼킬 만한 크기의 펜 뚜껑이면 공기가 일정량 이상 지나가도록 정했어요. 「잉크가 숨 쉰다」는 말이 그럴듯한 건, 볼펜 몸통 쪽 구멍은 정말로 안팎 기압을 맞춰 잉크가 잘 나오게 하는 용도이기 때문이에요.'
	},
	{
		id: 'tv-720',
		trivia: true,
		category: '신조어',
		grade: '초등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '친구가 「나 <b>오운완</b>!」이라고 사진을 올렸어요. 오운완은 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['오늘 운이 완벽해', '오늘 운동 완료', '오전 운전 완료', '오래 운 끝에 완성'],
		answerIndex: 1,
		explain:
			'정답은 <b>오늘 운동 완료</b>! 운동을 마치고 인증 사진을 올릴 때 붙이는 말이에요. 「운」을 운수로 읽어 「오늘 운이 완벽해」를 고르기 쉬운데, 운동을 마치고 올리는 인증 사진에 주로 붙어요. 이렇게 낱말 첫 글자만 모은 줄임말은 신조어에서 아주 흔한 모양이에요.'
	},
	{
		id: 'tv-721',
		trivia: true,
		category: '신조어',
		grade: '초등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '단톡방에 「<b>점메추</b> 해 줘」라는 말이 올라왔어요. 무엇을 해 달라는 걸까요?' }],
		type: 'choice',
		choices: ['점심 메뉴 추가', '점수 매겨 추천', '점심 메뉴 추천', '점점 메마른 추위'],
		answerIndex: 2,
		explain:
			'정답은 <b>점심 메뉴 추천</b>! 점심에 뭘 먹을지 골라 달라는 말이에요. 「추」를 추가로 읽으면 엉뚱한 답이 돼요. 저녁이면 「저메추」처럼 앞 글자만 바꿔 써요.'
	},
	{
		id: 'tv-722',
		trivia: true,
		category: '신조어',
		grade: '초등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '한겨울에도 차가운 커피만 마시는 사람을 두고 「<b>얼죽아</b>」라고 해요. 무엇의 줄임말일까요?' }],
		type: 'choice',
		choices: ['얼음 죽 아이스크림', '얼어 죽어도 아이스 아메리카노', '얼른 죽 먹고 아침', '얼음 죽 아이스티'],
		answerIndex: 1,
		explain:
			'정답은 <b>얼어 죽어도 아이스 아메리카노</b>! 아무리 추워도 따뜻한 커피 대신 아이스 아메리카노를 고르는 사람을 가리켜요. 「얼어 죽어도」라는 과장이 들어가 고집을 장난스럽게 드러내요.'
	},
	{
		id: 'tv-723',
		trivia: true,
		category: '신조어',
		grade: '초등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '줄임말을 너무 많이 쓰는 친구에게 「<b>별다줄</b>」이라고 했어요. 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['별이 다 줄었다', '별명 다 줄게', '별걸 다 줄인다', '별로 다 줄 거 없다'],
		answerIndex: 2,
		explain:
			'정답은 <b>「별걸 다 줄인다」</b>예요! 줄임말을 놀리는 말인데 그 자신도 줄임말이라 웃음이 나요. 「별」을 하늘의 별로 읽으면 「별이 다 줄었다」로 가기 쉬워요.'
	},
	{
		id: 'tv-724',
		trivia: true,
		category: '신조어',
		grade: '초등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '재밌게 떠들다가 누가 썰렁한 말을 해서 모두 조용해졌어요. 이럴 때 쓰는 말은?' }],
		type: 'choice',
		choices: ['갑분싸', '혼코노', '겉바속촉', '복세편살'],
		answerIndex: 0,
		explain:
			'정답은 <b>갑분싸</b>! 「갑자기 분위기 싸해짐」의 줄임말이에요. 혼코노는 「혼자 코인 노래방」, 겉바속촉은 「겉은 바삭 속은 촉촉」, 복세편살은 「복잡한 세상 편하게 살자」예요. 넷 다 첫 글자를 모은 줄임말이라 앞 글자 하나로 짐작하면 틀리기 쉬워요.'
	},
	{
		id: 'tv-725',
		trivia: true,
		category: '신조어',
		grade: '중등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「오늘 옷 <b>꾸안꾸</b>로 입었네」는 어떤 옷차림을 말할까요?' }],
		type: 'choice',
		choices: ['꾸준히 같은 옷을 입음', '꾸민 듯 안 꾸민 듯 자연스러움', '아무것도 안 꾸밈', '잔뜩 꾸며 화려함'],
		answerIndex: 1,
		explain:
			'정답은 <b>꾸민 듯 안 꾸민 듯</b>! 신경 쓴 티가 나지 않게 자연스럽게 멋을 낸 차림을 칭찬하는 말이에요. 「안 꾸밈」만 보고 아무것도 안 꾸민 것으로 고르기 쉬운데, 사실은 공을 들였지만 티 안 나게 한 것이 핵심이에요.'
	},
	{
		id: 'tv-726',
		trivia: true,
		category: '신조어',
		grade: '중등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「나 그 말 듣고 완전 <b>킹받네</b>」의 킹받다는 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['왕처럼 대접받다', '크게 칭찬받다', '몹시 화가 나다', '상을 받다'],
		answerIndex: 2,
		explain:
			'정답은 <b>「몹시 화가 나다」</b>예요! 「열받다」의 「열」을 영어 King으로 바꿔 화난 정도를 키운 말이에요. King을 보고 왕 대접으로 읽으면 엉뚱한 뜻을 고르게 돼요. 진짜 화보다는 장난스럽게 약 오를 때 많이 써요.'
	},
	{
		id: 'tv-727',
		trivia: true,
		category: '신조어',
		grade: '중등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「그건 <b>스불재</b>야」라는 말은 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['스스로 불러온 재앙', '스마트폰 불량 재부팅', '스트레스가 불러온 재미', '스케줄 불가 재조정'],
		answerIndex: 0,
		explain:
			'정답은 <b>스스로 불러온 재앙</b>! 남 탓할 수 없이 자기 선택 때문에 생긴 고생을 말해요. 시험 전날 밤새 게임하고 아침에 후회하는 것이 딱 스불재예요.'
	},
	{
		id: 'tv-728',
		trivia: true,
		category: '신조어',
		grade: '중등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「<b>중꺾마</b>」는 2022년 한 프로게이머 인터뷰에서 시작돼 그해 카타르 월드컵에서 널리 퍼진 말이에요. 무엇의 줄임말일까요?' }],
		type: 'choice',
		choices: ['중간에 꺾여도 마무리', '중요한 건 꺾이지 않는 마음', '중간에 꺾여 버린 마음', '중간 기록 꺾기 마라톤'],
		answerIndex: 1,
		explain:
			'정답은 <b>중요한 건 꺾이지 않는 마음</b>! 2022년 10월 롤드컵에서 경기에 진 뒤 DRX 데프트 선수가 한 인터뷰의 영상 제목에서 나왔고, 12월 월드컵 포르투갈전 뒤 선수들이 이 문구가 적힌 태극기를 들면서 널리 알려졌어요. 그해 DRX는 롤드컵에서 우승했어요.'
	},
	{
		id: 'tv-729',
		trivia: true,
		category: '신조어',
		grade: '중등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「<b>낄끼빠빠</b> 좀 해」라는 말을 들었다면, 무엇을 잘하라는 뜻일까요?' }],
		type: 'choice',
		choices: ['빨리 끼니를 챙겨라', '낄 때 끼고 빠질 때 빠져라', '끼리끼리 빠르게 모여라', '끼를 빵빵하게 부려라'],
		answerIndex: 1,
		explain:
			'정답은 <b>낄 때 끼고 빠질 때 빠져라</b>! 눈치껏 나설 자리와 물러설 자리를 가리라는 말이에요. 「끼」를 재능의 끼로 읽으면 엉뚱한 보기로 가요.'
	},
	{
		id: 'tv-730',
		trivia: true,
		category: '신조어',
		grade: '고등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「요즘 <b>갓생</b> 산다」는 어떤 생활을 말할까요?' }],
		type: 'choice',
		choices: ['갓 태어난 아기처럼 자는 생활', '갓을 쓴 선비처럼 옛날식 생활', '계획을 세워 부지런하고 알차게 사는 생활', '방금 막 시작한 새 생활'],
		answerIndex: 2,
		explain:
			'정답은 <b>계획을 세워 부지런하고 알차게 사는 생활</b>! 영어 God(신)과 인생의 「생」을 합친 말로, 일찍 일어나 운동 · 공부를 꾸준히 하는 모범적인 삶을 말해요. 「갓」을 「방금」이라는 우리말로 읽으면 「갓 태어난」 · 「막 시작한」으로 헷갈려요.'
	},
	{
		id: 'tv-731',
		trivia: true,
		category: '신조어',
		grade: '고등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「일은 <b>알잘딱깔센</b>으로 해 줘」에서 알잘딱깔센은 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['알아서 잘 딱 깔끔하고 센스 있게', '알람 잘 맞춰 딱 깨서 세수하기', '알뜰하게 잘 따져 깎아 달라는 센스', '알바 잘하는 딱 그 깔끔한 선배'],
		answerIndex: 0,
		explain:
			'정답은 <b>알아서 잘 딱 깔끔하고 센스 있게</b>! 하나하나 말하지 않아도 눈치껏 잘 해 달라는 뜻이에요. 다섯 글자짜리 줄임말이라 뒤로 갈수록 헷갈리는데, 「알아서 잘」까지만 떠올려도 답이 보여요.'
	},
	{
		id: 'tv-732',
		trivia: true,
		category: '신조어',
		grade: '고등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '방송에서 계속 목소리를 높이며 웃는 모습이 어색해 보이는 출연자를 보고 「<b>억텐</b>이다」라고 했어요. 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['1억 원짜리 텐트', '억울해서 낸 열 점', '억지로 끌어올린 텐션(흥)', '억새밭에 친 텐트'],
		answerIndex: 2,
		explain:
			'정답은 <b>억지로 끌어올린 텐션(흥)</b>! 억텐은 「억지 텐션」을 줄인 말로, 진짜 신나서가 아니라 억지로 끌어올린 흥을 말해요. 반대로 진짜 신난 상태는 「찐텐(진짜 텐션)」이라고 해요. 「억」을 돈 단위로 읽으면 1억 원짜리 보기로 가요.'
	},
	{
		id: 'tv-733',
		trivia: true,
		category: '신조어',
		grade: '고등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '인스타그램 스토리에 「<b>무물</b> 받아요」라고 올렸어요. 무엇을 받는다는 걸까요?' }],
		type: 'choice',
		choices: ['무료로 주는 물건', '무엇이든 물어보세요(질문)', '무조건 물 마시기 도전', '무지개 물감 선물'],
		answerIndex: 1,
		explain:
			'정답은 <b>무엇이든 물어보세요</b>! 사람들에게 질문을 받고 하나씩 답해 주겠다는 뜻이에요. 「물」을 물건이나 마시는 물로 읽으면 다른 보기로 가요.'
	},
	{
		id: 'tv-734',
		trivia: true,
		category: '신조어',
		grade: '고등',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '게시판 글 제목 끝에 「(<b>제곧내</b>)」가 붙어 있어요. 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['제발 곧 내려와', '제목이 곧 내용', '제출은 곧 내일', '제목은 곧 내가 정함'],
		answerIndex: 1,
		explain:
			'정답은 <b>제목이 곧 내용</b>! 제목에 할 말을 다 적었으니 본문을 따로 읽지 않아도 된다는 뜻이에요. 게시판 글 제목 끝에 붙는다는 자리가 힌트예요.'
	},
	{
		id: 'tv-735',
		trivia: true,
		category: '신조어',
		grade: '어른',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「작지만 확실한 행복」을 줄인 <b>소확행</b>은 누구의 글에서 처음 나온 표현으로 알려져 있을까요?' }],
		type: 'choice',
		choices: ['무라카미 하루키의 수필', '윤동주의 시', '어느 드라마의 대사', '커피 광고 문구'],
		answerIndex: 0,
		explain:
			'정답은 <b>무라카미 하루키의 수필</b>! 하루키가 일상의 작은 즐거움을 이야기한 수필에서 「작지만 확실한 행복」이라는 말을 썼고, 우리나라에서는 2018년 무렵 트렌드 키워드로 꼽히며 널리 퍼졌어요. 시작은 하루키의 수필이에요.'
	},
	{
		id: 'tv-736',
		trivia: true,
		category: '신조어',
		grade: '어른',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '『트렌드 코리아 2025』가 꼽은 키워드 <b>아보하</b>는 무엇의 줄임말일까요?' }],
		type: 'choice',
		choices: ['아주 보통의 하루', '아침마다 보약 한 잔', '아무것도 보지 않는 하루', '아이 보는 하루'],
		answerIndex: 0,
		explain:
			'정답은 <b>아주 보통의 하루</b>! 크게 행복하지도 불행하지도 않은 무탈하고 잔잔한 하루를 소중히 여기는 흐름을 말해요. 특별한 하루를 만들려 애쓰기보다 아무 일 없는 평범한 날을 충분히 괜찮은 하루로 받아들이자는 뜻이에요. 「아」를 아침 · 아이로 읽으면 다른 보기로 가요.'
	},
	{
		id: 'tv-737',
		trivia: true,
		category: '신조어',
		grade: '어른',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '코로나19 때 널리 쓰인 「<b>언택트</b>」를 대신해 국립국어원이 권한 우리말은 무엇일까요?' }],
		type: 'choice',
		choices: ['무접촉', '비대면', '원격', '거리두기'],
		answerIndex: 1,
		explain:
			'정답은 <b>비대면</b>! 언택트는 영어 접두사 un과 contact를 붙여 우리나라에서 만든 말이라 영어권에서는 잘 쓰지 않아요. 국립국어원은 이미 있던 우리말 「비대면」을 쓰자고 권했어요. 원격은 멀리서 다루는 것, 거리두기는 사람 사이를 띄우는 방역 수칙이라 뜻이 달라요.'
	},
	{
		id: 'tv-738',
		trivia: true,
		category: '신조어',
		grade: '어른',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '「<b>갑통알</b>」은 무엇의 줄임말일까요?' }],
		type: 'choice',
		choices: ['갑자기 통장 보니 알바해야겠다', '갑자기 통화하자고 알림', '갑옷 통째로 알뜰 구매', '갑을 통해 알게 된 사이'],
		answerIndex: 0,
		explain:
			'정답은 <b>「갑자기 통장 보니 알바해야겠다」</b>예요! 쓴 돈을 확인하고 놀랄 때 장난스럽게 하는 말이에요. 「알」을 알림으로 읽으면 두 번째 보기로 가요.'
	},
	{
		id: 'tv-739',
		trivia: true,
		category: '신조어',
		grade: '어른',
		chip: '신조어',
		blocks: [{ kind: 'text', html: '다음 중 <b>뜻이 나머지 셋과 다른</b> 말은 무엇일까요?' }],
		type: 'choice',
		choices: ['케바케', '사바사', '복불복', '그때그때 달라요'],
		answerIndex: 2,
		explain:
			'정답은 <b>복불복</b>! 케바케(케이스 바이 케이스) · 사바사(사람 바이 사람) · 그때그때 달라요는 모두 「경우나 사람에 따라 다르다」는 뜻이에요. 복불복은 운에 따라 좋고 나쁨이 갈린다는 말이라, 결과가 다르다는 점은 비슷해도 「무엇에 따라」가 운이에요.'
	},
	{
		// 출처: PBS Nature 「Reindeer Fact Sheet」 · Discover Wildlife — 순록은 암컷도 뿔이 나는 (거의) 유일한 사슴. 수컷은 번식기 뒤 11월쯤 뿔이 빠지고, 암컷은 겨울을 지나 봄 새끼를 낳을 무렵까지 단다.
		id: 'tv-740',
		trivia: true,
		category: '크리스마스',
		grade: '초등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '산타 썰매를 끄는 <b>순록</b>. 머리에 뿔이 나는 건 누구일까요?' }],
		type: 'choice',
		choices: ['수컷만', '암컷만', '수컷과 암컷 모두', '새끼 때만'],
		answerIndex: 2,
		explain:
			'정답은 <b>수컷과 암컷 모두</b>! 사슴 무리는 보통 수컷만 뿔이 나지만, 순록은 암컷도 뿔이 나는 거의 유일한 사슴이에요. 수컷은 11월쯤 뿔이 빠지고 암컷은 겨울 내내 뿔을 달고 있어서, 겨울에 뿔 달린 순록을 보면 암컷일 때가 많아요. 「수컷만」은 다른 사슴에게 맞는 말이라 헷갈리기 쉬운 함정이에요.'
	},
	{
		// 출처: 브리태니커 「Australia」 — 남반구라 12월이 여름이다.
		id: 'tv-741',
		trivia: true,
		category: '크리스마스',
		grade: '초등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '<b>호주</b>에 사는 친구들은 크리스마스를 어떤 계절에 맞을까요?' }],
		type: 'choice',
		choices: ['봄', '여름', '가을', '겨울'],
		answerIndex: 1,
		explain:
			'정답은 <b>여름</b>! 호주는 적도 아래 남반구에 있어서 우리와 계절이 반대예요. 12월이 한여름이라 바닷가에서 수영복을 입은 산타를 볼 수 있어요. 「크리스마스 = 눈 오는 겨울」은 북반구에 사는 우리 눈으로 본 모습이에요.'
	},
	{
		// 출처: 브리태니커 「Star of Bethlehem」 · 마태복음 2장 — 동방박사가 별을 따라 베들레헴에 왔다.
		id: 'tv-742',
		trivia: true,
		category: '크리스마스',
		grade: '초등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '크리스마스트리 맨 꼭대기에 다는 <b>별</b>은 무엇을 뜻할까요?' }],
		type: 'choice',
		choices: ['산타가 사는 북극성', '동방박사에게 길을 알려 준 별', '새해 첫날 뜨는 별', '눈 결정 모양'],
		answerIndex: 1,
		explain:
			'정답은 <b>동방박사에게 길을 알려 준 별</b>! 성경 이야기에서 동방박사 세 사람은 밝은 별을 따라가 아기 예수가 태어난 베들레헴에 닿았어요. 그래서 트리 꼭대기에 그 별을 달아요. 산타와 북극이 떠올라 「북극성」을 고르기 쉽지만, 별 장식은 산타보다 훨씬 오래된 이야기에서 왔어요.'
	},
	{
		// 출처: 옥스퍼드 영어사전 「merry」 — cheerful and lively.
		id: 'tv-743',
		trivia: true,
		category: '크리스마스',
		grade: '초등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '「메리 크리스마스」의 <b>메리(Merry)</b>는 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['거룩한', '즐거운', '하얀', '조용한'],
		answerIndex: 1,
		explain:
			'정답은 <b>즐거운</b>! Merry는 「즐겁고 흥겨운」이라는 뜻이라 「메리 크리스마스」는 「즐거운 크리스마스 보내」라는 인사예요. 사람 이름 「메리(Mary)」와 소리는 같지만 철자가 달라요. 「거룩한」은 캐럴 「고요한 밤 거룩한 밤」이 떠올라 고르기 쉬운 함정이에요.'
	},
	{
		// 출처: 브리태니커 「gingerbread」 · 「ginger」 — ginger = 생강.
		id: 'tv-744',
		trivia: true,
		category: '크리스마스',
		grade: '초등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '크리스마스에 굽는 사람 모양 과자 <b>진저브레드맨</b>. 「진저」는 무엇일까요?' }],
		type: 'choice',
		choices: ['계피', '생강', '꿀', '초콜릿'],
		answerIndex: 1,
		explain:
			'정답은 <b>생강</b>! 진저(ginger)는 영어로 생강이에요. 진저브레드는 생강 가루를 넣어 맵싸하고 향긋한 맛이 나요. 같이 들어가는 일이 많은 「계피」가 함정인데, 계피는 영어로 시나몬(cinnamon)이에요.'
	},
	{
		// 출처: 브리태니커 「Jingle Bells」 — 1857년 제임스 로드 피어폰트, 원제 One Horse Open Sleigh, 가사에 Christmas가 없다.
		id: 'tv-745',
		trivia: true,
		category: '크리스마스',
		grade: '중등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '캐럴 「<b>징글벨</b>」의 원래 영어 가사에 대한 설명으로 맞는 것은?' }],
		type: 'choice',
		choices: ['첫 줄이 「메리 크리스마스」로 시작한다', '크리스마스라는 말이 한 번도 나오지 않는다', '산타와 루돌프가 주인공이다', '교회 종소리를 노래한다'],
		answerIndex: 1,
		explain:
			'정답은 <b>크리스마스라는 말이 한 번도 나오지 않아요</b>! 1857년 미국의 제임스 피어폰트가 발표한 이 노래의 원래 제목은 「말 한 마리가 끄는 썰매(One Horse Open Sleigh)」였어요. 눈길에서 썰매를 달리는 즐거움을 노래한 곡인데, 겨울마다 불리다 보니 대표 캐럴이 됐어요. 「징글」은 교회 종이 아니라 썰매 말에 단 방울 소리예요.'
	},
	{
		// 출처: 브리태니커 「poinsettia」 — 붉은 부분은 포엽(bract), 꽃은 가운데 작은 노란 꽃, 원산지 멕시코.
		id: 'tv-746',
		trivia: true,
		category: '크리스마스',
		grade: '중등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '크리스마스꽃이라 불리는 <b>포인세티아</b>. 새빨갛게 보이는 부분은 사실 무엇일까요?' }],
		type: 'choice',
		choices: ['꽃잎', '잎', '열매', '줄기'],
		answerIndex: 1,
		explain:
			'정답은 <b>잎</b>! 빨간 부분은 꽃을 감싸는 잎(포엽)이 색을 바꾼 거예요. 진짜 꽃은 가운데 모인 작은 노란 알갱이들이에요. 원산지는 멕시코이고, 밤이 길어지는 겨울에 잎이 빨개져 크리스마스 무렵 가장 예뻐요. 「꽃잎」은 겉모습만 보고 고르기 쉬운 함정이에요.'
	},
	{
		// 출처: 브리태니커 「Xmas」 · 메리엄-웹스터 — X는 그리스어 Χριστός의 첫 글자 카이.
		id: 'tv-747',
		trivia: true,
		category: '크리스마스',
		grade: '중등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '크리스마스를 줄여 쓰는 <b>X-mas</b>. 여기서 X는 어디서 왔을까요?' }],
		type: 'choice',
		choices: ['「없앤다」는 뜻의 영어 표시', '그리스어 「그리스도」의 첫 글자', '로마 숫자 10', '입맞춤을 뜻하는 기호'],
		answerIndex: 1,
		explain:
			'정답은 <b>그리스어 「그리스도」의 첫 글자</b>! 그리스어로 그리스도는 Χριστός라고 쓰는데, 첫 글자 Χ(카이)가 영어 X와 똑같이 생겼어요. 그래서 X-mas는 「그리스도(X) + 미사(mas)」예요. 「크리스마스에서 그리스도를 지운 말」이라는 오해가 있지만, 이 줄임은 수백 년 넘게 써 온 오래된 표기예요.'
	},
	{
		// 출처: 브리태니커 「Silent Night」 — 1818년 12월 24일 오스트리아 오베른도르프, 요제프 모어 작사 · 프란츠 그루버 작곡, 기타 반주.
		id: 'tv-748',
		trivia: true,
		category: '크리스마스',
		grade: '중등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '캐럴 「<b>고요한 밤 거룩한 밤</b>」이 1818년 처음 불린 나라는?' }],
		type: 'choice',
		choices: ['영국', '미국', '오스트리아', '이탈리아'],
		answerIndex: 2,
		explain:
			'정답은 <b>오스트리아</b>! 1818년 크리스마스이브, 잘츠부르크 근처 오베른도르프 마을의 성당에서 처음 불렸어요. 신부 요제프 모어가 가사를 쓰고 교사 프란츠 그루버가 곡을 붙였는데, 성당 오르간이 고장 나 기타 반주로 불렀다는 이야기가 전해요. 원래 가사는 독일어예요.'
	},
	{
		// 출처: 브리태니커 「Christmas tree」 — 16세기 독일에서 시작, 19세기 앨버트공이 영국 왕실에 들였다.
		id: 'tv-749',
		trivia: true,
		category: '크리스마스',
		grade: '중등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '집 안에 <b>크리스마스트리</b>를 세우고 꾸미는 풍습이 처음 널리 퍼진 나라는?' }],
		type: 'choice',
		choices: ['독일', '프랑스', '핀란드', '미국'],
		answerIndex: 0,
		explain:
			'정답은 <b>독일</b>! 16세기 무렵 독일 사람들이 겨울에도 푸른 전나무를 집에 들여 꾸미기 시작했어요. 19세기에 독일 출신 왕족이 영국 왕실에 트리를 들이면서 유럽과 미국으로 퍼졌어요. 산타 마을이 있는 「핀란드」나 크리스마스 문화가 화려한 「미국」이 함정이에요.'
	},
	{
		// 출처: 브리태니커 「Christmas Truce」 · 영국 제국전쟁박물관(IWM) — 1914년 서부 전선의 비공식 휴전.
		id: 'tv-750',
		trivia: true,
		category: '크리스마스',
		grade: '고등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '전쟁 중 적군 병사들이 참호에서 나와 함께 캐럴을 부르고 축구를 했다는 「<b>크리스마스 휴전</b>」. 어느 전쟁 때 일일까요?' }],
		type: 'choice',
		choices: ['나폴레옹 전쟁', '미국 남북 전쟁', '제1차 세계대전', '제2차 세계대전'],
		answerIndex: 2,
		explain:
			'정답은 <b>제1차 세계대전</b>! 1914년 크리스마스 무렵 서부 전선 곳곳에서 영국군과 독일군이 스스로 총을 내려놓았어요. 서로 담배와 음식을 나누고 전사자를 함께 묻었어요. 위에서 시킨 휴전이 아니라 병사들이 스스로 만든 휴전이라 더 유명해요. 참호전 하면 떠오르는 「제2차 세계대전」이 함정이에요.'
	},
	{
		// 출처: 브리태니커 「Boxing Day」 — 일꾼에게 주는 선물 상자 · 교회 기부함(alms box)에서 왔다는 설명.
		id: 'tv-751',
		trivia: true,
		category: '크리스마스',
		grade: '고등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '영국 등에서 크리스마스 다음 날(12월 26일)을 부르는 <b>박싱 데이(Boxing Day)</b>. 이름의 「박스」는 무엇과 관련 있다고 알려져 있을까요?' }],
		type: 'choice',
		choices: ['권투 경기', '선물이나 기부를 담은 상자', '이삿짐 상자', '우편함'],
		answerIndex: 1,
		explain:
			'정답은 <b>선물이나 기부를 담은 상자</b>! 크리스마스 다음 날, 주인이 일꾼에게 선물 상자를 건네거나 교회가 모은 기부 상자를 열어 가난한 이들에게 나눠 준 풍습에서 왔다는 설명이 널리 알려져 있어요. 「복싱」과 소리가 같아 「권투」를 고르기 쉽지만 경기와는 상관없어요. 지금은 큰 할인 행사 날로 더 유명해요.'
	},
	{
		// 출처: 브리태니커 「A Christmas Carol」 — 찰스 디킨스, 1843년.
		id: 'tv-752',
		trivia: true,
		category: '크리스마스',
		grade: '고등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '구두쇠 <b>스크루지</b>가 크리스마스이브에 유령들을 만나 달라지는 소설 「크리스마스 캐럴」을 쓴 작가는?' }],
		type: 'choice',
		choices: ['찰스 디킨스', '마크 트웨인', '안데르센', '오스카 와일드'],
		answerIndex: 0,
		explain:
			'정답은 <b>찰스 디킨스</b>! 1843년 영국에서 나온 이 소설은 과거 · 현재 · 미래의 크리스마스 유령이 스크루지를 찾아오는 이야기예요. 큰 인기를 끌어 「스크루지」는 구두쇠를 뜻하는 말이 됐어요. 겨울 동화가 많은 「안데르센」이 함정인데, 「성냥팔이 소녀」가 그의 작품이에요.'
	},
	{
		// 출처: 브리태니커 「The Nutcracker」 — 차이콥스키, 1892년 12월 상트페테르부르크 마린스키 극장 초연.
		id: 'tv-753',
		trivia: true,
		category: '크리스마스',
		grade: '고등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '크리스마스이브가 배경인 발레 「<b>호두까기 인형</b>」의 음악을 만든 작곡가는?' }],
		type: 'choice',
		choices: ['베토벤', '모차르트', '차이콥스키', '비발디'],
		answerIndex: 2,
		explain:
			'정답은 <b>차이콥스키</b>! 러시아 작곡가 차이콥스키가 곡을 쓰고 1892년 상트페테르부르크에서 처음 무대에 올랐어요. 「사탕 요정의 춤」 · 「꽃의 왈츠」가 이 발레에 나와요. 그는 「백조의 호수」 · 「잠자는 숲속의 미녀」도 만들어 3대 발레 음악을 모두 썼어요.'
	},
	{
		// 출처: 브리태니커 「Christmas」 · 「Julian calendar」 — 율리우스력 12월 25일 = 그레고리력 1월 7일(13일 차이).
		id: 'tv-754',
		trivia: true,
		category: '크리스마스',
		grade: '고등',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '<b>러시아 정교회</b>에서는 크리스마스를 언제 지낼까요?' }],
		type: 'choice',
		choices: ['12월 6일', '12월 25일', '1월 1일', '1월 7일'],
		answerIndex: 3,
		explain:
			'정답은 <b>1월 7일</b>! 러시아 정교회는 옛 달력인 율리우스력의 12월 25일에 크리스마스를 지내는데, 이 날이 지금 쓰는 그레고리력으로는 1월 7일이에요. 두 달력이 13일 어긋나 있기 때문이에요. 같은 크리스마스인데 날짜가 다른 셈이에요.'
	},
	{
		// 출처: 위키문헌 대통령령 제124호 「관공서의 공휴일에 관한 건」(1949.6.4) — 「기독탄생일」(12월 25일) 포함 · 국가기록원 — 석가탄신일은 1975년 공휴일 지정.
		id: 'tv-755',
		trivia: true,
		category: '크리스마스',
		grade: '어른',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '우리나라에서 크리스마스(기독탄신일)가 <b>공휴일</b>로 정해진 때는?' }],
		type: 'choice',
		choices: ['1945년 광복 직후', '1949년 정부 수립 이듬해', '1970년대 경제 성장기', '1988년 서울 올림픽 무렵'],
		answerIndex: 1,
		explain:
			'정답은 <b>1949년</b>! 1949년 6월 대통령령 「관공서의 공휴일에 관한 건」으로 공휴일을 처음 정할 때 「기독탄생일」이라는 이름으로 들어갔어요. 석가탄신일은 그보다 한참 늦은 1975년에야 공휴일이 됐어요. 「광복 직후」나 「올림픽 무렵」은 그럴듯하지만, 정부가 규정으로 정한 것은 1949년이에요.'
	},
	{
		// 출처: 서울신문(2005 · 2015) · 서울 미디어허브 — 1928년 12월 15일 박준섭 사관이 서울 도심에서 처음 시작(장소는 명동 · 종로 등 자료마다 다름). 기원은 1891년 샌프란시스코 조지프 맥피 사관.
		id: 'tv-756',
		trivia: true,
		category: '크리스마스',
		grade: '어른',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '연말 거리의 <b>구세군 자선냄비</b>. 우리나라에 처음 등장한 때와 곳은?' }],
		type: 'choice',
		choices: ['1928년 서울', '1950년 부산', '1965년 인천', '1988년 서울'],
		answerIndex: 0,
		explain:
			'정답은 <b>1928년 서울</b>! 1928년 12월 박준섭 구세군 사관이 서울 거리(명동 등)에 냄비를 걸고 모금을 시작했어요. 자선냄비는 1891년 미국 샌프란시스코에서 큰 솥을 걸고 가난한 이들의 식사비를 모은 데서 비롯됐어요. 피란민을 돕던 「1950년 부산」이 그럴듯한 함정이에요.'
	},
	{
		// 출처: 위키백과 「Christmas seal」 · 「Einar Holbøll」 — 1904년 덴마크 우체국 직원 아이날 홀벨, 첫 씰 1904년 12월. Christmas Seal & Charity Stamp Society 「Hall, One of the First Families of Christmas Seals」 — 셔우드 홀의 첫 한국 씰 1932년(해주).
		id: 'tv-757',
		trivia: true,
		category: '크리스마스',
		grade: '어른',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '연말에 편지 봉투에 붙이던 <b>크리스마스 씰</b>. 원래 어떤 병을 이기기 위한 모금이었을까요?' }],
		type: 'choice',
		choices: ['천연두', '결핵', '소아마비', '말라리아'],
		answerIndex: 1,
		explain:
			'정답은 <b>결핵</b>! 1904년 덴마크의 우체국 직원 아이날 홀벨이 결핵에 걸린 아이들을 돕자며 씰을 처음 만들었어요. 우리나라에서는 1932년 선교 의사 셔우드 홀이 처음 발행했고, 지금도 대한결핵협회가 매년 씰을 내요. 「소아마비」는 다른 모금 운동(동전 모금)으로 유명해 헷갈리기 쉬워요.'
	},
	{
		// 출처: 브리태니커 「panettone」 — 밀라노에서 유래한 이탈리아 크리스마스 빵. 슈톨렌(독일) · 부슈 드 노엘(프랑스).
		id: 'tv-758',
		trivia: true,
		category: '크리스마스',
		grade: '어른',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '말린 과일을 넣어 높게 부풀린 크리스마스 빵 <b>파네토네</b>. 어느 나라 빵일까요?' }],
		type: 'choice',
		choices: ['독일', '프랑스', '이탈리아', '스페인'],
		answerIndex: 2,
		explain:
			'정답은 <b>이탈리아</b>! 밀라노에서 시작된 빵으로, 둥근 기둥처럼 높게 부풀어요. 독일의 크리스마스 빵은 슈거파우더를 덮은 「슈톨렌」, 프랑스는 통나무 모양 케이크 「부슈 드 노엘」이에요. 셋 다 크리스마스 빵이라 나라를 헷갈리기 쉬워요.'
	},
	{
		// 출처: 브리태니커 「Rovaniemi」 · Visit Rovaniemi — 라플란드, 산타클로스 마을에 북극권 선이 지난다.
		id: 'tv-759',
		trivia: true,
		category: '크리스마스',
		grade: '어른',
		chip: '크리스마스',
		blocks: [{ kind: 'text', html: '세계 어린이들의 편지가 모이는 <b>산타클로스 마을</b>이 있는 핀란드 도시는?' }],
		type: 'choice',
		choices: ['헬싱키', '로바니에미', '오슬로', '스톡홀름'],
		answerIndex: 1,
		explain:
			'정답은 <b>로바니에미</b>! 핀란드 북쪽 라플란드 지방의 도시로, 산타 마을 한가운데로 북극권 선이 지나가요. 해마다 수십만 통의 편지가 이곳으로 와요. 「헬싱키」는 핀란드의 수도이고, 「오슬로」 · 「스톡홀름」은 노르웨이 · 스웨덴의 수도라 함정이에요.'
	},
	{
		// 출처: 한국민족문화대백과사전 「윷놀이」 — 도 1 · 개 2 · 걸 3 · 윷 4 · 모 5칸.
		id: 'tv-760',
		trivia: true,
		category: '새해·설날',
		grade: '초등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '윷가락 네 개가 <b>모두 엎어지면</b> 「모」예요. 말을 몇 칸 옮길까요?' }],
		type: 'choice',
		choices: ['네 칸', '다섯 칸', '세 칸', '한 칸'],
		answerIndex: 1,
		explain:
			'정답은 <b>다섯 칸</b>! 도 한 칸, 개 두 칸, 걸 세 칸, 윷 네 칸, 모 다섯 칸이에요. 네 개가 모두 젖혀진 「윷」은 네 칸이라 둘을 바꿔 외우기 쉬워요. 윷이나 모가 나오면 한 번 더 던질 수 있어요.'
	},
	{
		// 출처: 한국민족문화대백과사전 「윷놀이」 — 도는 돼지, 개는 개, 걸은 양, 윷은 소, 모는 말에서 왔다고 본다(걸은 다른 풀이도 있음).
		id: 'tv-761',
		trivia: true,
		category: '새해·설날',
		grade: '초등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '윷놀이의 도 · 개 · 걸 · 윷 · 모는 가축 이름에서 왔다고 해요. <b>「도」</b>는 어떤 동물일까요?' }],
		type: 'choice',
		choices: ['닭', '토끼', '돼지', '도마뱀'],
		answerIndex: 2,
		explain:
			'정답은 <b>돼지</b>! 도는 돼지, 개는 개, 걸은 양, 윷은 소, 모는 말이라고 풀어요. 뒤로 갈수록 몸집이 크고 빠른 동물이 나와서 움직이는 칸 수도 늘어난다고 보기도 해요. 첫 글자만 보고 「도마뱀」을 고르기 쉬워요.'
	},
	{
		// 출처: 십이지: 쥐 · 소 · 호랑이 · 토끼 · 용 · 뱀 · 말 · 양 · 원숭이 · 닭 · 개 · 돼지.
		id: 'tv-762',
		trivia: true,
		category: '새해·설날',
		grade: '초등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '우리나라의 <b>열두 띠</b>에 <b>없는</b> 동물은 무엇일까요?' }],
		type: 'choice',
		choices: ['고양이', '원숭이', '닭', '뱀'],
		answerIndex: 0,
		explain:
			'정답은 <b>고양이</b>! 열두 띠는 쥐 · 소 · 호랑이 · 토끼 · 용 · 뱀 · 말 · 양 · 원숭이 · 닭 · 개 · 돼지예요. 쥐가 고양이를 속여서 열두 자리에 못 들게 했다는 옛이야기도 전해요. 뱀이나 원숭이는 우리 둘레에서 보기 어려워 빠졌을 것 같지만 들어 있어요.'
	},
	{
		// 출처: 2027년은 정미년(丁未年) — 미(未)는 양.
		id: 'tv-763',
		trivia: true,
		category: '새해·설날',
		grade: '초등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '2026년은 말띠 해예요. 그다음 <b>2027년</b>은 무슨 띠 해일까요?' }],
		type: 'choice',
		choices: ['원숭이띠', '뱀띠', '양띠', '닭띠'],
		answerIndex: 2,
		explain:
			'정답은 <b>양띠</b>! 띠는 쥐 · 소 · 호랑이 · 토끼 · 용 · 뱀 · 말 · 양 · 원숭이 · 닭 · 개 · 돼지 순서로 돌아가요. 말 바로 다음이 양이고 원숭이는 그다음인 2028년이에요. 바로 앞의 뱀띠 해는 2025년이었어요.'
	},
	{
		// 출처: 서울특별시 「보신각 타종」 — 제야의 종 33번.
		id: 'tv-764',
		trivia: true,
		category: '새해·설날',
		grade: '초등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '한 해의 마지막 밤, 서울 보신각에서 치는 <b>제야의 종</b>은 모두 몇 번 울릴까요?' }],
		type: 'choice',
		choices: ['12번', '24번', '108번', '33번'],
		answerIndex: 3,
		explain:
			'정답은 <b>33번</b>! 옛날 새벽에 성문을 열 때 치던 종의 횟수를 이어받은 거예요. 열두 달이라 「12번」을 고르기 쉽고, 「108번」은 절에서 번뇌를 씻으려고 치는 횟수로 알려져 있어요.'
	},
	{
		// 출처: 서울시 미디어허브 「섣달 그믐밤 일찍 잠들면 눈썹이 하얗게 된다?」(archives/193953) — 수세(守歲) 풍속.
		id: 'tv-765',
		trivia: true,
		category: '새해·설날',
		grade: '중등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '섣달그믐 밤에 <b>일찍 잠들면</b> 어떻게 된다는 말이 있었을까요?' }],
		type: 'choice',
		choices: ['키가 줄어든다', '눈썹이 하얘진다', '코가 빨개진다', '목소리가 바뀐다'],
		answerIndex: 1,
		explain:
			'정답은 <b>눈썹</b>! 일찍 자면 눈썹이 하얗게 센다고 했어요. 밤을 새우며 새해를 맞는 풍속을 「수세」라고 해요. 아이가 못 참고 잠들면 눈썹에 하얀 가루를 발라 놀리기도 했어요. 새해를 온 식구가 함께 맞으려는 장난 섞인 말이에요.'
	},
	{
		// 출처: 서울시 미디어허브(archives/193953) — 야광귀, 『경도잡지』.
		id: 'tv-766',
		trivia: true,
		category: '새해·설날',
		grade: '중등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '설날 밤에 몰래 온다는 귀신 <b>야광귀</b>. 무엇을 훔쳐 간다고 했을까요?' }],
		type: 'choice',
		choices: ['세뱃돈', '떡국', '이불', '신발'],
		answerIndex: 3,
		explain:
			'정답은 <b>신발</b>! 집집마다 신을 신어 보고 발에 맞는 것을 신고 간다고 했어요. 그래서 신을 감추고 벽에 체를 걸어 두었는데, 야광귀가 체의 구멍을 세다가 날이 새면 달아난다고 믿었어요. 설날이라 「세뱃돈」이 그럴듯한 함정이에요.'
	},
	{
		// 출처: 한국민족문화대백과사전 「복조리」(E0023713) — 조리는 쌀을 이는 기구.
		id: 'tv-767',
		trivia: true,
		category: '새해·설날',
		grade: '중등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '새해에 벽에 걸어 두는 <b>복조리</b>. 「조리」는 원래 무엇을 하던 도구일까요?' }],
		type: 'choice',
		choices: ['쌀을 일어 돌을 거른다', '떡을 찐다', '물을 긷는다', '콩을 간다'],
		answerIndex: 0,
		explain:
			'정답은 <b>쌀을 일어 돌을 거르는 도구</b>! 가는 대오리로 국자처럼 엮은 조리로 물에 담근 쌀을 떠내면 무거운 돌은 바닥에 남아요. 쌀알을 일듯 한 해의 복을 떠 담으라는 뜻으로 걸어 두었어요. 음식을 만드는 「조리」와는 소리만 같은 말이에요.'
	},
	{
		// 출처: 한국천문연구원 새해 첫 해돋이 시각 — 독도 07:26, 울산 간절곶 07:31 무렵.
		id: 'tv-768',
		trivia: true,
		category: '새해·설날',
		grade: '중등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '새해 첫날, 우리나라에서 <b>해가 가장 먼저 뜨는 곳</b>은 어디일까요?' }],
		type: 'choice',
		choices: ['강릉 정동진', '울산 간절곶', '포항 호미곶', '독도'],
		answerIndex: 3,
		explain:
			'정답은 <b>독도</b>! 1월 1일 독도의 해돋이는 아침 7시 26분쯤이에요. 간절곶은 7시 31분쯤으로 육지에서 가장 먼저 뜨는 곳이라, 「육지에서」라는 말이 빠지면 답이 달라져요. 정동진은 해돋이로 이름났지만 간절곶보다 늦어요.'
	},
	{
		// 출처: 중국 설 세뱃돈 봉투 훙바오(紅包) — 붉은 봉투.
		id: 'tv-769',
		trivia: true,
		category: '새해·설날',
		grade: '중등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '중국에서 설에 세뱃돈을 담아 주는 봉투는 보통 <b>무슨 색</b>일까요?' }],
		type: 'choice',
		choices: ['흰색', '파란색', '빨간색', '검은색'],
		answerIndex: 2,
		explain:
			'정답은 <b>빨간색</b>! 「붉은 꾸러미」라는 뜻으로 훙바오라고 불러요. 중국에서는 빨강을 복을 부르고 나쁜 기운을 쫓는 색으로 여겨요. 우리나라에서 흔한 「흰색」 봉투는 중국에서 장례 때 쓰는 색으로 여겨 피해요.'
	},
	{
		// 출처: 위키백과(영문) 「Vietnamese zodiac」 — 토끼 자리에 고양이.
		id: 'tv-770',
		trivia: true,
		category: '새해·설날',
		grade: '고등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '<b>베트남</b>의 열두 띠에는 고양이가 들어 있어요. 우리나라 띠의 어느 동물 자리일까요?' }],
		type: 'choice',
		choices: ['호랑이', '토끼', '쥐', '개'],
		answerIndex: 1,
		explain:
			'정답은 <b>토끼</b>! 2023년은 우리나라에서 토끼띠, 베트남에서는 고양이띠 해였어요. 이름의 소리가 비슷해서 바뀌었다는 설명이 있지만 정확한 까닭은 알려지지 않았어요. 생김새로 어림해 「호랑이」를 고르기 쉬워요.'
	},
	{
		// 출처: 한국민족문화대백과사전 「이지함」(E0046084) · 「토정비결」(E0059207) — 지은 것으로 전해지나 확실한 근거는 없음.
		id: 'tv-771',
		trivia: true,
		category: '새해·설날',
		grade: '고등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '새해 운수를 보던 책 <b>토정비결</b>. 「토정」은 무엇에서 온 이름일까요?' }],
		type: 'choice',
		choices: ['책을 펴낸 고을 이름', '임금이 내린 벼슬 이름', '조선 학자 이지함의 호', '책을 쓴 해의 이름'],
		answerIndex: 2,
		explain:
			'정답은 <b>조선 학자 이지함의 호</b>! 이지함은 마포 강가에 흙으로 지은 집에서 살아 「토정(흙 정자)」이라 불렸어요. 토정비결도 이지함이 지었다고 전해지지만, 확실한 근거가 없어 이름을 빌린 책으로 보는 학자도 있어요.'
	},
	{
		// 출처: 위키백과(영문) 「Janus」 · 내셔널 지오그래픽 — January는 로마 신 야누스에서.
		id: 'tv-772',
		trivia: true,
		category: '새해·설날',
		grade: '고등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '영어 <b>January(1월)</b>는 로마 신 야누스에서 온 이름이에요. 야누스는 어떤 모습일까요?' }],
		type: 'choice',
		choices: ['날개 달린 신발을 신었다', '얼굴이 앞뒤로 둘이다', '삼지창을 들었다', '눈이 하나뿐이다'],
		answerIndex: 1,
		explain:
			'정답은 <b>앞뒤로 얼굴이 둘인 모습</b>! 야누스는 문과 시작을 맡은 신이라 한 얼굴은 지난해를, 한 얼굴은 새해를 본다고 풀이하곤 해요. 날개 달린 신발은 메르쿠리우스, 삼지창은 바다의 신 넵투누스의 모습이에요.'
	},
	{
		// 출처: 한국민족문화대백과사전 「건양」(E0002006) — 음력 1895년 11월 17일을 양력 1896년 1월 1일로.
		id: 'tv-773',
		trivia: true,
		category: '새해·설날',
		grade: '고등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '우리나라가 나라의 공식 달력을 음력에서 <b>양력</b>으로 바꾼 해는 언제일까요?' }],
		type: 'choice',
		choices: ['1896년', '1910년', '1945년', '1962년'],
		answerIndex: 0,
		explain:
			'정답은 <b>1896년</b>! 고종 때 음력 1895년 11월 17일을 양력 1896년 1월 1일로 삼았어요. 「양력을 세운다」는 뜻의 연호 「건양」도 이때 썼어요. 1962년은 해를 세는 방법을 단기에서 서기로 바꾼 해라 헷갈리기 쉬워요.'
	},
	{
		// 출처: 위키백과(영문) 「Twelve Grapes」 · NPR — 종소리 열두 번에 맞춰 포도 열두 알.
		id: 'tv-774',
		trivia: true,
		category: '새해·설날',
		grade: '고등',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '<b>스페인</b>에서는 새해가 되는 자정, 종소리 열두 번에 맞춰 무엇을 먹을까요?' }],
		type: 'choice',
		choices: ['올리브 열두 알', '초콜릿 열두 조각', '아몬드 열두 알', '포도 열두 알'],
		answerIndex: 3,
		explain:
			'정답은 <b>포도 열두 알</b>! 종이 한 번 울릴 때마다 한 알씩, 열두 달의 행운을 빌며 먹어요. 마드리드의 푸에르타 델 솔 광장이 가장 이름난 곳이에요. 스페인 하면 떠오르는 「올리브」가 그럴듯한 함정이에요.'
	},
	{
		// 출처: 국가기록원 이달의 기록(2015-02) — 1985년 「민속의 날」 하루 공휴일, 1989년 「설날」 이름과 사흘 연휴.
		id: 'tv-775',
		trivia: true,
		category: '새해·설날',
		grade: '어른',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '음력설은 <b>1985년</b>에 하루짜리 공휴일이 됐어요. 그때 붙은 이름은 무엇일까요?' }],
		type: 'choice',
		choices: ['구정', '민속의 날', '조상의 날', '설날'],
		answerIndex: 1,
		explain:
			'정답은 <b>민속의 날</b>! 양력설을 쇠라고 권하던 때라 「설날」이라 부르지 않았어요. 「설날」이라는 이름을 되찾고 사흘 연휴가 된 것은 1989년이에요. 「구정」은 많이들 부르던 말이지만 공휴일 이름은 아니었어요.'
	},
	{
		// 출처: 서울시 「보신각」(news.seoul.go.kr/culture) — 인정 28번, 파루 33번.
		id: 'tv-776',
		trivia: true,
		category: '새해·설날',
		grade: '어른',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '조선 시대에 새벽 종을 33번 쳐서 통행금지를 풀던 일을 <b>무엇</b>이라 했을까요?' }],
		type: 'choice',
		choices: ['인정', '봉화', '파루', '신문고'],
		answerIndex: 2,
		explain:
			'정답은 <b>파루</b>! 새벽에 종을 33번 치면 성문이 열리고 사람들이 다닐 수 있었어요. 밤에 28번을 쳐서 통행을 막는 일은 「인정」이라, 둘을 바꿔 고르기 쉬워요.'
	},
	{
		// 출처: 한국민족문화대백과사전 「설날」(E0029014) — 윤극영 작사 · 작곡, 1924년.
		id: 'tv-777',
		trivia: true,
		category: '새해·설날',
		grade: '어른',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '「까치 까치 설날은 어저께고요」. 동요 <b>「설날」</b>을 만든 사람은 누구일까요?' }],
		type: 'choice',
		choices: ['윤극영', '홍난파', '방정환', '윤석중'],
		answerIndex: 0,
		explain:
			'정답은 <b>윤극영</b>! 1924년에 노랫말과 곡을 모두 지었어요. 같은 해에 나온 「반달」도 윤극영이 만든 노래예요. 홍난파는 「고향의 봄」의 곡을, 윤석중은 「퐁당퐁당」 같은 동요의 노랫말을 지은 사람이에요.'
	},
	{
		// 출처: 뉴시스(2026-12-21) · 『동국세시기』 — 동지를 아세(亞歲) · 작은설이라 함.
		id: 'tv-778',
		trivia: true,
		category: '새해·설날',
		grade: '어른',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '옛사람들이 <b>「작은설」</b>이라 부르며 설 다음으로 크게 여긴 날은 언제일까요?' }],
		type: 'choice',
		choices: ['정월 대보름', '단오', '한식', '동지'],
		answerIndex: 3,
		explain:
			'정답은 <b>동지</b>! 밤이 가장 긴 날을 지나면 해가 다시 길어지기 때문에 새해의 시작처럼 여겨 「아세」라고도 했어요. 동지 팥죽을 먹어야 한 살 더 먹는다는 말도 여기서 나왔어요. 설과 가까운 「정월 대보름」이 함정이에요.'
	},
	{
		// 출처: 문화일보 · 농촌진흥청 웹진 — 이덕무의 시 「첨세병(添歲餠)」.
		id: 'tv-779',
		trivia: true,
		category: '새해·설날',
		grade: '어른',
		chip: '새해·설날',
		blocks: [{ kind: 'text', html: '조선의 학자 이덕무는 떡국을 <b>「첨세병」</b>이라 불렀어요. 무슨 뜻일까요?' }],
		type: 'choice',
		choices: ['복을 담은 떡', '나이를 더하는 떡', '임금께 바치는 떡', '눈처럼 흰 떡'],
		answerIndex: 1,
		explain:
			'정답은 <b>나이를 더하는 떡</b>! 첨(添)은 더하다, 세(歲)는 나이, 병(餠)은 떡이에요. 나이를 물을 때 「떡국 몇 그릇 먹었느냐」고 하던 말과 이어져요. 가래떡 빛깔 때문에 「눈처럼 흰 떡」을 고르기 쉬워요.'
	}
];
