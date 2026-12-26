# supablog

포트폴리오 + 기술 블로그. Astro SSG + Tailwind v4 + MDX, GitHub Pages 배포.

Public URL: https://supakang.github.io/

## 구성

| 경로 | 내용 |
|---|---|
| `/` | 소개, 일하는 방식, 대표 케이스 스터디, 최근 글 |
| `/projects/` · `/projects/{slug}/` | 프로젝트 목록 · 케이스 스터디(Problem / Approach / Outcome) |
| `/blog/` · `/blog/{slug}/` | 글 목록 · 본문(목차, 태그, 이전/다음 글) |
| `/tags/{tag}/` | 태그별 글 |
| `/about/` | 이력, 연락처(`#contact`) |
| `/rss.xml` · `/sitemap.xml` · `/robots.txt` | 자동 생성 |

## 로컬 개발

```bash
pnpm install
pnpm dev       # http://localhost:4321/  (draft 글·프로젝트도 보임)
pnpm build     # dist/  (draft 제외)
pnpm preview
```

## 글 쓰기

```bash
pnpm new:post my-slug "글 제목"
```

1. `src/content/blog/my-slug.mdx`가 `draft: true`로 생성됩니다(문제·접근·결과·배운 점 골격 포함).
2. `pnpm dev`로 확인하며 작성합니다. 읽는 시간은 본문 길이로 자동 계산됩니다(`readMin`을 쓰면 그 값 우선).
3. 게시할 때 `draft: false`로 바꾸고 push 합니다. RSS, 사이트맵, 태그 페이지는 자동 반영됩니다.

OVERMIND devlog를 옮길 때는 기존 스크립트를 씁니다: `./scripts/migrate-devlog.sh <slug> <PROJECT_KEY> <YYYYMMDD>` (Windows: `migrate-devlog.ps1`).

## 프로젝트(케이스 스터디) 추가

```bash
pnpm new:project my-tool "Tool Name"
```

`src/content/projects/my-tool.md`의 frontmatter를 채웁니다. `featured: true`면 홈에 노출(최대 3개), `order`가 작을수록 앞에 옵니다. 본문(markdown)은 케이스 스터디 하단에 붙습니다.

회사 코드, 고객명, 내부 수치는 넣지 않습니다. 사내 도구는 개념 수준으로만 설명합니다.

## frontmatter

**blog** (`src/content.config.ts`)

| 필드 | 필수 | 비고 |
|---|---|---|
| `title`, `description`, `pubDate` | ✓ | description 120-160자 |
| `category` | - | 기본 `Build Log` |
| `tags` | - | `/tags/` 페이지 자동 생성 |
| `draft` | - | `true`면 배포에서 제외 |
| `updatedDate`, `featured`, `series`, `project`, `keyword`, `readMin`, `sourceDevlog`, `notionUrl` | - | |

**projects**

| 필드 | 필수 | 비고 |
|---|---|---|
| `name`, `summary`, `category` | ✓ | |
| `order`, `featured`, `draft`, `visual` | - | |
| `role`, `period`, `stack` | - | 케이스 상단 정보 |
| `problem`, `approach`, `outcome` | - | 케이스 카드 |
| `repo`, `demo` | - | 링크 버튼 |

## 배포

- `main` push → GitHub Actions build → Pages 배포.
- PR → build만 실행(배포 안 함). 병합 전에 빌드 깨짐을 확인합니다.
- 수동: Actions → `Deploy supablog to GitHub Pages` → `Run workflow`.

## 디렉토리

```
src/
├── content/blog/        # 글 .mdx
├── content/projects/    # 프로젝트 .md
├── content.config.ts    # 컬렉션 스키마
├── lib/content.ts       # draft 필터, 정렬, 읽는 시간, 태그 slug
├── pages/               # 라우팅 (rss.xml.ts, sitemap.xml.ts 포함)
├── components/ layouts/ styles/
scripts/
├── new.mjs              # 글·프로젝트 템플릿 생성
└── migrate-devlog.*     # OVERMIND devlog 변환
```

## License

MIT
