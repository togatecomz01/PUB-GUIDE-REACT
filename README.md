# React 퍼블리싱 컴포넌트 가이드

TDS 디자인을 기반으로 공통 UI 23종의 모양과 사용 코드를 확인하는 사내 퍼블리싱 가이드입니다. React·TypeScript·Vite·SCSS Modules를 사용합니다.

## 실행

Node.js 지원 버전은 `package.json`의 `engines`를 따릅니다. 저장소를 내려받은 뒤 프로젝트 폴더에서 실행합니다.

```sh
npm ci
npm run dev
```

터미널에 표시된 주소로 접속합니다.

| 명령어                 | 용도                               |
| ---------------------- | ---------------------------------- |
| `npm run format`       | 소스 코드의 줄바꿈과 들여쓰기 정리 |
| `npm run format:check` | 소스 코드 형식 확인                |
| `npm run typecheck`    | TypeScript 타입 오류 확인          |
| `npm run build`        | 타입 검사 후 배포용 파일 생성      |
| `npm run preview`      | 빌드한 화면을 로컬에서 확인        |

## 가이드 사용

- **컴포넌트**: 이름 검색 → 모양·동작 확인 → 사용 코드 복사
- **화면 예제**: 입력창·버튼·바텀시트·모달을 함께 사용하는 신청 화면 확인
- **가져다 쓰기**: 다른 프로젝트에 복사할 파일과 공통 스타일 연결 방법 확인

옵션 표·파일 위치·내부 코드 설명은 필요한 항목을 펼쳐서 봅니다. 코드 복사 버튼은 코드를 펼치지 않고도 사용할 수 있습니다. 색상 변수는 컴포넌트 목록의 색상 안내에서 확인합니다. `?example=request`로 접속하면 신청 예제 화면만 열립니다.

## 폴더 구조

```text
src/
├─ components/
│  ├─ common/
│  │  ├─ Icon/            모바일·PC 공통 아이콘
│  │  └─ SelectionGroup/  체크박스·라디오 묶음 배치
│  ├─ pc/
│  │  ├─ buttons/         Button·FormButton·BodyButton·DownloadButton
│  │  ├─ selection/       Checkbox·Radio·Switch
│  │  ├─ fields/          TextField·RrnTextField·PhoneTextField
│  │  └─ Table/           가로형·세로형·혼합형 표
│  └─ mobile/          페이지에서 사용하는 모바일 UI 22종
│     ├─ buttons/          Button·TextButton·FormButton
│     ├─ fields/           입력창과 공통 레이블·안내문구
│     ├─ selection/        체크박스·라디오·스위치
│     ├─ tabs/             탭 UI와 드래그를 처리하는 TabList
│     ├─ BottomSheet/      바텀시트와 은행·계좌 선택 목록
│     └─ internal/         BottomCTA·BottomSheet 공통 버튼 배치
├─ hooks/               React에서 값·동작을 함께 쓰는 공통 함수
├─ utils/               클래스 조합 함수 cx.ts
├─ assets/
│  ├─ icons/            UI 아이콘
│  ├─ fonts/            폰트·라이선스
│  └─ styles/           색상 변수·기본 스타일·폰트 로드
│     └─ mixins/        체크박스·라디오·스위치 공통 스타일
├─ pages/               프로젝트 화면을 작성할 위치
└─ guide/               가이드 화면·사용 설명·실행 예제
```

화면과 컴포넌트는 `.tsx`, 일반 함수·데이터·타입은 `.ts`, 컴포넌트별 스타일은 `.module.scss`로 구분합니다.

`components/mobile/internal/`에서 ActionButtons를 공유합니다. InputBody는 components/mobile/fields/TextField/ 안에 두고, FieldFrame·TabList는 각각 사용하는 컴포넌트와 같은 그룹에 둡니다. 페이지에서는 Button·TextField·Tab 등 공개 컴포넌트를 사용합니다.

체크박스·라디오·스위치 공통 스타일은 `src/assets/styles/mixins/_selection.scss`에 있습니다. 각 컴포넌트의 `module.scss`에서 포함하므로 페이지에서 따로 로드하지 않습니다.

## 다른 프로젝트에서 사용

