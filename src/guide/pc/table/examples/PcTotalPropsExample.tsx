import Table from '../../../../components/pc/Table/Table.tsx';

/* 가로형 · 합계 · props */
export default function PcTotalPropsExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table
      caption="월별 입출금 합계"
      fixedWidth={fixedWidth}

      headers={['기간', '입금액', '출금액']}
      rows={[
        ['1월', '300,000원', '100,000원'],
        ['2월', '150,000원', '50,000원'],
        ['3월', '50,000원', '20,000원'],
      ]}
      footer={['합계', '500,000원', '170,000원']}
    />
  );
}
