/* 열의 이동을 막는 단열 — 조사 자료 (자료 확인: 2026년 11월)
   how: [열의 이동 방식, 설명, 그림 속 번호 위치 x, y] — 그림 좌표는 240 × 180 */
window.CASES = [
  {
    id: 'flask', name: '보온병과 보온 도시락', keep: '따뜻하게, 차갑게', place: '소풍·등산',
    where: '따뜻한 물이나 국, 차가운 음료를 담아 들고 다녀요. 보온 도시락에 밥과 국을 담으면 오랫동안 따뜻하게 먹을 수 있어요.',
    keepText: '안에 든 것의 온도를 오래 지켜요. 따뜻한 것은 따뜻하게, 차가운 것은 차갑게 지켜 줘요.',
    how: [
      ['전도·대류', '병이 안쪽 벽과 바깥 벽, 두 겹이에요. 두 벽 사이는 공기를 뺀 진공이라 열을 실어 나를 것이 없어요. 그래서 전도와 대류로 열이 거의 빠져나가지 못해요.', 90, 128],
      ['복사', '안쪽 벽은 은을 입혀 거울처럼 반짝여요. 빛으로 빠져나가려는 열을 다시 안으로 돌려보내요.', 143, 88],
      ['전도', '마개는 플라스틱이나 코르크처럼 열을 잘 전하지 않는 재료로 만들어요.', 120, 46]
    ],
    fact: { label: '처음 만든 해', big: '1892', unit: '년', text: '영국 과학자 제임스 듀어가 처음 만들었어요. 그래서 보온병을 듀어병이라고도 불러요.' },
    words: [['진공', '공기 같은 물질이 거의 없이 텅 빈 상태'], ['보온', '따뜻한 온도를 그대로 지키는 것']],
    photos: [
      { src: 'img/flask.jpg', alt: '손잡이가 달린 초록색 보온병', cap: '손잡이가 달린 보온병이에요. 겉은 한 통처럼 보여도 속은 두 겹이에요.', author: 'Petey21', lic: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Japanese_vacuum_flask.jpg' }
    ],
    src: ['stFlask', 'wikiFlask']
  },
  {
    id: 'icebox', name: '아이스박스', keep: '차갑게', place: '캠핑·시장',
    where: '캠핑이나 낚시를 갈 때 음료와 음식을 차갑게 담아 가요. 수산 시장에서는 생선을 얼음과 함께 스티로폼 상자에 담아 옮겨요.',
    keepText: '바깥의 열이 안으로 들어오지 못하게 막아서 안을 오래 차갑게 지켜요.',
    how: [
      ['전도', '벽이 스티로폼처럼 작은 공기 방울이 가득한 재료예요. 갇힌 공기는 열을 잘 전하지 않아서 바깥 열이 안으로 잘 들어오지 못해요.', 46, 132],
      ['대류', '뚜껑을 꼭 닫으면 바깥의 따뜻한 공기와 안의 차가운 공기가 서로 섞이지 않아요.', 186, 57]
    ],
    fact: { label: '스티로폼 속을 보면', big: '98', unit: '%가 공기', text: '스티로폼(발포 스티렌)은 부피의 약 98%가 공기이고, 플라스틱 원료는 2%뿐이에요.' },
    words: [['스티로폼', '플라스틱 알갱이를 부풀려 만든 가볍고 하얀 재료']],
    photos: [
      { src: 'img/icebox-fish.jpg', alt: '시장 바닥에 높이 쌓인 하얀 스티로폼 상자들', cap: '생선을 담아 나른 스티로폼 상자들을 쌓아 두었어요(일본 도쿄의 수산 시장).', author: 'Cheng-en Cheng', lic: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Used_Expanded_polystyrene_boxes_at_Tsukiji_fish_market.jpg' }
    ],
    src: ['eps2010']
  },
  {
    id: 'firegear', name: '소방 보호 장비', keep: '뜨거운 불에서 몸을', place: '불이 난 곳',
    where: '불이 난 곳에 들어가는 소방관이 입고 써요. 큰불이 나서 열이 아주 강할 때는 은빛 방열복을 입고 사람을 구하러 들어가요.',
    keepText: '불의 뜨거운 열이 소방관의 몸까지 오지 못하게 막아요.',
    how: [
      ['복사', '방열복 겉감은 열에 강한 섬유에 알루미늄을 입혀 은빛이에요. 불에서 빛으로 오는 뜨거운 열을 반사해요.', 150, 130],
      ['전도', '겉감 안에 열에 강한 중간층과 안감을 여러 겹 겹쳐서, 열이 몸까지 전해지지 못하게 막아요.', 194, 80],
      ['전도', '겉감에는 물이 스며들지 않게 처리해요. 옷이 젖으면 열이 더 잘 전해지기 때문이에요.', 214, 132]
    ],
    lens: '돋보기 속(왼쪽부터): 은빛 겉감 → 중간층 → 안감',
    fact: { label: '언제 입나요?', text: '큰불로 복사열이 아주 강할 때, 불 속으로 들어가 사람을 구하는 소방관이 방열복을 입어요.' },
    words: [['방열복', '뜨거운 열을 막아 주는 옷'], ['아라미드', '불에 잘 타지 않고 열에 강한 섬유']],
    photos: [
      { src: 'img/proximity-suit.jpg', alt: '두건과 장갑까지 은빛으로 된 방열복', cap: '두건부터 장갑까지 은빛으로 된 방열복이에요(인도의 한 박물관 전시).', author: 'Krishna Chaitanya Velaga', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Fire_Proximity_Suit_(at_Visakha_Museum).jpg' },
      { src: 'img/turnout-gear.jpg', alt: '풀밭에 펼쳐 놓은 여러 가지 소방 보호복과 헬멧, 장화', cap: '불을 끌 때 입는 여러 가지 보호복이에요. 맨 오른쪽이 은빛 방열복이에요(체코).', author: 'Michal Maňas', lic: 'CC BY 2.5', page: 'https://commons.wikimedia.org/wiki/File:Turnout_gear_in_the_Czech_Republic.jpg' }
    ],
    src: ['kfsi2018']
  },
  {
    id: 'layers', name: '겹쳐 입은 옷', keep: '몸의 따뜻함을', place: '추운 겨울',
    where: '추운 겨울에 내복, 스웨터, 외투처럼 옷을 여러 벌 겹쳐 입어요. 집 안에서도 내복이나 조끼를 입으면 덜 추워요.',
    keepText: '몸에서 나는 열이 차가운 바깥으로 빠져나가지 못하게 지켜요.',
    how: [
      ['전도', '옷과 옷 사이에 공기층이 생겨요. 움직이지 않는 공기는 열을 잘 전하지 않아서 몸의 열이 덜 빠져나가요.', 150, 132],
      ['전도', '패딩처럼 속이 폭신하게 부푼 옷은 그 안에 공기를 많이 품고 있어요.', 192, 92],
      ['대류', '바람이 통하지 않는 겉옷은 찬 바람이 몸 둘레의 따뜻한 공기를 쓸어 가는 것을 막아요.', 100, 70]
    ],
    lens: '돋보기 속(왼쪽부터): 몸 → 내복 → 공기층 → 스웨터 → 공기층 → 패딩',
    fact: { label: '열화상 사진기로 찍었더니', pair: [['내복 입음', '18.6℃'], ['안 입음', '21.8℃']], text: '에너지관리공단 실험에서 내복을 입은 사람의 옷 겉면이 3℃쯤 덜 따뜻했어요. 겉면이 덜 따뜻하면 몸의 열이 그만큼 덜 빠져나간 거예요.' },
    words: [['공기층', '물건 사이에 공기가 갇혀 생긴 얇은 층'], ['열화상 사진기', '물체의 온도를 색으로 보여 주는 사진기']],
    photos: [
      { src: 'img/layers.jpg', alt: '모자 달린 겉옷을 겹쳐 입고 배 난간에서 호수를 바라보는 두 사람', cap: '바람막이 겉옷을 겹쳐 입고 호수를 바라보는 사람들이에요(미국 글레이셔 국립공원).', author: 'GlacierNPS', lic: '퍼블릭 도메인', page: 'https://commons.wikimedia.org/wiki/File:Make_sure_to_bring_layers_for_all_kinds_of_weather_(53087787273).jpg' }
    ],
    src: ['briefing2009', 'mcee2025']
  },
  {
    id: 'kitchen', name: '주방 장갑과 냄비 받침대', keep: '뜨거운 냄비에서 손을', place: '부엌',
    where: '오븐이나 냄비에서 뜨거운 그릇을 꺼낼 때 주방 장갑을 껴요. 뜨거운 냄비를 식탁에 내려놓을 때는 받침대를 깔아요.',
    keepText: '뜨거운 그릇의 열이 손이나 식탁으로 옮겨 가지 못하게 막아요.',
    how: [
      ['전도', '주방 장갑은 두툼한 천 사이에 열을 막는 층을 넣어 만들어요. 금속처럼 열을 빨리 전하지 않아서 손이 덜 뜨거워요.', 40, 96],
      ['전도', '냄비 받침대는 나무, 코르크, 실리콘, 짚처럼 열이 잘 전도되지 않는 재료로 만들어요.', 120, 156]
    ],
    words: [['전도', '고체 물질을 따라 온도가 높은 곳에서 낮은 곳으로 열이 이동하는 것']],
    photos: [
      { src: 'img/oven-gloves.jpg', alt: '두툼한 천 장갑을 끼고 오븐에서 구운 채소 쟁반을 꺼내는 손', cap: '두툼한 주방 장갑을 끼고 뜨거운 오븐 쟁반을 꺼내요.', author: 'Masterclass', lic: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Oven_gloves_in_use.jpg' },
      { src: 'img/trivet.jpg', alt: '체크무늬 식탁보 위에 놓인 둥근 짚 냄비 받침', cap: '짚을 엮어 만든 냄비 받침이에요.', author: 'Acomasga', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Estalvis.jpg' }
    ],
    src: ['stFlask', 'wikiMitt']
  },
  {
    id: 'window', name: '창문과 이중창', keep: '방 안의 온도를', place: '집·학교',
    where: '추운 날에는 창문을 닫아요. 요즘 건물에는 유리를 두 겹, 세 겹 겹친 창을 달아요.',
    keepText: '겨울에는 방 안의 따뜻함을, 여름에는 시원함을 지켜요.',
    how: [
      ['대류', '창문을 닫으면 방 안의 따뜻한 공기가 빠져나가고 찬 바깥 공기가 들어오는 것을 막아요.', 107, 84],
      ['전도', '복층 유리는 유리 두 장 사이에 마른 공기를 가둬요. 아르곤 같은 기체를 넣기도 해요.', 204, 88],
      ['복사', '로이 유리는 은 같은 금속을 아주 얇게 입힌 유리예요. 빛은 통과시키고 열은 되돌려 보내요.', 224, 134]
    ],
    lens: '돋보기 속(왼쪽부터): 바깥 → 유리 → 공기층 → 얇은 금속 막을 입힌 유리 → 방 안',
    note: '겨울에는 창문 안쪽에 단열 에어캡(뽁뽁이)을 붙이거나 커튼을 달면 더 따뜻해요. 에어캡은 한 겹보다 두 겹으로 붙이면 더 좋아요.',
    fact: { label: '흔히 쓰는 복층 유리', big: '6 + 12 + 6', unit: 'mm', text: '두께 6mm 유리 두 장 사이에 12mm 공기층을 두어, 모두 24mm인 복층 유리를 많이 써요.' },
    words: [['복층 유리', '유리 두 장 이상을 사이를 띄워 겹친 유리'], ['로이 유리', '열을 되돌려 보내는 얇은 금속 막을 입힌 유리']],
    photos: [
      { src: 'img/window-profile.jpg', alt: '나무 창틀을 잘라 속을 보여 주는 단면 견본', cap: '나무 창틀을 잘라 속을 보여 주는 견본이에요. 위쪽 회색 막대가 유리 두 장 사이를 띄워 줘요.', author: 'Kozuch', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:EURO_68_wooden_window_profile_with_insulated_glazing_01.JPG' }
    ],
    src: ['stWindow', 'mcee2025']
  },
  {
    id: 'parasol', name: '양산', keep: '햇볕의 열에서 몸을', place: '여름 길',
    where: '햇볕이 뜨거운 여름날 길을 걸을 때 써요. 폭염 때는 건강을 지키려고 양산이나 모자로 햇볕을 가려요.',
    keepText: '햇빛과 함께 오는 열이 머리와 몸에 바로 닿지 않게 막아요.',
    how: [
      ['복사', '햇빛은 빛으로 열을 실어 와요. 이렇게 열이 이동하는 것을 복사라고 해요. 양산이 햇빛을 가려서 몸에 닿는 열을 줄여 줘요.', 170, 40]
    ],
    fact: { label: '폭염 건강 수칙', text: '질병관리청은 폭염 때 밖에 나가면 양산이나 모자로 햇볕을 가리라고 안내해요(2026년 7월).' },
    words: [['복사', '열이 물질을 거치지 않고 빛으로 곧장 이동하는 것'], ['폭염', '매우 심한 더위']],
    photos: [
      { src: 'img/parasol.jpg', alt: '아래에서 올려다본 빨간 종이 양산의 살과 실', cap: '아래에서 올려다본 일본 전통 양산이에요. 햇볕을 가리는 우산을 양산이라고 해요.', author: 'Japanexperterna.se', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Higasa_hikone.jpg' }
    ],
    src: ['kdca2026']
  },
  {
    id: 'wall', name: '벽 속 단열재', keep: '집 안의 온도를', place: '아파트·학교',
    where: '집과 학교 같은 건물의 벽, 지붕, 바닥 속에 넣어요. 건물을 다 지으면 벽 속에 숨어서 보이지 않아요.',
    keepText: '겨울에는 집 안의 열이 벽을 지나 밖으로 새지 않게, 여름에는 바깥의 열이 들어오지 않게 막아요.',
    how: [
      ['전도', '스티로폼이나 유리솜 같은 단열재는 작은 공기 방울이나 공기 틈을 가득 품고 있어요. 그래서 열이 벽을 지나가기 어려워요.', 76, 128],
      ['전도', '지붕과 바닥에도 단열재를 넣어서 열이 새는 곳을 줄여요.', 120, 58]
    ],
    note: '건물을 지을 때 단열을 얼마나 해야 하는지는 나라에서 「건축물의 에너지절약설계기준」으로 정해 두었어요.',
    fact: { label: '열화상 사진으로 보면', img: 'img/thermogram.png', imgAlt: '단열을 잘한 건물과 오래된 건물을 열화상 사진기로 찍은 사진', text: '오른쪽의 단열을 잘한 건물은 벽이 파랗게(차갑게) 보여요. 왼쪽 뒤의 오래된 건물은 노랗고 붉게 보여요. 겉이 따뜻하게 찍힐수록 안의 열이 많이 새어 나오는 곳이에요.', credit: { author: 'Passivhaus Institut', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Passivhaus_thermogram_gedaemmt_ungedaemmt.png' } },
    words: [['단열재', '단열을 하려고 쓰는 재료'], ['유리솜', '유리를 솜처럼 가는 실로 뽑아 만든 단열재']],
    photos: [
      { src: 'img/insulation-install.jpg', alt: '벽 기둥 사이마다 단열재를 채워 넣는 사람', cap: '벽 기둥 사이에 유리솜 단열재를 채워 넣고 있어요.', author: 'Nick Nguyen', lic: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Insulation_installation_(853).jpg' },
      { src: 'img/roof-insulation.jpg', alt: '건물 옥상에서 단열재 판을 나르며 까는 작업자들', cap: '건물 옥상에 단열재 판을 깔고 있어요(미국 워싱턴).', author: 'USCapitol', lic: '퍼블릭 도메인', page: 'https://commons.wikimedia.org/wiki/File:Rayburn_Cool_Roof_(29093242205).jpg' }
    ],
    src: ['molitBldg', 'eps2010']
  },
  {
    id: 'coolroof', name: '하얀 옥상, 쿨루프', keep: '건물 안의 시원함을', place: '건물 옥상',
    where: '여름 햇볕을 많이 받는 옥상이나 지붕에 하얀 차열 페인트를 칠해요. 서울시는 2026년 여름을 앞두고 오래된 집과 복지 시설 204곳의 옥상에 이 페인트를 칠하는 사업을 벌였어요.',
    keepText: '햇볕의 열이 지붕을 지나 건물 안으로 스며드는 것을 막아요.',
    how: [
      ['복사', '하얀 차열 페인트가 햇빛과 복사열을 반사해서 건물 안으로 열이 스며드는 것을 막아요.', 160, 60]
    ],
    fact: { label: '옥상 표면 온도', big: '9.2', unit: '℃ 낮아짐', text: '서울주택도시공사 아파트에서 시험했더니 옥상 표면 온도는 최대 9.2℃, 실내 온도는 약 1.8℃ 낮아졌어요.' },
    words: [['차열 페인트', '햇빛의 열을 반사하도록 만든 페인트'], ['쿨루프', '시원한(cool) 지붕(roof)이라는 뜻의 영어']],
    photos: [
      { src: 'img/coolroof.jpg', alt: '바다가 보이는 마을의 하얗게 칠한 계단 모양 지붕', cap: '지붕을 하얗게 칠한 집이에요(버뮤다). 하얀 지붕은 햇빛을 많이 반사해요.', author: 'Acroterion', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Bermuda_roof.jpg' }
    ],
    src: ['seoulCool2026']
  },
  {
    id: 'blanket', name: '은박 보온 담요', keep: '몸의 따뜻함을', place: '마라톤·비상용품',
    where: '마라톤을 끝낸 선수들이 몸이 식지 않게 두르는 모습을 볼 수 있어요. 갑자기 추위에 놓였을 때 쓰는 비상용품으로도 챙겨요.',
    keepText: '몸에서 빠져나가는 열을 붙잡아 몸이 차가워지지 않게 지켜요.',
    how: [
      ['복사', '우리 몸은 눈에 보이지 않는 빛으로 늘 열을 내보내요. 반짝이는 은박 면이 이 열을 다시 몸 쪽으로 돌려보내요.', 150, 104],
      ['대류', '얇은 막으로 몸을 감싸서, 바람이 몸 둘레의 따뜻한 공기를 쓸어 가지 못하게 해요.', 204, 70]
    ],
    fact: { label: '우주에서 온 기술', big: '95', unit: '% 넘게 반사', text: 'NASA가 우주복에 쓴 은빛 막은 복사로 오는 열을 95% 넘게 반사했어요. 이 막이 우주 담요에도 쓰여요.' },
    words: [['반사', '빛이나 열이 물체에 부딪혀 되돌아 나오는 것']],
    photos: [
      { src: 'img/space-blanket.jpg', alt: '은박 담요를 어깨에 두른 두 마라톤 선수의 뒷모습', cap: '마라톤을 마친 선수들이 은박 담요를 두르고 쉬어요(예루살렘 마라톤).', author: 'zeevveez', lic: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Thermic_Gown_in_Jerusalem_Marathon_2013_(8518591862).jpg' }
    ],
    src: ['nasa2005']
  },
  {
    id: 'seokbinggo', name: '석빙고', keep: '얼음이 녹지 않게', place: '조선 시대 얼음 창고',
    where: '조선 시대에 얼음을 넣어 두던 돌 창고예요. 경주, 안동, 창녕, 청도 등에 남아 있어요.',
    keepText: '바깥의 열이 들어오지 못하게 막아 창고 안의 얼음을 지켜요. 바닥은 비스듬하게 만들고 배수구를 두어 녹은 물이 빠져나가게 했어요.',
    how: [
      ['전도·복사', '땅을 파고 돌로 둥근 천장을 쌓은 뒤, 그 위를 흙으로 덮고 잔디를 입혔어요. 햇볕의 열이 창고 안까지 전해지기 어려워요.', 56, 88],
      ['대류', '천장에 환기 구멍을 두어 바깥 공기와 통하게 했어요. 데워진 공기는 위로 올라가 이 구멍으로 빠져나가요. 구멍 위에는 덮개를 얹어 빗물과 햇빛을 막았어요.', 150, 30]
    ],
    fact: { label: '지금 모습으로 지은 해', big: '1738', unit: '년', text: '경주 석빙고는 조선 영조 14년(1738)에 나무로 된 빙고를 돌로 다시 쌓았고, 4년 뒤 지금 자리로 옮겼어요.' },
    words: [['빙고', '얼음을 넣어 두는 창고'], ['환기 구멍', '공기가 드나들도록 뚫어 놓은 구멍']],
    photos: [
      { src: 'img/seokbinggo.jpg', alt: '잔디로 덮인 둥근 흙 언덕과 돌로 쌓은 입구', cap: '잔디 덮인 흙 언덕 속에 얼음 창고가 있어요(경북 경주시, 보물).', author: 'Julien Ambrosiano', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Korea-Gyeongju_Seokbinggo-Entrance-03.jpg' },
      { src: 'img/seokbinggo-inside.jpg', alt: '돌을 무지개 모양으로 쌓은 석빙고 안의 천장', cap: '안에서 보면 돌을 무지개 모양으로 쌓아 천장을 만들었어요.', author: 'Junho Jung', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Korea-Gyeongju_Seokbinggo-Inside-02.jpg' }
    ],
    src: ['khsSbg', 'encySbg']
  },
  {
    id: 'meter', name: '수도 계량기 보온', keep: '계량기가 얼지 않게', place: '한겨울 집',
    where: '한겨울에는 복도나 땅속 계량기함에 있는 수도 계량기가 얼어 터질 수 있어요. 이것을 동파라고 해요. 그래서 계량기함 안을 보온재로 채워요.',
    keepText: '계량기와 수도관 속 물의 열이 빠져나가 얼어 버리지 않게 지켜요.',
    how: [
      ['전도', '헌 옷이나 에어캡 같은 보온재로 계량기함 안을 채우면, 열이 차가운 바깥으로 빠져나가는 것을 늦춰요.', 84, 148],
      ['대류', '틈새를 막고 비닐을 넓게 붙이면 찬 바깥 공기가 계량기함 안으로 들어오지 못해요.', 186, 76]
    ],
    fact: { label: '서울시 동파 예보', big: '4', unit: '단계', text: '최저 기온에 따라 관심·주의·경계·심각으로 알려요. -10℃보다 추운 날이 이틀 넘게 이어질 것 같으면 경계, -15℃보다 추우면 심각이에요.' },
    words: [['동파', '추위에 얼어서 터지는 것'], ['보온재', '온도를 지키려고 감싸거나 채우는 재료']],
    photos: [
      { src: 'img/water-meter.jpg', alt: '숫자판과 바늘이 있는 둥근 수도 계량기', cap: '집으로 들어오는 물의 양을 재는 수도 계량기예요. 안에 물이 차 있어서 한겨울에는 얼 수 있어요.', author: 'JULIANISME', lic: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:A_Water_Meter_Type_LXSC-15E.jpg' }
    ],
    src: ['seoulMeter2026', 'seoulMeter2021']
  }
];

window.SOURCES = {
  stFlask: ['사이언스타임즈 「보온병의 물이 식지 않는 이유」(2008. 1. 24.)', 'https://www.sciencetimes.co.kr/news/%EB%B3%B4%EC%98%A8%EB%B3%91%EC%9D%98-%EB%AC%BC%EC%9D%B4-%EC%8B%9D%EC%A7%80-%EC%95%8A%EB%8A%94-%EC%9D%B4%EC%9C%A0/'],
  wikiFlask: ['위키백과 「Vacuum flask」(영어, 발명 연도 확인용)', 'https://en.wikipedia.org/wiki/Vacuum_flask'],
  wikiMitt: ['위키백과 「Oven glove」(영어)', 'https://en.wikipedia.org/wiki/Oven_glove'],
  eps2010: ['최주섭(한국발포스티렌재활용협회) 「EPS 수급 및 재활용 동향」, 월간포장계 (2010. 8.)', 'https://koreascience.kr/article/JAKO201045340587079.page'],
  kfsi2018: ['한국소방안전원 소방안전플러스 「소방관의 생명을 구하는 방열복」(2018. 9.)', 'https://www.kfsi.or.kr/contents/webzine/201809/sub03-03.html'],
  briefing2009: ['대한민국 정책브리핑 「溫맵시로 따뜻하게 실내 온도 20도」(2009. 11. 29.)', 'https://www.korea.kr/news/policyNewsView.do?newsId=148682328'],
  mcee2025: ['대한민국 정책브리핑(기후에너지환경부) 「‘난방온도 20도’ 함께 절약하는 겨울 에너지」(2025. 12. 18.)', 'https://www.korea.kr/news/policyNewsView.do?newsId=148956664'],
  stWindow: ['사이언스타임즈 「아파트 창의 진화는 어디까지?」(2021. 5. 4.)', 'https://www.sciencetimes.co.kr/nscvrg/view/menu/250?nscvrgSn=221294'],
  kdca2026: ['질병관리청 보도자료 「장마 끝, 폭염 시작! 온열질환 예방 건강수칙 지켜주세요」(2026. 7. 28.)', 'https://www.kdca.go.kr/bbs/kdca/41/311992/artclView.do'],
  molitBldg: ['국토교통부 「건축물의 에너지절약설계기준」(국가법령정보센터)', 'https://www.law.go.kr/%ED%96%89%EC%A0%95%EA%B7%9C%EC%B9%99/%EA%B1%B4%EC%B6%95%EB%AC%BC%EC%9D%98%EC%97%90%EB%84%88%EC%A7%80%EC%A0%88%EC%95%BD%EC%84%A4%EA%B3%84%EA%B8%B0%EC%A4%80'],
  seoulCool2026: ['서울특별시 보도자료 「서울시, 축구장 4배 면적 쿨루프 집중 시공…냉방비 26% 줄인다」(2026. 5. 28.)', 'https://www.seoul.go.kr/news/news_report.do?nttNo=458715'],
  nasa2005: ['NASA Spinoff 「Experiments With Small Animals Rarely Go This Well…」(2005)', 'https://spinoff.nasa.gov/node/10409'],
  khsSbg: ['국가유산청 국가유산포털 「경주 석빙고」(보물)', 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=1123700660000'],
  encySbg: ['한국민족문화대백과사전 「석빙고」', 'https://encykorea.aks.ac.kr/Article/E0028434'],
  seoulMeter2026: ['내 손안에 서울 「한파에 ‘수도계량기’ 지키는 3가지 방법…동파 신고는 여기로」(2026. 1. 5.)', 'https://mediahub.seoul.go.kr/archives/2016694'],
  seoulMeter2021: ['서울특별시 「서울시, 최강한파 대비 수도계량기 동파 예방 시민 참여 긴급 요청」(2021. 1. 4.)', 'https://news.seoul.go.kr/env/?p=510123']
};

/* 2026-11 검수: 실제 대상 사진과 출처 보강 */
window.CASES.find(function(x){return x.id === "parasol";}).photos.unshift({"src": "img/parasol-use.png", "alt": "햇빛이 비치는 거리에서 파란 양산을 쓰고 걷는 사람", "cap": "햇빛을 가리며 양산을 사용하는 모습(호주 시드니). 양산의 살 구조 사진과 함께 실제 쓰임을 볼 수 있어요.", "author": "Adonicus", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Woman_with_blue_parasol_at_intersection.png"});
