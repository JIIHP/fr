# 한국 꽃시장 1차 DB 후보

이 문서는 FloraType의 로컬 꽃 DB를 확장하기 위한 1차 후보 목록입니다. 기준은 한국 절화 시장에서 자주 유통되는 품목, 시즌별 체감 유통 시기, 꽃다발 조합에 필요한 보조 꽃과 장식 잎입니다.

## 근거

- aT/양재 화훼공판장 계열 자료는 절화 경매 주요 품목으로 국화, 카네이션, 백합, 장미 등을 반복적으로 다룹니다.
- 국산 절화 원산지 표시 대상 11품목에는 국화, 카네이션, 장미, 백합, 글라디올러스, 튤립, 거베라, 아이리스, 프리지아, 칼라, 안개꽃이 포함됩니다.
- 한국농수산식품유통공사 화훼유통정보를 인용한 국회입법조사처 자료에는 장미, 튤립, 안개, 백합의 월별 가격 자료가 있어 국내 절화 유통 기준 품목으로 볼 수 있습니다.
- 양재 aT 화훼공판장 경매 실거래 데이터를 기반으로 하는 민간 서비스도 계절 꽃을 별도 가치로 보고 있습니다.
- 실제 꽃다발 제작에는 메인 꽃, 보조 꽃, 필러, 라인 소재, 그린 소재가 함께 필요하므로 장식 잎/소재 DB를 꽃 DB와 분리합니다.

## 봄 후보

| 이름 | DB id 제안 | 역할 | 메모 |
| --- | --- | --- | --- |
| 튤립 | tulip | main/support | 겨울 말부터 봄까지 강한 시즌감 |
| 프리지아 | freesia | support | 향, 졸업/입학 시즌 |
| 라넌큘러스 | ranunculus | support/main | 겨울-봄 로맨틱 부케 |
| 스위트피 | sweetpea | support | 향과 여린 질감 |
| 작약 | peony | main | 늦봄 대표 고급 꽃 |
| 카라/칼라 | calla | main | 웨딩, 미니멀 부케 |
| 아이리스 | iris | line/support | 원산지 표시 대상 절화 |
| 안개꽃 | baby-breath | filler | 사계절 보조 가능, 봄 부케에도 자주 사용 |
| 카네이션 | carnation | support | 5월 수요 강함 |
| 스토크 | stock | support | 겨울-봄 향기 꽃 |
| 아네모네 | anemone | main/support | 겨울-봄 포인트 꽃 |
| 델피늄 | delphinium | line/support | 블루/퍼플 라인감 |

## 여름 후보

| 이름 | DB id 제안 | 역할 | 메모 |
| --- | --- | --- | --- |
| 수국 | hydrangea | main | 여름 대표 볼륨 꽃 |
| 해바라기 | sunflower | main | 여름 포인트, 응원/개업 |
| 백합 | lily | main | 원산지 표시 대상 절화, 향 강함 |
| 리시안셔스 | lisianthus | support/main | 여름 유통감, 웨딩/감사 |
| 델피늄 | delphinium | line/support | 시원한 색감 |
| 라벤더 | lavender | support | 향, 퍼플 무드 |
| 장미 | rose | main | 사계절 핵심 품목 |
| 거베라 | gerbera | support/main | 선명한 색상, 축하 |
| 카라/칼라 | calla | main | 여름 웨딩에도 사용 |
| 글라디올러스 | gladiolus | line/main | 원산지 표시 대상 절화 |
| 소국 | spray-chrysanthemum | support | 계절 전환기까지 활용 |
| 알스트로메리아 | alstroemeria | support | 지속성 좋은 보조 꽃 |

## 가을 후보

| 이름 | DB id 제안 | 역할 | 메모 |
| --- | --- | --- | --- |
| 국화 | chrysanthemum | support/main | 국내 절화 대표 품목 |
| 소국 | spray-chrysanthemum | support | 가을 색감, 필러 |
| 코스모스 | cosmos | main/support | 가을 자연스러운 무드 |
| 맨드라미 | celosia | texture/support | 질감과 색 포인트 |
| 천일홍 | gomphrena | texture/filler | 드라이에도 좋음 |
| 스타티스 | statice | filler | 드라이, 보라/화이트 필러 |
| 다알리아 | dahlia | main | 가을 고급 포인트 |
| 장미 | rose | main | 사계절 핵심 품목 |
| 거베라 | gerbera | support/main | 선명한 축하 꽃 |
| 백합 | lily | main | 행사/격식 |
| 리시안셔스 | lisianthus | support/main | 차분한 가을 팔레트 |
| 유칼립투스 열매 | eucalyptus-pod | texture | 가을/겨울 질감 소재 |

## 겨울 후보

| 이름 | DB id 제안 | 역할 | 메모 |
| --- | --- | --- | --- |
| 튤립 | tulip | main/support | 겨울부터 시장에 보임 |
| 라넌큘러스 | ranunculus | main/support | 겨울-봄 시즌 |
| 스위트피 | sweetpea | support | 겨울-봄 향기 꽃 |
| 스토크 | stock | support | 향, 겨울 부케 |
| 아네모네 | anemone | main/support | 진한 포인트 컬러 |
| 프리지아 | freesia | support | 겨울 말-봄 |
| 장미 | rose | main | 사계절 핵심 품목 |
| 국화 | chrysanthemum | support/main | 사계절 유통 기반 |
| 안개꽃 | baby-breath | filler | 사계절 보조 |
| 백합 | lily | main | 사계절 유통 기반 |
| 카네이션 | carnation | support | 온실/수입 포함 사계절 |
| 왁스플라워 | waxflower | filler | 겨울-봄 작은 필러 |

