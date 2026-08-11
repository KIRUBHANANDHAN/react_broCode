import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import Footer from './Footer'
import Food from './Food';
import Card from './Card';

function App() {
  const [count, setCount] = useState(0);
  const [step,setStep] = useState(1);
  const [counter,setCounter] = useState([{id:1,value:0}]);

  const addCounter = ()=>{
    setCounter([...counter,{id:counter.length + 1,value:0}]);
  }

  const increamentCounter = (id)=>{
   setCounter( counter.map(count=>
      count.id === id ? {...count,value:count.value+1}:count
    )
  );
  }

  const increamentCount = ()=>{
    setCount(count + step);
  }

  const decrementCount = ()=>{
    setCount(count - step);
  }

  const showValues = (e) =>{
    setStep(parseInt(e.target.value))
  }

  return(
    <>
    <div className="app-container">
      <h1>Welcome to the Food App</h1>
      <h2>Counter value: {count}</h2>
      <input type='number' value={step} onChange={showValues}/>
     <button onClick={increamentCount}>Increment</button>
     <button onClick={decrementCount}>Decrement</button>
      <button onClick={addCounter}>Add Counter</button>
      <ul>
        {counter.map((item) => (
          <li key={item.id}>
            Counter {item.id}: {item.value}
            <button onClick={() => increamentCounter(item.id)}>Increment</button>
          </li>
        ))}
      </ul>
    </div>
      <Header></Header>
      <Footer></Footer>
      <Food></Food>
      <Card></Card>
    </>
  )
}

export default App
