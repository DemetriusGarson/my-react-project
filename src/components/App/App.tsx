import { useQuery } from '@tanstack/react-query';
import { fetchPerson } from '../../services/personService';
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(1);
  const [characterId, setCharacterId] = useState('');
  const [isCount, setIsCount] = useState(false);
  const [isCharacterId, setIsCharacterId] = useState(false);

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ['person', count],
    queryFn: () => fetchPerson(count),
  });

  const {
    data: dataChar,
    error: errorChar,
    isLoading: isLoadingChar,
    isError: isErrorChar,
  } = useQuery({
    queryKey: ['character', characterId],
    queryFn: () => fetchPerson(characterId),
    enabled: characterId !== '',
  });

  const handleSearch = (formData: FormData) => {
    const id = formData.get('id') as string;
    setCharacterId(id);
    setIsCharacterId(true);
    setIsCount(false);
    setCount(Number(id)); //Дополнительно меняет счётчик, что бы нажатие NextCaharcter срабатывало с текущего ID
  };

  return (
    <>
      <form action={handleSearch}>
        <input type="text" name="id" placeholder="Enter character ID" />
        <button type="submit">Search</button>
      </form>
      <button
        onClick={() => {
          setCount(count + 1);
          setIsCount(true);
          setIsCharacterId(false);
        }}
      >
        Get next character
      </button>

      {isLoading && <p>Loading...</p>}
      {isError && <p>An error occurred: {error.message}</p>}
      {data && isCount && <pre>{JSON.stringify(data, null, 2)}</pre>}

      {isLoadingChar && <p>Loading...</p>}
      {isErrorChar && <p>An error occurred: {errorChar.message}</p>}
      {dataChar && isCharacterId && (
        <pre>{JSON.stringify(dataChar, null, 2)}</pre>
      )}
    </>
  );
}
