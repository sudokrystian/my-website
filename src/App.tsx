import Header from "./components/header/Header";
import RouterConfig from "./RouterConfig";
import Footer from "./components/footer/Footer";
import { lazy, Suspense } from "react";
import { useMatch } from "react-router-dom";

const Periapsis = import.meta.env.DEV
  ? lazy(() => import("./pages/games/periapsis/Periapsis"))
  : null;

const App = () => {
  const playground = useMatch("/thrust-away");
  if (Periapsis && playground) {
    return (
      <Suspense fallback={null}>
        <Periapsis />
      </Suspense>
    );
  }
  return (
    <>
      <Header />
      <RouterConfig />
      <Footer />
    </>
  );
};

export default App;
