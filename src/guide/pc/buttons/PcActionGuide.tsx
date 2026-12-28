import { lazy, useState } from 'react';
import type { PcAction } from '../../catalog/pcActions.ts';
import { pcFigmaLink } from '../../colors/foundations.ts';
import {
  CodeBlock,
  CodeReadingGuide,
  PageTitle,
  PropTable,
  SourceFiles,
} from '../../ui/GuideUi.tsx';
import { createPcActionExample } from '../../ui/codeExamples.ts';
import rowSource from './examples/FormRowExample.tsx?raw';
import rowStyles from './examples/FormRowExample.module.scss?raw';
import formSource from '../../../components/pc/buttons/FormButton/FormButton.tsx?raw';
import bodySource from '../../../components/pc/buttons/BodyButton/BodyButton.tsx?raw';
import downloadSource from '../../../components/pc/buttons/DownloadButton/DownloadButton.tsx?raw';
import styles from '../../ui/GuideUi.module.scss';
import preview from './PcActionGuide.module.scss';

const buttons = {
  FormButton: lazy(() => import('../../../components/pc/buttons/FormButton/FormButton.tsx')),
  BodyButton: lazy(() => import('../../../components/pc/buttons/BodyButton/BodyButton.tsx')),
  DownloadButton: lazy(
    () => import('../../../components/pc/buttons/DownloadButton/DownloadButton.tsx'),
  ),
};
const DownloadButton = buttons.DownloadButton;
const FormRowExample = lazy(() => import('./examples/FormRowExample.tsx'));
const sources = { FormButton: formSource, BodyButton: bodySource, DownloadButton: downloadSource };

