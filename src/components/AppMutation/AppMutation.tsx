import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import TodoList from '../TodoList/TodoList';
import type { Todo } from '../../types/todos';
// import { queryClient } from '../../main';

// import { queryClient } from '../../main';

interface newTodoProps {
  title: string;
  completed: boolean;
}

export default function AppMutation() {
  const { data, isSuccess } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await axios.get<Todo[]>(
        'https://jsonplaceholder.typicode.com/todos'
      );
      console.log('dataget');
      return res.data;
    },
  });

  // 2. Отримуємо посилання на квері-клієнт що створювали у main.tsx
  const queryClientTest = useQueryClient();

  // 2. Використовуємо хук
  const mutation = useMutation({
    mutationFn: async (newTodo: newTodoProps) => {
      // newTodo принимается из mutation.mutate
      const res = await axios.post(
        'https://jsonplaceholder.typicode.com/todos',
        newTodo
      );
      console.log('In mutationFn:', res.data);

      return res.data; //Передаётся в OnSuccess аргументом в обязательный параметр
    },
    onSuccess: resData => {
      console.log('OnSuccess:', resData);
      console.log('Todo added successfully');
      // 3. Коли мутація успішно виконується,
      // інвалідовуємо всі запити з ключем "todos"
      // для оновлення списку завдань

      queryClientTest.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const handleCreateTodo = () => {
    // 3. Викликаємо mutate для того щоб виконати HTTP-запит
    mutation.mutate({
      title: 'My new todo',
      completed: false,
    });
  };

  return (
    <>
      <button onClick={handleCreateTodo}>Create Todo</button>
      {isSuccess && <TodoList items={data!} />}
      {mutation.isPending && <div>Adding todo...</div>}
      {mutation.isError && <div>An error occurred</div>}
      {mutation.isSuccess && <div>Todo added!</div>}
    </>
  );
}
