import { useReducer } from "react";

const initialState = 0;

const reducer = (state, action) => {
    switch (action) {
        case "increament":
            return state + 1;
        case "decreament":
            return state - 1;
        case "reset":
            return initialState;
        default:
            return state;
    }
}

export const CounterWithReducer = () => {
    const [count, dispatch] = useReducer(reducer, initialState);
    return <div>
        <p>Count with reducer:{count}</p>

        <button onClick={() => dispatch('increament')}> Increament</button>
        <button onClick={() => dispatch('decreament')}>Decreament</button>
        <button onClick={() => dispatch('reset')}>Reset</button>

    </div>
}