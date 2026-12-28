import Table from '../../../../components/mobile/Table/Table.tsx';

/* 상단 제목 · 5:5 · props */
export default function EqualPropsExample() {
  return (
    <Table
      caption="기간별 예금 금리"
      headers={['기간', '기본 금리']}
      rows={[
        ['3개월', '연 2.10%'],
        ['6개월', '연 2.30%'],
        ['12개월', '연 2.50%'],
      ]}
    />
  );
}
