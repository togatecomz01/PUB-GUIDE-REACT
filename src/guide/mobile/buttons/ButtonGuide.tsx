import Button from '../../../components/mobile/buttons/Button/Button.tsx';
import componentSource from '../../../components/mobile/buttons/Button/Button.tsx?raw';
import preview from '../PreviewStates.module.scss';
import ButtonShowcase from '../../ui/ButtonShowcase.tsx';

export function ButtonGuide() {
  return (
    <ButtonShowcase
      platform="mobile"
      Button={Button}
      sizes={[
        { value: 'l', label: 'L · 52px' },
        { value: 'm', label: 'M · 48px' },
        { value: 's', label: 'S · 42px' },
      ]}
      componentSource={componentSource}
      preview={preview}
    />
  );
}
