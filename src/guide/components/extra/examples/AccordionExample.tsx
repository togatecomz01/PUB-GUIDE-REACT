import Accordion from '../../../../components/mobile/Accordion/Accordion.tsx';
export default function AccordionExample() {
  return (
    // 가이드 예제에서 아코디언을 세로로 배치합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ maxWidth: 375, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Accordion title="알아두세요" headingLevel={3} defaultOpen>
        <ul>
          <li>안내 문구입니다.</li>
          <li>추가 안내 문구입니다.</li>
        </ul>
      </Accordion>
      <Accordion title="자주 묻는 질문" headingLevel={3} variant="box">
        <p>각 항목은 독립적으로 열고 닫습니다.</p>
        <p>필요한 콘텐츠를 children으로 넣습니다.</p>
      </Accordion>
    </div>
  );
}
