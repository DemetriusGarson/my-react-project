export interface Book {
  id: string;
  name: string;
}
interface BookProps {
  books: Book[];
}
export default function Books({ books }: BookProps) {
  return (
    <>
      <h1>Books of the week</h1>
      <ul>
        {books.map(book => (
          <li key={book.id}>{book.name}</li>
        ))}
      </ul>
    </>
  );
}
