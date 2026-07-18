import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AppEffect2() {
  const [person, setPerson] = useState(null);
  const [count, setCount] = useState(1);

  const [isLoading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    console.log('Effect ran!');

    async function fetchCharacter() {
      try {
        setLoading(true);
        setIsError(false);
        const response = await axios.get(
          `https://swapi.info/api/people/${count}`
        );
        setPerson(response.data);
      } catch {
        console.log('some error');
        setIsError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchCharacter();
  }, [count]);

  console.log('App rendred!');

  return (
    <>
      <button onClick={() => setCount(count + 1)}>The count is {count}</button>

      {isLoading && <p>Loading please wait...</p>}
      {isError && <p>Some Error...</p>}

      <pre>{JSON.stringify(person, null, 2)}</pre>
    </>
  );
}
