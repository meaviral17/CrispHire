import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Interaction = {
  id: string;
  question: string;
  answer?: string;
  score?: number;
  feedback?: string;
  level?: string;
};

export type Candidate = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  finalScore: number;
  summary: string;
  interactions: any[];
};

const slice = createSlice({
  name: 'candidates',
  initialState: [] as Candidate[],
  reducers: {
    addCandidate: (state, action: PayloadAction<Candidate>) => {
      state.push(action.payload);
    },
  },
});

export const { addCandidate } = slice.actions;
export default slice.reducer;
