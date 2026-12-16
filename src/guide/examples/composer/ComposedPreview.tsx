import { createElement, useEffect, useState } from 'react';
import type { ElementType, ReactElement } from 'react';
import Button from '../../../components/mobile/buttons/Button/Button.tsx';
import FormButton from '../../../components/mobile/buttons/FormButton/FormButton.tsx';
import TextButton from '../../../components/mobile/buttons/TextButton/TextButton.tsx';
import BottomCTA from '../../../components/mobile/BottomCTA/BottomCTA.tsx';
import TextField from '../../../components/mobile/fields/TextField/TextField.tsx';
import SearchField from '../../../components/mobile/fields/SearchField/SearchField.tsx';
import SelectField from '../../../components/mobile/fields/SelectField/SelectField.tsx';
import Checkbox from '../../../components/mobile/selection/Checkbox/Checkbox.tsx';
import Radio from '../../../components/mobile/selection/Radio/Radio.tsx';
import SelectionGroup from '../../../components/mobile/selection/SelectionGroup/SelectionGroup.tsx';
import Switch from '../../../components/mobile/selection/Switch/Switch.tsx';
import Tab from '../../../components/mobile/tabs/Tab/Tab.tsx';
import TabClip from '../../../components/mobile/tabs/TabClip/TabClip.tsx';
import SegmentedControl from '../../../components/mobile/tabs/SegmentedControl/SegmentedControl.tsx';
import Modal from '../../../components/mobile/Modal/Modal.tsx';
import BottomSheet from '../../../components/mobile/BottomSheet/BottomSheet.tsx';
import Toast from '../../../components/mobile/Toast/Toast.tsx';
import Tooltip from '../../../components/mobile/Tooltip/Tooltip.tsx';
import Badge from '../../../components/mobile/Badge/Badge.tsx';
import Icon from '../../../components/common/Icon/Icon.tsx';
import Header from '../../../components/mobile/Header/Header.tsx';
import Accordion from '../../../components/mobile/Accordion/Accordion.tsx';
import Table from '../../../components/mobile/Table/Table.tsx';
import Keypad from '../../../components/mobile/Keypad/Keypad.tsx';
import { buildScreen, isComponent, isExpression, isNode } from './screenCode.ts';
import type { PreviewState, ScreenNode } from './screenCode.ts';
import type { Block, ComponentId } from './componentOptions.ts';
import styles from './Composer.module.scss';

const components: Record<ComponentId, ElementType> = {
  button: Button,
  formbutton: FormButton,
  textbutton: TextButton,
  bottomcta: BottomCTA,
  textfield: TextField,
  searchfield: SearchField,
  selectfield: SelectField,
  checkbox: Checkbox,
  checkboxgroup: SelectionGroup,
  radio: Radio,
  radiogroup: SelectionGroup,
  switch: Switch,
  tab: Tab,
  tabclip: TabClip,
  segmented: SegmentedControl,
  modal: Modal,
  bottomsheet: BottomSheet,
  toast: Toast,
  tooltip: Tooltip,
  badge: Badge,
  icon: Icon,
  header: Header,
  accordion: Accordion,
  table: Table,
  keypad: Keypad,
};

function renderNode(item: ScreenNode, state: PreviewState, key?: string | number): ReactElement {
  function read(value: ScreenNode['props'][string]): unknown {
    if (isNode(value)) return renderNode(value, state);
    if (isExpression(value)) return value.read(state);
    if (Array.isArray(value)) return value.map(read);
    if (typeof value === 'object')
      return Object.fromEntries(Object.entries(value).map(([name, part]) => [name, read(part)]));
    return value;
  }

  const Component = isComponent(item.tag) ? components[item.tag] : item.tag;
  const props = Object.fromEntries(
    Object.entries(item.props).map(([name, value]) => [name, read(value)]),
  );
  const isChoiceGroup = item.tag === 'checkboxgroup' || item.tag === 'radiogroup';
  const children = item.children.map((child, index) => {
    if (typeof child === 'string') return child;
    const choiceKey = isChoiceGroup
      ? JSON.stringify([child.props.value, child.props.name, Boolean(child.props.defaultChecked)])
      : index;
    return renderNode(child, state, choiceKey);
  });
  return createElement(Component, { ...props, key }, ...children);
}

export default function ComposedPreview() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [openPopup, setOpenPopup] = useState<number | null>(null);
  const [keypadValues, setKeypadValues] = useState<Record<number, string>>({});

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.type === 'composer:blocks' && Array.isArray(event.data.blocks)) {
        const next: Block[] = event.data.blocks;
        setBlocks(next);
        setOpenPopup((current) => (next.some((block) => block.id === current) ? current : null));
      }
      if (event.data?.type === 'composer:open' && typeof event.data.id === 'number') {
        setOpenPopup(event.data.id);
      }
    }
    window.addEventListener('message', receive);
    window.parent.postMessage({ type: 'composer:ready' }, window.location.origin);
    return () => window.removeEventListener('message', receive);
  }, []);

  function updateKeypad(id: number, update: (value: string) => string) {
    setKeypadValues((previous) => ({ ...previous, [id]: update(previous[id] || '') }));
  }

  const state = { openPopup, setOpenPopup, keypadValues, updateKeypad };
  return (
    <main className={styles.canvas} aria-label="조합한 화면">
      {blocks.length === 0 && (
        <p className={styles['canvas-empty']}>컴포넌트를 추가하면 여기에 표시돼요.</p>
      )}
      {buildScreen(blocks).map(({ id, resetKey, node }) =>
        renderNode(node, state, id + '-' + resetKey),
      )}
    </main>
  );
}
