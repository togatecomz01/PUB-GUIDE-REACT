import { lazy, Suspense, useEffect, useState } from 'react';
import {
  componentItems,
  pcCheckbox,
  pcRadio,
  pcSwitch,
  pcTextField,
  pcRrnTextField,
  pcPhoneTextField,
  pcTable,
} from './catalog/catalogData.ts';
import { expansionPages } from './components/extra/expansionData.ts';
import { pcActions } from './catalog/pcActions.ts';
import { figmaLink, pcButtonLink, pcFigmaLink } from './colors/foundations.ts';
import styles from './GuideHome.module.scss';

const CommonCatalog = lazy(() => import('./catalog/CommonCatalog.tsx'));
const PcCatalog = lazy(() => import('./catalog/PcCatalog.tsx'));
const PcTextFieldGuide = lazy(() => import('./components/fields/PcTextFieldGuide.tsx'));
const PcRrnTextFieldGuide = lazy(() => import('./components/fields/PcRrnTextFieldGuide.tsx'));
const PcPhoneTextFieldGuide = lazy(() => import('./components/fields/PcPhoneTextFieldGuide.tsx'));
const PcTableGuide = lazy(() => import('./components/table/PcTableGuide.tsx'));
const PcSwitchGuide = lazy(() => import('./components/selection/PcSwitchGuide.tsx'));
const PcRadioGuide = lazy(() => import('./components/selection/PcRadioGuide.tsx'));
const PcCheckboxGuide = lazy(() => import('./components/selection/PcCheckboxGuide.tsx'));
const PcActionGuide = lazy(() => import('./components/button/PcActionGuide.tsx'));
const PcButtonGuide = lazy(() => import('./components/button/PcButtonGuide.tsx'));
const ComponentCatalog = lazy(() => import('./catalog/ComponentCatalog.tsx'));
const CompositionGuide = lazy(() => import('./examples/CompositionGuide.tsx'));
const ExpansionGuide = lazy(() => import('./components/extra/ExpansionGuide.tsx'));
const ButtonGuide = lazy(() =>
  import('./components/button/ButtonGuide.tsx').then((module) => ({ default: module.ButtonGuide })),
);
const ModalGuide = lazy(() =>
  import('./components/modal/ModalGuide.tsx').then((module) => ({ default: module.ModalGuide })),
);
const ChoiceGuide = lazy(() => import('./components/selection/ChoiceGuide.tsx'));
const TableGuide = lazy(() => import('./components/table/TableGuide.tsx'));
const TabsGuide = lazy(() => import('./components/tabs/TabsGuide.tsx'));
const FieldGuide = lazy(() => import('./components/fields/FieldGuide.tsx'));
const ColorGuide = lazy(() => import('./colors/ColorGuide.tsx'));
const TransferGuide = lazy(() => import('./setup/TransferGuide.tsx'));

