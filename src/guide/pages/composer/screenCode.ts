import {
  definitions,
  nameExample,
  componentLabels,
  normalizeOptions,
  popupTypes,
  visibleOptions,
} from './componentOptions.ts';
import type { Block, ComponentId, Item } from './componentOptions.ts';
import pageStyles from './ComposedPage.module.scss';

export type PreviewState = {
  openPopup: number | null;
  setOpenPopup: (id: number | null) => void;
  keypadValues: Record<number, string>;
  updateKeypad: (id: number, update: (value: string) => string) => void;
};
type Expression = { expression: string; read: (state: PreviewState) => unknown };
type Value = string | boolean | number | Value[] | Props | ScreenNode | Expression;
type Props = { [name: string]: Value };
type Tag = ComponentId | 'div' | 'output' | 'span' | 'thead' | 'tbody' | 'tr' | 'th' | 'td';
export type ScreenNode = { tag: Tag; props: Props; children: (string | ScreenNode)[] };
export type ScreenBlock = {
  id: number;
  resetKey: string;
  node: ScreenNode;
  usesPageStyles: boolean;
  autoName?: string;
};

const node = (tag: Tag, props: Props = {}, ...children: ScreenNode['children']): ScreenNode => ({
  tag,
  props,
  children,
});
const bind = (expression: string, read: Expression['read']): Expression => ({ expression, read });
const closePopup = bind('() => setOpenPopup(null)', (state) => () => state.setOpenPopup(null));
const splitList = (value: unknown) =>
  String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
const actionProps = (label: string, disabled: boolean, onClick?: Expression): Props => ({
  label,
  ...(disabled ? { disabled } : {}),
  ...(onClick ? { onClick } : {}),
});

function choiceGroup({ id, type, settings }: Block): ScreenBlock {
  const items = normalizeOptions(settings.options as Item[]);
  const isRadio = type === 'radiogroup';
  const name = String(settings.name).trim();
  const autoName = name ? undefined : (isRadio ? 'radioName' : 'checkboxName') + id;
  const inputName = autoName ? bind(autoName, () => 'preview-' + autoName) : name;
  const className = String(settings.className).trim();
  const choices = items.map((item) => {
    const defaultChecked = isRadio
      ? item.value === settings.defaultValue && !item.disabled
      : item.defaultChecked;
    return node(isRadio ? 'radio' : 'checkbox', {
      name: inputName,
      value: item.value,
      label: item.label,
      ...(settings.size === 'm' ? { size: 'm' } : {}),
      ...(!isRadio && settings.variant !== 'square' ? { variant: String(settings.variant) } : {}),
      ...(settings.disabled || item.disabled ? { disabled: true } : {}),
      ...(defaultChecked ? { defaultChecked: true } : {}),
      ...(isRadio && settings.required ? { required: true } : {}),
    });
  });
  return {
    id,
    resetKey: '',
    autoName,
    node: node(
      isRadio ? 'radiogroup' : 'checkboxgroup',
      {
        legend: String(settings.title).trim() || '선택 항목',
        layout: String(settings.layout),
        ...(className ? { className } : {}),
      },
      ...choices,
    ),
    usesPageStyles: false,
  };
}

/* 조합 화면에 입력한 각 행을 미리보기와 복사용 표로 변환 */
function tableBlock({ id, settings }: Block): ScreenBlock {
  const rowTitle = settings.tableType === '왼쪽 제목 5:5';

  const scroll = settings.tableType === '가로 스크롤';
  let data = settings.columnData;
  if (scroll) data = settings.scrollData;
  if (rowTitle) data = settings.rowData;
  const rows = String(data)
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => line.split(/[|\t]/));
  const count = scroll ? Math.max(3, ...rows.map((row) => row.length)) : 2;
  const props: Props = { caption: String(settings.caption).trim() || '표' };
  if (settings.tableType === '상단 제목 3:7') props.ratio = '3:7';
  if (settings.className) props.className = String(settings.className);

  /* 제목 위치에 따라 열 제목 또는 행 제목으로 표시 */
  function row(cells: string[], heading = false) {
    const columns = Array.from({ length: count }, (_, i) => {
      const text = cells[i]?.trim() ?? '';
      if (heading) return node('th', { scope: 'col' }, text);
      if (rowTitle && i === 0) return node('th', { scope: 'row' }, text);
      return node('td', {}, text);
    });
    return node('tr', {}, ...columns);
  }

  const sections: ScreenNode[] = [];

  if (!rowTitle) sections.push(node('thead', {}, row(rows[0] ?? [], true)));
  const body = rowTitle ? rows : rows.slice(1);
  sections.push(node('tbody', {}, ...body.map((cells) => row(cells))));
  return {
    id,
    resetKey: String(settings.tableType),
    node: node('table', props, ...sections),
    usesPageStyles: false,
  };
}

