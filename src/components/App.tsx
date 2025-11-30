import '../App.css';
import Alert from './Alert';
import Button from './Button';
import Product from './Product';
import css from './Button.module.css';
import { useState } from 'react';
import { TagManager } from './TagManager';

// export default function App() {
//   return (
//     <>
//       <h1>Best selling</h1>

//       <Product name="123" price={123} />
//       <Product
//         name="Tacos"
//         price={9.99}
//         imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
//       />
//       <Product
//         name="Burger"
//         price={123}
//         imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
//       />
//     </>
//   );
// }
//************************************************************** */
// interface Book {
//   id: string;
//   name: string;
// }

// const books: Book[] = [
//   { id: 'id-1', name: 'JS for beginners' },
//   { id: 'id-2', name: 'React basics' },
//   { id: 'id-3', name: 'React Query overview' },
// ];

// export default function App() {
//   return (
//     <>
//       <h1>Books of the week</h1>
//       <ul>
//         {books.map(book => (
//           <li key={book.id}>
//             <h2>{book.name}</h2>
//           </li>
//         ))}
//       </ul>
//       <Alert />
//       <Button variant="primary" text="ПЕРША" />
//       <Button variant="secondary" text="ДРУГА" />
//     </>
//   );
// }
//************************************************************** */

// export default function App() {
//   return (
//     <>
//       <Button variant="primary" text="CLICK ME" />
//       <Button variant="secondary" text="CLICK ME TOO" />
//     </>
//   );
// }
//************************************************************** */

// export default function App() {
//   // нижче в коді типізація події: React.EventType – це тип події (MouseEvent, ChangeEvent, FormEvent тощо). HTMLElementType – це тип елемента, до якого прив'язаний обробник (HTMLButtonElement, HTMLInputElement тощо)
//   const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
//     console.log('Clicked!', event);
//     console.log('Target:', event.target);
//   };
//   return <button onClick={handleClick}>Click me !</button>;
// }
//************************************************************** */

// Модуль 2 Компоненти та стан, заняття 1 від 25.11.2025 - масив котів:
// #region My Custom Code  - начало региона сворачивания строк кода *****
// [
//   {
//     "id": 1,
//     "name": "Mr. Whiskerson",
//     "age": 3,
//     "email": "whiskerson@catmail.com",
//     "image": "https://cataas.com/cat/says/Hello",
//     "available": true
//   },
//   {
//     "id": 2,
//     "name": "Sir Pounce-a-lot",
//     "age": 5,
//     "email": "pouncealot@catmail.com",
//     "image": "https://cataas.com/cat/says/Meow",
//     "available": false
//   },
//   {
//     "id": 3,
//     "name": "Meowzilla",
//     "age": 2,
//     "email": "meowzilla@catmail.com",
//     "image": "https://cataas.com/cat/says/Roar",
//     "available": true
//   },
//   {
//     "id": 4,
//     "name": "Fluffington III",
//     "age": 4,
//     "email": "fluffington@catmail.com",
//     "image": "https://cataas.com/cat/says/Purr",
//     "available": false
//   },
//   {
//     "id": 5,
//     "name": "Captain Purr",
//     "age": 1,
//     "email": "captainpurr@catmail.com",
//     "image": "https://cataas.com/cat/says/Howdy",
//     "available": true
//   },
//   {
//     "id": 6,
//     "name": "The Great Catsby",
//     "age": 2,
//     "email": "gatsby@catmail.com",
//     "image": "https://cataas.com/cat/says/Welcome",
//     "available": false
//   }
// ]
//    #endregion - конец региона сворачивания *****
//************************************************************** */

// Модуль 2 Компоненти та стан, заняття 2 від 27.11.2025 :

// TagManager:
// export default function App() {
//   return (
//     <>
//       <h1>gghghghgh</h1>
//       <TagManager />
//     </>
//   );
// }
//************************************************************** */

// export default function App() {
//   const [clicks, setClicks] = useState(0);

//   const handleClick = () => setClicks(clicks + 1);

//   return <button onClick={handleClick}>Current: {clicks}</button>;
// }
//************************************************************** */

interface Values {
  x: number;
  y: number;
}

export default function App() {
  const [values, setValues] = useState<Values>({ x: 0, y: 0 });

  // const updateX = () => {
  //   setValues({
  //     ...values,
  //     x: values.x + 1,
  //   });
  // };
  // const updateY = () => {
  //   setValues({
  //     ...values,
  //     y: values.y + 1,
  //   });
  // };

  const updateValue = (key: keyof Values) => {
    setValues({
      ...values,
      [key]: values[key] + 1,
    });
  };
  return (
    <>
      <p>
        x:{values.x}, y:{values.y}
      </p>
      {/* <button className={css.button} onClick={updateX}>
        Add x
      </button>
      <button className={css.button} onClick={updateY}>
        Add y
      </button> */}
      <button className={css.button} onClick={() => updateValue('x')}>
        Add x
      </button>
      <button className={css.button} onClick={() => updateValue('y')}>
        Add y
      </button>
    </>
  );
}
