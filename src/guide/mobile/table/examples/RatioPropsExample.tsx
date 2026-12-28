import Table from '../../../../components/mobile/Table/Table.tsx';

/* 상단 제목 · 3:7 · props */
export default function RatioPropsExample() {
  return (
    <Table
      caption="신청 방법"
      ratio="3:7"
      headers={['항목', '내용']}
      rows={[
        ['대상', '개인 고객'],
        ['채널', '모바일 앱'],
        ['시간', '24시간'],
      ]}
    />
  );
}