export function buildScreen(blocks: Block[]): ScreenBlock[] {
  const popups = new Set(
    blocks.filter((block) => popupTypes.has(block.type)).map((block) => block.id),
  );
  return blocks.map((block) => {
    if (block.type === 'table') return tableBlock(block);
    if (block.type === 'radiogroup' || block.type === 'checkboxgroup') return choiceGroup(block);
    const { id, type, settings } = block;
    const getText = (name: string) => String(settings[name] ?? '');
    const getItems = (name: string) => (settings[name] as Item[] | undefined) ?? [];
    const props: Props = {};
    const children: ScreenNode['children'] = [];
    const usedOptions = visibleOptions(block);
    const click = (field = 'target', closeIfMissing = false) => {
      const targetId = Number(getText(field));
      if (targetId !== id && popups.has(targetId)) {
        return bind(
          '() => setOpenPopup(' + targetId + ')',
          (state) => () => state.setOpenPopup(targetId),
        );
      }
      return closeIfMissing ? closePopup : undefined;
    };
    function addAction(prop: string, field = 'target', closeIfMissing = false) {
      const action = click(field, closeIfMissing);
      if (action) props[prop] = action;
    }

    const customFields = new Set([
      'accessibleName',
      'adjacentText',
      'inputType',
      'emailDomains',
      'phonePrefixes',
      'endButton',
      'primaryLabel',
      'secondaryLabel',
      'primaryDisabled',
      'secondaryDisabled',
      'weakVariant',
      'actionSize',
      'fillTone',
      'lineTone',
      'showIcon',
      'showAmounts',
      'icon',
      'amountButtons',
    ]);
    for (const option of usedOptions) {
      const value = settings[option.name];
      if (option.kind === 'target' || option.kind === 'items' || customFields.has(option.name))
        continue;
      if (option.name === 'children') {
        if (typeof value === 'string' && value) children.push(value);
      } else if (
        typeof value === 'number' ||
        typeof value === 'boolean' ||
        (typeof value === 'string' && value !== '')
      ) {
        props[option.name] = value;
      }
    }

    if (usedOptions.some((option) => option.name === 'accessibleName')) {
      delete props.label;
      props['aria-label'] = getText('accessibleName').trim() || nameExample(block);
    }
    if (type === 'textfield') {
      if (settings.kind === 'basic' && settings.inputType !== 'text')
        props.type = getText('inputType');
      if (settings.kind === 'email') {
        const domains = splitList(settings.emailDomains);
        if (domains.length) props.emailDomains = domains;
      }
      if (settings.kind === 'phone') {
        const prefixes = splitList(settings.phonePrefixes);
        if (prefixes.length) props.phonePrefixes = prefixes;
      }
      if (settings.kind === 'code') addAction('onAction', 'codeTarget');
      if (getText('endButton').trim()) {
        const onClick = click('endTarget');
        props.endAdornment = node(
          'formbutton',
          {
            disabled: Boolean(settings.disabled),
            ...(onClick ? { onClick } : {}),
          },
          getText('endButton'),
        );
      }
    }
    if (type === 'searchfield') addAction('onSearch', 'searchTarget');
    if (type === 'selectfield' || type === 'tab' || type === 'tabclip' || type === 'segmented') {
      const field = type === 'selectfield' ? 'options' : 'items';
      const items = normalizeOptions(getItems(field)).map(({ label, value, content, disabled }) => {
        const item: Props = { label, value };
        if (content && field === 'items') item.content = content;
        if (disabled) item.disabled = true;
        return item;
      });
      props[field] = items;
      if (!items.some((item) => item.value === props.defaultValue && !item.disabled))
        delete props.defaultValue;
      if (field === 'items' && !props['aria-label']) props['aria-label'] = componentLabels[type];
    }
    if (type === 'button' || type === 'formbutton' || type === 'textbutton') addAction('onClick');
    if (type === 'textbutton' && settings.icon) {
      const size = settings.size === 'l' ? 24 : settings.size === 's' ? 16 : 20;
      props.icon = node('icon', { name: getText('icon'), size });
    }
    if (type === 'bottomcta' || type === 'bottomsheet') {
      const isSheet = type === 'bottomsheet';
      const primary = actionProps(
        getText('primaryLabel') || '확인',
        Boolean(settings.primaryDisabled),
        click('target', isSheet),
      );
      const secondary = getText('secondaryLabel').trim()
        ? actionProps(
            getText('secondaryLabel'),
            Boolean(settings.secondaryDisabled),
            click('secondaryTarget', isSheet),
          )
        : undefined;
      const actions: Props = {
        primary,
        ...(secondary ? { secondary } : {}),
        layout: getText('layout'),
        weakVariant: getText('weakVariant'),
      };
      if (isSheet) {
        delete props.layout;
        props.actions = { ...actions, size: getText('actionSize') };
      } else {
        Object.assign(props, actions);
      }
    }
    if (popupTypes.has(type)) {
      props.open = bind('openPopup === ' + id, (state) => state.openPopup === id);
      props.onClose = closePopup;
    }
    if (type === 'modal') addAction('onConfirm', 'target', true);
    if (type === 'toast') {
      if (!settings.showIcon) props.icon = false;
      else if (settings.icon) props.icon = node('icon', { name: getText('icon'), size: 16 });
    }
    if (type === 'accordion') props.icon = Boolean(settings.icon);
    if (type === 'badge')
      props.tone = getText(settings.variant === 'fill' ? 'fillTone' : 'lineTone');
    if (type === 'header') {
      if (props.gradient === true) delete props.gradient;
      for (const option of usedOptions) {
        if (option.kind === 'target') addAction(option.name, option.name);
      }
    }
    if (type === 'radio' && !props.name) props.name = 'options';
    if (type === 'modal' || type === 'bottomsheet' || type === 'accordion')
      props.title ??= componentLabels[type];
    if (type === 'toast') props.message ??= componentLabels[type];
    if (type === 'tooltip') {
      const label = getText('label').trim();
      const title = getText('title').trim();
      props.label = label || title || '도움말 ' + id;
      props.title = title || props.label;
    }

    if ((type === 'accordion' || type === 'tooltip') && !children.length) props.children = '';

    let rendered = node(type, props, ...children);
    // 자동으로 닫지 않는 토스트는 같은 버튼으로 열고 닫습니다.
    if (type === 'toast' && Number(settings.duration) <= 0) {
      const toggle = node('button', {
        variant: 'secondary',
        onClick: bind(
          '() => setOpenPopup(openPopup === ' + id + ' ? null : ' + id + ')',
          (state) => () => state.setOpenPopup(state.openPopup === id ? null : id),
        ),
        children: bind('openPopup === ' + id + ' ? "안내 닫기" : "안내 보기"', (state) =>
          state.openPopup === id ? '안내 닫기' : '안내 보기',
        ),
      });
      rendered = node('div', {}, toggle, rendered);
    }
    const badgeText = type === 'badge' ? getText('adjacentText').trim() : '';
    if (type === 'badge') {
      rendered = badgeText
        ? node(
            'div',
            { className: bind("styles['badge-row']", () => pageStyles['badge-row']) },
            rendered,
            node('span', {}, badgeText),
          )
        : node('div', {}, rendered);
    }
    if (type === 'keypad') {
      const value = 'keypad' + id;
      const set = 'setKeypad' + id;
      props.amountButtons = settings.showAmounts
        ? getItems('amountButtons')
            .filter((item) => item.value.trim() && Number.isFinite(Number(item.value)))
            .map((item) => ({
              label: item.label || item.value,
              value: Number(item.value),
              ...(item.disabled ? { disabled: true } : {}),
            }))
        : false;
      props.onKey = bind(
        '(key) => ' + set + '((value) => value + key)',
        (state) => (key: string) => state.updateKeypad(id, (old) => old + key),
      );
      props.onBackspace = bind(
        '() => ' + set + '((value) => value.slice(0, -1))',
        (state) => () => state.updateKeypad(id, (old) => old.slice(0, -1)),
      );
      props.onAmount = bind(
        '(amount) => ' + set + '((value) => String(Number(value || 0) + amount))',
        (state) => (amount: number) =>
          state.updateKeypad(id, (old) => String(Number(old || 0) + amount)),
      );
      rendered = node(
        'div',
        {},
        node('output', {
          'aria-label': '입력한 값',
          children: bind(value + ' || "0"', (state) => state.keypadValues[id] || '0'),
        }),
        rendered,
      );
    }
    const resetKey = JSON.stringify([
      props.kind,
      props.type,
      props.defaultValue,
      props.defaultOpen,
      props.defaultChecked,
    ]);
    return { id, resetKey, node: rendered, usesPageStyles: Boolean(badgeText) };
  });
}

