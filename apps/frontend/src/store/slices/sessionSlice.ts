import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

type Interaction = { 
  id: string; 
  question: string; 
  answer?: string; 
  score?: number; 
  level?: string; 
  feedback?: string;  
};

type SessionState = {
  id: string;
  candidate: { name?: string; email?: string; phone?: string };
  interactions: Interaction[];
  currentQuestionIndex: number;
  currentTimer: number;
  status: 'not-started' | 'in-progress' | 'paused' | 'finished';
};

const initialState: SessionState = {
  id: uuidv4(),
  candidate: {},
  interactions: [],
  currentQuestionIndex: 0,
  currentTimer: 0,
  status: 'not-started',
};

const slice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    resetSession: () => ({ ...initialState, id: uuidv4() }),
    setCandidateField: (s, a: PayloadAction<{ field: string; value: string }>) => {
      (s.candidate as any)[a.payload.field] = a.payload.value;
    },
    startInterview: (s) => {
      s.status = 'in-progress';
    },
    setTimer: (s, a: PayloadAction<number>) => {
      s.currentTimer = a.payload;
    },
    tickTimer: (s) => {
      if (s.currentTimer > 0) {
        s.currentTimer -= 1;
      }
    },
    addInteraction: (s, a: PayloadAction<Interaction>) => {
      s.interactions.push(a.payload);
    },
    updateInteraction: (
      s,
      a: PayloadAction<{ id: string; data: Partial<Interaction> }>
    ) => {
      const idx = s.interactions.findIndex((i) => i.id === a.payload.id);
      if (idx >= 0) s.interactions[idx] = { ...s.interactions[idx], ...a.payload.data };
    },
    nextQuestion: (s) => {
      s.currentQuestionIndex++;
    },
    finishInterview: (s) => {
      s.status = 'finished';
    },
  },
});

export const {
  resetSession,
  setCandidateField,
  startInterview,
  setTimer,
  tickTimer,
  addInteraction,
  updateInteraction,
  nextQuestion,
  finishInterview,
} = slice.actions;

export default slice.reducer;
