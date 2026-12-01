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

const isQuizQuestion = (value: unknown): value is QuizQuestion => {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('id' in value) ||
    typeof value.id !== 'number' ||
    !('title' in value) ||
    typeof value.title !== 'string' ||
    !('shortAnswer' in value) ||
    typeof value.shortAnswer !== 'string' ||
    !('imageSrc' in value) ||
    (typeof value.imageSrc !== 'string' && value.imageSrc !== null) ||
    !('answer' in value) ||
    (typeof value.answer !== 'boolean' && value.answer !== null) ||
    !('questionSkills' in value) ||
    !Array.isArray(value.questionSkills)
  ) {
    return false;
  }

  return value.questionSkills.every((skill: unknown) =>
    typeof skill === 'object' &&
    skill !== null &&
    'id' in skill &&
    typeof skill.id === 'number' &&
    'title' in skill &&
    typeof skill.title === 'string' &&
    'imageSrc' in skill &&
    (typeof skill.imageSrc === 'string' || skill.imageSrc === null)
  );
}

export const isCorrectQuiz = (stringToJSON: string | null) => {
  try {
    if (stringToJSON === null) return undefined;
    const correctQuiz: unknown = JSON.parse(stringToJSON)

    if (typeof correctQuiz !== 'object' || correctQuiz === null) {
      return undefined
    }

    if (
      'questions' in correctQuiz &&
      Array.isArray(correctQuiz.questions) &&
      correctQuiz.questions.length > 0
    ) {
      if ('currentQuestionIndex' in correctQuiz &&
          typeof correctQuiz.currentQuestionIndex === 'number' &&
          Number.isInteger(correctQuiz.currentQuestionIndex) &&
          correctQuiz.currentQuestionIndex >= 0 &&
          correctQuiz.currentQuestionIndex < correctQuiz.questions.length
      ) {
        if ('isFinished' in correctQuiz && typeof correctQuiz.isFinished  === 'boolean') {
          const verifiableQuestions: unknown[] = correctQuiz.questions;
          if (verifiableQuestions.every(question => isQuizQuestion(question))) {
            return {
              currentQuestionIndex: correctQuiz.currentQuestionIndex,
              questions: verifiableQuestions,
              isFinished: correctQuiz.isFinished
            }
          }
        }
      }
    } else return undefined
  } catch {
    return undefined;
  }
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