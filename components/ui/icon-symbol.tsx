import { Ionicons } from '@expo/vector-icons';
import { ComponentProps } from 'react';

type IconSymbolProps = ComponentProps<typeof Ionicons> & {
  name: string;
};

export function IconSymbol({ name, ...props }: IconSymbolProps) {
  return <Ionicons name={name as any} {...props} />;
}
