import { useState } from 'react'
import './App.css'

function ColorPicker() {

    const [backgroundColor, setbackgroundColor] = useState('#ffff');

    const colors = ['#ff0000', '#00FF00', '#0000FF', '#800080', '#EA580C'];

    const handleColorChange = (color) => {
        setbackgroundColor(color);
    }

    return (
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
                onChange={(e) => handleColorChange(e.target.value)}/>
            </div>
        </div>
    )

}

export default ColorPicker
