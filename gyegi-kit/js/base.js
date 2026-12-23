/* 열두 달 서랍, 영상 목록, 새 슬라이드 모양. 활동은 month03.js 처럼 달마다 한 파일이에요 */
(function () {
  const { T, R, E, LN, pic, SUB, wid } = EN, OUT = '#3D352E', WH = '#FFFFFF';
  const lt = (c, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, '0')).join('');
  /* CATS[달-1]. 분류 번호가 곧 달이에요 */
  /* 달 색은 네 계절에서: 봄 연두, 여름 하늘, 가을 주황, 겨울 푸른 회색 */
  const SEA = () => ['#F5E1AE', '#A86E0C'];
  /* 기리는 날에는 웃는 아이 그림을 쓰지 않아요 */
  window.QUIET = new Set('m3sea m3ahn m4jeju m4safe m4aprl m5dong m5rice m6name m6silent m6june m6work m6bag m6letter m8chair m9memory nbstud nbstar nbhelp fesun'.split(' '));
  window.CATS = ['star', 'letter', 'frog', 'sprout', 'heart', 'medal', 'drop', 'cloud', 'moon', 'leaf', 'mic', 'bell'].map((img, i) => { const [pop, fl] = SEA(i + 1); return { id: i + 1, name: `${i + 1}월`, img, pop, fl, tint: lt(pop, .55), ink: OUT }; });
  /* 수업마다 [칸 색, 바닥 색]. 달력 칸, 슬라이드, 활동지가 같은 색을 써요 */
  window.HUE = { yellow: '#F5E1AE', sky: '#C9DEE5', pale: '#EBDFCD', green: '#D5E0BF', coral: '#F3CBB8' };
  /* 같은 계열의 진한 색: 날짜, 번호, 밑줄 */
  window.DEEP = { yellow: '#A86E0C', sky: '#3B7288', pale: '#7D6549', green: '#5E7A3A', coral: '#B2502F' };
  window.colOf = a => { const c = CATS[a.c - 1], hue = a.col[0], pop = HUE[hue]; return Object.assign({}, c, { pop, hue, dp: DEEP[hue], quiet: QUIET.has(a.id), tint: lt(pop, .6), date: a.day[1] ? a.day[0] + '/' + a.day[1] : a.day[0] + '월' }); };
  window.ORDER = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
  window.KIND = ['달마다', '절기', '명절·세시', '국경일', '기념일', '세계의 날', '재미있는 날'];
  window.ACTS = [];
  /* day: [달, 일] (일이 0이면 한 달 내내), v: {l:[저,중,고 영상], long:[...]} */
  window.act = (id, day, kind, img, n, d, min, o) => ACTS.push(Object.assign({ id, c: day[0], day, when: kind, kind, img, n, d, min }, o));

  /* 유튜브: 채널, 길이, 공개 여부를 2026-12-23에 확인했어요 */
  const Y = (id, t, by, s) => ({ id, t, by, s, url: 'https://www.youtube.com/watch?v=' + id, len: (s >= 60 ? Math.floor(s / 60) + '분' : '') + (s % 60 ? ' ' + s % 60 + '초' : '') });
  window.VID = {
    cal1: Y('6uMvirWXAb8', '열두 달 이야기 (그림책)', 'EBS 키즈', 422), cal2: Y('s1n1671a0JM', '달력의 역사', 'EBS 다큐', 252), cal9: Y('tkJbG2wJVug', '달력 만들기와 신체놀이', 'KBS 키즈', 1135),
    tg1: Y('e6-E_GtIqy0', '태극기를 다는 이유와 태극기 만들기', 'KBS 키즈', 218), tg2: Y('o8by9tP2J3k', '태극기를 알고 있나요', '국립평화통일민주교육원', 257), tg3: Y('EmCrxwkZYrc', '역사채널e 태극기', 'EBS 교양', 354), yu: Y('aQaUrYztMQQ', '별별 역사 기차: 유관순 열사', 'KBS 키즈', 606), tg9: Y('OVqnNP84NJE', '태극기가 1인칭으로 들려주는 태극기의 역사', 'KBS 다큐', 2795),
    tax1: Y('Ce5RFfo3ZLs', '금쪽이 경제교실: 세금에 대해 알아보아요', '재정경제부', 210), tax9: Y('EgxZpTwrXHo', '세금으로 왕국을 구하라 1편 (모두 5편)', '국세청', 508),
    fr1: Y('M7l__tQ7Rv4', '겨울잠 자던 개구리가 깨어났어요 (경칩)', 'KBS 키즈', 313), fr2: Y('SfRaIl0uJuE', '겨울잠 자는 동물, 개구리의 생존 전략', 'YTN 사이언스', 490), fr8: Y('PNfU85Q2XaI', '겨울잠에 빠진 번개맨 (공연)', 'EBS 키즈', 1877), fr9: Y('zfhEX10ywGU', '궁금할 만두: 개구리는 왜?', 'KBS 키즈', 590),
    wm1: Y('xjUz2D0z6mU', '양성평등한 나라', '인천광역시교육청', 298), wm2: Y('qCvOT35MqBw', 'DNA 구조 발견과 과학자 프랭클린', 'EBS 지식채널e', 274), wm9: Y('Bdr-DmPA4kE', '꿈을 이룬 사람들: 물리학자 마리 퀴리', 'KBS 키즈', 591),
    so1: Y('muXBIRgQV9w', '지렁이가 있는 텃밭은 건강한 텃밭', 'KBS 키즈', 253), so2: Y('rT9xvigZp3M', '지렁이는 땅속에서 뭘 할까?', 'EBS 컬렉션 사이언스', 514), so9: Y('RWPF1DFQYZc', '흙 한 줌에 1억의 생명체 (다큐프라임 흙)', 'EBS 다큐', 2524),
    pi1: Y('2jqY047F2jQ', '초등수학사전: 원', 'EBSMath', 176), pi2: Y('hA8s56d9RDA', '원주율 3.14', 'EBS 다큐', 240), pi9: Y('CITl7LhMfQg', '아르키메데스는 원주율을 어떻게 구했을까?', 'EBS 다큐', 841),
    hp1: Y('QnDv1Pi82c8', '어린 철학자: 행복이란 무엇일까?', 'EBS 키즈', 758), hp2: Y('-Z51loHlJgk', '나를 사랑하는 가장 쉬운 방법', 'EBS 지식채널e', 249), hp9: Y('0Fo7eaMyteQ', '캄보디아 수상마을 아이들의 등굣길', 'EBS 다큐', 1081),
    eq1: Y('dSzGyAiSMz4', '24절기 "춘분"', '국립민속박물관', 216), eq2: Y('gnrgBz7sXZY', '춘분, 알고 보니 낮이 더 길다고?', 'YTN 사이언스', 549),
    wa1: Y('zrArYkqTmoU', '오늘은 세계 물의 날! 물을 아껴 써요', 'KBS 키즈', 253), wa2: Y('hflwUbGsGWw', '에티오피아에 사는 아이샤의 하루', '유니세프', 205), wa3: Y('ebDh9R0AfsQ', '당신은 오늘 물을 얼마나 썼나요?', '기후에너지환경부', 140), wa8: Y('81WBu5pCB5U', '지구의 보물, 물! 물방울의 여행', 'KBS 키즈', 873), wa9: Y('VaqSk82rtgA', '다큐 인사이트: 물의 배신, 생수병 속의 지구', 'KBS 다큐', 2846),
    we1: Y('yZ_U9vBRppc', '일기예보, 어떻게 만들어지나?', 'YTN 사이언스', 129), we9: Y('Wrbk_eewsOQ', '웨더클래스: 일기예보는 어떻게 만들어질까?', '대한민국 기상청', 756), we8: Y('FDSRDM8BHvc', '방송국 직업탐험: 기상캐스터와 PD', 'KBS 키즈', 992),
    se1: Y('mIfF5j2wozU', '블록 게임으로 다시 만든 서해수호 55영웅의 빛', '국가보훈부', 169),
    an1: Y('ywI0F0nsQBI', '별별 역사 기차: 안중근 의사', 'KBS 키즈', 519), an2: Y('CGJ73wzbSaQ', '안중근 의사의 마지막 1년', 'EBS', 141), an9: Y('gtzCSo_qwk4', '안중근의 마음 (순국 100주년 기획)', 'KBS 히스토리', 2928)
  };
  window.VOF = (a, lv) => { const b = lv <= 2 ? 0 : lv <= 4 ? 1 : 2; return { m: [].concat(a.v.l[b] || []).map(k => VID[k]), l: [].concat(a.v.long[b] || []).map(k => VID[k]) }; };

  const I = (x, y, w, h, img) => ({ k: 'i', x, y, w, h, img });
  /* 도우미: O/X 문제와 답 */
  const ox = (s, a, why) => [['q', s, 'O일까요, X일까요? 몸으로 표시해요', 'kidthink'], ['big', a ? '맞아요, O!' : '아니에요, X!', why, 'kidcheer']];
  /* 활동지 뒤에 한 번만 붙는 선생님용 한 쪽 */
  const tch = (a, x, flow, ans) => { const v = VOF(a, x.lv), line = q => `${q.t} (${q.by}, ${q.len})\n${q.url}`; return { doc: 1, once: 1, t: `선생님용: ${a.n}`, b: [['h', `${x.lv <= 2 ? '1·2학년' : x.lv <= 4 ? '3·4학년' : '5·6학년'} 수업 흐름`], ['tb', ['시간', '무엇을 하나요'], flow, [1, 5.2]], ['h', '활동지 답과 살필 점'], ['ck', ans, 1]].concat(v.m.length ? [['h', '함께 볼 영상'], ['p', v.m.map(line).join('\n'), 11.5]] : [], v.l.length ? [['h', '연차시용 긴 영상'], ['p', v.l.map(line).join('\n'), 11.5]] : []) }; };
  window.KIT = { ox, tch, I, lt, OUT };
})();
