import './result.scss'
import {Pie, PieChart, ResponsiveContainer} from "recharts";
import {useSelector} from "react-redux";
import {selectIsFinished, selectQuestions} from "../../services/quizSlice.ts";
import {Link, Navigate} from "react-router-dom";
import Popup, {PopupDescription, PopupTitle} from "../../components/Popup/Popup.tsx";
import Button from "../../components/Button/Button.tsx";

interface SkillProgress {
  title: string;
  total: number;
  known: number;
}

const Result = () => {
  const questions = useSelector(selectQuestions);
  const isFinished = useSelector(selectIsFinished);
  const totalQuestions = questions.length;

  if (totalQuestions === 0) {
    return <Navigate to="/interview" replace/>;
  }

  if (!isFinished) {
    return <Navigate to="/quiz" replace/>;
  }

  const knownCount = questions.filter(question => question.answer === true).length;
  const unknownCount = totalQuestions - knownCount; // В число Не знаю входят Не знаю + Не отвеченные
  const knownPercent = Math.round(knownCount / totalQuestions * 100);
  const chartData = [
    {name: "Знаю", value: knownCount, fill: "var(--text-color-green)"},
    {name: "Не знаю", value: unknownCount, fill: "transparent"}
  ];

  const skillsProgressData = questions.reduce<Record<number, SkillProgress>>((acc, question) => {
    const countedSkillIds = new Set<number>();

    for (const {id, title} of question.questionSkills) {
      if (countedSkillIds.has(id)) continue;
      countedSkillIds.add(id);

      const progress = acc[id] ??= {title, total: 0, known: 0};
      progress.total += 1;
      if (question.answer === true) progress.known += 1;
    }

    return acc;
  }, {});

  return (
    <main className="main result">
      <div className="container">
        <section className="result__summary">
          <h1 className="result__title">Умный режим изучения вопросов</h1>
          {/*Панель с диаграммой*/}
          <div className="result__panel result__panel--statistics">
            <h2 className="result__section-title">Статистика пройденных вопросов</h2>
            <div className="result__chart">
              <ResponsiveContainer className="result__chart-svg" width="100%" height="100%">
                <PieChart margin={{top: 0, right: 0, bottom: 0, left: 0}} accessibilityLayer={false}>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    innerRadius="82%"
                    outerRadius="100%"
                    startAngle={0}
                    endAngle={-360}
                    cornerRadius="50%"
                    stroke="none"
                    isAnimationActive={false}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="result__chart-caption">
                <strong className="result__percent">{knownPercent}%</strong>
                <span>Изучено</span>
              </div>
            </div>
            <dl className="result__totals">
              <div className="result__total">
                <dt>Всего</dt>
                <dd>{totalQuestions}</dd>
              </div>
              <div className="result__total result__total--known">
                <dt>Знаю</dt>
                <dd>{knownCount}</dd>
              </div>
              <div className="result__total result__total--unknown">
                <dt>Не знаю</dt>
                <dd>{unknownCount}</dd>
              </div>
            </dl>
          </div>
          {/*Статистика прогресса*/}
          <div className="result__panel result__panel--skills">
            <h2 className="result__section-title">Прогресс обучения по навыкам</h2>
            <ul className="result__skills">
              {Object.entries(skillsProgressData).map(([id, {title, total, known}]) => (
                <li key={id}>
                  <label className="result__skill">
                    <span className="result__skill-caption">
                      <span>{title}</span>
                      <span>{known}/{total}</span>
                    </span>
                    <progress className="result__skill-progress" value={known} max={total}/>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <Popup
            className="statistics-dialog"
            trigger={
              <button type="button" className="result__statistics-link">
                Посмотреть статистику <span>→</span>
              </button>
            }
          >
            <div className="statistics-dialog__offer">
              <PopupTitle className="statistics-dialog__title">Станьте членом сообщества</PopupTitle>
              <PopupDescription className="statistics-dialog__description">
                С подпиской вы сможете отслеживать свой прогресс и получите доступ к закрытым собеседованиям.
              </PopupDescription>
              <ul className="statistics-dialog__features">
                <li>Полный доступ к тренажёру</li>
                <li>Умный режим повторения вопросов</li>
                <li>Детальная статистика прогресса</li>
                <li>Закрытые собеседования в топовых компаниях</li>
              </ul>
              <Button title="Стать участником" variant="primary" className="statistics-dialog__subscribe" disabled/>
              <p className="statistics-dialog__trial">7 дней бесплатно</p>
            </div>

            <div className="statistics-dialog__preview">
              <h3 className="statistics-dialog__preview-title">Пример статистики</h3>
              <label className="statistics-dialog__metric statistics-dialog__metric--total">
                <span className="statistics-dialog__metric-caption">Изучено 72 из 100 вопросов</span>
                <progress className="statistics-dialog__progress" value={72} max={100}/>
              </label>
              <ul className="statistics-dialog__skills">
                <li>
                  <label className="statistics-dialog__metric">
                    <span className="statistics-dialog__metric-caption">JavaScript <span>80%</span></span>
                    <progress className="statistics-dialog__progress" value={80} max={100}/>
                  </label>
                </li>
                <li>
                  <label className="statistics-dialog__metric">
                    <span className="statistics-dialog__metric-caption">React <span>65%</span></span>
                    <progress className="statistics-dialog__progress" value={65} max={100}/>
                  </label>
                </li>
                <li>
                  <label className="statistics-dialog__metric">
                    <span className="statistics-dialog__metric-caption">TypeScript <span>55%</span></span>
                    <progress className="statistics-dialog__progress" value={55} max={100}/>
                  </label>
                </li>
              </ul>
            </div>
          </Popup>

        </section>

        <section className="result__questions">
          <h2 className="result__section-title">
            Список пройденных вопросов собеседования
          </h2>
          <div className="result__list">
            {
              questions.map(question => (
                <Link to={`/questions/${question.id}`} key={question.id} className="result__card">
                  <img className="result__card-image" src="/images/quizQuestion.png" alt=""/>
                  <div className="result__card-content">
                    <h3 className="result__card-title">{question.title}</h3>
                    <span className={`result__status ${question.answer === true ? "result__status--known" : ""}`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.4831 14.7188L21.3581 5.71875C21.2896 5.17489 21.0249 4.67475 20.6137 4.31224C20.2025 3.94974 19.6732 3.74981 19.125 3.75H3C2.60218 3.75 2.22064 3.90804 1.93934 4.18934C1.65804 4.47064 1.5 4.85218 1.5 5.25V13.5C1.5 13.8978 1.65804 14.2794 1.93934 14.5607C2.22064 14.842 2.60218 15 3 15H7.03687L10.5787 22.0856C10.6411 22.2102 10.7369 22.315 10.8555 22.3882C10.9741 22.4614 11.1107 22.5001 11.25 22.5C12.2446 22.5 13.1984 22.1049 13.9017 21.4016C14.6049 20.6984 15 19.7446 15 18.75V17.25H20.25C20.5693 17.2501 20.8849 17.1823 21.176 17.051C21.467 16.9197 21.7268 16.728 21.938 16.4885C22.1492 16.2491 22.3071 15.9675 22.4011 15.6623C22.4951 15.3572 22.523 15.0355 22.4831 14.7188ZM6.75 13.5H3V5.25H6.75V13.5ZM20.8125 15.4959C20.7426 15.5763 20.6561 15.6407 20.5591 15.6845C20.462 15.7284 20.3565 15.7507 20.25 15.75H14.25C14.0511 15.75 13.8603 15.829 13.7197 15.9697C13.579 16.1103 13.5 16.3011 13.5 16.5V18.75C13.5001 19.2702 13.32 19.7744 12.9903 20.1767C12.6606 20.5791 12.2016 20.8548 11.6916 20.9569L8.25 14.0728V5.25H19.125C19.3077 5.24994 19.4842 5.31658 19.6212 5.43742C19.7583 5.55825 19.8465 5.72496 19.8694 5.90625L20.9944 14.9062C21.0084 15.0118 20.9994 15.1192 20.9681 15.221C20.9367 15.3228 20.8836 15.4166 20.8125 15.4959Z" fill="currentColor"/>
                      </svg>

                      {question.answer === true ? 'Знаю' : 'Не знаю'}
                    </span>
                  </div>
                </Link>
              ))
            }

          </div>
        </section>
      </div>
    </main>
  )
}
export default Result
