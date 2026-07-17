import clsx from 'clsx';
import css from './Alert.module.css';

interface AlertProps {
  type?: 'success' | 'error';
  border?: boolean;
}

export default function Alert({ type, border }: AlertProps) {
  return (
    <p className={clsx(css.alert, type && css[type], border && css.border)}>
      {' '}
      This is a default alert text{' '}
    </p>
  );
}
