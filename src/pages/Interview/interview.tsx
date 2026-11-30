import {useDispatch} from "react-redux";
import {answerQuestion, startQuiz} from "../../services/quizSlice.ts";
import {useGetQuizByIdSpecializationQuery} from "../../services/quizApi.ts";

const Interview = () => {
  const dispatch = useDispatch();
  const {data} = useGetQuizByIdSpecializationQuery(11)

  return (
    <>
      <button onClick={() => dispatch(startQuiz({questions: data}))}>Задать состояние</button>
      <button onClick={() => dispatch(answerQuestion({questionIndex: 2, answer: true}))}>Ответить вопрос 2</button>
    </>

  )
}
export default Interview
