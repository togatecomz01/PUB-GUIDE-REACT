import Table from '../../../../components/pc/Table/Table.tsx';

/* 가로형 · props */
export default function PcHorizontalPropsExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table
      caption="입금 내역"
      fixedWidth={fixedWidth}

      headers={['거래일', '항목', '입금액']}
      rows={[
        ['3월 2일', '정기 입금', '300,000원'],
        ['3월 9일', '추가 입금', '150,000원'],
        ['3월 16일', '추가 입금', '50,000원'],
      ]}
    />
  );
}
