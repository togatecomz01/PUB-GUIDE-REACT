export type ChoiceKind = 'checkbox' | 'radio' | 'switch';

export const choiceNames = {
  checkbox: 'Checkbox',
  radio: 'Radio',
  switch: 'Switch',
} as const;

export const switchPage = `import { useState } from 'react';
import Switch from '../components/mobile/selection/Switch/Switch.tsx';

export default function ExamplePage() {
  const [notifications, setNotifications] = useState(false);

  return (
    <section aria-label="알림 사용">
      <Switch
        label="알림 사용"
        checked={notifications}
        onChange={(event) => setNotifications(event.target.checked)}
      />
      <p role="status">{notifications ? '켜짐' : '꺼짐'}</p>
    </section>
  );
}`;

export function choiceStyles(kind: ChoiceKind) {
  const name = choiceNames[kind];
  return (kind === 'checkbox' ? ['square', 'line', 'box'] : [undefined]).flatMap((variant) =>
    (['s', 'm'] as const).map((size) => ({
      title: `${variant ? `${variant} · ` : ''}${size.toUpperCase()}`,
      code: `<${name}
  size="${size}"${variant ? `\n  variant="${variant}"` : ''}
  label="선택 항목"${kind === 'radio' ? '\n  name="style-choice"\n  value="first"' : ''}
/>`,
    })),
  );
}

export function choiceOptions(kind: ChoiceKind) {
  const name = choiceNames[kind];
  const group = kind === 'radio' ? '\n  name="option-choice"\n  value="first"' : '';
  return [
    { title: '레이블 표시', code: `<${name}\n  label="선택 항목"${group}\n/>` },
    { title: '레이블 생략', code: `<${name}\n  aria-label="선택 항목"${group}\n/>` },
    { title: '처음부터 선택', code: `<${name}\n  label="선택 항목"${group}\n  defaultChecked\n/>` },
    {
      title: '선택된 상태로 비활성화',
      code: `<${name}\n  label="선택 항목"${group}\n  defaultChecked\n  disabled\n/>`,
    },
    ...(kind === 'checkbox'
      ? [
          {
            title: '박스형 미선택·비활성',
            code: '<Checkbox variant="box" label="선택 항목" disabled />',
          },
        ]
      : []),
  ];
}
