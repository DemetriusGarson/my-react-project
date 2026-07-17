import Alert from '../Alert/Alert';
import Books, { type Book } from '../Books/Books';
import Button from '../Button/Button';
import Container from '../Container/Container';
import Mailbox from '../Mailbox/Mailbox';
import Product from '../Product/Product';

export const productName = 'Cookies';
export const productPrice = 999;

const books: Book[] = [
  { id: 'id-1', name: 'JS for beginners' },
  { id: 'id-2', name: 'React basics' },
  { id: 'id-3', name: 'React Query overview' },
];

const books2 = [
  <li key="1">Name1</li>,
  <li key="2">Name2</li>,
  <li key="3">Name3</li>,
];

export default function App() {
  return (
    <>
      <h1>Products</h1>

      <Product name="Fries and Burger" price={productPrice} />
      <Product name={productName} price={productPrice} />
      <Product name={productName} price={productPrice} />
      <Mailbox username="Dmytro" messages={['e321432', '321321']} />
      <Books books={books} />
      <Alert type="error" border={true} />
      <Alert type="success" />
      <Alert />
      <Container />
      <Button variant="primary" text="Login" />
      <Button variant="secondary" text="Follow" />
      {books2}
    </>
  );
}
