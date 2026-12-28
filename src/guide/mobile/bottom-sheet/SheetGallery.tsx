import { Fragment, useState } from 'react';
import { SheetCard, SheetOptions } from '../../../components/mobile/BottomSheet/BottomSheet.tsx';
import bankLogo from './examples/bank-example.png';
import styles from '../../ui/details/ExpansionGuide.module.scss';
import sheetExample from './examples/BottomSheetExample.module.scss';

export default function SheetGallery() {
  const [value, setValue] = useState('a');
  const [bank, setBank] = useState<string>();
  const bankGroups = [9, 6].map((count, section) =>
    Array.from({ length: count }, (_, index) => ({
      value: section + '-' + index,
      label: '은행명',
      image: bankLogo,
    })),
  );
  const items = ['a', 'b', 'c'].map((value, index) => ({
    value,
    label: '은행명',
    description: '계좌번호',
    image: bankLogo,
    disabled: index > 0,
  }));
  return (
    <div className={styles.sheetGrid}>
      <SheetCard title="타이틀 내용" actions={{ primary: { label: '버튼명' } }}>
        <p>본문 내용이 들어갑니다.</p>
      </SheetCard>
      <SheetCard
        title="타이틀 내용"
        actions={{
          primary: { label: '버튼명' },
          secondary: { label: '버튼명' },
        }}
      >
        <SheetOptions aria-label="계좌 예시" items={items} value={value} onValueChange={setValue} />
      </SheetCard>
      <SheetCard title="타이틀 내용">
        {bankGroups.map((items, index) => (
          <Fragment key={items.length}>
            {index > 0 && <h3 className={sheetExample.bankHeading}>타이틀 내용</h3>}
            <SheetOptions
              kind="bank"
              aria-label={'은행 예시 ' + (index + 1)}
              items={items}
              value={bank}
              onValueChange={setBank}
            />
          </Fragment>
        ))}
      </SheetCard>
    </div>
  );
}