const pcComponents = [
  pcCheckbox,
  pcRadio,
  pcSwitch,
  pcTextField,
  pcRrnTextField,
  pcPhoneTextField,
  pcTable,
];
const mobileMenu = { id: 'components', title: '모바일 컴포넌트' };
const navigation = [
  { id: 'common', title: '공통 컴포넌트' },
  mobileMenu,
  { id: 'pc', title: 'PC 컴포넌트' },
  { id: 'composition', title: '화면 예제' },
  { id: 'styles', title: '가져다 쓰기' },
];
function readRoute() {
  const hash = window.location.hash.slice(1);
  if (['overview', ''].includes(hash)) return 'components';
  if (
    ['scope', 'spacing', 'radius', 'stroke', 'icon-size', 'component-size', 'layout'].includes(hash)
  )
    return 'styles';
  if (
    navigation.some((item) => item.id === hash) ||
    pcComponents.some((item) => item.id === hash) ||
    pcActions.some((item) => item.id === hash) ||
    componentItems.some((item) => item.id === hash) ||
    ['color-base', 'color-semantic', 'pc-button'].includes(hash)
  )
    return hash;
  return 'components';
}
export default function GuideHome() {
  const [page, setPage] = useState(readRoute);
  const action = pcActions.find((item) => item.id === page);
  const pcItem = pcComponents.find((item) => item.id === page) ?? action;
  const isPc = page === 'pc' || page === 'pc-button' || Boolean(pcItem);
  const sourceUrl = pcItem ? pcFigmaLink(pcItem.node) : isPc ? pcButtonLink : figmaLink('22:624');
  const component =
    page === 'pc-button'
      ? { label: 'PC 버튼' }
      : (pcItem ?? componentItems.find((item) => item.id === page));
  const expanded = expansionPages.find((item) => item.id === page);
  const section = page === 'icon' ? 'common' : isPc ? 'pc' : page;
  const menu = navigation.find((item) => item.id === section) ?? mobileMenu;
  const title =
    component?.label ?? navigation.find((item) => item.id === page)?.title ?? '색상 참고';
  useEffect(() => {
    function update() {
      if (window.location.hash === '#pub-main') return;
      setPage(readRoute());
    }
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [page]);
  return (
    <div className={styles.guide}>
      <a className={styles.skip} href="#pub-main">
        본문으로 이동
      </a>
      <aside className={styles.sidebar}>
        <a className={styles.brand} href="#components">
          <span className={styles.brandMark} aria-hidden="true">
            P<span>↗</span>
          </span>
          <span>
            <strong>PUB GUIDE</strong>
            <small>React 컴포넌트</small>
          </span>
        </a>
        <nav aria-label="퍼블리싱 가이드">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={'#' + item.id} aria-current={menu.id === item.id ? 'page' : undefined}>
                  <span className={styles.navTitle}>
                    <strong>{item.title}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <footer>
          <p>
            필요한 UI를 고르고
            <br />
            확인한 뒤 복사하세요.
          </p>
          <a href={sourceUrl} target="_blank" rel="noreferrer">
            Figma 원본 ↗
          </a>
        </footer>
      </aside>
      <div className={styles.content}>
        <header className={styles.topbar}>
          <span>
            퍼블리싱 가이드 <span aria-hidden="true">/</span>
            <strong>{title}</strong>
          </span>
        </header>
        <main id="pub-main" className={styles.main} key={page} tabIndex={-1}>
          {component && (
            <a className={styles.back} href={'#' + menu.id}>
              ← {menu.title} 목록
            </a>
          )}
          <Suspense fallback={<p role="status">가이드를 불러오는 중…</p>}>
            {page === 'common' && <CommonCatalog />}
            {page === 'components' && <ComponentCatalog />}
            {page === 'pc' && <PcCatalog />}
            {page === 'pc-button' && <PcButtonGuide />}
            {action && <PcActionGuide item={action} />}
            {page === pcCheckbox.id && <PcCheckboxGuide />}
            {page === pcRadio.id && <PcRadioGuide />}
            {page === pcSwitch.id && <PcSwitchGuide />}
            {page === pcTextField.id && <PcTextFieldGuide />}
            {page === pcRrnTextField.id && <PcRrnTextFieldGuide />}
            {page === pcPhoneTextField.id && <PcPhoneTextFieldGuide />}
            {page === pcTable.id && <PcTableGuide />}
            {page === 'composition' && <CompositionGuide />}
            {page === 'styles' && <TransferGuide />}
            {page === 'color-base' && <ColorGuide />}
            {page === 'color-semantic' && <ColorGuide semantic />}
            {page === 'button' && <ButtonGuide />}
            {page === 'modal' && <ModalGuide />}
            {page === 'checkbox' && <ChoiceGuide kind="checkbox" />}
            {page === 'radio' && <ChoiceGuide kind="radio" />}
            {page === 'switch' && <ChoiceGuide kind="switch" />}
            {page === 'table' && <TableGuide />}
            {page === 'tab' && <TabsGuide />}
            {page === 'tabclip' && <TabsGuide clip />}
            {page === 'textfield' && <FieldGuide />}
            {page === 'searchfield' && <FieldGuide search />}
            {expanded && <ExpansionGuide id={expanded.id} />}
          </Suspense>
        </main>
      </div>
    </div>
  );
}
