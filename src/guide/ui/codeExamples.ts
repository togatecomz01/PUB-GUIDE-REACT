import type { ButtonSize, ButtonVariant } from '../../components/mobile/buttons/Button/Button.tsx';
import type { DialogActionLayout, DialogKind } from '../../components/mobile/Modal/Modal.tsx';

type ButtonExampleOptions = {
  platform: 'mobile' | 'pc';
  variant: ButtonVariant;
  size: ButtonSize;
  label: string;
  disabled: boolean;
};

type ModalExampleOptions = {
  kind: DialogKind;
  layout: DialogActionLayout;
  title: string;
  description?: string;
};

// 입력 문구에 JSX 기호가 있어도 복사한 예제가 올바르게 동작하도록 처리합니다.
export function jsxAttribute(value: string) {
  return /["&<>\r\n\t]/.test(value) ? '{' + JSON.stringify(value) + '}' : '"' + value + '"';
}

function jsxText(value: string) {
  const canUsePlainText =
    value.length > 0 && value === value.trim() && !/[<>{}&\r\n\t]| {2}/.test(value);

  return canUsePlainText ? value : '{' + JSON.stringify(value) + '}';
}

function indent(code: string, spaces: number) {
  const prefix = ' '.repeat(spaces);
  return code
    .split('\n')
    .map((line) => prefix + line)
    .join('\n');
}

export function createButtonExample({
  platform,
  variant,
  size,
  label,
  disabled,
}: ButtonExampleOptions) {
  const code = [
    `<Button variant="${variant}" size="${size}"${disabled ? ' disabled' : ''}>`,
    `  ${jsxText(label)}`,
    '</Button>',
  ].join('\n');

  const fullCode = [
    "import Button from '../components/" + platform + "/buttons/Button/Button.tsx';",
    '',
    'export default function Example() {',
    '  return (',
    indent(code, 4),
    '  );',
    '}',
  ].join('\n');

  return { code, fullCode };
}

export function createPcActionExample(
  name: 'FormButton' | 'BodyButton' | 'DownloadButton',
  label: string,
  disabled: boolean,
  icon: boolean,
) {
  const disabledProp = disabled ? ' disabled' : '';
  const code = icon
    ? '<DownloadButton variant="icon" aria-label=' + jsxAttribute(label) + ' />'
    : '<' + name + disabledProp + '>' + jsxText(label) + '</' + name + '>';

  const fullCode = [
    'import ' + name + " from '../components/pc/buttons/" + name + '/' + name + ".tsx';",
    '',
    'export default function Example() {',
    '  return (',
    indent(code, 4),
    '  );',
    '}',
  ].join('\n');

  return { code, fullCode };
}

export function createModalExample({ kind, layout, title, description }: ModalExampleOptions) {
  const code = [
    '<Modal',
    '  open={open}',
    `  kind="${kind}"`,
    ...(kind === 'confirm' && layout === 'vertical' ? ['  layout="vertical"'] : []),
    `  title=${jsxAttribute(title)}`,
    ...(description !== undefined ? [`  description=${jsxAttribute(description)}`] : []),
    '  onClose={closeModal}',
    '/>',
  ].join('\n');

  const fullCode = [
    "import { useState } from 'react';",
    "import Button from '../components/mobile/buttons/Button/Button.tsx';",
    "import Modal from '../components/mobile/Modal/Modal.tsx';",
    '',
    'export default function Example() {',
    '  const [open, setOpen] = useState(false);',
    '  const closeModal = () => setOpen(false);',
    '',
    '  return (',
    '    <>',
    '      <Button variant="tertiary" size="s" onClick={() => setOpen(true)}>모달 실행</Button>',
    indent(code, 6),
    '    </>',
    '  );',
    '}',
  ].join('\n');

  return { code, fullCode };
}
