import { lazy, Suspense } from 'react';
import GuideHome from './guide/GuideHome.tsx';

const RequestPage = lazy(() => import('./guide/examples/request/RequestPage.tsx'));
const ComposedPreview = lazy(() => import('./guide/examples/composer/ComposedPreview.tsx'));

export default function App() {
  const example = new URLSearchParams(window.location.search).get('example');
  const Example =
    example === 'request' ? RequestPage : example === 'compose' ? ComposedPreview : null;
  if (Example) {
    return (
      <Suspense fallback={<p role="status">화면 예제를 불러오는 중…</p>}>
        <Example />
      </Suspense>
    );
  }
  return <GuideHome />;
}
