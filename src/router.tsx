import {createBrowserRouter, redirect} from "react-router-dom";
import Layout from "./components/Layout.tsx";
import ErrorBoundary from "./components/ErrorBoundary.tsx";
import Interview from "./pages/Interview/interview.tsx";
import Quiz from "./pages/Quiz/quiz.tsx";
import Question from "./pages/Question/Question.tsx";
import Result from "./pages/Result/Result.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    ErrorBoundary: ErrorBoundary,
    children: [
      {
        index: true,
        loader: async () => redirect('/interview')
      },
      {
        path: 'interview',
        element: <Interview />
      },
      {
        path: 'quiz',
        element: <Quiz />
      },
      {
        path: 'result',
        element: <Result />
      },
      {
        path: 'questions/:id',
        element: <Question />
      }
    ]
  }
])