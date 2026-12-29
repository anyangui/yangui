# 링크 · 위치 · 숙박 최저가 안내

정적 사이트입니다. `python3 -m http.server`로 실행한 뒤 브라우저에서 엽니다.

- `data/site.json`의 `items`: `{ "id", "category", "title", "description", "url", "address", "stay": true|false }`
- `data/prices.json`의 `offers`: `{ "stayId", "date": "YYYY-MM-DD", "provider", "price": 1박 원화 총액, "url" }`

같은 숙소·날짜에 여러 요금이 있으면 가장 낮은 요금을 달력에 표시합니다.
요금은 자동 수집되지 않으며, `prices.json`에 등록된 요금끼리만 비교합니다.
