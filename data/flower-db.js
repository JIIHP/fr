window.FloraData = {
  traitNames: {
    warm: '따뜻한', romantic: '로맨틱한', calm: '차분한', elegant: '우아한',
    lovely: '사랑스러운', vivid: '선명한', unique: '개성적인', natural: '자연스러운',
    fresh: '싱그러운', pink: '핑크톤', red: '레드톤', white: '화이트톤',
    yellow: '옐로우톤', purple: '퍼플톤', blue: '블루톤', green: '그린톤',
    spring: '봄', summer: '여름', autumn: '가을', winter: '겨울',
    allSeason: '사계절', lowScent: '은은한 향', midScent: '부드러운 향', highScent: '향기로운'
  },
  flowers: [
    {id:'peony',type:'PEONY',name:'로맨틱 작약형',common:'작약',aliases:['피오니'],scientific:'Paeonia lactiflora',family:'Paeoniaceae',category:'flower',role:'main',colors:['pink','white'],seasons:['spring'],marketSeasons:['spring'],scent:'midScent',traits:['romantic','pink','lovely','elegant','warm'],uses:['기념일','웨딩','고백'],meaning:'행복한 사랑, 풍요, 우아함의 이미지가 강해 감정 표현이 풍부한 선물에 잘 맞습니다.',desc:'풍성한 꽃송이와 부드러운 색감이 인상을 따뜻하고 로맨틱하게 만들어 줍니다.',palette:['#f5bdc9','#ef91aa','#ffd9df','#fff0e8','#9aac7d'],grad:'linear-gradient(145deg,#d94f82,#f5a7bb)',image:'https://upload.wikimedia.org/wikipedia/commons/b/be/Lactiflora1b.UME.jpg',imageSource:'Wikimedia Commons / Paeonia lactiflora'},
    {id:'rose',type:'ROSE',name:'클래식 장미형',common:'장미',aliases:['로즈'],scientific:'Rosa',family:'Rosaceae',category:'flower',role:'main',colors:['pink','red','white','yellow'],seasons:['spring','summer','autumn','winter'],marketSeasons:['allSeason'],scent:'highScent',traits:['romantic','warm','elegant','pink','vivid'],uses:['감사','사랑','축하'],meaning:'사랑, 감사, 존중을 폭넓게 표현할 수 있어 균형 잡힌 클래식 선물에 좋습니다.',desc:'색상 선택지가 넓고 조합성이 좋아 대부분의 성향과 상황을 안정적으로 받쳐 줍니다.',palette:['#e56f82','#f2a38f','#ffe1d6','#fff6ef','#8fa878'],grad:'linear-gradient(145deg,#c9475e,#f0a06e)',image:'https://upload.wikimedia.org/wikipedia/commons/e/e6/Rosa_rubiginosa_1.jpg',imageSource:'Wikimedia Commons / Rosa'},
    {id:'calla',type:'CALLA',name:'우아한 카라형',common:'카라',aliases:['칼라','콜라릴리'],scientific:'Zantedeschia aethiopica',family:'Araceae',category:'flower',role:'main',colors:['white','yellow'],seasons:['spring','summer'],marketSeasons:['spring','summer'],scent:'lowScent',traits:['elegant','white','calm','unique'],uses:['웨딩','승진','격식 있는 선물'],meaning:'순수함, 세련미, 존경의 이미지를 갖고 있어 단정한 인상을 줍니다.',desc:'긴 선과 여백이 살아 있어 미니멀하고 고급스러운 취향과 잘 맞습니다.',palette:['#ffffff','#f1eee5','#dfe3d4','#8b9a78','#c7c8bd'],grad:'linear-gradient(145deg,#7f8f79,#d7d8c8)',image:'https://upload.wikimedia.org/wikipedia/commons/f/f2/Arum_lily_%28Zantedeschia_aethiopica%29_%2846592567661%29.jpg',imageSource:'Wikimedia Commons / Zantedeschia aethiopica'},
    {id:'daisy',type:'DAISY',name:'싱그러운 데이지형',common:'데이지',aliases:['마가렛'],scientific:'Bellis perennis',family:'Asteraceae',category:'flower',role:'main',colors:['white','yellow'],seasons:['spring','summer'],marketSeasons:['spring','summer'],scent:'lowScent',traits:['fresh','yellow','natural','lovely'],uses:['새로운 시작','생일','가벼운 응원'],meaning:'희망, 순수함, 새로운 시작의 이미지가 강합니다.',desc:'작고 밝은 꽃송이가 경쾌한 리듬을 만들어 긍정적인 에너지를 전합니다.',palette:['#ffd45a','#f6a85d','#fff4bf','#ffffff','#89aa73'],grad:'linear-gradient(145deg,#f2a65a,#f7d56e)',image:'https://upload.wikimedia.org/wikipedia/commons/4/4b/Bellis_perennis_sl1.jpg',imageSource:'Wikimedia Commons / Bellis perennis'},
    {id:'lavender',type:'LAVENDER',name:'몽환적 라벤더형',common:'라벤더',aliases:[],scientific:'Lavandula angustifolia',family:'Lamiaceae',category:'flower',role:'main',colors:['purple'],seasons:['summer'],marketSeasons:['summer'],scent:'highScent',traits:['unique','purple','calm','elegant'],uses:['위로','셀프선물','취향 선물'],meaning:'평온함, 기다림, 섬세한 애정의 이미지를 줍니다.',desc:'향과 색감이 모두 선명해 조용하지만 오래 남는 분위기를 만듭니다.',palette:['#b79bd6','#8062b7','#e8dff1','#f6f0fb','#9aa79c'],grad:'linear-gradient(145deg,#8062b7,#c7a6dd)',image:'https://upload.wikimedia.org/wikipedia/commons/4/40/Lavandula_angustifolia_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-087.jpg',imageSource:'Wikimedia Commons / Lavandula angustifolia'},
    {id:'cosmos',type:'COSMOS',name:'내추럴 코스모스형',common:'코스모스',aliases:[],scientific:'Cosmos bipinnatus',family:'Asteraceae',category:'flower',role:'main',colors:['pink','white','purple'],seasons:['autumn'],marketSeasons:['autumn'],scent:'lowScent',traits:['natural','fresh','pink','warm'],uses:['일상 선물','산책 같은 데이트','부담 없는 위로'],meaning:'조화, 순정, 편안한 애정의 이미지가 있습니다.',desc:'들꽃 같은 선과 여백이 자연스럽고 편안한 매력을 살립니다.',palette:['#f3b1b9','#fff4ed','#d8c7b2','#91a878','#6f8c66'],grad:'linear-gradient(145deg,#8fa878,#f1b6a6)',image:'https://upload.wikimedia.org/wikipedia/commons/9/9c/Cosmos_bipinnatus_pink%2C_Burdwan%2C_West_Bengal%2C_India_10_01_2013.jpg',imageSource:'Wikimedia Commons / Cosmos bipinnatus'},
    {id:'tulip',type:'TULIP',name:'선명한 튤립형',common:'튤립',aliases:[],scientific:'Tulipa',family:'Liliaceae',category:'flower',role:'main',colors:['pink','yellow','white','purple'],seasons:['spring'],marketSeasons:['winter','spring'],scent:'lowScent',traits:['fresh','vivid','lovely','elegant'],uses:['봄 선물','고백','졸업'],meaning:'색상별 의미가 다양하고, 생기 있는 첫인상을 주는 꽃입니다.',desc:'단순한 형태와 선명한 색감이 새 출발의 느낌을 또렷하게 전달합니다.',palette:['#f36f8f','#ffcf55','#fff2dc','#7f5fb2','#7aa879'],grad:'linear-gradient(145deg,#e85d75,#f7c961)',image:'https://upload.wikimedia.org/wikipedia/commons/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG',imageSource:'Wikimedia Commons / Tulipa'},
    {id:'lisianthus',type:'LISIANTHUS',name:'부드러운 리시안셔스형',common:'리시안셔스',aliases:['유스토마'],scientific:'Eustoma grandiflorum',family:'Gentianaceae',category:'flower',role:'support',colors:['white','pink','purple'],seasons:['summer'],marketSeasons:['allSeason'],scent:'lowScent',traits:['elegant','lovely','calm','white'],uses:['웨딩','감사','은은한 축하'],meaning:'부드러운 감사와 우아한 애정을 표현하기 좋습니다.',desc:'장미처럼 겹겹이 피지만 더 가볍고 차분해서 조합 꽃으로 안정감이 큽니다.',palette:['#ffffff','#eadbf3','#d8b7cf','#f6e7ee','#8aa382'],grad:'linear-gradient(145deg,#9a83b7,#eadbf3)',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Eustoma%20grandiflorum%20purple%2002.jpg?width=900',imageSource:'Wikimedia Commons / Eustoma grandiflorum'},
    {id:'ranunculus',type:'RANUNCULUS',name:'겹겹의 라넌큘러스형',common:'라넌큘러스',aliases:[],scientific:'Ranunculus asiaticus',family:'Ranunculaceae',category:'flower',role:'support',colors:['pink','yellow','white'],seasons:['spring'],marketSeasons:['winter','spring'],scent:'lowScent',traits:['romantic','lovely','pink','warm'],uses:['기념일','봄 부케','생일'],meaning:'겹겹의 꽃잎이 매력과 따뜻한 호감을 표현합니다.',desc:'작약보다 작지만 밀도 있는 꽃잎으로 부케의 볼륨을 섬세하게 채웁니다.',palette:['#f7a6ba','#ffc8a6','#fff0e1','#f6d84f','#8fa878'],grad:'linear-gradient(145deg,#e76f93,#ffc27a)',image:'https://upload.wikimedia.org/wikipedia/commons/2/23/Persian_Buttercup_01.jpg',imageSource:'Wikimedia Commons / Ranunculus asiaticus'},
    {id:'sweetpea',type:'SWEETPEA',name:'여린 스위트피형',common:'스위트피',aliases:[],scientific:'Lathyrus odoratus',family:'Fabaceae',category:'flower',role:'support',colors:['pink','purple','white'],seasons:['spring'],marketSeasons:['winter','spring'],scent:'highScent',traits:['lovely','romantic','purple','natural'],uses:['고백','봄 선물','향기 부케'],meaning:'다정한 추억과 섬세한 애정을 전하기 좋습니다.',desc:'얇고 하늘거리는 꽃잎이 부케에 부드러운 움직임을 더합니다.',palette:['#f3b6cf','#c7a6dd','#fff2fb','#f9ded9','#93a978'],grad:'linear-gradient(145deg,#d879ac,#c7a6dd)',image:'https://upload.wikimedia.org/wikipedia/commons/d/d7/Sweet_Pea-7.jpg',imageSource:'Wikimedia Commons / Lathyrus odoratus'},
    {id:'freesia',type:'FREESIA',name:'향기로운 프리지아형',common:'프리지아',aliases:['후리지아'],scientific:'Freesia',family:'Iridaceae',category:'flower',role:'support',colors:['yellow','white','purple'],seasons:['spring'],marketSeasons:['winter','spring'],scent:'highScent',traits:['fresh','yellow','lovely','warm'],uses:['졸업','입학','봄 인사'],meaning:'밝은 응원과 설렘을 전하기 좋습니다.',desc:'가느다란 줄기와 맑은 향이 부케에 생기 있는 봄 느낌을 더합니다.',palette:['#ffd84f','#fff6c7','#ffffff','#91a878','#e4d6f3'],grad:'linear-gradient(145deg,#e7b83f,#fff0a6)',image:'https://upload.wikimedia.org/wikipedia/commons/3/3f/Freesia_refracta.jpg',imageSource:'Wikimedia Commons / Freesia'},
    {id:'hydrangea',type:'HYDRANGEA',name:'풍성한 수국형',common:'수국',aliases:[],scientific:'Hydrangea macrophylla',family:'Hydrangeaceae',category:'flower',role:'main',colors:['blue','purple','pink','white'],seasons:['summer'],marketSeasons:['summer'],scent:'lowScent',traits:['elegant','calm','romantic','purple'],uses:['여름 부케','웨딩','공간 장식'],meaning:'풍성한 마음과 섬세한 감정을 표현합니다.',desc:'큰 꽃송이가 부케의 면을 채워 차분하고 풍성한 인상을 만듭니다.',palette:['#a9c8e8','#c7a6dd','#f0c2d0','#ffffff','#8fa878'],grad:'linear-gradient(145deg,#82aeca,#c7a6dd)',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Hydrangea_macrophylla_-_Hortensia_hydrangea.jpg/960px-Hydrangea_macrophylla_-_Hortensia_hydrangea.jpg',imageSource:'Wikimedia Commons / Hydrangea macrophylla'},
    {id:'sunflower',type:'SUNFLOWER',name:'밝은 해바라기형',common:'해바라기',aliases:[],scientific:'Helianthus annuus',family:'Asteraceae',category:'flower',role:'main',colors:['yellow'],seasons:['summer'],marketSeasons:['summer'],scent:'lowScent',traits:['fresh','vivid','yellow','warm'],uses:['응원','여름 선물','개업 축하'],meaning:'밝은 에너지와 응원을 전합니다.',desc:'선명한 노란색과 큰 얼굴이 공간의 분위기를 단번에 환하게 만듭니다.',palette:['#f5b12c','#ffd55f','#5d7d3f','#fff6dc','#8fa878'],grad:'linear-gradient(145deg,#c98019,#ffd55f)',image:'https://upload.wikimedia.org/wikipedia/commons/4/40/Sunflower_sky_backdrop.jpg',imageSource:'Wikimedia Commons / Helianthus annuus'},
    {id:'chrysanthemum',type:'CHRYSANTHEMUM',name:'단정한 국화형',common:'국화',aliases:['소국','대국'],scientific:'Chrysanthemum',family:'Asteraceae',category:'flower',role:'support',colors:['white','yellow','pink','purple'],seasons:['autumn'],marketSeasons:['allSeason','autumn'],scent:'midScent',traits:['calm','elegant','natural','white'],uses:['가을 부케','행사 장식','단정한 선물'],meaning:'성실함과 깊은 마음을 표현합니다.',desc:'품종과 형태가 다양해 계절감과 볼륨을 조절하기 좋습니다.',palette:['#ffffff','#f7d35a','#d7a3c2','#8fa878','#f5efe4'],grad:'linear-gradient(145deg,#a99a62,#f7d35a)',image:'https://upload.wikimedia.org/wikipedia/commons/f/fa/Chrysanthemums.jpg',imageSource:'Wikimedia Commons / Chrysanthemum'},
    {id:'gerbera',type:'GERBERA',name:'경쾌한 거베라형',common:'거베라',aliases:[],scientific:'Gerbera jamesonii',family:'Asteraceae',category:'flower',role:'support',colors:['red','pink','yellow','white'],seasons:['spring','summer','autumn'],marketSeasons:['allSeason'],scent:'lowScent',traits:['vivid','fresh','lovely','yellow'],uses:['생일','축하','가벼운 선물'],meaning:'밝은 미소와 즐거움을 표현합니다.',desc:'명확한 원형 실루엣과 선명한 색감으로 포인트를 만들기 좋습니다.',palette:['#f15f69','#ffbd3e','#ffffff','#f5a6c3','#8fa878'],grad:'linear-gradient(145deg,#e85d75,#ffbd3e)',image:'https://upload.wikimedia.org/wikipedia/commons/3/36/Gerbera_jamesonii_Bolivia.jpg',imageSource:'Wikimedia Commons / Gerbera jamesonii'},
    {id:'carnation',type:'CARNATION',name:'다정한 카네이션형',common:'카네이션',aliases:[],scientific:'Dianthus caryophyllus',family:'Caryophyllaceae',category:'flower',role:'support',colors:['red','pink','white'],seasons:['spring'],marketSeasons:['allSeason','spring'],scent:'midScent',traits:['warm','romantic','pink','elegant'],uses:['감사','어버이날','스승의날'],meaning:'감사와 존경을 표현하는 대표 꽃입니다.',desc:'주름진 꽃잎이 부드러운 질감을 더하고 오래 가는 편입니다.',palette:['#d84f64','#f6a8ba','#ffffff','#f3e8e4','#8fa878'],grad:'linear-gradient(145deg,#b94255,#f6a8ba)',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Dianthus%20caryophyllus.JPG?width=900',imageSource:'Wikimedia Commons / Dianthus caryophyllus'},
    {id:'lily',type:'LILY',name:'고급스러운 백합형',common:'백합',aliases:['릴리'],scientific:'Lilium',family:'Liliaceae',category:'flower',role:'main',colors:['white','pink','yellow'],seasons:['summer'],marketSeasons:['allSeason','summer'],scent:'highScent',traits:['elegant','white','romantic','calm'],uses:['격식 있는 선물','웨딩','행사'],meaning:'순수함과 품격을 전합니다.',desc:'큰 꽃과 강한 향으로 존재감 있는 중심 꽃 역할을 합니다.',palette:['#ffffff','#f1ddd7','#f5d36b','#8fa878','#efece4'],grad:'linear-gradient(145deg,#b9b9a5,#ffffff)',image:'https://upload.wikimedia.org/wikipedia/commons/3/30/Lilium_candidum_1.jpg',imageSource:'Wikimedia Commons / Lilium'},
    {id:'baby-breath',type:'GYPSOPHILA',name:'섬세한 안개꽃형',common:'안개꽃',aliases:['안개'],scientific:'Gypsophila paniculata',family:'Caryophyllaceae',category:'flower',role:'support',colors:['white','pink'],seasons:['spring','summer'],marketSeasons:['allSeason'],scent:'lowScent',traits:['lovely','white','natural','calm'],uses:['필러','웨딩','가벼운 선물'],meaning:'순수하고 섬세한 마음을 표현합니다.',desc:'작은 꽃송이가 부케 사이사이를 부드럽게 연결합니다.',palette:['#ffffff','#f5dce8','#e7eadf','#91a878','#f6f1ea'],grad:'linear-gradient(145deg,#c7c8bd,#ffffff)',image:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Gypsophila_paniculata.jpg/960px-Gypsophila_paniculata.jpg',imageSource:'Wikimedia Commons / Gypsophila paniculata'},
    {id:'stock',type:'STOCK',name:'포근한 스토크형',common:'스토크',aliases:['비단향꽃무'],scientific:'Matthiola incana',family:'Brassicaceae',category:'flower',role:'support',colors:['pink','white','purple'],seasons:['winter','spring'],marketSeasons:['winter','spring'],scent:'highScent',traits:['romantic','lovely','calm','pink'],uses:['겨울 부케','봄 부케','향기 조합'],meaning:'포근한 애정과 기다림을 표현하기 좋습니다.',desc:'촘촘한 꽃대와 향이 차가운 계절 부케에 부드러움을 줍니다.',palette:['#f0b5c8','#ffffff','#c1a0d5','#e8e1d8','#8fa878'],grad:'linear-gradient(145deg,#a47cbc,#f0b5c8)',image:'https://upload.wikimedia.org/wikipedia/commons/f/f1/Matthiola_incana_flowers.jpg',imageSource:'Wikimedia Commons / Matthiola incana'}
  ],
  foliage: [
    {id:'eucalyptus',common:'유칼립투스',aliases:['실버달러','구니','블랙잭'],scientific:'Eucalyptus',category:'foliage',role:'greenery',colors:['green','white'],seasons:['allSeason'],scent:'midScent',traits:['natural','calm','elegant','fresh'],uses:['그린 소재','포장 포인트','향 보강'],desc:'은빛이 도는 잎과 향이 부케 전체의 균형을 잡는 소재입니다.',image:'https://upload.wikimedia.org/wikipedia/commons/4/4c/Eucalyptus_tereticornis_flowers%2C_capsules%2C_buds_and_foliage.jpeg',imageSource:'Wikimedia Commons / Eucalyptus'},
    {id:'olive',common:'올리브 잎',aliases:['올리브'],scientific:'Olea europaea',category:'foliage',role:'greenery',colors:['green','white'],seasons:['allSeason'],scent:'lowScent',traits:['elegant','calm','natural','white'],uses:['웨딩 소재','미니멀 부케','격식 있는 선물'],desc:'작고 단단한 잎이 흰 꽃과 잘 어울려 정돈된 실루엣을 만듭니다.',image:'https://upload.wikimedia.org/wikipedia/commons/8/84/Olivesfromjordan.jpg',imageSource:'Wikimedia Commons / Olea europaea'},
    {id:'green-grass',common:'그린 그라스',aliases:['그린그래스','베어그라스','스틸그래스'],scientific:'Xerophyllum tenax / floral grass',category:'foliage',role:'line',colors:['green'],seasons:['allSeason'],scent:'lowScent',traits:['fresh','natural','unique'],uses:['라인감','부케 외곽선','모던한 포인트'],desc:'길고 가는 선으로 부케의 방향성과 움직임을 만드는 소재입니다.',image:'https://upload.wikimedia.org/wikipedia/commons/8/87/Xerophyllum_tenax_7432.JPG',imageSource:'Wikimedia Commons / Xerophyllum tenax'},
    {id:'barley',common:'보리',aliases:['보리멸','보리사초','드라이 보리'],scientific:'Hordeum vulgare',category:'foliage',role:'texture',colors:['green','yellow'],seasons:['spring','summer','autumn'],scent:'lowScent',traits:['natural','warm','unique'],uses:['내추럴 질감','드라이 부케','들꽃 무드'],desc:'곡물 이삭의 질감으로 자연스럽고 따뜻한 분위기를 더합니다. 시장명은 매장마다 보리, 보리사초, 보리멸처럼 다르게 쓰일 수 있어 alias로 관리합니다.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Hordeum%20vulgare%20%28hooded%202-row%20barley%29%20%2821687323138%29.jpg?width=900',imageSource:'Wikimedia Commons / Hordeum vulgare'},
    {id:'ruscus',common:'루스커스',aliases:['이스라엘 루스커스','이탈리안 루스커스'],scientific:'Ruscus',category:'foliage',role:'greenery',colors:['green'],seasons:['allSeason'],scent:'lowScent',traits:['elegant','natural','calm'],uses:['부케 라인','그린 베이스','화병 장식'],desc:'단단하고 길게 뻗는 잎으로 형태 유지가 좋아 기본 그린 소재로 쓰입니다.',image:'https://upload.wikimedia.org/wikipedia/commons/4/43/Ruscus_aculeatus0.jpg',imageSource:'Wikimedia Commons / Ruscus aculeatus'},
    {id:'asparagus',common:'아스파라거스 잎',aliases:['미리오클라두스','아스파라거스'],scientific:'Asparagus',category:'foliage',role:'texture',colors:['green'],seasons:['allSeason'],scent:'lowScent',traits:['natural','lovely','fresh'],uses:['잔잔한 질감','필러','가벼운 그린'],desc:'가늘고 섬세한 잎결이 부케를 부드럽게 풀어 줍니다.',image:'https://upload.wikimedia.org/wikipedia/commons/9/98/Asparagus_setaceus.jpg',imageSource:'Wikimedia Commons / Asparagus setaceus'},
    {id:'pittosporum',common:'피토스포룸',aliases:['피토'],scientific:'Pittosporum tobira',category:'foliage',role:'greenery',colors:['green','white'],seasons:['allSeason'],scent:'lowScent',traits:['fresh','natural','elegant'],uses:['베이스 그린','볼륨 보강','밝은 그린'],desc:'둥근 잎과 밝은 무늬가 부케에 깨끗한 그린 볼륨을 더합니다.',image:'https://upload.wikimedia.org/wikipedia/commons/d/d5/Pittosporum_tobira_variegata.jpg',imageSource:'Wikimedia Commons / Pittosporum tobira'},
    {id:'leatherleaf',common:'레더잎',aliases:['레더팜','레더리프'],scientific:'Rumohra adiantiformis',category:'foliage',role:'greenery',colors:['green'],seasons:['allSeason'],scent:'lowScent',traits:['natural','calm'],uses:['기본 그린','행사 장식','볼륨 보강'],desc:'튼튼한 잎과 넓은 면으로 하단 볼륨을 잡아 주는 실용적인 소재입니다.',image:'https://upload.wikimedia.org/wikipedia/commons/5/57/Rumohra_adiantiformis.jpg',imageSource:'Wikimedia Commons / Rumohra adiantiformis'},
    {id:'monstera',common:'몬스테라 잎',aliases:['몬스테라'],scientific:'Monstera deliciosa',category:'foliage',role:'statement',colors:['green'],seasons:['allSeason'],scent:'lowScent',traits:['unique','vivid','natural'],uses:['트로피컬 포인트','큰 면 장식','촬영용 부케'],desc:'큰 잎의 형태감이 강해 한두 장만으로도 시각적 포인트를 만듭니다.',image:'https://upload.wikimedia.org/wikipedia/commons/3/33/Monstera_deliciosa2.jpg',imageSource:'Wikimedia Commons / Monstera deliciosa'}
  ],
  seasonMarketGuide: {
    spring: ['튤립','프리지아','라넌큘러스','스위트피','작약','카라','아이리스','안개꽃','카네이션','스토크'],
    summer: ['수국','해바라기','백합','리시안셔스','델피늄','라벤더','장미','거베라','카라','글라디올러스'],
    autumn: ['국화','소국','코스모스','맨드라미','천일홍','스타티스','다알리아','장미','거베라','백합'],
    winter: ['튤립','라넌큘러스','스위트피','스토크','아네모네','프리지아','장미','국화','안개꽃','백합'],
    foliage: ['유칼립투스','올리브 잎','그린 그라스','보리','루스커스','아스파라거스 잎','피토스포룸','레더잎','몬스테라 잎']
  }
};

const colorVariantMap = {
  peony: [
    {name:'연핑크',hex:'#f5bdc9'}, {name:'진핑크',hex:'#e46f9a'}, {name:'화이트',hex:'#fff7f4'}, {name:'코랄',hex:'#f0a08a'}, {name:'버건디',hex:'#9b2f4c'}
  ],
  rose: [
    {name:'레드',hex:'#c83f4a'}, {name:'핑크',hex:'#f08aa5'}, {name:'화이트',hex:'#fff8ef'}, {name:'옐로우',hex:'#ffd35a'}, {name:'오렌지',hex:'#f28b43'}, {name:'라벤더',hex:'#b89ad8'}
  ],
  calla: [
    {name:'화이트',hex:'#ffffff'}, {name:'옐로우',hex:'#f4d15f'}, {name:'핑크',hex:'#e9a2ba'}, {name:'퍼플',hex:'#6f4a8e'}, {name:'버건디',hex:'#5b1f35'}
  ],
  daisy: [
    {name:'화이트',hex:'#ffffff'}, {name:'옐로우',hex:'#f8cc3b'}, {name:'핑크',hex:'#f3a9bd'}
  ],
  lavender: [
    {name:'라벤더',hex:'#9c82c8'}, {name:'딥퍼플',hex:'#6f55a6'}, {name:'블루퍼플',hex:'#7d85c8'}
  ],
  cosmos: [
    {name:'핑크',hex:'#f2a4bd'}, {name:'화이트',hex:'#fff8f2'}, {name:'자주',hex:'#b14673'}, {name:'연보라',hex:'#c8a7d8'}
  ],
  tulip: [
    {name:'레드',hex:'#d83f4c'}, {name:'핑크',hex:'#f78cab'}, {name:'옐로우',hex:'#ffd13e'}, {name:'화이트',hex:'#fff8ef'}, {name:'퍼플',hex:'#7650a6'}, {name:'오렌지',hex:'#f28735'}
  ],
  lisianthus: [
    {name:'화이트',hex:'#ffffff'}, {name:'라벤더',hex:'#c8addd'}, {name:'핑크',hex:'#efb5c8'}, {name:'그린',hex:'#cbd8b6'}, {name:'퍼플',hex:'#7e5fa5'}
  ],
  ranunculus: [
    {name:'핑크',hex:'#f19ab4'}, {name:'화이트',hex:'#fff7ed'}, {name:'옐로우',hex:'#ffd253'}, {name:'오렌지',hex:'#f18b42'}, {name:'레드',hex:'#c74b55'}
  ],
  sweetpea: [
    {name:'핑크',hex:'#f3b6cf'}, {name:'라벤더',hex:'#c7a6dd'}, {name:'화이트',hex:'#ffffff'}, {name:'살구',hex:'#f4b98f'}, {name:'퍼플',hex:'#7a58a6'}
  ],
  freesia: [
    {name:'옐로우',hex:'#ffd84f'}, {name:'화이트',hex:'#ffffff'}, {name:'퍼플',hex:'#b79bd6'}, {name:'핑크',hex:'#f2aac0'}
  ],
  hydrangea: [
    {name:'블루',hex:'#9fc3e6'}, {name:'라벤더',hex:'#c4a6dc'}, {name:'핑크',hex:'#efb7c6'}, {name:'화이트',hex:'#ffffff'}, {name:'그린',hex:'#b9cfaa'}
  ],
  sunflower: [
    {name:'옐로우',hex:'#f5b12c'}, {name:'골드',hex:'#d9921d'}, {name:'브라운',hex:'#7b4b24'}
  ],
  chrysanthemum: [
    {name:'화이트',hex:'#ffffff'}, {name:'옐로우',hex:'#f7d35a'}, {name:'핑크',hex:'#d7a3c2'}, {name:'퍼플',hex:'#8d67a9'}, {name:'그린',hex:'#9fbe78'}
  ],
  gerbera: [
    {name:'레드',hex:'#d94b56'}, {name:'핑크',hex:'#f28ca8'}, {name:'옐로우',hex:'#ffc847'}, {name:'오렌지',hex:'#f0803f'}, {name:'화이트',hex:'#fff8ef'}
  ],
  carnation: [
    {name:'레드',hex:'#d84f64'}, {name:'핑크',hex:'#f6a8ba'}, {name:'화이트',hex:'#ffffff'}, {name:'코랄',hex:'#f19b85'}, {name:'퍼플',hex:'#9f6db0'}
  ],
  lily: [
    {name:'화이트',hex:'#ffffff'}, {name:'핑크',hex:'#f1a9b8'}, {name:'옐로우',hex:'#f5d36b'}, {name:'오렌지',hex:'#ed8b3a'}
  ],
  'baby-breath': [
    {name:'화이트',hex:'#ffffff'}, {name:'핑크',hex:'#f5c1d0'}
  ],
  stock: [
    {name:'핑크',hex:'#f0b5c8'}, {name:'화이트',hex:'#ffffff'}, {name:'퍼플',hex:'#a47cbc'}, {name:'크림',hex:'#f4ead8'}
  ]
};

const featureTagMap = {
  peony:['largeBloom','roundBloom','softPetal','volume','premium','wedding'],
  rose:['mediumBloom','classic','layeredPetal','longLasting','giftable','allPurpose'],
  calla:['linear','minimal','sculptural','premium','wedding','lowVolume'],
  daisy:['smallBloom','casual','lightweight','fieldMood','cheerful'],
  lavender:['spike','fragrant','driedFriendly','calming','linear'],
  cosmos:['fieldMood','airy','thinStem','casual','naturalTexture'],
  tulip:['cupShape','cleanLine','springMood','simple','softStem'],
  lisianthus:['layeredPetal','softPetal','wedding','longLasting','mediumBloom'],
  ranunculus:['layeredPetal','roundBloom','softPetal','springMood','romanticVolume'],
  sweetpea:['airy','softPetal','fragrant','thinStem','delicate'],
  freesia:['fragrant','linear','springMood','lightweight','cheerful'],
  hydrangea:['largeBloom','volume','roundBloom','softTone','summerMood'],
  sunflower:['largeBloom','statement','cheerful','summerMood','casual'],
  chrysanthemum:['longLasting','mediumBloom','structured','autumnMood','allPurpose'],
  gerbera:['statement','simple','cheerful','vividPoint','roundBloom'],
  carnation:['longLasting','ruffled','mediumBloom','giftable','warmMood'],
  lily:['largeBloom','fragrant','premium','formal','statement'],
  'baby-breath':['filler','smallBloom','airy','wedding','softTone'],
  stock:['fragrant','spike','softTone','winterMood','volume']
};

const subtypeMap = {
  ranunculus: [
    {
      id:'ranunculus-classic',
      name:'클래식 라넌큘러스',
      aliases:['일반 라넌큘러스'],
      desc:'겹겹이 조밀한 꽃잎과 둥근 볼륨감이 강해 로맨틱하고 풍성한 조합에 잘 맞습니다.',
      colors:['핑크','화이트','옐로우','오렌지','레드'],
      matchTags:['layeredPetal','roundBloom','romanticVolume','softPetal','pink']
    },
    {
      id:'butterfly-ranunculus',
      name:'버터플라이 라넌큘러스',
      aliases:['버터플라이 라넌'],
      desc:'얇고 반짝이는 홑겹 꽃잎이 가볍게 흔들려 여백 있는 부케나 감각적인 조합에 좋습니다.',
      colors:['화이트','크림','핑크','살몬','옐로우'],
      matchTags:['airy','lightweight','delicate','unique','movement','softTone']
    },
    {
      id:'cloni-ranunculus',
      name:'클루니 라넌큘러스',
      aliases:['클로니 라넌큘러스','Cloni ranunculus'],
      desc:'꽃송이가 크고 고급스러운 계열로 웨딩, 기념일, 프리미엄 부케의 중심감을 보강합니다.',
      colors:['화이트','핑크','피치','레드','버건디'],
      matchTags:['largeBloom','premium','wedding','volume','formal']
    },
    {
      id:'hanoi-ranunculus',
      name:'하노이 라넌큘러스',
      aliases:['하노이 라넌'],
      desc:'크림빛과 연핑크가 섞인 부드러운 톤으로 차분하고 우아한 파스텔 조합에 잘 맞습니다.',
      colors:['아이보리','연핑크','크림','블러시'],
      matchTags:['softTone','elegant','calm','white','pink','wedding']
    },
    {
      id:'ponpon-ranunculus',
      name:'폰폰 라넌큘러스',
      aliases:['폰폰 라넌'],
      desc:'불규칙하고 입체적인 꽃잎 질감이 독특해서 포인트감 있는 취향형 부케에 어울립니다.',
      colors:['그린','핑크','퍼플','화이트','버건디'],
      matchTags:['unique','statement','ruffled','sculptural','vividPoint']
    }
  ],
  tulip: [
    {
      id:'single-tulip',
      name:'싱글 튤립',
      aliases:['일반 튤립'],
      desc:'단정한 컵 형태와 깨끗한 선이 살아 있어 산뜻하고 미니멀한 봄 부케에 좋습니다.',
      colors:['레드','핑크','옐로우','화이트','퍼플'],
      matchTags:['cupShape','simple','springMood','cleanLine','fresh']
    },
    {
      id:'double-tulip',
      name:'겹튤립',
      aliases:['더블 튤립'],
      desc:'겹꽃잎과 풍성한 형태로 로맨틱한 봄 부케에 더 부드러운 볼륨을 줍니다.',
      colors:['핑크','화이트','피치','옐로우','퍼플'],
      matchTags:['layeredPetal','softPetal','romanticVolume','springMood','lovely']
    }
  ],
  rose: [
    {
      id:'garden-rose',
      name:'가든 로즈',
      aliases:['정원장미'],
      desc:'풍성한 겹꽃잎과 향이 있는 품종이 많아 프리미엄 로맨틱 조합에 잘 어울립니다.',
      colors:['핑크','크림','피치','화이트','레드'],
      matchTags:['premium','layeredPetal','fragrant','romanticVolume','wedding']
    },
    {
      id:'spray-rose',
      name:'스프레이 장미',
      aliases:['미니장미'],
      desc:'작은 꽃송이가 여러 개 달려 조합 꽃으로 리듬감과 사랑스러운 디테일을 만듭니다.',
      colors:['핑크','화이트','옐로우','레드'],
      matchTags:['smallBloom','lovely','giftable','filler','softTone']
    }
  ],
  peony: [
    {
      id:'double-peony',
      name:'겹작약',
      aliases:['더블 작약'],
      desc:'풍성하게 겹친 꽃잎이 작약 특유의 로맨틱한 볼륨을 가장 잘 보여 주는 타입입니다.',
      colors:['연핑크','진핑크','화이트','코랄'],
      matchTags:['largeBloom','romanticVolume','volume','softPetal','wedding']
    },
    {
      id:'coral-peony',
      name:'코랄 작약',
      aliases:['코랄 피오니'],
      desc:'피치와 코랄 톤이 살아 있어 따뜻하고 생기 있는 기념일 부케에 잘 어울립니다.',
      colors:['코랄','피치','살몬'],
      matchTags:['warm','warmMood','pink','cheerful','premium']
    }
  ],
  calla: [
    {
      id:'standard-calla',
      name:'스탠다드 카라',
      aliases:['화이트 카라'],
      desc:'긴 줄기와 깨끗한 화이트 라인이 살아 있어 웨딩과 격식 있는 선물에 좋습니다.',
      colors:['화이트','크림'],
      matchTags:['linear','minimal','formal','white','wedding']
    },
    {
      id:'mini-calla',
      name:'미니 카라',
      aliases:['컬러 카라'],
      desc:'작고 선명한 컬러감으로 모던한 포인트를 만들기 쉬운 타입입니다.',
      colors:['옐로우','핑크','퍼플','버건디'],
      matchTags:['unique','sculptural','vividPoint','lowVolume','elegant']
    }
  ],
  daisy: [
    {
      id:'marguerite-daisy',
      name:'마가렛 데이지',
      aliases:['마가렛'],
      desc:'흰 꽃잎과 노란 중심이 밝고 편안해서 가벼운 응원 부케에 잘 맞습니다.',
      colors:['화이트','옐로우'],
      matchTags:['fieldMood','cheerful','casual','simple','fresh']
    },
    {
      id:'pink-daisy',
      name:'핑크 데이지',
      aliases:['핑크 마가렛'],
      desc:'데이지의 산뜻함에 사랑스러운 색감을 더한 타입입니다.',
      colors:['핑크','화이트'],
      matchTags:['lovely','pink','smallBloom','softTone','casual']
    }
  ],
  lavender: [
    {
      id:'english-lavender',
      name:'잉글리시 라벤더',
      aliases:['라반딘'],
      desc:'향과 보랏빛 스파이크가 선명해 차분한 향기 부케에 잘 어울립니다.',
      colors:['라벤더','블루퍼플'],
      matchTags:['fragrant','spike','calming','purple','linear']
    },
    {
      id:'dried-lavender',
      name:'드라이 라벤더',
      aliases:['드라이용 라벤더'],
      desc:'말린 뒤에도 색과 향이 남아 오래 두는 선물이나 내추럴 부케에 좋습니다.',
      colors:['딥퍼플','그레이퍼플'],
      matchTags:['driedFriendly','naturalTexture','calm','unique','fragrant']
    }
  ],
  cosmos: [
    {
      id:'single-cosmos',
      name:'홑코스모스',
      aliases:['싱글 코스모스'],
      desc:'가볍고 긴 줄기감이 살아 있어 들꽃 같은 가을 부케에 잘 맞습니다.',
      colors:['핑크','화이트','자주'],
      matchTags:['fieldMood','airy','thinStem','casual','autumnMood']
    },
    {
      id:'chocolate-cosmos',
      name:'초콜릿 코스모스',
      aliases:['초코 코스모스'],
      desc:'깊은 버건디 톤으로 차분하고 개성 있는 가을 포인트를 만듭니다.',
      colors:['버건디','브라운레드'],
      matchTags:['unique','warmMood','autumnMood','statement','calm']
    }
  ],
  lisianthus: [
    {
      id:'double-lisianthus',
      name:'더블 리시안셔스',
      aliases:['겹리시안셔스'],
      desc:'장미처럼 겹겹이 피지만 더 가벼워 웨딩과 감사 부케의 보조 꽃으로 안정적입니다.',
      colors:['화이트','라벤더','핑크','그린'],
      matchTags:['layeredPetal','softPetal','wedding','longLasting','elegant']
    },
    {
      id:'frill-lisianthus',
      name:'프릴 리시안셔스',
      aliases:['프릴 유스토마'],
      desc:'물결지는 꽃잎 가장자리가 섬세해서 부드러운 파스텔 조합에 잘 어울립니다.',
      colors:['화이트','핑크','퍼플'],
      matchTags:['ruffled','softTone','delicate','lovely','romantic']
    }
  ],
  sweetpea: [
    {
      id:'spencer-sweetpea',
      name:'스펜서 스위트피',
      aliases:['프릴 스위트피'],
      desc:'프릴감 있는 얇은 꽃잎이 여백과 움직임을 만들어 봄 부케를 부드럽게 풀어 줍니다.',
      colors:['핑크','라벤더','화이트','살구'],
      matchTags:['airy','delicate','softPetal','fragrant','springMood']
    },
    {
      id:'pastel-sweetpea',
      name:'파스텔 스위트피',
      aliases:['파스텔 믹스 스위트피'],
      desc:'연한 핑크와 라벤더가 섞여 로맨틱하면서도 부담 없는 향기 조합에 좋습니다.',
      colors:['연핑크','라벤더','크림'],
      matchTags:['softTone','lovely','romantic','pink','fragrant']
    }
  ],
  freesia: [
    {
      id:'yellow-freesia',
      name:'옐로우 프리지아',
      aliases:['노랑 프리지아'],
      desc:'맑은 노란색과 향이 강해 졸업, 입학, 새 출발 선물에 잘 맞습니다.',
      colors:['옐로우'],
      matchTags:['yellow','cheerful','springMood','fragrant','fresh']
    },
    {
      id:'white-freesia',
      name:'화이트 프리지아',
      aliases:['흰 프리지아'],
      desc:'프리지아의 향을 유지하면서 더 깨끗하고 단정한 인상을 줍니다.',
      colors:['화이트','크림'],
      matchTags:['white','elegant','calm','fragrant','linear']
    }
  ],
  hydrangea: [
    {
      id:'mophead-hydrangea',
      name:'홉헤드 수국',
      aliases:['볼수국'],
      desc:'둥글고 큰 꽃송이로 부케의 면과 볼륨을 확실하게 채우는 타입입니다.',
      colors:['블루','라벤더','핑크','화이트'],
      matchTags:['largeBloom','volume','roundBloom','summerMood','softTone']
    },
    {
      id:'antique-hydrangea',
      name:'앤티크 수국',
      aliases:['그린 수국'],
      desc:'그린과 빈티지 톤이 섞여 차분한 여름/가을 전환기 조합에 좋습니다.',
      colors:['그린','라벤더','핑크'],
      matchTags:['calm','green','elegant','softTone','naturalTexture']
    }
  ],
  sunflower: [
    {
      id:'standard-sunflower',
      name:'스탠다드 해바라기',
      aliases:['일반 해바라기'],
      desc:'큰 노란 얼굴과 갈색 중심이 선명해 응원과 축하 메시지를 강하게 전달합니다.',
      colors:['옐로우','브라운'],
      matchTags:['largeBloom','statement','cheerful','summerMood','yellow']
    },
    {
      id:'teddy-sunflower',
      name:'테디베어 해바라기',
      aliases:['겹해바라기'],
      desc:'복슬한 겹꽃 형태로 해바라기의 밝은 인상을 더 귀엽고 부드럽게 만듭니다.',
      colors:['골드','옐로우'],
      matchTags:['layeredPetal','lovely','cheerful','unique','roundBloom']
    }
  ],
  chrysanthemum: [
    {
      id:'spray-chrysanthemum',
      name:'스프레이 국화',
      aliases:['소국'],
      desc:'작은 꽃이 여러 송이 달려 가을 부케의 리듬과 필러감을 만들기 좋습니다.',
      colors:['화이트','옐로우','핑크','퍼플'],
      matchTags:['smallBloom','filler','autumnMood','longLasting','natural']
    },
    {
      id:'pompon-chrysanthemum',
      name:'폼폰 국화',
      aliases:['폼폼 국화'],
      desc:'둥근 공 모양의 꽃송이가 귀엽고 단정한 포인트를 줍니다.',
      colors:['화이트','옐로우','그린','핑크'],
      matchTags:['roundBloom','structured','cheerful','mediumBloom','longLasting']
    },
    {
      id:'spider-chrysanthemum',
      name:'스파이더 국화',
      aliases:['스파이더맘'],
      desc:'가늘게 뻗는 꽃잎이 독특해서 감각적인 가을 포인트로 좋습니다.',
      colors:['화이트','퍼플','옐로우','그린'],
      matchTags:['unique','linear','statement','autumnMood','sculptural']
    }
  ],
  gerbera: [
    {
      id:'standard-gerbera',
      name:'스탠다드 거베라',
      aliases:['일반 거베라'],
      desc:'명확한 원형과 선명한 색감이 축하 부케의 포인트 역할을 합니다.',
      colors:['레드','핑크','옐로우','오렌지','화이트'],
      matchTags:['statement','simple','cheerful','vividPoint','roundBloom']
    },
    {
      id:'spider-gerbera',
      name:'스파이더 거베라',
      aliases:['파스타 거베라'],
      desc:'가늘고 긴 꽃잎이 독특해서 평범하지 않은 밝은 포인트를 만들기 좋습니다.',
      colors:['핑크','옐로우','오렌지','화이트'],
      matchTags:['unique','linear','vividPoint','statement','fresh']
    }
  ],
  carnation: [
    {
      id:'standard-carnation',
      name:'스탠다드 카네이션',
      aliases:['일반 카네이션'],
      desc:'한 송이 중심감과 주름진 질감이 있어 감사 선물의 클래식한 인상을 줍니다.',
      colors:['레드','핑크','화이트','코랄'],
      matchTags:['giftable','ruffled','warmMood','mediumBloom','longLasting']
    },
    {
      id:'spray-carnation',
      name:'스프레이 카네이션',
      aliases:['미니 카네이션'],
      desc:'작은 꽃송이가 여러 개 달려 조합 꽃으로 리듬감과 따뜻함을 더합니다.',
      colors:['핑크','화이트','코랄','퍼플'],
      matchTags:['smallBloom','filler','lovely','giftable','softTone']
    }
  ],
  lily: [
    {
      id:'oriental-lily',
      name:'오리엔탈 백합',
      aliases:['오리엔탈 릴리'],
      desc:'큰 꽃과 강한 향으로 품격 있는 선물과 행사 부케에 잘 어울립니다.',
      colors:['화이트','핑크'],
      matchTags:['largeBloom','fragrant','premium','formal','statement']
    },
    {
      id:'asiatic-lily',
      name:'아시안틱 백합',
      aliases:['아시아틱 릴리'],
      desc:'색상이 선명하고 비교적 산뜻해 여름 축하 부케에 쓰기 좋습니다.',
      colors:['옐로우','오렌지','핑크','화이트'],
      matchTags:['vividPoint','summerMood','cheerful','largeBloom','fresh']
    }
  ],
  'baby-breath': [
    {
      id:'million-star-gypsophila',
      name:'밀리언스타 안개꽃',
      aliases:['밀리언스타'],
      desc:'작고 촘촘한 흰 꽃이 부케 사이를 섬세하게 연결하는 대표 필러 타입입니다.',
      colors:['화이트'],
      matchTags:['filler','smallBloom','airy','wedding','white']
    },
    {
      id:'pink-gypsophila',
      name:'핑크 안개꽃',
      aliases:['염색 안개꽃','핑크 안개'],
      desc:'화이트 필러보다 더 사랑스러운 톤을 만들고 싶을 때 쓰기 좋은 타입입니다.',
      colors:['핑크'],
      matchTags:['pink','lovely','softTone','filler','smallBloom']
    }
  ],
  stock: [
    {
      id:'column-stock',
      name:'컬럼 스토크',
      aliases:['겹스토크'],
      desc:'촘촘한 꽃대와 향이 있어 겨울-봄 부케의 볼륨과 향을 동시에 채웁니다.',
      colors:['핑크','화이트','퍼플','크림'],
      matchTags:['fragrant','spike','volume','winterMood','softTone']
    },
    {
      id:'spray-stock',
      name:'스프레이 스토크',
      aliases:['스프레이 비단향꽃무'],
      desc:'조금 더 가볍게 퍼지는 꽃대감으로 부드러운 보조 꽃 역할에 좋습니다.',
      colors:['화이트','핑크','라벤더'],
      matchTags:['airy','fragrant','softTone','delicate','springMood']
    }
  ]
};

const foliageFeatureTagMap = {
  eucalyptus:['silverGreen','scentedGreen','roundLeaf','modernGreen'],
  olive:['minimalGreen','smallLeaf','weddingGreen','calmGreen'],
  'green-grass':['linear','thinLine','modernGreen','movement'],
  barley:['grainTexture','driedFriendly','naturalTexture','warmMood'],
  ruscus:['linear','longLasting','baseGreen','structured'],
  asparagus:['airy','fineTexture','softGreen','filler'],
  pittosporum:['baseGreen','roundLeaf','brightGreen','volume'],
  leatherleaf:['baseGreen','structured','longLasting','volume'],
  monstera:['statement','largeLeaf','tropical','boldGreen']
};

const subtypeImageMap = {
  'butterfly-ranunculus': {
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/%E6%AF%9B%E8%8E%A8%E5%B1%AC%20Ranunculus%20Butterfly%20%27Artemis%27%20-%E6%97%A5%E6%9C%AC%E4%BA%AC%E9%83%BD%E6%A4%8D%E7%89%A9%E5%9C%92%20Kyoto%20Botanical%20Garden%2C%20Japan-%20%2841621318221%29.jpg?width=900",
    imageSource:"Wikimedia Commons / Ranunculus Butterfly 'Artemis'"
  },
  'hanoi-ranunculus': {
    image:'https://florabundance.com/wp-content/uploads/2018/05/RANCLH-HANOI-BLUSH-RANUNCULUS.jpg',
    imageSource:'Florabundance / Cloni Hanoi-blush Ranunculus'
  },
  'cloni-ranunculus': {
    image:'https://florabundance.com/wp-content/uploads/2018/05/RANCLH-HANOI-BLUSH-RANUNCULUS.jpg',
    imageSource:'Florabundance / Cloni Hanoi-blush Ranunculus'
  },
  'coral-peony': {
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Paeonia%20%27Coral%20Charm%27%205%202021%20xPeony-%20%2851208466155%29.jpg?width=900",
    imageSource:"Wikimedia Commons / Paeonia 'Coral Charm'"
  },
  'double-peony': {
    image:'https://upload.wikimedia.org/wikipedia/commons/b/be/Lactiflora1b.UME.jpg',
    imageSource:'Wikimedia Commons / Paeonia lactiflora'
  },
  'garden-rose': {
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Rosa%20Old%20Blush%202zz.jpg?width=900',
    imageSource:"Wikimedia Commons / Rosa 'Old Blush'"
  },
  'spray-rose': {
    image:'https://cdn.pixabay.com/photo/2013/07/21/13/00/rose-165819_1280.jpg',
    imageSource:'Pixabay / spray rose reference'
  },
  'million-star-gypsophila': {
    image:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Gypsophila_paniculata.jpg/960px-Gypsophila_paniculata.jpg',
    imageSource:'Wikimedia Commons / Gypsophila paniculata'
  },
  'pink-gypsophila': {
    image:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Gypsophila_paniculata.jpg/960px-Gypsophila_paniculata.jpg',
    imageSource:'Wikimedia Commons / Gypsophila paniculata'
  },
  'column-stock': {
    image:'https://upload.wikimedia.org/wikipedia/commons/f/f1/Matthiola_incana_flowers.jpg',
    imageSource:'Wikimedia Commons / Matthiola incana'
  },
  'spray-stock': {
    image:'https://upload.wikimedia.org/wikipedia/commons/f/f1/Matthiola_incana_flowers.jpg',
    imageSource:'Wikimedia Commons / Matthiola incana'
  },
  'mophead-hydrangea': {
    image:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Hydrangea_macrophylla_-_Hortensia_hydrangea.jpg/960px-Hydrangea_macrophylla_-_Hortensia_hydrangea.jpg',
    imageSource:'Wikimedia Commons / Hydrangea macrophylla mophead'
  },
  'antique-hydrangea': {
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Bigleaf%20Hydrangea%20Hydrangea%20macrophylla%20%27Tokyo%20Delight%27%20Dried%20Flower%202569px.jpg?width=900",
    imageSource:"Wikimedia Commons / Hydrangea 'Tokyo Delight'"
  },
  'spider-chrysanthemum': {
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Green%20Spider%20Chrysanthemum%20%2832164947763%29.jpg?width=900',
    imageSource:'Wikimedia Commons / Green Spider Chrysanthemum'
  },
  'asiatic-lily': {
    image:'https://commons.wikimedia.org/wiki/Special:FilePath/Asiatic%20Lily%20%2835742795022%29.jpg?width=900',
    imageSource:'Wikimedia Commons / Asiatic Lily'
  },
  'double-lisianthus': {
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Eustoma%20grandiflorum%20%27Echo%20Blue%27%20JRVdH%2001.jpg?width=900",
    imageSource:"Wikimedia Commons / Eustoma 'Echo Blue'"
  }
};

const extraTraitNames = {
  largeBloom:'큰 꽃송이', mediumBloom:'중간 꽃송이', smallBloom:'작은 꽃송이',
  roundBloom:'둥근 형태', cupShape:'컵 형태', spike:'꽃대형', linear:'선적인 형태',
  layeredPetal:'겹꽃잎', softPetal:'부드러운 꽃잎', ruffled:'주름진 질감',
  volume:'풍성한 볼륨', romanticVolume:'로맨틱한 볼륨', lowVolume:'절제된 볼륨',
  airy:'여백 있는', lightweight:'가벼운', delicate:'섬세한',
  classic:'클래식', minimal:'미니멀', sculptural:'구조적인', statement:'포인트감',
  premium:'고급스러운', formal:'격식 있는', casual:'캐주얼한',
  wedding:'웨딩', giftable:'선물용', allPurpose:'범용성 좋은',
  fieldMood:'들꽃 무드', springMood:'봄 느낌', summerMood:'여름 느낌',
  autumnMood:'가을 느낌', winterMood:'겨울 느낌', warmMood:'따뜻한 무드',
  cheerful:'경쾌한', calming:'차분한', vividPoint:'선명한 포인트',
  softTone:'부드러운 톤', simple:'단순한 실루엣', structured:'정돈된 구조',
  longLasting:'오래가는', driedFriendly:'드라이 가능', filler:'필러',
  silverGreen:'실버 그린', scentedGreen:'향 있는 그린', roundLeaf:'둥근 잎',
  modernGreen:'모던 그린', minimalGreen:'미니멀 그린', smallLeaf:'작은 잎',
  weddingGreen:'웨딩 그린', calmGreen:'차분한 그린', thinLine:'가는 선',
  movement:'움직임', grainTexture:'곡물 질감', naturalTexture:'자연 질감',
  baseGreen:'기본 그린', fineTexture:'잔잔한 질감', softGreen:'부드러운 그린',
  brightGreen:'밝은 그린', largeLeaf:'큰 잎', tropical:'트로피컬', boldGreen:'강한 그린'
};

Object.assign(extraTraitNames, {
  fragrant:'향기로운',
  thinStem:'가는 줄기',
  cleanLine:'깨끗한 선',
  softStem:'부드러운 줄기'
});

Object.assign(window.FloraData.traitNames, extraTraitNames);
window.FloraData.flowers.forEach(item => {
  item.colorVariants = colorVariantMap[item.id] || item.colors.map(color => ({name: window.FloraData.traitNames[color] || color, hex: '#cccccc'}));
  item.featureTags = featureTagMap[item.id] || [];
  item.subtypes = (subtypeMap[item.id] || []).map(subtype => ({...subtype, ...(subtypeImageMap[subtype.id] || {})}));
});
window.FloraData.foliage.forEach(item => {
  item.colorVariants = item.colors.map(color => ({name: window.FloraData.traitNames[color] || color, hex: color === 'green' ? '#7f9a62' : '#f5f5ef'}));
  item.featureTags = foliageFeatureTagMap[item.id] || [];
});
