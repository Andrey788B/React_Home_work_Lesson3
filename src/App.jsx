import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import F_HW1 from '../src/assets/homeworks/HW1/HW1';
import F_HW2 from '../src/assets/homeworks/HW2/HW2';
import F_HW3 from '../src/assets/homeworks/HW3/HW3';
import F_HW4 from '../src/assets/homeworks/HW4/HW4';
import F_HW5 from '../src/assets/homeworks/HW5_additional/HW5';
import F_HW6 from '../src/assets/homeworks/HW6_additional/HW6';

function App() {
  return (
    <>
      <div>
        <a href='https://vite.dev' target='_blank'>
          <img src={viteLogo} className='logo' alt='Vite logo' />
        </a>
        <a href='https://react.dev' target='_blank'>
          <img src={reactLogo} className='logo react' alt='React logo' />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className='card'>
        <F_HW1 />
      </div>
    </>
  );
}

export default App;