PC 버튼은 `src/components/pc/buttons/`에서 필요한 버튼 폴더와 `src/utils/cx.ts`, `src/assets/styles/`, `src/assets/fonts/`를 복사하고 2단계처럼 공통 스타일을 연결합니다. DownloadButton은 공통 Icon과 SVG도 함께 가져옵니다. 페이지에서는 `import Button from '../components/pc/buttons/Button/Button.tsx';`로 불러옵니다.

모바일과 PC 모두 체크박스나 라디오를 묶을 때 `src/components/common/SelectionGroup/`과 `src/utils/cx.ts`, 공통 스타일을 가져옵니다. 제목은 부모의 글꼴을 따르며 제목 아래 간격은 8px입니다. 항목 간격은 가로 16px, 세로 8px입니다. `legend`로 묶음 제목을 지정하고 `layout="horizontal"`(가로) 또는 `layout="vertical"`(세로)을 선택합니다. 가로 배치는 너비가 부족하면 다음 줄로 넘어갑니다.

모바일과 PC 체크박스는 공통 Icon의 `check`를 사용합니다. 라디오와 스위치는 SCSS로 그리며 상태별 SVG를 가져올 필요가 없습니다.

PC 체크박스는 `src/components/pc/selection/Checkbox/`와 공통 Icon, SVG, `src/utils/cx.ts`, 공통 스타일과 폰트를 가져옵니다. `variant`로 fill·outline·line·box를 선택합니다.

PC 라디오는 `src/components/pc/selection/Radio/`, `src/utils/cx.ts`, 공통 스타일과 폰트를 가져옵니다. 같은 묶음은 `name`을 같게 지정합니다. 기본형에 직접 입력칸을 붙일 때는 `label`, `checked`, `onChange`, `inputProps`를 함께 전달합니다.

PC 입력창은 `src/components/pc/fields/TextField/`와 `src/components/pc/buttons/FormButton/`, 공통 Icon과 SVG, `src/hooks/useValue.ts`, `src/utils/cx.ts`, 공통 스타일과 폰트를 가져옵니다. `kind`로 기본 입력(`basic`), 단위 표시(`unit`), 목록 선택(`select`)을 지정합니다.

PC 주민등록번호 입력창은 위 PC 입력창 파일과 `src/components/pc/fields/RrnTextField/`를 함께 가져옵니다. `<RrnTextField label="주민등록번호" />`로 사용하며 뒷자리 7개는 화면에서만 가려집니다.

PC 휴대폰 번호 입력창은 PC 입력창 파일과 `src/components/pc/fields/PhoneTextField/`를 함께 가져옵니다. `<PhoneTextField label="휴대폰 번호" />`로 사용하고, 서비스에 맞춰 `carrierOptions`(통신사)와 `phonePrefixes`(국번)를 지정합니다. 통신사와 번호는 각각 `onCarrierChange`, `onValueChange`로 전달합니다.

PC 테이블은 `src/components/pc/Table/`, `src/hooks/useHorizontalDrag.ts`, `src/utils/cx.ts`, 공통 스타일과 폰트를 가져옵니다. `caption`으로 표 제목을 지정하며, 왼쪽에 제목을 둘 때는 `variant="vertical"`을 사용합니다. 표는 `headers`·`rows`·`footer`로 값을 넘기거나 기존처럼 `thead`·`tbody`·`tfoot`을 직접 넣습니다. 두 방식 모두 `rowSpan`과 `colSpan`으로 셀을 병합합니다. 기본 너비는 부모 영역에 맞추며 `fixedWidth`를 지정하면 1200px로 표시합니다. PC 테이블 가이드에서 열 너비를 따로 지정한 예제는 해당 SCSS도 TSX와 같은 폴더에 복사합니다.

PC 스위치는 `src/components/pc/selection/Switch/`, `src/utils/cx.ts`, `src/assets/styles/`, `src/assets/fonts/`를 가져옵니다. 40×24px 한 크기이며 `aria-label` 또는 `aria-labelledby`로 설정 이름을 전달합니다.

모바일 컴포넌트는 아래 순서로 가져옵니다.

