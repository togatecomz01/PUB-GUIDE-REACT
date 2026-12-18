import Table from '../../../../components/pc/Table/Table.tsx';
import styles from './PcMergedRowsExample.module.scss';

/* 혼합형 · 본문 병합 */
export default function PcMergedRowsExample({ fixedWidth = false }: { fixedWidth?: boolean }) {
  return (
    <Table caption="거래별 이용 안내" fixedWidth={fixedWidth}>
      <colgroup>
        <col span={2} className={styles.type} />
        <col className={styles.content} />
        <col />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">구분</th>
          <th scope="col">항목</th>
          <th scope="col">이용 방법</th>
          <th scope="col">비고</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowSpan={3}>조회</td>
          <td>잔액</td>
          <td>계좌별 잔액 확인</td>
          <td rowSpan={3}>로그인 후 이용</td>
        </tr>
        <tr>
          <td>거래</td>
          <td>기간별 거래 내역 조회</td>
        </tr>
        <tr>
          <td>이자</td>
          <td>이자 지급 내역 조회</td>
        </tr>
        <tr>
          <td rowSpan={3}>이체</td>
          <td rowSpan={2}>자동 이체</td>
          <td>이체 일정 등록</td>
          <td rowSpan={3}>
            · 이체 한도 확인
            <br />· 계좌 정보 확인
          </td>
        </tr>
        <tr>
          <td>이체 일정 변경</td>
        </tr>
        <tr>
          <td>즉시 이체</td>
          <td>받는 계좌로 송금</td>
        </tr>
      </tbody>
    </Table>
  );
}
