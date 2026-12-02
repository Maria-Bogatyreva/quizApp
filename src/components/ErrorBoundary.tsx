import {isRouteErrorResponse, useRouteError} from "react-router-dom";
import NotFound from "../pages/NotFound/NotFound.tsx";

export default function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return <NotFound />;
    }

    return (
      <main className="main">
        <div className="container">
          <h1>Не удалось открыть страницу</h1>
          <p>Код ошибки: {error.status}</p>
        </div>
      </main>
    );
  } else if (error instanceof Error) {
    return (
      <div>
        <h1>Error</h1>
        <p>{error.message}</p>
        <p>The stack trace is:</p>
        <pre>{error.stack}</pre>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
}
