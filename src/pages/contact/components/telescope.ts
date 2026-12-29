import {
  AmbientLight,
  DirectionalLight,
  MathUtils,
  Mesh,
  OrthographicCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import modelUrl from "../assets/telescope.glb?url";

const { degToRad } = MathUtils;

// Crop the Blender camera to the dish. Its base projects to (396, 506)
// inside this 672 × 528 window, including the 4° downward camera angle.
function stationCamera() {
  const camera = new OrthographicCamera(-396, 276, 506, -22, 2000, 3200);
  const pitch = degToRad(4);
  camera.position.set(0, 2600 * Math.sin(pitch), 2600 * Math.cos(pitch));
  camera.lookAt(0, 0, 0);
  return camera;
}

export async function createTelescope(
  canvas: HTMLCanvasElement,
  signal: SVGGElement,
  abort: AbortSignal,
) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const response = await fetch(modelUrl, { signal: abort });
  if (!response.ok) throw new Error("Telescope unavailable");
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const { scene: model } = await loader.parseAsync(
    await response.arrayBuffer(),
    "",
  );
  function releaseModel() {
    model.traverse((o) => {
      if (o instanceof Mesh) {
        o.geometry.dispose();
        for (const material of [o.material].flat()) material.dispose();
      }
    });
  }
  const azimuth = model.getObjectByName("Azimuth");
  const elevation = model.getObjectByName("Elevation");
  if (abort.aborted || !azimuth || !elevation) {
    releaseModel();
    return;
  }
  const turntable = azimuth;
  const dish = elevation;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new Scene();
  const camera = stationCamera();
  const sun = new DirectionalLight(0xffb875, 4);
  sun.position.set(-1, -0.06, -0.35);
  const sky = new DirectionalLight(0x99c5ff, 0.94);
  sky.position.set(0.72, 0.64, 0.6);
  scene.add(model, sun, sky, new AmbientLight(0x5b76a6, Math.PI));

  const home = signal.getAttribute("transform")!;
  const tip = new Vector3();
  const pivot = new Vector3();
  function draw() {
    if (renderer.getContext().isContextLost()) return;
    renderer.render(scene, camera);
    // Project the feed beacon and bearing so waves follow both axes during a turn.
    tip.set(0, 312, 0).applyMatrix4(dish.matrixWorld).project(camera);
    pivot.setFromMatrixPosition(dish.matrixWorld).project(camera);
    const x = 336 * (1 + tip.x),
      y = 264 * (1 - tip.y);
    const angle = Math.atan2(x - 336 * (1 + pivot.x), 264 * (1 - pivot.y) - y);
    signal.setAttribute(
      "transform",
      `translate(${x + 1000} ${y + 80}) rotate(${MathUtils.radToDeg(angle)})`,
    );
  }
  const resize = () => {
    const scale = Math.min(
      2.5,
      (canvas.clientWidth * Math.max(2, window.devicePixelRatio)) / 672,
    );
    if (!scale) return;
    renderer.setSize(Math.round(672 * scale), Math.round(528 * scale), false);
    draw();
  };
  function lost() {
    canvas.hidden = true;
    signal.setAttribute("transform", home);
  }
  function restore() {
    canvas.hidden = false;
    resize();
  }
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restore);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.hidden = false;
  resize();
  let frame = 0;
  function stop() {
    cancelAnimationFrame(frame);
  }
  return {
    aim(yaw: number, tilt: number) {
      stop();
      const startYaw = turntable.rotation.y,
        startTilt = dish.rotation.x;
      const start = performance.now();
      function move(now: number) {
        const t = MathUtils.smoothstep(now - start, 0, 1300);
        turntable.rotation.y = MathUtils.lerp(startYaw, degToRad(yaw), t);
        dish.rotation.x = MathUtils.lerp(startTilt, degToRad(tilt), t);
        draw();
        if (t < 1) frame = requestAnimationFrame(move);
      }
      if (
        Math.abs(startYaw - degToRad(yaw)) +
          Math.abs(startTilt - degToRad(tilt)) >
        0.00001
      )
        frame = requestAnimationFrame(move);
      return stop;
    },
    dispose() {
      stop();
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restore);
      canvas.hidden = true;
      signal.setAttribute("transform", home);
      releaseModel();
      renderer.dispose();
    },
  };
}
