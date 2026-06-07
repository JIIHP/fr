# 꽃시장 후보 꽃 세부 타입 리서치

`docs/korea-flower-market-list.md`의 꽃 후보를 로컬 DB로 확장하기 위한 세부 타입 초안입니다. 기준은 한국 꽃시장 상품명으로 바로 쓰기 쉬운 이름, 절화 조합에서 의미 있는 형태 차이, 공개 식물/원예 DB와 플로럴 디자인 자료에서 확인되는 분류입니다.

## 참고 공개 자료

- RHS Plant Trials/Guides: 튤립 그룹, 다알리아 형태 분류, 주요 원예 품종군 확인
- NC State Extension Gardener Plant Toolbox: 안개꽃, 절화용 식물의 특징/이미지/재배 정보 확인
- Missouri Botanical Garden Plant Finder: 주요 원예 식물의 종/품종군 확인
- University Extension floral design 자료: 단색, 유사색, 보색, 삼각색 같은 플라워 색상 조합 원칙 확인
- Wikimedia Commons: 로컬 DB 이미지 URL 후보 확인

## 세부 타입 후보

| 시장명 | DB id | 세부 타입 후보 | 설문/추천 연결 태그 |
| --- | --- | --- | --- |
| 튤립 | tulip | 싱글 튤립, 겹튤립, 트라이엄프 튤립, 다윈 하이브리드, 릴리 플라워드, 프린지드, 패럿, 비리디플로라 | `cleanLine`, `springMood`, `simple`, `layeredPetal`, `unique`, `vividPoint` |
| 프리지아 | freesia | 싱글 프리지아, 더블 프리지아, 옐로우 프리지아, 화이트 프리지아, 퍼플/핑크 프리지아 | `fragrant`, `linear`, `springMood`, `cheerful`, `softTone` |
| 라넌큘러스 | ranunculus | 클래식 라넌큘러스, 버터플라이 라넌큘러스, 클루니/클로니, 하노이, 폰폰, 엘레강스 | `layeredPetal`, `airy`, `premium`, `wedding`, `softTone`, `unique` |
| 스위트피 | sweetpea | 스펜서 스위트피, 그랜디플로라, 웨이브드/프릴, 스프레이형, 파스텔 믹스 | `fragrant`, `airy`, `delicate`, `softPetal`, `romantic` |
| 작약 | peony | 겹작약, 홑작약, 세미더블, 재패니즈형, 밤형, 코랄 작약 | `largeBloom`, `romanticVolume`, `premium`, `softPetal`, `wedding` |
| 카라/칼라 | calla | 스탠다드 카라, 미니 카라, 컬러 카라, 화이트 웨딩 카라, 버건디/블랙 카라 | `linear`, `minimal`, `sculptural`, `formal`, `premium` |
| 아이리스 | iris | 더치 아이리스, 비어디드 아이리스, 시베리안 아이리스, 블루 아이리스, 화이트 아이리스 | `linear`, `blue`, `purple`, `structured`, `unique` |
| 안개꽃 | baby-breath | 파니쿨라타, 밀리언스타, 오버타임, 브리스톨 페어리, 핑크/염색 안개 | `filler`, `smallBloom`, `airy`, `wedding`, `softTone` |
| 카네이션 | carnation | 스탠다드 카네이션, 스프레이 카네이션, 미니 카네이션, 겹카네이션, 노벨티 컬러 | `ruffled`, `longLasting`, `giftable`, `warmMood`, `mediumBloom` |
| 스토크 | stock | 컬럼 스토크, 스프레이 스토크, 겹스토크, 싱글 스토크, 파스텔 스토크 | `fragrant`, `spike`, `softTone`, `winterMood`, `volume` |
| 아네모네 | anemone | 아네모네 코로라리아, 홑아네모네, 겹아네모네, 판도라/모나리자 계열, 재패니즈 아네모네 | `statement`, `unique`, `vividPoint`, `springMood`, `structured` |
| 델피늄 | delphinium | 델피늄, 라크스퍼, 스프레이 델피늄, 자이언트 델피늄, 블루/화이트/퍼플 계열 | `linear`, `spike`, `blue`, `purple`, `airy` |
| 수국 | hydrangea | 홉헤드 수국, 레이스캡, 목수국/패니클, 앤티크 수국, 그린 수국 | `largeBloom`, `volume`, `softTone`, `summerMood`, `roundBloom` |
| 해바라기 | sunflower | 스탠다드 해바라기, 스프레이 해바라기, 테디베어/겹해바라기, 그린센터, 브라운센터 | `largeBloom`, `statement`, `cheerful`, `summerMood`, `casual` |
| 백합 | lily | 오리엔탈 백합, 아시안틱 백합, LA 하이브리드, OT 하이브리드, 롱기플로럼, 타이거 릴리 | `largeBloom`, `fragrant`, `formal`, `premium`, `statement` |
| 리시안셔스 | lisianthus | 싱글 리시안셔스, 더블 리시안셔스, 프릴 리시안셔스, 장미형, 스프레이형 | `layeredPetal`, `softPetal`, `wedding`, `longLasting`, `softTone` |
| 거베라 | gerbera | 스탠다드 거베라, 미니/저미니, 스파이더 거베라, 파스타 거베라, 폼폰/겹거베라 | `statement`, `simple`, `cheerful`, `vividPoint`, `roundBloom` |
| 글라디올러스 | gladiolus | 스탠다드 글라디올러스, 미니 글라디올러스, 러플드, 난쟁이형, 컬러 스파이크 | `linear`, `spike`, `formal`, `statement`, `summerMood` |
| 소국/국화 | chrysanthemum | 스프레이 국화, 디스버드 대국, 폼폰, 스파이더, 아네모네형, 버튼/쿠션 | `longLasting`, `structured`, `autumnMood`, `roundBloom`, `allPurpose` |
| 알스트로메리아 | alstroemeria | 스탠다드 알스트로메리아, 스프레이형, 스트라이프/스팟 계열, 파스텔 계열 | `longLasting`, `giftable`, `softTone`, `support`, `allPurpose` |
| 코스모스 | cosmos | 홑코스모스, 겹코스모스, 초콜릿 코스모스, 옐로우 코스모스, 컵케이크형 | `fieldMood`, `airy`, `casual`, `naturalTexture`, `autumnMood` |
| 맨드라미 | celosia | 크레스티드/닭벼슬형, 플룸형, 위트/스파이크형, 브레인 셀로시아 | `texture`, `unique`, `statement`, `warmMood`, `autumnMood` |
| 천일홍 | gomphrena | 글로브 아마란스, 버튼형, QIS 계열, 파이어웍스, 드라이 천일홍 | `smallBloom`, `driedFriendly`, `texture`, `vividPoint`, `filler` |
| 스타티스 | statice | 리모니움 시누아툼, 카스피아, 씨 라벤더, 화이트 스타티스, 퍼플 스타티스 | `filler`, `driedFriendly`, `airy`, `purple`, `softTone` |
| 다알리아 | dahlia | 데코러티브, 캑터스, 세미캑터스, 볼, 폼폰, 디너플레이트, 워터릴리, 콜라렛 | `largeBloom`, `statement`, `layeredPetal`, `unique`, `autumnMood` |
| 유칼립투스 열매 | eucalyptus-pod | 시디드 유칼립투스, 팟 유칼립투스, 베이비블루 열매, 실버달러 열매 | `grainTexture`, `silverGreen`, `naturalTexture`, `autumnMood`, `driedFriendly` |
| 왁스플라워 | waxflower | 제럴드턴 왁스, 하이브리드 왁스, 화이트 왁스, 핑크 왁스, 퍼플 왁스 | `filler`, `smallBloom`, `winterMood`, `springMood`, `softTone` |

## DB 적용 메모

1. `subtypes`는 상품명 수준의 선택지를 먼저 넣고, cultivar 단위 품종명은 `aliases`나 추후 `cultivars` 필드로 분리합니다.
2. 설문 점수는 꽃 전체 태그와 세부 타입 태그를 따로 봅니다. 예를 들어 라넌큘러스가 선택된 뒤 `airy`, `delicate`, `movement`가 높으면 버터플라이 라넌큘러스를, `premium`, `wedding`, `largeBloom`이 높으면 클루니를 추천합니다.
3. 색상 조합은 대표꽃의 색을 기준으로 단색/유사색을 우선하고, 보색은 포인트로만 반영합니다. 흰색과 그린은 꽃꽂이에서 완충색으로 보고 조합 점수를 보강합니다.
