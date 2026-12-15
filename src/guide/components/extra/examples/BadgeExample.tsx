import Badge from '../../../../components/mobile/Badge/Badge.tsx';
export default function BadgeExample() {
  return (
    // 가이드 예제에서 배지 두 개를 나란히 배치합니다. 배지 하나는 <Badge>만 쓰면 됩니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Badge tone="success">완료</Badge>
      <Badge variant="fill" tone="brand-weak" size="s">
        신규
      </Badge>
    </div>
  );
}