export default function PcActionGuide({ item }: { item: PcAction }) {
  const Button = buttons[item.code];
  const isDownload = item.code === 'DownloadButton';
  const [icon, setIcon] = useState(false);
  const [label, setLabel] = useState<string>(item.text);
  const [iconLabel, setIconLabel] = useState('신청서 다운로드');
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);
  const text = (icon ? iconLabel : label).trim() || item.text;
  const { code, fullCode } = createPcActionExample(item.code, text, disabled, icon);
  const folder = 'src/components/pc/buttons/' + item.code + '/';
  const states = isDownload
    ? ['Default', 'Hover', 'Disabled', 'Icon Default']
    : ['Default', 'Hover', 'Disabled'];

  function countClick() {
    setClicks((value) => value + 1);
  }

  return (
    <>
      <PageTitle
        title={item.label}
        description={item.description}
        sourceUrl={pcFigmaLink(item.node)}
      />
      <div className={styles.componentMeta}>
        <code>{item.code}.tsx</code>
        <span>
          {item.note}{' '}
          {!icon && '공간이 좁으면 좌우 여백이 줄고, 그래도 문구가 길면 말줄임표가 표시됩니다.'}
        </span>
      </div>
      <section className={styles.workbench} aria-label={item.label + ' 실행 예제'}>
        <div className={styles.liveStage}>
          <span className={styles.stageLabel}>직접 눌러보기</span>
          {icon ? (
            <DownloadButton variant="icon" aria-label={text} onClick={countClick} />
          ) : (
            <Button disabled={disabled} onClick={countClick}>
              {text}
            </Button>
          )}
          <p className={styles.liveMessage} role="status">
            {clicks ? '버튼 클릭 ' + clicks + '회 확인' : '버튼을 눌러 동작을 확인하세요'}
          </p>
        </div>
        <form className={styles.controls} onSubmit={(event) => event.preventDefault()}>
          <h2>미리보기 설정</h2>
          {isDownload && (
            <label>
              종류
              <select
                value={icon ? 'icon' : 'text'}
                onChange={(event) => setIcon(event.target.value === 'icon')}
              >
                <option value="text">문구형</option>
                <option value="icon">아이콘형</option>
              </select>
            </label>
          )}
          {icon ? (
            <label>
              화면 읽기용 이름
              <input value={iconLabel} onChange={(event) => setIconLabel(event.target.value)} />
            </label>
          ) : (
            <>
              <label>
                문구
                <input value={label} onChange={(event) => setLabel(event.target.value)} />
              </label>
              <label className={styles.check}>
                <input
                  type="checkbox"
                  checked={disabled}
                  onChange={(event) => setDisabled(event.target.checked)}
                />{' '}
                비활성화 (disabled)
              </label>
            </>
          )}
        </form>
      </section>
      <CodeBlock label={'<' + item.code + '> 사용 코드'} code={code} />
      <CodeReadingGuide
        note="기본 type은 button입니다. onClick에 화면에서 실행할 함수를 전달하세요."
        sources={[{ name: item.code + '.tsx', code: sources[item.code] }]}
      />
      <details className={styles.disclosure}>
        <summary>전체 예제와 실행 방법</summary>
        <p className={styles.muted}>
          아래 코드를 src/pages/Example.tsx에 붙여 넣고 App.tsx에서 Example을 불러와 화면에
          표시하세요. 미리보기의 클릭 횟수는 가이드에서만 표시합니다.
        </p>
        <CodeBlock label={item.code + ' 전체 예제'} code={fullCode} />
      </details>
      {item.code === 'FormButton' && (
        <details className={styles.disclosure}>
          <summary>입력창 옆에 10px 간격으로 배치하기</summary>
          <FormRowExample />
          <p className={styles.muted}>
            PC TextField에 <code>actionLabel="확인"</code>을 지정하면 FormButton이 10px 간격으로
            표시됩니다. <code>onAction</code>에서 입력값을 받습니다. 두 예제 파일은 src/pages/에
            함께 두세요.
          </p>
          <CodeBlock
            label="FormRowExample.tsx"
            code={rowSource.replace('../../../../components/', '../components/').trim()}
          />
          <CodeBlock label="FormRowExample.module.scss" language="SCSS" code={rowStyles.trim()} />
          <SourceFiles
            files={[
              'src/components/pc/fields/TextField/',
              'src/components/pc/buttons/FormButton/',
              'src/components/common/Icon/',
              'src/assets/icons/ico_*.svg',
              'src/hooks/useValue.ts',
              'src/utils/cx.ts',
              'src/assets/styles/',
              'src/assets/fonts/',
            ]}
          />
        </details>
      )}
      <details className={styles.disclosure}>
        <summary>전체 상태 {states.length}개 보기</summary>
        <p className={styles.muted}>
          Hover는 마우스를 올린 모습입니다.{' '}
          {isDownload && '아이콘형은 시안에 정의된 기본 상태만 표시합니다.'}
        </p>
        <div className={preview.states}>
          {states.map((state) => (
            <div key={state}>
              <span>{state}</span>
              <div inert>
                {state === 'Icon Default' ? (
                  <DownloadButton variant="icon" />
                ) : (
                  <Button
                    disabled={state === 'Disabled'}
                    className={state === 'Hover' ? preview[item.id] : undefined}
                  >
                    {isDownload ? '다운로드' : '버튼명'}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </details>
      <details className={styles.disclosure}>
        <summary>사용 옵션과 적용 기준</summary>
        <PropTable
          rows={[
            ...(isDownload
              ? [
                  {
                    name: 'variant',
                    type: 'text | icon',
                    defaultValue: 'text',
                    description: '본문은 text, 표와 목록은 icon',
                  },
                  {
                    name: 'aria-label',
                    type: 'string',
                    defaultValue: '다운로드',
                    description: '아이콘형에서 파일을 구별할 수 있는 이름',
                  },
                ]
              : []),
            {
              name: 'children',
              type: 'ReactNode',
              defaultValue: isDownload ? '다운로드' : '버튼명',
              description: '버튼에 표시할 문구',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: '버튼 비활성화',
            },
            {
              name: 'onClick',
              type: '버튼 클릭 이벤트',
              defaultValue: '생략',
              description: '클릭했을 때 실행할 함수',
            },
            {
              name: 'className',
              type: 'string',
              defaultValue: '생략',
              description: '화면에서 추가할 스타일',
            },
          ]}
        />
        <SourceFiles
          files={[
            folder + item.code + '.tsx',
            folder + 'Pc' + item.code + '.module.scss',
            'src/utils/cx.ts',
            'src/assets/styles/',
            'src/assets/fonts/',
            ...(isDownload ? ['src/components/common/Icon/', 'src/assets/icons/'] : []),
          ]}
        />
      </details>
    </>
  );
}
