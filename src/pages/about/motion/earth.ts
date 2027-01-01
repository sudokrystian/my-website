// Derived from NASA Earth Observatory's Black Marble 2016 night map.
// https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/
import nightMap from "../assets/earth-night.webp";
const vertex = `#version 300 es
out vec2 screen;
void main() {
  screen = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(screen, 0., 1.);
}`;
// Orthographic sphere. Rotate the surface coordinates before sampling all
// three channels, leaving only sunlight and atmospheric scattering in view space.
const fragment = `#version 300 es
precision highp float;
in vec2 screen;
uniform sampler2D surface;
uniform float turn;
out vec4 color;

void main() {
  vec2 p = screen / .88;
  float r = length(p);
  float z = sqrt(max(0., 1. - dot(p,p)));
  float tilt = radians(12.);
  float latitude = asin(clamp(p.y*cos(tilt) + z*sin(tilt), -1., 1.));
  float longitude = atan(p.x, z*cos(tilt) - p.y*sin(tilt));
  vec2 uv = vec2((degrees(longitude)+191.)/360. - turn, degrees(latitude)/180. + .5);
  // Wrap derivatives too, so crossing the date line doesn't blur a vertical strip.
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  vec3 map = textureGrad(surface, uv, dx-round(dx), dy-round(dy)).rgb;
  float land = map.r;
  float lights = map.g;
  float clouds = map.b;

  vec2 sunrise = vec2(-.695,.719);
  float sun = dot(p,sunrise);
  float day = smoothstep(.34,.96,sun-.17*z);
  float gold = exp(-32.*dot(p-sunrise,p-sunrise));
  vec3 night = vec3(4.,14.,42.) + land*vec3(19.,26.,36.);
  night += clouds*vec3(21.,26.,34.) + lights*vec3(295.,196.,87.);
  vec3 lit = vec3(13.,65.,124.) + land*vec3(54.,46.,32.) + clouds*vec3(185.,178.,162.);
  vec3 planet = mix(night,lit,day) * (.63+.37*z);
  planet += gold * vec3(180.,81.,4.);
  vec3 air = vec3(31.,87.,181.) * (.36+.8*day);
  planet += air * pow(1.-z,2.);
  vec3 halo = air * exp(-abs(r-1.)*39.) + vec3(255.,150.,54.)*gold*exp(-abs(r-1.)*19.);
  halo += vec3(255.,247.,200.)*exp(-1400.*dot(p-sunrise,p-sunrise));
  float edge = fwidth(r);
  color = vec4((planet*(1.-smoothstep(1.-edge,1.+edge,r)) + halo)/255.,1.);
}`;

export function startEarth(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const turn = gl.getUniformLocation(program, "turn");
  const texture = gl.createTexture();
  const map = new Image();
  let running = false;
  let ready = false;
  let request = 0;
  let last = 0;
  const compact = window.matchMedia("(max-width: 900px)");
  let rotation = 0;
  const animate = (now: number) => {
    request = requestAnimationFrame(animate);
    const secondsPerTurn = compact.matches ? 90 : 360;
    if (last) rotation = (rotation + (now - last) / 1000 / secondsPerTurn) % 1;
    last = now;
    gl.uniform1f(turn, rotation);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const play = (active: boolean) => {
    running = active;
    cancelAnimationFrame(request);
    last = 0;
    if (ready && running) request = requestAnimationFrame(animate);
  };
  const resize = () => {
    const side = Math.min(
      1080,
      Math.round(canvas.clientWidth * window.devicePixelRatio),
    );
    if (canvas.width === side && canvas.height === side) return;
    canvas.width = canvas.height = side;
    gl.viewport(0, 0, side, side);
    if (ready) gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  map.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, map);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );
    gl.generateMipmap(gl.TEXTURE_2D);
    ready = true;
    play(running);
  };
  map.src = nightMap;
  return {
    play,
    dispose() {
      play(false);
      map.onload = null;
      observer.disconnect();
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
