import KeypadSource from '../../../components/mobile/Keypad/Keypad.tsx?raw';
import TooltipSource from '../../../components/mobile/Tooltip/Tooltip.tsx?raw';
import SegmentedControlSource from '../../../components/mobile/tabs/SegmentedControl/SegmentedControl.tsx?raw';
import BottomSheetSource from '../../../components/mobile/BottomSheet/BottomSheet.tsx?raw';
import SheetOptionsSource from '../../../components/mobile/BottomSheet/SheetOptions/SheetOptions.tsx?raw';
import HeaderSource from '../../../components/mobile/Header/Header.tsx?raw';
import TextButtonSource from '../../../components/mobile/buttons/TextButton/TextButton.tsx?raw';
import { figmaLink } from '../../colors/foundations.ts';
import { lazy } from 'react';
import type { ComponentType } from 'react';
import { CodeReadingGuide, PageTitle, CodeBlock, PropTable, SourceFiles } from '../GuideUi.tsx';
import { expansionPages } from './expansionData.ts';
import type { ExpansionId } from './expansionData.ts';
import ui from '../GuideUi.module.scss';
import styles from './ExpansionGuide.module.scss';
import preview from '../../mobile/PreviewStates.module.scss';

const IconGallery = lazy(() => import('../../common/icon/IconGallery.tsx'));
const Badge = lazy(() => import('../../../components/mobile/Badge/Badge.tsx'));
const TextButton = lazy(
  () => import('../../../components/mobile/buttons/TextButton/TextButton.tsx'),
);
const FormButton = lazy(
  () => import('../../../components/mobile/buttons/FormButton/FormButton.tsx'),
);
const Header = lazy(() => import('../../../components/mobile/Header/Header.tsx'));
const SheetGallery = lazy(() => import('../../mobile/dialogs/SheetGallery.tsx'));
const Toast = lazy(() => import('../../../components/mobile/Toast/Toast.tsx'));
const FieldStructureGuide = lazy(() =>
  import('../../mobile/fields/FieldUsageGuide.tsx').then(({ FieldStructureGuide }) => ({
    default: FieldStructureGuide,
  })),
);

const exampleSources = import.meta.glob<string>('../../{common,mobile}/*/*Example.tsx', {
  query: '?raw',
  import: 'default',
});
const examples = import.meta.glob<{ default: ComponentType }>(
  '../../{common,mobile}/*/*Example.tsx',
);

const guidePages = Object.fromEntries(
  expansionPages.map((page) => [
    page.id,
    lazy(async () => {
      const key = '../../' + page.folder + '/' + page.example + 'Example.tsx';
      const [example, source, sheetStyles] = await Promise.all([
        examples[key]?.(),
        exampleSources[key]?.(),
        page.id === 'bottomsheet'
          ? import('../../mobile/dialogs/BottomSheetExample.module.scss?raw')
          : undefined,
      ]);
      return {
        default: () => (
          <ExpansionPage
            page={page}
            Example={example?.default}
            source={source}
            sheetStyles={sheetStyles?.default}
          />
        ),
      };
    }),
  ]),
);

