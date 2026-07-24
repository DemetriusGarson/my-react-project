import type { Todo } from '../../types/todos';

interface TodoListProps {
  items: Todo[];
}

export default function TodoList({ items }: TodoListProps) {
  return (
    <ul>
      {items.map(item => {
        return (
          <li key={item.id}>
            <p>{item.title}</p>
            <p>{item.id}</p>
            <p>{item.completed.toString()}</p>
          </li>
        );
      })}
    </ul>
  );
}
