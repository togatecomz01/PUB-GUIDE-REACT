import Table from '../../../../components/mobile/Table/Table.tsx';

/* 상단 제목 · 3:7 */
export default function RatioExample() {
  return (
    <Table caption="신청 방법" ratio="3:7">
      <thead>
        <tr>
          <th scope="col">항목</th>
          <th scope="col">내용</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>대상</td>
          <td>개인 고객</td>
        </tr>
        <tr>
          <td>채널</td>
          <td>모바일 앱</td>
        </tr>
        <tr>
          <td>시간</td>
          <td>24시간</td>
        </tr>
      </tbody>
    </Table>
  );
}
