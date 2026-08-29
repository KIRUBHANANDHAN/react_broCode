import { useRef, useState, useEffect } from 'react'

import './App.css'
import Header from './Header'
import Footer from './Footer'
import Food from './Food';
import Card from './Card';
import axios from 'axios';
import { Provider } from 'react-redux';
import { store } from './store';
function App() {

  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [counter, setCounter] = useState([{ id: 1, value: 0 }]);

  const [formData, setFormData] = useState({
    text: "",
    checkbox: false,
    radio: '',
    select: ''

  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const addCounter = () => {
    setCounter([...counter, { id: counter.length + 1, value: 0 }]);
  }

  const increamentCounter = (id) => {
    setCounter(counter.map(count =>
      count.id === id ? { ...count, value: count.value + 1 } : count
    )
    );
  }

  const increamentCount = () => {
    setCount(count + step);
  }

  const decrementCount = () => {
    setCount(count - step);
  }

  const showValues = (e) => {
    setStep(parseInt(e.target.value))
  }

  const myRef = useRef('Hello kirubs')

  console.log('use ref example', myRef);

  const [data,setApiData] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(false);
  useEffect(() => {
     setLoading(true);
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        console.log('response', response.data);
        return response.data;
      })
      .then(json =>  {
          setApiData(json);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error fetching API data:', error);
          setLoading(false);
          throw new Error('Error fetching API data');
        });

  }, [])

  if (error) {
    return <div>Error fetching API data</div>
  }

  if(loading) {
   
    return <div>Loading...</div>
  }

  return (
    
    <>
    <Provider store={store}>
      <div>
        <h1>API's</h1>
        <ul>
          <li>ID: {data.id}</li>
          <li>Title: <b>{data.title}</b></li>
          <li>Body: <i>{data.body}</i></li>
        </ul>
      </div>
      <div className="app-container">
        <h1>Welcome to the Food App</h1>
        <h2>{myRef.current}</h2>
        <h2>Counter value: {count}</h2>
        <input type='number' value={step} onChange={showValues} />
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

      <div className='form-container'>
        <h1>Form example</h1>
        <form>
          <div className="form-field">
            <label > Text:</label>
            <input type='text' name='text' value={formData.text}
              onChange={handleChange}></input>
          </div>

          <div className="form-field">
            <label > Checkbox:</label>
            <input type='checkbox' name='checkbox' value={formData.checkbox}
              onChange={handleChange}></input>
          </div>

          <div className="form-field">
            <label > Radio:</label>
            <label >
              <input type='radio' name='radio' value='option1'
                checked={formData.radio === 'option1'}
                onChange={handleChange}></input>
              Option 1
            </label>

            <label >
              <input type='radio' name='radio' value='option2'
                checked={formData.radio === 'option2'}
                onChange={handleChange}></input>
              Option 2
            </label>
          </div>

          <div className="form-field">
            <label >Select:</label>
            <select name='select'
              value={formData.select}
              onChange={handleChange}>
              <option value=''>Select an option</option>
              <option value='option1'>Option 1</option>
              <option value='option2'>Option 2</option>
            </select>
          </div>

          <div className="form-data">
            <h3>Form data</h3>
            <p><strong>Text:</strong> {formData.text || 'N/A'}</p>
            <p><strong>Checkbox:</strong> {formData.checkbox ? 'Checked' : 'Unchecked'}</p>
            <p><strong>Radio:</strong> {formData.radio || 'N/A'}</p>
            <p><strong>Select:</strong> {formData.select || 'N/A'}</p>
          </div>
        </form>
      </div>

      <Header></Header>
      <Footer></Footer>
      <Food></Food>
      <Card></Card>
  </Provider>
    </>
  )
}

export default App
