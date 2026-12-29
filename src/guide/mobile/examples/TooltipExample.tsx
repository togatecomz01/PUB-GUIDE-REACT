import Tooltip from '../../../components/mobile/Tooltip/Tooltip.tsx';
export default function TooltipExample() {
  return (
    // 가이드 예제에서 도움말 두 개를 세로로 배치합니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ maxWidth: 375, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Tooltip label="수수료 안내" title="수수료 적용 기준">
        <ul>
          <li>거래 조건에 따라 수수료가 달라집니다.</li>
          <li>상세 조건을 확인해 주세요.</li>
        </ul>
      </Tooltip>
      <Tooltip label="이체 한도 안내" title="이체 한도 확인 방법">
        <p>이체 전에 1회 한도와 오늘 남은 한도를 확인해 주세요.</p>
      </Tooltip>
    </div>
  );
}
