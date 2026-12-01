import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {Question, QuizQuestion} from "./quizApi.types.ts";
import type {RootState} from "../app/store.ts";

interface InitialStateQuiz {
  currentQuestionIndex: number;
  questions: QuizQuestion[];
  isFinished: boolean
}

const initialStateQuiz: InitialStateQuiz = {
  currentQuestionIndex: 0,
  questions: [],
  isFinished: false
}

const quizSlice = createSlice({
  name: 'quiz',
  initialState: initialStateQuiz,
  reducers: {
    startQuiz: (state, action: PayloadAction<{questions: Question[]}>) => {
      state.currentQuestionIndex = 0;
      state.isFinished = false;
      state.questions = action.payload.questions.map((question: Question) => {
        return {
          ...question,
          answer: null
        }
      })
    },
    answerQuestion: (state, action: PayloadAction<{questionIndex: number; answer: boolean}>) => {
      if (state.isFinished) return
      const targetQuestion = state.questions[action.payload.questionIndex];
      if (targetQuestion) {
        targetQuestion.answer = action.payload.answer;
      }
    },
    goToQuestion: (state, action: PayloadAction<{goToIndex: number}>) => {
      if (state.isFinished) return
      const targetQuestion = state.questions[action.payload.goToIndex];
      if (targetQuestion) {
        state.currentQuestionIndex = action.payload.goToIndex
      }
    },
    endQuiz: (state) => {
      state.isFinished = true;
    }
  }
})

export const {startQuiz, answerQuestion, goToQuestion, endQuiz} = quizSlice.actions;
export default quizSlice.reducer;
export const selectQuestions = (state: RootState) => state.quiz.questions
export const selectCurrentQuestionIndex = (state: RootState) => state.quiz.currentQuestionIndex
export const selectIsFinished = (state: RootState) => state.quiz.isFinished