import { useState } from 'react';

import { InputNumber, InputNumberProps } from '../InputNumber';

export const ControlledStory = (props: InputNumberProps) => {
  const [value, setValue] = useState<number | undefined>(undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <InputNumber {...props} value={value} onChange={setValue} />
      <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.6 }}>
        {value !== undefined ? `Value: ${value}` : 'No value'}
      </p>
    </div>
  );
};
