import {configureStore} from "@reduxjs/toolkit";
import {apiSlice} from "../services/quizApi.ts";
import quizReducer, {isCorrectQuiz} from "../services/quizSlice.ts"

let preloadedStateQuiz;
try {
  const rawQuiz = localStorage.getItem('rawQuiz')
  preloadedStateQuiz = isCorrectQuiz(rawQuiz);
} catch {
  preloadedStateQuiz = undefined;
}


export const store = configureStore({
  preloadedState: preloadedStateQuiz ? {quiz: preloadedStateQuiz} : undefined,
  reducer: {
    quiz: quizReducer, // подключение состояния Redux
    [apiSlice.reducerPath]: apiSlice.reducer // подключение списка вопросов из RTK Query
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware)
})

let previousQuiz = store.getState().quiz

function handleChange() {
 const currentQuiz = store.getState().quiz

  if (previousQuiz !== currentQuiz) {
    try {
      localStorage.setItem('rawQuiz', JSON.stringify(currentQuiz))
      previousQuiz = currentQuiz;
    } catch {
      return
    }
  }
}

store.subscribe(handleChange)

// экспорт типа store для типизации
export type RootState = ReturnType<typeof store.getState>;