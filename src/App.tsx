import LanguageProvider from "./shared/language/LanguageProvider";
import Header from "./components/header/Header";
import RouterConfig from "./RouterConfig";
import Footer from "./components/footer/Footer";
import { lazy, Suspense } from "react";
import { useMatch } from "react-router-dom";

const Periapsis = lazy(() => import("./pages/games/periapsis/Periapsis"));

const App = () => (
  <LanguageProvider>
    <Site />
  </LanguageProvider>
);
const Site = () => {
  const playground = useMatch("/thrust-away");
  if (playground) {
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
