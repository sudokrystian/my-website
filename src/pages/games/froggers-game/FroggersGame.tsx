import { useEffect } from "react";
import { Unity, useUnityContext } from "react-unity-webgl";
import loadingSpinner from "../../../assets/loading-spinner.gif";
import "./froggers-game.scss";

const unityConfig = {
  loaderUrl: "/unityBuild/froggersBeta.loader.js",
  dataUrl: "/unityBuild/froggersBeta.data",
  frameworkUrl: "/unityBuild/froggersBeta.framework.js",
  codeUrl: "/unityBuild/froggersBeta.wasm",
};

const FroggersGame = () => {
  const {
    unityProvider,
    isLoaded: unityIsLoaded,
    requestFullscreen,
  } = useUnityContext(unityConfig);

  useEffect(() => {
    document.body.style.backgroundColor = "#205081";
    return () => {
      document.body.style.backgroundColor = "#ffffff";
    };
  }, []);

  function gameFullscreen() {
    requestFullscreen(true);
  }

  return (
    <div className="game-container">
      <div className="game-header-row">
        <h3 className="froggers-game-title">Froggers</h3>
        {unityIsLoaded && (
          <div className="game-fullscreen-button-container">
            <button className="game-fullscreen-button" onClick={gameFullscreen}>
              Fullscreen
            </button>
          </div>
        )}
      </div>
      <hr className="game-header-hr" />
      {unityIsLoaded ? null : (
        <div className="game-loading-screen">
          <h6>Game is loading please wait...</h6>
          <br />
          <img src={loadingSpinner} id="game-spinner" alt="Loading..." />
        </div>
      )}
      <Unity
        style={{
          visibility: unityIsLoaded ? "visible" : "hidden",
          width: "100%",
          justifySelf: "center",
          cursor: "pointer",
        }}
        unityProvider={unityProvider}
      />

      <div className="game-page-filler"></div>
    </div>
  );
};

export default FroggersGame;
