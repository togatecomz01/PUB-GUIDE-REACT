import Table from '../../../../components/mobile/Table/Table.tsx';

/* 왼쪽 제목 · 5:5 · props */
export default function RowPropsExample() {
  return (
    <Table
      caption="예금 가입 정보"
      variant="vertical"
      rows={[
        ['상품명', '정기예금'],
        ['가입 기간', '12개월'],
        ['가입 금액', '100만원'],
        ['이자 지급', '만기 일시'],
      ]}
    />
  );
}
