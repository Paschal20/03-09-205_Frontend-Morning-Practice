import reactLogo from "./assets/react.svg";

import "./App.css";

import { CounterStore, type RootState } from "../src/Store/Store";
import { useDispatch, useSelector } from "react-redux";
import {
  increement,
  decreement,
  increaseByAmount,
} from "../src/Slice/CounterSlice";
import logo from "/logo.png";

function App() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<typeof CounterStore.dispatch>();

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={logo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Redux + React</h1>
      <div className="card">
        <h2>{count}</h2>
        <button onClick={() => dispatch(increement())}>+</button>
        <button onClick={() => dispatch(decreement())}>-</button>
        <button onClick={() => dispatch(increaseByAmount(5))}>+5</button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
