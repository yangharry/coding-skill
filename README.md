# coding-skill

자주 쓰는 Claude Code 스킬과 써볼 스킬을 분류별로 모은 메뉴판입니다.

- 페이지: https://yangharry.github.io/coding-skill
- 항목을 눌러 고르면 아래 주문서에서 GitHub 주소를 한 번에 복사할 수 있습니다.

## 항목 추가

`docs/index.html` 안의 `MENU`에 한 줄을 추가합니다.

```js
{ name: '스킬 이름', cmd: '/명령어', url: 'https://github.com/owner/repo', desc: '한 줄 설명' },
```

`cmd`와 `opt: true`(선택 표시)는 빼도 됩니다.
