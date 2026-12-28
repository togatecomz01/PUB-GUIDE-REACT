import { Fragment } from 'react';
import RequestPage from './request/RequestPage.tsx';
import ScreenComposer from './composer/ScreenComposer.tsx';
import { CodeBlock, PageTitle, SourceFiles } from '../ui/GuideUi.tsx';
import styles from './CompositionGuide.module.scss';
import ui from '../ui/GuideUi.module.scss';

const files = import.meta.glob('./request/*.{tsx,ts,scss}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const requestFiles = [
  { name: 'RequestPage.tsx', role: '헤더와 신청서 배치, 확인 시트·완료 모달·토스트 연결' },
  { name: 'RequestForm.tsx', role: '신청자 정보와 문의 내용 입력, 필수값 검사와 오류 표시' },
  { name: 'ReviewSheet.tsx', role: '입력한 내용 표시, 수정하기와 예제 완료 버튼 연결' },
  { name: 'useRequestExample.ts', role: '입력값과 문의 유형 목록 관리, 화면 단계 전환' },
  { name: 'RequestPage.module.scss', role: '화면 너비와 여백, 신청서와 확인 시트의 배치' },
];

export default function CompositionGuide() {
  return (
    <>
      <PageTitle
        number="28"
        title="화면 예제"
        description="공통 컴포넌트를 추가하고 옵션과 버튼 동작을 연결해 보세요."
      />
      <ScreenComposer />
      <details className={ui.disclosure}>
        <summary>기존 신청 예제와 전체 소스</summary>
        <div className={styles.workbench}>
          <section className={styles.live} aria-label="신청 화면 실행 예제">
            <header>
              <strong>실행 화면</strong>
              <span>375px 예제</span>
            </header>
            <RequestPage />
          </section>
          <section className={styles.assembly}>
            <h2>이 화면을 만든 코드</h2>
            <p>필요한 컴포넌트를 놓고 같은 값과 버튼 동작으로 연결합니다.</p>
            <div className={styles.assemblyCode}>
              <CodeBlock
                label="RequestPage.tsx · 실제 조립 코드"
                code={files['./request/RequestPage.tsx'].trim()}
              />
            </div>
          </section>
        </div>

        <p className={ui.muted}>
          <a href="#styles">다른 프로젝트에 가져갈 파일과 시작 순서 →</a>
        </p>
        <details className={ui.disclosure}>
          <summary>입력값이 시트·모달에 연결되는 원리</summary>
          <ol className={styles.explanation}>
            <li>
              <strong>입력:</strong> 폼이 <code>demo.changeField</code>를 호출해 훅의 입력값을
              바꿉니다.
            </li>
            <li>
              <strong>내용 확인:</strong> 필수 입력과 이메일 형식을 확인합니다. 오류가 있으면 입력창
              아래에 메시지를 표시합니다. 입력이 올바르면 <code>openReview()</code>로 시트를 열고,
              ‘수정하기’로 돌아와도 값은 유지됩니다.
            </li>
            <li>
              <strong>예제 완료:</strong> <code>complete()</code>가 <code>stage='complete'</code>로
              바꿉니다. 시트는 닫히고 모달이 열립니다. 완료 모달에는 입력값 대신 <code>open</code>과{' '}
              <code>onClose</code>만 전달합니다.
            </li>
            <li>
              <strong>화면 복귀:</strong> 모달을 닫으면 <code>stage='form'</code>으로 돌아가고
              토스트를 보여줍니다.
            </li>
          </ol>
          <p className={ui.muted}>
            이메일 옆 입력 확인 버튼으로 이메일만 검사할 수 있습니다. 이 화면은 입력과 확인 시트의
            연결을 보여주는 예제입니다.
          </p>
        </details>
        <details className={ui.disclosure}>
          <summary>파일별 역할과 전체 소스 복사</summary>
          <p className={ui.muted}>
            useRequestExample은 이 예제 전용입니다. 다른 화면은 공통 UI를 재사용하고 화면
            구성·입력값·버튼 동작을 새로 작성합니다. 간단한 화면은 페이지 안의 useState만으로도
            충분합니다.
          </p>
          <p className={ui.muted}>
            공통 UI를 준비한 뒤 <code>src/guide/examples/request/</code>의 다섯 파일을 모두{' '}
            <code>src/pages/examples/request/</code>에 함께 두고 <code>&lt;RequestPage /&gt;</code>
            를 화면에 표시하세요.
            <a href="#styles"> 공통 파일 가져오기 안내 →</a>
          </p>
          <dl className={styles.roles}>
            {requestFiles.map(({ name, role }) => (
              <Fragment key={name}>
                <dt>{name}</dt>
                <dd>{role}</dd>
              </Fragment>
            ))}
          </dl>
          {requestFiles.map(({ name }) => (
            <details key={name} className={ui.disclosure}>
              <summary>
                {name.endsWith('.tsx')
                  ? '화면 · TSX'
                  : name.endsWith('.ts')
                    ? '값·동작 · TS'
                    : '스타일 · SCSS'}{' '}
                — {name}
              </summary>
              <CodeBlock
                label={name + ' · 전체 소스 복사'}
                code={files['./request/' + name].trim()}
                language={
                  name.endsWith('scss') ? 'SCSS' : name.endsWith('.ts') ? 'TYPESCRIPT' : 'TSX'
                }
              />
            </details>
          ))}
        </details>
        <SourceFiles
          files={['src/guide/examples/request/', 'src/guide/examples/CompositionGuide.tsx']}
        />
      </details>
    </>
  );
}
