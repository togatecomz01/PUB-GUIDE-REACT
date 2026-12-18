import Button from '../../components/pc/buttons/Button/Button.tsx';
import FormButton from '../../components/pc/buttons/FormButton/FormButton.tsx';
import BodyButton from '../../components/pc/buttons/BodyButton/BodyButton.tsx';
import DownloadButton from '../../components/pc/buttons/DownloadButton/DownloadButton.tsx';
import Checkbox from '../../components/pc/selection/Checkbox/Checkbox.tsx';
import Radio from '../../components/pc/selection/Radio/Radio.tsx';
import Switch from '../../components/pc/selection/Switch/Switch.tsx';
import TextField from '../../components/pc/fields/TextField/TextField.tsx';
import RrnTextField from '../../components/pc/fields/RrnTextField/RrnTextField.tsx';
import PhoneTextField from '../../components/pc/fields/PhoneTextField/PhoneTextField.tsx';
import Table from '../../components/pc/Table/Table.tsx';
import {
  pcCheckbox,
  pcRadio,
  pcSwitch,
  pcTextField,
  pcRrnTextField,
  pcPhoneTextField,
  pcTable,
} from './catalogData.ts';
import { pcActions } from './pcActions.ts';
import { PageTitle } from '../ui/GuideUi.tsx';
import styles from './ComponentCatalog.module.scss';

const previews = { FormButton, BodyButton, DownloadButton };

export default function PcCatalog() {
  return (
    <>
      <PageTitle
        title="PC 컴포넌트"
        description="컴포넌트를 선택해 동작을 확인하고 사용 코드를 복사하세요."
      />
      <div className={styles.grid}>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <Button size="m">확인</Button>
          </div>
          <a href="#pc-button">
            <strong>버튼</strong>
            <code>Button</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>종류와 크기별 마우스 올림·비활성 상태</p>
        </article>
        {pcActions.map((item) => {
          const Preview = previews[item.code];
          return (
            <article key={item.id} className={styles.card}>
              <div className={styles.sample} inert aria-hidden="true">
                <Preview>{item.text}</Preview>
              </div>
              <a href={'#' + item.id}>
                <strong>{item.label}</strong>
                <code>{item.code}</code>
                <span aria-hidden="true">↗</span>
              </a>
              <p>{item.description}</p>
            </article>
          );
        })}
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <Checkbox label="선택 항목" defaultChecked />
          </div>
          <a href={'#' + pcCheckbox.id}>
            <strong>체크박스</strong>
            <code>Checkbox</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>여러 항목 선택 · Fill, Outline, Line, Box</p>
        </article>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <Radio label="선택 항목" defaultChecked />
          </div>
          <a href={'#' + pcRadio.id}>
            <strong>라디오</strong>
            <code>Radio</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>한 항목 선택 · Default, Box, 직접 입력</p>
        </article>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <Switch aria-label="알림 수신" defaultChecked />
          </div>
          <a href={'#' + pcSwitch.id}>
            <strong>스위치</strong>
            <code>Switch</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>설정 켜기·끄기 및 비활성 상태</p>
        </article>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <TextField aria-label="이름" placeholder="이름을 입력해 주세요." />
          </div>
          <a href={'#' + pcTextField.id}>
            <strong>입력창</strong>
            <code>TextField</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>기본 입력 · 단위 표시 · 목록 선택</p>
        </article>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <RrnTextField aria-label="주민등록번호" />
          </div>
          <a href={'#' + pcRrnTextField.id}>
            <strong>주민등록번호</strong>
            <code>RrnTextField</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>앞 6자리 입력 · 뒤 7자리 가리기</p>
        </article>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <PhoneTextField className={styles['phone-preview']} aria-label="휴대폰 번호" />
          </div>
          <a href={'#' + pcPhoneTextField.id}>
            <strong>휴대폰 번호</strong>
            <code>PhoneTextField</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>통신사·국번 선택과 휴대폰 번호 입력</p>
        </article>
        <article className={styles.card}>
          <div className={styles.sample} inert aria-hidden="true">
            <Table caption="거래 내역 예시" className={styles['pc-table-preview']}>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col">입금액</th>
                  <th scope="col">출금액</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1월</td>
                  <td>30만원</td>
                  <td>10만원</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">합계</th>
                  <td>30만원</td>
                  <td>10만원</td>
                </tr>
              </tfoot>
            </Table>
          </div>
          <a href={'#' + pcTable.id}>
            <strong>테이블</strong>
            <code>Table</code>
            <span aria-hidden="true">↗</span>
          </a>
          <p>가로형·세로형·혼합형과 합계 행</p>
        </article>
      </div>
    </>
  );
}
