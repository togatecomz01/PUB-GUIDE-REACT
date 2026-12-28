import Table from '../../../../components/pc/Table/Table.tsx';

/* 세로형 · 3:7 · props */
export default function PcVerticalPropsExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table
      caption="예금 가입 정보"
      variant="vertical"
      fixedWidth={fixedWidth}

      rows={[
        ['상품명', '정기예금'],
        ['가입 기간', '12개월'],
        ['가입 금액', '1,000,000원'],
        ['이자 지급', '만기 일시 지급'],
      ]}
    />
  );
}
