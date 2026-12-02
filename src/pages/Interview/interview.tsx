import './interview.scss'
import OptionChip from "../../components/Option/OptionChip.tsx";
import Button from "../../components/Button/Button.tsx";
import {
  useGetSpecializationsQuery,
  useLazyGetQuizByIdSpecializationQuery
} from "../../services/quizApi.ts";
import {Controller, type SubmitHandler, useForm} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import {startQuiz} from "../../services/quizSlice.ts";
import {useDispatch} from "react-redux";

interface QuizValues {
  specialization: string;
}

const Interview = () => {
  const {
    data: specializations = [],
    isLoading: isLoadingSpecializations,
    isError: hasSpecializationsError,
    refetch: refetchSpecializations
  } = useGetSpecializationsQuery();
  const [getQuiz, {error, isError, isFetching}, {lastArg}] = useLazyGetQuizByIdSpecializationQuery();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    watch
  } = useForm<QuizValues>({
    defaultValues: {specialization: ''}
  })

  const watchSpecialization = watch('specialization');
  const hasSelectedQuizError =
    isError && Number(watchSpecialization) === lastArg;
  const originalStatus = error && 'originalStatus' in error ? error.originalStatus : undefined;
  const errorStatus = error && 'status' in error ? originalStatus ?? error.status : undefined;
  const canRetry =
    errorStatus === 'FETCH_ERROR' ||
    errorStatus === 'TIMEOUT_ERROR' ||
    errorStatus === 408 ||
    errorStatus === 429 ||
    (typeof errorStatus === 'number' && errorStatus >= 500 && errorStatus < 600);
  const hasBlockingQuizError = hasSelectedQuizError && !canRetry;


  const  onSubmitSpecialization: SubmitHandler<QuizValues> = async (data) => {
    try {
      const questions = await getQuiz(Number( data.specialization)).unwrap();
      dispatch(startQuiz({ questions }))
      navigate('/quiz')
    } catch {
      return
    }
  }

  return (
    <main className="main interview">
      <div className="container">
        <div className="interview__inner">
          <form onSubmit={handleSubmit(onSubmitSpecialization)}>
            <h1 className="interview__title">Собеседование</h1>
            <div className="interview__group" role="group" aria-labelledby="specialization-title">
              <h2 className="interview__group-title" id="specialization-title">Выбор специализации</h2>
              {isLoadingSpecializations && <p role="status">Загружаем специализации…</p>}
              {!isLoadingSpecializations && hasSpecializationsError && (
                <div className="interview__group-error">
                  <p role="alert">Не удалось загрузить специализации.</p>
                  <Button title="Повторить" variant="primary" type="button" onClick={refetchSpecializations}/>
                </div>
              )}
              <div className="interview__group-list">
                <Controller
                  control={control}
                  rules={{required: true}}
                  render={({ field: { onChange, value} }) => (
                    <>
                      {specializations.map(s => (
                        <OptionChip
                          key={s.id}
                          title={s.title}
                          onChange={onChange}
                          value={s.id.toString()}
                          name="specializationId"
                          checked={value === s.id.toString()}
                        />
                      ))}
                    </>
                  )}
                  name="specialization"
                />
              </div>
            </div>
            <div className="interview__actions">
              <Button title="Начать" variant="primary" withIcon disabled={!watchSpecialization || isFetching || hasBlockingQuizError} type="submit"/>
            </div>
            {hasSelectedQuizError && (
              <p>
                Не удалось загрузить вопросы. {canRetry ? 'Попробуйте ещё раз.' : 'Попробуйте другую специализацию.'}
              </p>
            )}
            {isFetching && <p>Подождите, идет загрузка квиза</p>}
          </form>
        </div>
      </div>
    </main>
  )
}
export default Interview