## 장식 잎/소재 후보

| 이름 | DB id 제안 | 역할 | 메모 |
| --- | --- | --- | --- |
| 유칼립투스 | eucalyptus | greenery | 실버달러, 구니, 블랙잭 등 alias 필요 |
| 올리브 잎 | olive | greenery | 웨딩/미니멀 부케 |
| 그린 그라스 | green-grass | line | 베어그라스/스틸그래스 계열 alias 필요 |
| 보리 | barley | texture | 사용자가 말한 보리멸은 시장명 alias로 기록 |
| 루스커스 | ruscus | greenery/line | 이스라엘/이탈리안 구분 가능 |
| 아스파라거스 잎 | asparagus | texture | 섬세한 필러형 그린 |
| 피토스포룸 | pittosporum | greenery | 무늬잎/밝은 그린 |
| 레더잎 | leatherleaf | greenery | 기본 하단 볼륨 |
| 몬스테라 잎 | monstera | statement | 큰 잎 포인트 |
| 아이비 | ivy | trailing | 흐르는 라인 |
| 미스티블루 | misty-blue | filler | 블루/퍼플 잔꽃 소재 |
| 솔방울/목화 | pinecone-cotton | texture | 겨울 질감 소재 |

## 다음 DB 확장 규칙

1. `data/flower-db.js`의 `flowers`에는 실제 꽃만 추가합니다.
2. `data/flower-db.js`의 `foliage`에는 잎, 가지, 그라스, 열매, 곡물, 드라이 소재를 추가합니다.
3. 시장명은 `aliases`에 최대한 많이 넣습니다. 예: 보리, 보리멸, 보리사초.
4. 계절은 생육 계절보다 한국 꽃시장 체감 유통 시기를 우선해 `marketSeasons`에 기록합니다.
5. 이미지는 우선 Wikimedia Commons/GBIF/식물 DB 등 출처 추적이 가능한 URL을 사용하고, 추후 자체 이미지 저장소로 교체합니다.
6. 색상은 `colors`에 기본 색상 키를 넣고, 실제 유통 색상명은 `colorVariants`에 `name`, `hex`로 기록합니다.
7. 설문 연결용 형태/질감/용도 특성은 `featureTags`에 기록합니다. 예: `largeBloom`, `linear`, `fragrant`, `fieldMood`, `wedding`.

## 색상 변형 1차 기준

| 꽃 | 자주 보이는 유통 색상 |
| --- | --- |
| 장미 | 레드, 핑크, 화이트, 옐로우, 오렌지, 라벤더 |
| 튤립 | 레드, 핑크, 옐로우, 화이트, 퍼플, 오렌지 |
| 작약 | 연핑크, 진핑크, 화이트, 코랄, 버건디 |
| 라넌큘러스 | 핑크, 화이트, 옐로우, 오렌지, 레드 |
| 스위트피 | 핑크, 라벤더, 화이트, 살구, 퍼플 |
| 프리지아 | 옐로우, 화이트, 퍼플, 핑크 |
| 카라 | 화이트, 옐로우, 핑크, 퍼플, 버건디 |
| 리시안셔스 | 화이트, 라벤더, 핑크, 그린, 퍼플 |
| 수국 | 블루, 라벤더, 핑크, 화이트, 그린 |
| 국화/소국 | 화이트, 옐로우, 핑크, 퍼플, 그린 |
| 거베라 | 레드, 핑크, 옐로우, 오렌지, 화이트 |
| 카네이션 | 레드, 핑크, 화이트, 코랄, 퍼플 |
| 백합 | 화이트, 핑크, 옐로우, 오렌지 |
| 안개꽃 | 화이트, 핑크 |
| 스토크 | 핑크, 화이트, 퍼플, 크림 |

## 참고 URL

- 공공데이터포털, 한국농수산식품유통공사 화훼공판장 유찰 현황: https://www.data.go.kr/data/15052545/fileData.do
- 국산 절화류 원산지 표시 11품목 보도: https://m.smnews.co.kr/view.php?idx=13492
- 한국농수산식품유통공사 화훼공판장 주요 품목 관련 자료: https://www.horticulture.or.kr/!download/?ct=76&filename=%ED%99%94%ED%9B%BC02_%EC%83%81%EB%B3%91%ED%95%98.pdf&oi=772&path=%2Fmedia%2F14%2Fboard%2F2019%2F10%2F29%2FeFHQ8KxYIG.pdf
- 국회입법조사처 COVID-19 보고서 내 화훼공판장 월별 품목 가격 인용: https://www.nars.go.kr/_upload/attFile/CM0130/20200605145635_bodlq.pdf
- 플로버스, 양재 aT화훼공판장 경매 실거래 데이터 기반 서비스: https://www.flovers.co.kr/
