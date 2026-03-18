import { useReducer } from "react";

interface CounterState {
    count: number;
}

type CounterAction = 
    | { type: "INCREMENT" }
    | { type: "DECREMENT" }
    | { type: "SET"; payload: number };

const counterReducer = (
    state: CounterState,
    action: CounterAction
): CounterState => {
    switch (action.type) {
        case "INCREMENT":
            return { count: state.count + 1 };

        case "DECREMENT":
            return { count: state.count - 1 };

        case "SET":
            return { count: action.payload };

        default:
            return state;
    }
};

const initialState: CounterState = { count: 0 };

const Counter = () => {
    const [state, dispatch] = useReducer(counterReducer, initialState);

    const handleIncrement = () => {
        dispatch({ type: "INCREMENT" });
    };

    const handleDecrement = () => {
        dispatch({ type: "DECREMENT" });
    };

    const handleSet = () => {
        dispatch({ type: "SET", payload: 10});
    };

    return (
        <div>
            <p>Count: {state.count}</p>
            <button onClick={handleIncrement}>+1</button>
            <button onClick={handleDecrement}>-1</button>
            <button onClick={handleSet}>Set 10</button>
        </div>
    );
};

export default Counter;