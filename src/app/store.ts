import {configureStore} from "@reduxjs/toolkit";
import {apiSlice} from "../services/quizApi.ts";
import quizReducer from "../services/quizSlice.ts"

export const store = configureStore({
  reducer: {
    quiz: quizReducer, // подключение состояния Redux
    [apiSlice.reducerPath]: apiSlice.reducer // подключение списка вопросов из RTK Query
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware)
})