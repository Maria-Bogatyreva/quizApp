import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import type {
  Question,
  QuestionResponse,
  Specialization,
  SpecializationResponse
} from "./quizApi.types.ts";

export const apiSlice = createApi({
  reducerPath: 'quizApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.yeatwork.ru/',
    timeout: 5000
  }),
  endpoints: (builder) => ({
    // Эндпоинт для получения списка специализаций для первоначальной настройки Квиза
    getSpecializations: builder.query<Specialization[], void>({
      query: () => 'specializations',
      transformResponse: (baseQueryReturnValue: SpecializationResponse) => baseQueryReturnValue.data
    }),
    // Эндпоинт для получения списка вопросов по выбранной специализации
    getQuizByIdSpecialization: builder.query<Question[], number>({
      query: (id) => `interview-preparation/quizzes/mock/new?limit=10&specialization=${id}`,
      transformResponse: (baseQueryReturnValue: QuestionResponse) => baseQueryReturnValue.questions
    }),
    // эндпоинт для получения одного вопроса
    getQuestionById: builder.query<Question, string>({
      query: (id) => `/questions/public-questions/${id}`,
    }),
  })
})

export const {
  useGetQuizByIdSpecializationQuery,
  useGetSpecializationsQuery,
  useLazyGetQuizByIdSpecializationQuery,
  useGetQuestionByIdQuery
} = apiSlice;

