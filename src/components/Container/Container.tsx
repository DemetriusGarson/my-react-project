import Button from '../Button/Button';
import css from './Container.module.css';

export default function Container() {
  return (
    <div
      className={css.container}
      //   children={Button({ variant: 'primary', text: 'ere' })}
      children={<Button variant="primary" text="Login" />}
    ></div>
  );
}
