import { CounterStore, type RootState } from "../Store/Store";
import { useDispatch, useSelector } from "react-redux";
import { increement, decreement, increaseByAmount } from "../Slice/CounterSlice";

const CounterApp = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<typeof CounterStore.dispatch>();
  return <div>
    <h1>{count}</h1>
    <button onClick={() => dispatch(increement())}>+</button>
    <button onClick={() => dispatch(decreement())}>-</button>
    <button onClick={() => dispatch(increaseByAmount(5))}>+5</button>
  </div>;
};

export default CounterApp;