const componentGroups: Partial<Record<ExpansionId, string>> = {
  formbutton: 'buttons/',
  textbutton: 'buttons/',
  selectfield: 'fields/',
  segmented: 'tabs/',
};
const readingGuides: Partial<Record<ExpansionId, { name: string; code: string; note: string }>> = {
  textbutton: {
    name: 'TextButton.tsx',
    code: TextButtonSource,
    note: 'iconSize는 크기별 화살표 크기입니다. 직접 전달한 icon을 우선하고, 없을 때만 기본 화살표를 표시합니다.',
  },
  header: {
    name: 'Header.tsx',
    code: HeaderSource,
    note: 'isMain·isSub·isPopup으로 종류를 구분하고 content에 표시할 내용을 고릅니다. renderAction은 이름·아이콘·클릭 동작이 있는 버튼을 만듭니다.',
  },
  bottomsheet: {
    name: 'BottomSheet.tsx',
    code: BottomSheetSource,
    note: 'BottomSheet.tsx는 시트 열기·닫기와 본문 배치를 맡습니다. SheetOptions.tsx는 은행·계좌 목록을 그리고 선택한 값을 화면에 전달합니다. 기존 경로와 목록 파일에서 모두 가져올 수 있습니다.',
  },
  segmented: {
    name: 'SegmentedControl.tsx',
    code: SegmentedControlSource,
    note: 'measure는 넘치는 방향을 확인합니다. 표시 조건은 가장자리의 흐린 표시와 이동 버튼을 고르고 scrollBack은 앞쪽으로 스크롤합니다. TabList의 선택·키보드·드래그 동작은 공유합니다.',
  },
  tooltip: {
    name: 'Tooltip.tsx',
    code: TooltipSource,
    note: 'toggle은 열기·닫기, close는 닫기와 안내 버튼으로 키보드 선택 위치 복귀, handleKeyDown은 Esc를 담당합니다. 외부 클릭 이벤트는 열렸을 때 연결하고 해제합니다.',
  },
  keypad: {
    name: 'Keypad.tsx',
    code: KeypadSource,
    note: 'keys는 숫자 배열이고 amounts는 금액 버튼 목록입니다. 입력값 계산은 페이지에서 onKey·onBackspace·onAmount로 연결합니다.',
  },
};
const tones = ['brand', 'error', 'success', 'warning', 'gray'] as const;
function Gallery({ id }: { id: ExpansionId }) {
  if (id === 'icon') return <IconGallery />;
  if (id === 'badge')
    return (
      <div className={styles.grid}>
        {(['l', 's'] as const).flatMap((size) => [
          <div key={size + 'line'}>
            <h3>Line · {size.toUpperCase()}</h3>
            {tones.map((tone) => (
              <p key={tone}>
                <Badge size={size} tone={tone}>
                  {tone}
                </Badge>
              </p>
            ))}
          </div>,
          <div key={size + 'fill'}>
            <h3>Fill · {size.toUpperCase()}</h3>
            {([...tones, 'brand-weak'] as const).map((tone) => (
              <p key={tone}>
                <Badge size={size} variant="fill" tone={tone}>
                  {tone}
                </Badge>
              </p>
            ))}
          </div>,
        ])}
      </div>
    );
  if (id === 'formbutton')
    return (
      <div className={styles.states}>
        <div>
          <small>Default</small>
          <FormButton>버튼명</FormButton>
        </div>
        <div>
          <small>Pressed</small>
          <FormButton className={preview.formButton}>버튼명</FormButton>
        </div>
        <div>
          <small>Disabled</small>
          <FormButton disabled>버튼명</FormButton>
        </div>
      </div>
    );
  if (id === 'textbutton')
    return (
      <div className={styles.textGallery}>
        {(['s', 'm', 'l'] as const).flatMap((size) =>
          (['arrow', 'clear', 'underline'] as const).flatMap((appearance) =>
            (['brand', 'neutral'] as const).map((tone) => (
              <div key={size + appearance + tone}>
                <h3>
                  {size} · {appearance} · {tone}
                </h3>
                <TextButton size={size} appearance={appearance} tone={tone}>
                  버튼레이블
                </TextButton>
                <TextButton
                  size={size}
                  appearance={appearance}
                  tone={tone}
                  className={tone === 'brand' ? preview.textBrand : preview.textNeutral}
                >
                  버튼레이블
                </TextButton>
                <TextButton size={size} appearance={appearance} tone={tone} disabled>
                  버튼레이블
                </TextButton>
              </div>
            )),
          ),
        )}
      </div>
    );
  if (id === 'header')
    return (
      <div className={styles.stack}>
        {(['main', 'main-sub', 'sub', 'sub-page', 'popup'] as const).map((type) => (
          <div key={type}>
            <small>{type}</small>
            <div className={styles.mobile}>
              <Header
                type={type}
                name="홍길동"
                title="타이틀"
                onBack={() => {}}
                onClose={() => {}}
                onHome={() => {}}
                onMenu={() => {}}
                onAlarm={() => {}}
              />
            </div>
          </div>
        ))}
      </div>
    );
  if (id === 'bottomsheet') return <SheetGallery />;
  if (id === 'toast')
    return (
      <div className={styles.mobile}>
        <Toast
          open
          message="메시지를 입력해 주세요."
          duration={0}
          position="inline"
          onClose={() => {}}
        />
      </div>
    );
  return null;
}
export default function ExpansionGuide({ id }: { id: ExpansionId }) {
  const GuidePage = guidePages[id];
  return <GuidePage />;
}

