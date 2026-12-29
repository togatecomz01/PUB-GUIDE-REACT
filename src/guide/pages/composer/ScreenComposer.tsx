import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '../../ui/GuideUi.tsx';
import { componentGroups } from '../../catalog/catalogData.ts';
import {
  availableComponents,
  componentLabels,
  visibleOptions,
  makeBlock,
  popupTypes,
  requestPreset,
  tooltipPreset,
} from './componentOptions.ts';
import type { Block, ComponentId, Setting } from './componentOptions.ts';
import { buildScreen, componentTsx, generateTsx } from './screenCode.ts';
import { ComposerOption } from './ComposerOptions.tsx';
import pageStylesSource from './ComposedPage.module.scss?raw';
import styles from './Composer.module.scss';

export default function ScreenComposer() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [selectedId, setSelectedId] = useState<number>();
  const [component, setComponent] = useState<ComponentId>('textfield');
  const [previewReady, setPreviewReady] = useState(false);
  const [codeView, setCodeView] = useState<'all' | 'selected' | 'scss'>('all');
  const nextId = useRef(1);
  const preview = useRef<HTMLIFrameElement>(null);

  const selected = blocks.find((block) => block.id === selectedId);
  const position = blocks.findIndex((block) => block.id === selectedId);
  const screen = buildScreen(blocks);
  const activeNode = screen[position]?.node;
  const hasPageStyles = screen.some((block) => block.usesPageStyles);
  const showSelectedCode = codeView === 'selected' && activeNode !== undefined;
  const showScss = codeView === 'scss' && hasPageStyles;
  const code = showScss
    ? pageStylesSource.trim()
    : showSelectedCode
      ? componentTsx(activeNode)
      : generateTsx(screen);
  const codeLabel = showScss
    ? 'ComposedPage.module.scss'
    : showSelectedCode
      ? componentLabels[selected!.type] + ' · 선택한 코드'
      : 'ComposedPage.tsx';

  useEffect(() => {
    function ready(event: MessageEvent) {
      if (
        event.origin === window.location.origin &&
        event.source === preview.current?.contentWindow &&
        event.data?.type === 'composer:ready'
      )
        setPreviewReady(true);
    }
    window.addEventListener('message', ready);
    return () => window.removeEventListener('message', ready);
  }, []);

  function syncPreview() {
    preview.current?.contentWindow?.postMessage(
      { type: 'composer:blocks', blocks },
      window.location.origin,
    );
  }

  useEffect(() => {
    if (previewReady) {
      preview.current?.contentWindow?.postMessage(
        { type: 'composer:blocks', blocks },
        window.location.origin,
      );
    }
  }, [blocks, previewReady]);

  function add() {
    const id = nextId.current++;
    const preset = component === 'tooltip' ? tooltipPreset(blocks, id) : undefined;
    const block = makeBlock(id, component, preset);
    setBlocks((current) => [...current, block]);
    setSelectedId(block.id);
  }

  function loadRequest() {
    const next = requestPreset(nextId.current);
    nextId.current += next.length;
    setBlocks(next);
    setSelectedId(next.find((item) => item.type === 'textfield')?.id);
  }

  function move(offset: -1 | 1) {
    const destination = position + offset;
    if (position < 0 || destination < 0 || destination >= blocks.length) return;
    const next = [...blocks];
    [next[position], next[destination]] = [next[destination], next[position]];
    setBlocks(next);
  }

  function remove() {
    if (!selected) return;
    const next = blocks.filter((block) => block.id !== selected.id);
    setBlocks(next);
    setSelectedId((next[position] ?? next[position - 1])?.id);
  }

  function changeOption(name: string, value: Setting) {
    setBlocks((current) =>
      current.map((block) =>
        block.id === selectedId
          ? { ...block, settings: { ...block.settings, [name]: value } }
          : block,
      ),
    );
  }

  function openPreview() {
    preview.current?.contentWindow?.postMessage(
      { type: 'composer:open', id: selectedId },
      window.location.origin,
    );
    preview.current?.scrollIntoView({ block: 'nearest' });
    preview.current?.focus({ preventScroll: true });
  }

  function blockDescription(block: Block) {
    const { settings } = block;
    if (block.type === 'header') {
      const field = visibleOptions(block).find(({ name }) => name === 'name' || name === 'title');
      return field ? String(settings[field.name]) : '';
    }
    return String(settings.title || settings.label || settings.children || settings.message || '');
  }

  const options = selected ? visibleOptions(selected) : [];
  return (
    <>
      <div className={styles.toolbar}>
        <button type="button" onClick={loadRequest} title="현재 조합을 신청 예제로 바꿉니다">
          신청 예제 불러오기
        </button>
        <a href="?example=request" target="_blank" rel="noreferrer">
          기존 신청 화면 열기 ↗
        </a>
      </div>
      <div className={styles.workbench}>
        <div className={styles.editor}>
          <h2>컴포넌트 배치</h2>
          <div className={styles['add-controls']}>
            <label>
              <span>추가할 컴포넌트</span>
              <select
                value={component}
                onChange={(event) => setComponent(event.target.value as ComponentId)}
              >
                {componentGroups
                  .filter((group) => group !== '전체')
                  .map((group) => (
                    <optgroup key={group} label={group}>
                      {availableComponents
                        .filter((item) => item.group === group)
                        .map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.label} · {item.code}
                          </option>
                        ))}
                    </optgroup>
                  ))}
              </select>
            </label>
            <button className={styles.primary} type="button" onClick={add}>
              추가
            </button>
          </div>
          {blocks.length > 0 && (
            <ol className={styles['block-list']} aria-label="배치 순서">
              {blocks.map((block) => (
                <li key={block.id}>
                  <button
                    type="button"
                    aria-pressed={block.id === selectedId}
                    onClick={() => setSelectedId(block.id)}
                  >
                    <span>{componentLabels[block.type]}</span>
                    <small>{blockDescription(block)}</small>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {selected && (
            <div className={styles.options}>
              <h3>{componentLabels[selected.type]} 설정</h3>
              <div className={styles['block-actions']}>
                <button type="button" onClick={() => move(-1)} disabled={position === 0}>
                  위로
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  disabled={position === blocks.length - 1}
                >
                  아래로
                </button>
                <button type="button" onClick={remove}>
                  삭제
                </button>
                {popupTypes.has(selected.type) && (
                  <button type="button" onClick={openPreview}>
                    미리 열기
                  </button>
                )}
              </div>
              <div className={styles['option-fields']} key={selected.id}>
                {options.map((option) => (
                  <ComposerOption
                    key={option.name}
                    option={option}
                    block={selected}
                    blocks={blocks}
                    onChange={(value) => changeOption(option.name, value)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className={styles.preview}>
          <h2>
            실행 화면 <small>375px 예제</small>
          </h2>
          <iframe ref={preview} src="?example=compose" title="조합 미리보기" onLoad={syncPreview} />
        </div>
        <div className={styles.source}>
          <h2>현재 조합 코드</h2>
          <p>
            <code>src/pages/ComposedPage.tsx</code> 기준이에요. 배치나 옵션을 바꾸면 코드도 바로
            바뀌어요.
            {hasPageStyles && (
              <>
                {' '}
                배치 스타일은 같은 폴더에 <code>ComposedPage.module.scss</code>로 저장하세요.
              </>
            )}
          </p>
          <div className={styles['code-views']} role="group" aria-label="코드 보기 범위">
            <button
              type="button"
              aria-pressed={!showSelectedCode && !showScss}
              onClick={() => setCodeView('all')}
            >
              전체 TSX
            </button>
            <button
              type="button"
              aria-pressed={showSelectedCode}
              onClick={() => setCodeView('selected')}
              disabled={!activeNode}
            >
              선택한 코드
            </button>
            {hasPageStyles && (
              <button type="button" aria-pressed={showScss} onClick={() => setCodeView('scss')}>
                배치 SCSS
              </button>
            )}
          </div>
          <div className={styles['source-code']}>
            <CodeBlock
              key={codeLabel}
              label={codeLabel}
              code={code}
              language={showScss ? 'SCSS' : 'TSX'}
              compact={false}
            />
          </div>
        </div>
      </div>
    </>
  );
}