export function isNode(value: Value): value is ScreenNode {
  return typeof value === 'object' && 'tag' in value;
}

export function isExpression(value: Value): value is Expression {
  return typeof value === 'object' && 'expression' in value;
}

export function isComponent(tag: Tag): tag is ComponentId {
  return Object.hasOwn(definitions, tag);
}

function serialize(value: Value, components: Set<ComponentId>, level: number): string {
  if (isNode(value)) return printNode(value, components, level);
  if (isExpression(value)) return value.expression;
  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    const indent = '  '.repeat(level);
    return (
      '[\n' +
      value.map((item) => indent + '  ' + serialize(item, components, level + 1) + ',').join('\n') +
      '\n' +
      indent +
      ']'
    );
  }
  if (typeof value === 'object')
    return (
      '{ ' +
      Object.entries(value)
        .map(([name, item]) => name + ': ' + serialize(item, components, level))
        .join(', ') +
      ' }'
    );
  return JSON.stringify(value);
}

function printNode(
  { tag, props, children }: ScreenNode,
  components: Set<ComponentId>,
  level: number,
): string {
  if (isComponent(tag)) components.add(tag);
  const name = isComponent(tag) ? definitions[tag].component : tag;
  const indent = '  '.repeat(level);
  const attrs = Object.entries(props).map(([prop, value]) => {
    if (value === true) return prop;
    if (typeof value === 'string' && !/["&<>\r\n]/.test(value)) return prop + '="' + value + '"';
    return prop + '={' + serialize(value, components, level + 1) + '}';
  });
  const inner = children.map((child) =>
    typeof child === 'string'
      ? '{' + JSON.stringify(child) + '}'
      : printNode(child, components, level + 1),
  );
  const multiline =
    attrs.length > 3 || attrs.some((attr) => attr.includes('\n')) || attrs.join(' ').length > 72;
  const opening =
    '<' +
    name +
    (multiline
      ? '\n' + attrs.map((attr) => indent + '  ' + attr).join('\n') + '\n' + indent
      : attrs.length
        ? ' ' + attrs.join(' ')
        : '');
  if (!inner.length) return opening + (multiline ? '/>' : ' />');
  if (inner.length === 1 && typeof children[0] === 'string')
    return opening + '>' + inner[0] + '</' + name + '>';
  return (
    opening +
    '>\n' +
    inner.map((child) => indent + '  ' + child).join('\n') +
    '\n' +
    indent +
    '</' +
    name +
    '>'
  );
}

export function componentTsx(item: ScreenNode) {
  return printNode(item, new Set(), 0);
}

export function generateTsx(screen: ScreenBlock[]): string {
  const components = new Set<ComponentId>();
  const body = screen.map(({ node: item }) => '      ' + printNode(item, components, 3)).join('\n');
  const state: string[] = [];
  if (Array.from(components).some((type) => popupTypes.has(type))) {
    state.push('  const [openPopup, setOpenPopup] = useState<number | null>(null);');
  }
  if (components.has('keypad')) {
    for (const { id, node: item } of screen) {
      if (item.children.some((child) => typeof child === 'object' && child.tag === 'keypad')) {
        state.push('  const [keypad' + id + ', setKeypad' + id + '] = useState("");');
      }
    }
  }
  const groupNames = screen.flatMap(({ autoName }) =>
    autoName ? ['  const ' + autoName + ' = useId();'] : [],
  );
  const reactHooks = [
    ...(groupNames.length ? ['useId'] : []),
    ...(state.length ? ['useState'] : []),
  ];
  const declarations = [...groupNames, ...state];
  const componentImports = Array.from(components, (type) => {
    const { component, path } = definitions[type];
    const folder = component === 'Icon' || component === 'SelectionGroup' ? 'common' : 'mobile';
    return `import ${component} from '../components/${folder}/${path}/${component}.tsx';`;
  });
  const imports = [
    ...(reactHooks.length ? ['import { ' + reactHooks.join(', ') + " } from 'react';"] : []),
    ...new Set(componentImports),
    ...(screen.some((block) => block.usesPageStyles)
      ? ["import styles from './ComposedPage.module.scss';"]
      : []),
  ];
  return [
    ...(imports.length ? [...imports, ''] : []),
    'export default function ComposedPage() {',
    ...(declarations.length ? [...declarations, ''] : []),
    ...(body ? ['  return (', '    <main>', body, '    </main>', '  );'] : ['  return <main />;']),
    '}',
  ].join('\n');
}