function ExpansionPage({
  page,
  Example,
  source,
  sheetStyles,
}: {
  page: (typeof expansionPages)[number];
  Example?: ComponentType;
  source?: string;
  sheetStyles?: string;
}) {
  const { id } = page;
  const fileName = page.example + 'Example.tsx';
  const exampleFolder = 'src/guide/' + page.folder + '/';
  const code = source?.replaceAll('../../../components/', '../components/').trim();
  const showGallery = ['icon', 'badge', 'formbutton', 'textbutton', 'header'].includes(id);
  const reading = readingGuides[id];
  return (
    <>
      <PageTitle
        number={page.index}
        title={'<' + page.title + '>'}
        description={page.description}
        node={page.node}
      />
      {id === 'icon' && (
        <p className={ui.muted}>
          모바일과 PC에서 같은 SVG를 사용합니다. <code>size</code>는 모바일 16·20·24·32px, PC
          20·24·28·32px 중에서 고르세요.{' '}
          <a
            href="https://www.figma.com/design/0OMe4X8257AAX8oNXnj3dp/TDS-%C2%B7PC?node-id=2-1937"
            target="_blank"
            rel="noreferrer"
          >
            PC 아이콘 원본 ↗
          </a>
        </p>
      )}
      {(!Example || code === undefined) && (
        <aside className={ui.callout}>
          <strong>예제 파일을 찾을 수 없습니다</strong>
          <p>
            <code>{exampleFolder + fileName}</code> 파일을 확인해 주세요. 파일을 옮기거나 이름을
            바꿨다면 <code>expansionData.ts</code>의 <code>folder</code>와 <code>example</code>도
            확인해 주세요.
          </p>
        </aside>
      )}
      {(showGallery || Example) && (
        <section className={ui.section}>
          <h2>모양과 동작 확인</h2>
          <div className={styles.preview}>
            {showGallery && <Gallery id={id} />}
            {!showGallery && Example && <Example />}
          </div>
          {id === 'bottomsheet' && (
            <p className={ui.muted}>
              상단 손잡이나 Esc로 시트를 닫을 수 있어요. 은행 선택 시트는 바깥 배경을 눌러도 닫혀요.
            </p>
          )}
        </section>
      )}
      {code !== undefined && <CodeBlock label={page.title + ' · 사용 예제 복사'} code={code} />}
      {sheetStyles && code !== undefined && (
        <>
          <p className={ui.muted}>
            예제 TSX와 아래 SCSS를 <code>src/pages</code>에 함께 저장하세요.
            <code> bank-example.png</code>도 같은 폴더에 두세요. 시안 옵션은 모바일 SelectField와
            Checkbox를 사용합니다.
          </p>
          <CodeBlock
            label="BottomSheetExample.module.scss"
            language="SCSS"
            code={sheetStyles.replaceAll('../../../assets/', '../assets/').trim()}
          />
        </>
      )}
      {id === 'selectfield' && <FieldStructureGuide name="SelectField" />}
      {reading && (
        <CodeReadingGuide
          note={reading.note}
          sources={
            id === 'bottomsheet'
              ? [reading, { name: 'SheetOptions.tsx', code: SheetOptionsSource }]
              : [reading]
          }
        />
      )}
      {id === 'icon' && (
        <details className={ui.disclosure}>
          <summary>공통 Icon 사용법 · 새 아이콘 추가하기</summary>
          <ul className={ui.checkList}>
            <li>
              <code>components/common/Icon/Icon.tsx</code>: 검색·닫기 같은 공통 SVG를 화면에
              그립니다. 페이지와 컴포넌트에서 <code>&lt;Icon name="search" /&gt;</code>로
              사용합니다.
            </li>
          </ul>
          <p className={ui.muted}>카드 아이콘 credit_card를 새로 추가하는 경우의 예시입니다.</p>
          <ol className={ui.checkList}>
            <li>
              <strong>SVG 저장:</strong> 사용할 원본 파일을
              <code> src/assets/icons/ico_credit_card.svg</code>로 추가합니다.
            </li>
            <li>
              <strong>이름 등록:</strong> Icon 폴더의 <code>iconSources.ts</code>에 SVG를 가져오고
              <code>iconSources</code>에 <code>credit_card</code>를 추가합니다.
            </li>
            <li>
              <strong>화면에서 사용:</strong> 아래 모바일 예시에서는 공통 Icon을 TextButton 앞에
              넣습니다.
            </li>
          </ol>
          <CodeBlock
            label="iconSources.ts에 추가할 코드"
            language="TYPESCRIPT"
            code={
              "import iconCreditCard from '../../../assets/icons/ico_credit_card.svg?raw';\n\n// 기존 iconSources 객체 안에 추가\ncredit_card: iconCreditCard,"
            }
          />
          <CodeBlock
            label="등록 후 사용 · src/pages/ExamplePage.tsx"
            code={`import Icon from '../components/common/Icon/Icon.tsx';
import TextButton from '../components/mobile/buttons/TextButton/TextButton.tsx';

export default function ExamplePage() {
  return (
    <TextButton icon={<Icon name="credit_card" size={24} />} iconPosition="start">
      카드 등록
    </TextButton>
  );
}`}
          />
          <p className={ui.muted}>
            단독 아이콘에는 label을 제공합니다. 버튼 문구가 있으면 위 예시처럼 label을 생략합니다.
            이 예제는 모바일 TextButton이 필요합니다. 아이콘만 사용할 때는 Icon만 가져오세요.
          </p>
          <p className={ui.muted}>
            체크박스는 공통 check 아이콘의 색을 바꾸고, 라디오와 스위치는 SCSS로 그립니다. 계좌형
            체크와 입력용 SVG는 쓰는 컴포넌트에서 직접 불러옵니다.
          </p>
        </details>
      )}
      <details className={ui.disclosure}>
        <summary>설정을 바꿔 쓰려면</summary>
        <PropTable rows={[...page.props]} />
      </details>
      <details className={ui.disclosure}>
        <summary>사용할 때 참고할 점</summary>
        <ul className={ui.checkList}>
          {page.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        {id === 'accordion' && (
          <p className={ui.muted}>
            <a href={figmaLink('450:2985')} target="_blank" rel="noreferrer">
              Box형 디자인 원본 ↗
            </a>
          </p>
        )}
      </details>
      {showGallery && Example && (
        <details className={ui.disclosure}>
          <summary>실제 화면에서 함께 사용하는 예제</summary>
          <div className={styles.preview}>
            <Example />
          </div>
        </details>
      )}
      {['bottomsheet', 'toast'].includes(id) && (
        <details className={ui.disclosure}>
          <summary>다른 모양 보기</summary>
          <div className={styles.preview}>
            <Gallery id={id} />
          </div>
        </details>
      )}
      {id === 'keypad' && (
        <CodeBlock
          label="금액 버튼을 사용하지 않을 때"
          code={'<Keypad amountButtons={false} onKey={append} onBackspace={removeLast} />'}
        />
      )}
      {id === 'selectfield' && (
        <CodeBlock
          label="레이블·안내문구를 독립적으로 생략"
          code={
            '<SelectField label="유형" options={options} />\n<SelectField aria-label="유형" helperText="선택해 주세요." options={options} />\n<SelectField aria-label="유형" options={options} />'
          }
        />
      )}
      {id === 'bottomcta' && (
        <CodeBlock
          label="하단 고정 사용 시 페이지에서 배치"
          code={
            '// fixed는 브라우저의 실제 표시 영역 기준입니다. 본문에 CTA 실제 높이만큼 하단 공간을 둡니다.\n<BottomCTA position="fixed" primary={{ label: "계속", onClick: handleNext }} />'
          }
        />
      )}
      <p className={ui.muted}>
        <a href="#styles">다른 프로젝트로 가져올 파일·공통 스타일 로드 →</a>
      </p>
      <SourceFiles
        files={[
          id === 'icon'
            ? 'src/components/common/Icon/'
            : 'src/components/mobile/' + (componentGroups[id] ?? '') + page.title + '/',
          ...(id === 'icon' ? ['src/assets/icons/', 'src/utils/cx.ts'] : []),
          ...(id === 'toast'
            ? [
                'src/components/mobile/buttons/Button/',
                'src/components/common/Icon/',
                'src/assets/icons/ico_*.svg',
                'src/utils/cx.ts',
              ]
            : []),
          ...(Example || code !== undefined ? [exampleFolder + fileName] : []),
          ...(id === 'bottomsheet'
            ? [
                'src/components/mobile/BottomSheet/SheetOptions/SheetOptions.tsx',
                'src/components/mobile/BottomSheet/SheetOptions/SheetOptions.module.scss',
                'src/components/mobile/buttons/Button/',
                'src/components/mobile/internal/ActionButtons/',
                'src/hooks/useDialog.ts',
                'src/utils/cx.ts',
                'src/assets/icons/selection/ico_account_selected.svg',
                'src/assets/icons/selection/ico_account_inactive.svg',
                'src/components/mobile/fields/SelectField/',
                'src/components/mobile/fields/FieldFrame/',
                'src/components/mobile/fields/TextField/TextField.module.scss',
                'src/components/mobile/selection/Checkbox/',
                'src/components/common/Icon/',
                'src/assets/icons/ico_*.svg',
                'src/assets/styles/mixins/_selection.scss',
                'src/hooks/useValue.ts',
                exampleFolder + 'BottomSheetExample.module.scss',
                exampleFolder + 'bank-example.png',
              ]
            : []),
        ]}
      />
    </>
  );
}
