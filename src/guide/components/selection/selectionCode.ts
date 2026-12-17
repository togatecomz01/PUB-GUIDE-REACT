import { jsxAttribute } from '../../ui/codeExamples.ts';

export type ChoiceLayout = 'single' | 'horizontal' | 'vertical';
export type PreviewItem = {
  text: string;
  value: string;
  checked: boolean;
  withInput: boolean;
};

type Example = {
  platform: 'mobile' | 'pc';
  kind: 'checkbox' | 'radio';
  variant?: string;
  size?: 's' | 'm';
  layout: ChoiceLayout;
  legend: string;
  visible: boolean;
  disabled: boolean;
  items: PreviewItem[];
};

/* 미리보기와 같은 항목으로 호출 코드와 선택값을 관리하는 페이지 예제 생성 */
export function selectionCode(example: Example) {
  const { platform, kind, variant, size, layout, legend, visible, disabled, items } = example;
  const grouped = layout !== 'single';
  const radio = kind === 'radio';
  const component = radio ? 'Radio' : 'Checkbox';
  const folder = '../components/' + platform + '/selection';
  const page = [
    "import { useState } from 'react';",
    'import ' + component + " from '" + folder + '/' + component + '/' + component + ".tsx';",
  ];
  if (grouped)
    page.push(
      "import SelectionGroup from '../components/common/SelectionGroup/SelectionGroup.tsx';",
    );
  page.push('', 'export default function ExamplePage() {');
  if (radio) {
    const selected = items.find((item) => item.checked)?.value ?? '';
    page.push('  const [selected, setSelected] = useState("' + selected + '");');
  }

  function markup(controlled: boolean) {
    const lines: string[] = [];
    const indent = grouped ? '  ' : '';
    if (grouped) {
      lines.push('<SelectionGroup legend="' + legend + '" layout="' + layout + '">');
    }
    for (const [index, item] of items.entries()) {
      const props: string[] = [];
      if (size) props.push('size="' + size + '"');
      if (variant) props.push('variant="' + variant + '"');
      if (radio || grouped) {
        props.push(radio ? 'name="contact"' : 'name="notifications"', 'value="' + item.value + '"');
      }
      props.push((visible ? 'label=' : 'aria-label=') + jsxAttribute(item.text));
      if (controlled && radio) {
        props.push(
          'checked={selected === "' + item.value + '"}',
          'onChange={(event) => setSelected(event.target.value)}',
        );
      } else if (controlled) {
        const suffix = grouped ? index + 1 : '';
        props.push(
          'checked={checked' + suffix + '}',
          'onChange={(event) => setChecked' + suffix + '(event.target.checked)}',
        );
      } else if (item.checked) props.push('defaultChecked');
      if (item.withInput) props.push('inputProps={{ name: "contactDetail" }}');
      if (disabled) props.push('disabled');
      lines.push(
        indent + '<' + component,
        ...props.map((prop) => indent + '  ' + prop),
        indent + '/>',
      );
    }
    if (grouped) lines.push('</SelectionGroup>');
    return lines;
  }

  if (!radio) {
    items.forEach((item, index) => {
      const suffix = grouped ? index + 1 : '';
      page.push(
        '  const [checked' +
          suffix +
          ', setChecked' +
          suffix +
          '] = useState(' +
          item.checked +
          ');',
      );
    });
  }
  page.push('', '  return (', ...markup(true).map((line) => '    ' + line), '  );', '}');
  const fullCode = page.join('\n');
  // 직접 입력칸은 checked와 onChange가 있어야 작동합니다.
  const snippet = items.some((item) => item.withInput) ? fullCode : markup(false).join('\n');
  return { snippet, fullCode };
}
