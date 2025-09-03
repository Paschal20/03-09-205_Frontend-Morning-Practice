import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "../Slice/CounterSlice";

export const CounterStore = configureStore({
  reducer: {
    counter: CounterReducer,
  },
});

export type RootState = ReturnType<typeof CounterStore.getState>;
export type AppDispatch = ReturnType<typeof CounterStore.dispatch>;
