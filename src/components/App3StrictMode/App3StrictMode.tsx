import { useState, useEffect } from 'react';
import Timer from '../Timer/Timer';
import Modal from '../Modal/Modal';

export default function App3StrictMode() {
  // const [clicks, setClicks] = useState(0);
  const [clicks, setClicks] = useState(() => {
    // Зчитуємо значення за ключем
    const savedClicks = window.localStorage.getItem('saved-clicks');
    // Якщо там щось є, повертаємо це значення як початкове значення стану
    if (savedClicks !== null) {
      return JSON.parse(savedClicks);
    }
    // У протилежному випадку повертаємо яке-небудь значення за замовчуванням
    return 0;
  });
  const [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    // console.log('You can see me only once!');
    console.log(`Effect ran for: ${count}`);
    return () => {
      console.log(`Clean up for ${count}`);
    };
  }, [count]);

  useEffect(() => {
    //Запис у LocalStorage
    localStorage.setItem('saved-clicks', JSON.stringify(clicks));
  }, [clicks]);

  return (
    <>
      <button onClick={() => setClicks(clicks + 1)}>
        You clicked {clicks} times
      </button>
      <button onClick={() => setClicks(0)}>Reset</button>
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Hide timer' : 'Show timer'}
      </button>
      {isOpen && <Timer />}
      <button onClick={() => setCount(count + 1)}>Count is {count}</button>
      <button onClick={openModal}>Open modal</button>
      {isModalOpen && (
        <Modal onClose={closeModal}>
          <h2>Custom Modal Content</h2>
          <p>This is a reusable modal with dynamic content.</p>
        </Modal>
      )}
    </>
  );
}
