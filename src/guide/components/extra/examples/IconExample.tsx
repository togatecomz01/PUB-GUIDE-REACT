import Icon from '../../../../components/common/Icon/Icon.tsx';
export default function IconExample() {
  return (
    // 가이드 예제에서 여러 아이콘의 크기와 색상을 함께 보여줍니다.
    // 실제 화면에서 같은 배치가 필요하면 SCSS에 정의하고 className으로 적용합니다.
    <div
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        color: '#3182f6',
      }}
    >
      <Icon name="envelope" size={20} label="편지" />
      <Icon name="message" size={24} label="대화" />
      <Icon name="user" size={28} label="사용자" />
      <button type="button" aria-label="닫기">
        <Icon name="close" size={20} />
      </button>
    </div>
  );
}
