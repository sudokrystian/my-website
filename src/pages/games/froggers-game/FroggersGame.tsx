import { useTranslation } from "react-i18next";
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
  const { url } = useLanguage();
  const { t } = useTranslation("games");
  const { unityProvider, isLoaded, loadingProgression, requestFullscreen } =
    useUnityContext(unityConfig);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="froggers-page orbit-page">
      <PageMeta
        title={t("froggers.title")}
        description={t("froggers.description")}
      />
      <div className="froggers-toolbar">
        <Link to={url("/games")}>
          <FiArrowLeft aria-hidden="true" /> {t("back")}
        </Link>
        <button
          type="button"
          disabled={!isLoaded}
          onClick={() => requestFullscreen(true)}
        >
          <FiMaximize aria-hidden="true" /> {t("froggers.fullscreen")}
        </button>
      </div>
      <div className="froggers-content">
        <div className="froggers-heading">
          <h1 className="orbit-title">{t("froggers.title")}</h1>
          <Link to={url("/project/8")}>
            {t("froggers.project")} <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="froggers-frame">
          <Unity unityProvider={unityProvider} />
          {!isLoaded && (
            <div className="froggers-loading">
              <span role="status">{t("froggers.loading")}</span>
              <progress
                aria-label={t("froggers.progress")}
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
