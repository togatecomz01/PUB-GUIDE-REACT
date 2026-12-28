import Button from '../../../components/pc/buttons/Button/Button.tsx';
import componentSource from '../../../components/pc/buttons/Button/Button.tsx?raw';
import preview from './PcButtonGuide.module.scss';
import ButtonShowcase from '../../ui/ButtonShowcase.tsx';

export default function PcButtonGuide() {
  return (
    <ButtonShowcase
      platform="pc"
      Button={Button}
      sizes={[
        { value: 'l', label: 'L · 기본 좌우 56px' },
        { value: 'm', label: 'M · 기본 좌우 48px' },
      ]}
      componentSource={componentSource}
      preview={preview}
    />
  );
}
