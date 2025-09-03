import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface counterState {
  value: number;
}

const initialState: counterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "Counter",
  initialState,
  reducers: {
    increement: (state) => {
      state.value += 1;
    },
    decreement: (state) => {
      state.value -= 1;
    },
    increaseByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increement, decreement, increaseByAmount } = counterSlice.actions;
export default counterSlice.reducer;
