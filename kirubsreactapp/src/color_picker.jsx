import { useEffect, useState } from 'react'
import './App.css'

function ColorPicker() {

    const [backgroundColor, setbackgroundColor] = useState('#ffff');

    const colors = ['#ff0000', '#00FF00', '#0000FF', '#800080', '#EA580C'];

    const handleColorChange = (color) => {
        setbackgroundColor(color);
    }

    const [count, setCount] = useState(0);
    useEffect(() => {
        document.title = `Count:${count + 1}`
         console.log('useeffect triggered'); 
    }, [count])

    const increamentCount = () => {
        setCount(count + 1);
       
//  document.title = `Count:${count + 1}`
    }
    return (

        <>

            <div>
                <h1>use effect hook</h1>
                <button onClick={increamentCount}>Increament</button>
            </div>

            <div style={{ backgroundColor }}>
                <h1>Color picker</h1>
                <div className='color-palate'>
                    {colors.map((color, index) => (
                        <div key={index}
                            className='color-box'
                            style={{ backgroundColor: color }}
                            onClick={() => handleColorChange(color)}>

                        </div>
                    ))}
                </div>

                <div className="custom-color-picker">
                    <input type="color" value={backgroundColor}
                        onChange={(e) => handleColorChange(e.target.value)} />
                </div>
            </div>



        </>
    )

}

export default ColorPicker
