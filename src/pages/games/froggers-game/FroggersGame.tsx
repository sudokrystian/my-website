import { useLanguage } from "../../../shared/language/language";
import { useLayoutEffect } from "react";
import { FiArrowLeft, FiArrowUpRight, FiMaximize } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Unity, useUnityContext } from "react-unity-webgl";
import PageMeta from "../../../components/page-meta/PageMeta";
import "./froggers-game.scss";

const unityConfig = {
  loaderUrl: "/unityBuild/froggersBeta.loader.js",
  dataUrl: "/unityBuild/froggersBeta.data",
  frameworkUrl: "/unityBuild/froggersBeta.framework.js",
  codeUrl: "/unityBuild/froggersBeta.wasm",
};

export default function FroggersGame() {
  const { pl, url } = useLanguage();
  const { unityProvider, isLoaded, loadingProgression, requestFullscreen } =
    useUnityContext(unityConfig);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="froggers-page orbit-page">
      <PageMeta
        title="Froggers"
        description={
          pl
            ? "Pokonaj przeszkody w lesie i wróć do stawu w tej platformówce 2D stworzonej w Unity."
            : "Leap through the forest and fight your way back to the pond in this 2D platformer built with Unity."
        }
      />
      <div className="froggers-toolbar">
        <Link to={url("/games")}>
          <FiArrowLeft aria-hidden="true" />{" "}
          {pl ? "Wróć do gier" : "Back to Games"}
        </Link>
        <button
          type="button"
          disabled={!isLoaded}
          onClick={() => requestFullscreen(true)}
        >
          <FiMaximize aria-hidden="true" /> {pl ? "Pełny ekran" : "Fullscreen"}
        </button>
      </div>
      <div className="froggers-content">
        <div className="froggers-heading">
          <h1 className="orbit-title">Froggers</h1>
          <Link to={url("/project/8")}>
            {pl ? "Zobacz projekt" : "View project"}{" "}
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="froggers-frame">
          <Unity unityProvider={unityProvider} />
          {!isLoaded && (
            <div className="froggers-loading">
              <span role="status">
                {pl ? "Wczytywanie gry Froggers" : "Loading Froggers"}
              </span>
              <progress
                aria-label={
                  pl ? "Postęp wczytywania gry" : "Game loading progress"
                }
                value={loadingProgression}
                max={1}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