1. `src/components/common/`, `src/components/mobile/` 전체(`internal/` 포함), `src/hooks/`, `src/utils/`, `src/assets/icons/`, `src/assets/fonts/`를 같은 상대 경로로 복사합니다. 폰트 라이선스도 함께 가져갑니다.
2. `src/assets/styles/main.scss`, `_base.scss`, `_component-fonts.scss`, `tokens/`, `mixins/`를 복사하고 프로젝트 진입 파일에서 스타일을 한 번 불러옵니다.
3. `src/pages/`에서 필요한 컴포넌트를 조립하고 입력값·클릭 동작을 연결합니다. 간단한 값은 페이지의 `useState`로 관리할 수 있습니다.

```tsx
// 프로젝트 진입 파일에서 한 번 로드
import './assets/styles/main.scss';
```

src/pages/ 바로 아래 화면 파일에서 버튼·입력창·탭을 가져오는 예입니다.

```tsx
import Icon from '../components/common/Icon/Icon.tsx';
import Button from '../components/mobile/buttons/Button/Button.tsx';
import TextField from '../components/mobile/fields/TextField/TextField.tsx';
import Tab from '../components/mobile/tabs/Tab/Tab.tsx';
```

기존 공통 스타일이 있는 프로젝트는 초기화·폰트 로드가 중복되지 않게 합칩니다. 필요한 컴포넌트만 복사할 경우 가이드의 **가져다 쓰기** 표에서 함께 필요한 파일을 확인합니다. SCSS Modules를 처리할 수 있는 환경이 필요합니다. Icon을 사용하는 경우 `src/components/common/Icon/` 전체와 `src/assets/icons/` 바로 아래의 `ico_*.svg` 전체를 함께 복사합니다. 모바일과 PC는 아이콘마다 SVG 하나를 공유하고 `size`로 표시 크기를 지정합니다. 빌드 환경에서 `?raw`로 가져온 SVG를 문자열로 처리할 수 있어야 합니다.

`src/guide/`는 가이드 실행용 코드입니다. UI를 가져다 사용하는 프로젝트에는 복사할 필요가 없습니다. 모바일·PC·공통 상세 가이드는 각각 `src/guide/mobile/`, `src/guide/pc/`, `src/guide/common/`에 두고, 실행 예제는 관련 가이드와 같은 폴더에 둡니다. 단독 예제는 `mobile/examples/`, 표 예제는 각 기기의 `table/examples/`에서 확인할 수 있습니다. 화면 조합·신청·가져오기 예제는 `src/guide/pages/`에 있습니다. 이 저장소의 가이드 자체를 실행하려면 현재 `App.tsx`가 불러오는 `src/guide/`를 유지합니다. 가이드에서 예제 파일을 불러올 때는 Vite의 `import.meta.glob`을 사용합니다.

## 제공 범위

Button·FormButton·TextButton·BottomCTA·TextField·SearchField·SelectField·Checkbox·Radio·Switch·Tab·TabClip·SegmentedControl·Modal·BottomSheet·Toast·Tooltip·Badge·Icon·Header·Accordion·Keypad·Table을 제공합니다.

공통 색상 토큰 77개와 로컬 Pretendard 400·500·600·700을 사용합니다. 기본 색상·모서리 둥글기·아이콘 크기·글자 크기·굵기는 `src/assets/styles/tokens/_primitives.scss`에서 관리합니다. 용도별 색상은 `src/assets/styles/tokens/_semantic-colors.scss`에서 기본 색상에 연결합니다. 컴포넌트 SCSS는 공통 Sass 토큰을 사용합니다. 기본 글자 크기는 16px을 기준으로 rem으로 관리합니다. 글자 크기·굵기 토큰은 기존 값에 맞춰 시범 적용했습니다. 행간과 간격은 각 컴포넌트에서 지정합니다. Card List·기기 상태바·JSP·인증·서버 연동은 제공 범위에 포함하지 않습니다. 입력 검사·인증 요청·시간 계산·데이터 저장·화면 이동은 사용하는 프로젝트에서 연결합니다.

공통 `Icon`의 `size`는 모바일에서 16·20·24·32px, PC에서 20·24·28·32px을 사용합니다. 생략하면 기기와 관계없이 20px입니다.

## 문서의 역할

- `README.md`: 실행 방법·폴더 구조·사용 안내
- `AGENTS.md`: AI로 코드를 작성하거나 수정할 때 참고할 공통 작업 규칙

실제 사용 옵션과 복사 가능한 예제는 실행한 가이드에서 확인합니다.
