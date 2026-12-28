import Table from '../../../../components/mobile/Table/Table.tsx';

/* 상단 제목 · 가로 스크롤 */
export default function ScrollExample() {
  return (
    <Table caption="기간별 예금 금리">
      <thead>
        <tr>
          <th scope="col">기간</th>
          <th scope="col">기본 금리</th>
          <th scope="col">최고 금리</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>3개월</td>
          <td>연 2.10%</td>
          <td>연 2.30%</td>
        </tr>
        <tr>
          <td>6개월</td>
          <td>연 2.30%</td>
          <td>연 2.50%</td>
        </tr>
        <tr>
          <td>12개월</td>
          <td>연 2.50%</td>
          <td>연 2.70%</td>
        </tr>
      </tbody>
    </Table>
  );
}
