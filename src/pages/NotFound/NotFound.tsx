import './notFound.scss';
import Header from "../../components/Header/Header.tsx";
import {Link} from "react-router-dom";
import Footer from "../../components/Footer/Footer.tsx";

const NotFound = () => {
  return (
    <>
      <Header />
      <main className="main notFound">
        <div className="container">
          <div className="notFound__inner">
            <h1>Страница не найдена</h1>
            <p>Вернитесь на <Link to={'/'} className="link">Главную</Link></p>
          </div>

        </div>
      </main>
      <Footer />
    </>
  )
}
export default NotFound
