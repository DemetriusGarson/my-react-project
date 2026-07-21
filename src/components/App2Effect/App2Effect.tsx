import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AppEffect2() {
  const [person, setPerson] = useState(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log('Effect ran!');

    async function fetchCharacter() {
      if (count === 0) {
        const newCount = count + 1;
        // const response = await axios.get(
        //   `https://swapi.info/api/people/${newCount}`
        // );
        // setPerson(response.data);
        setCount(newCount);
      } else {
        const response = await axios.get(
          `https://swapi.info/api/people/${count}`
        );
        setPerson(response.data);
      }
    }
    fetchCharacter();
  }, [count]);

  console.log('App rendred!');

  return (
    <>
      <button onClick={() => setCount(count + 1)}>The count is {count}</button>
      <pre>{JSON.stringify(person, null, 2)}</pre>
    </>
  );
}
