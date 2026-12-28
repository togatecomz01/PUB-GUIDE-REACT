import Table from '../../../../components/mobile/Table/Table.tsx';

/* 상단 제목 · 가로 스크롤 · props */
export default function ScrollPropsExample() {
  return (
    <Table
      caption="기간별 예금 금리"
      headers={['기간', '기본 금리', '최고 금리']}
      rows={[
        ['3개월', '연 2.10%', '연 2.30%'],
        ['6개월', '연 2.30%', '연 2.50%'],
        ['12개월', '연 2.50%', '연 2.70%'],
      ]}
    />
  );
}
