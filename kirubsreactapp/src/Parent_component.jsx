import { useEffect, useState } from 'react'
import MouseTracker from './mouse_tracker.jsx'



function ParentComponent(){
    const [showComponent,setShowComponent] = useState(false);

    const toggleComponent = () => {
        setShowComponent((prev) => !prev);
    };
    return(
        <div>
            <button onClick={toggleComponent}>
               
                {showComponent ? 'Unmount tracker' : 'Mount tracker'}
            </button>
            {showComponent && <MouseTracker />}
        </div>
    )   
}

export default ParentComponent;