let cached: HTMLCanvasElement | undefined;

export function uranus() {
  if (cached) return cached;

  // The Blender camera frames four radii, including the tilted rings.
  const radius = 384;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 4;
  const c = canvas.getContext("2d")!;
  c.translate(2 * radius, 2 * radius);

  const halo = c.createRadialGradient(0, 0, radius, 0, 0, radius * 1.55);
  halo.addColorStop(0, "#7ffafd8a");
  halo.addColorStop(0.14, "#21cee846");
  halo.addColorStop(1, "#0061cc00");
  c.fillStyle = halo;
  c.fillRect(-2 * radius, -2 * radius, canvas.width, canvas.height);

  // Keep the collision disk visible while the image decodes.
  const fallback = c.createRadialGradient(
    -0.4 * radius,
    -0.5 * radius,
    0,
    0,
    0,
    radius,
  );
  fallback.addColorStop(0, "#c8fff7");
  fallback.addColorStop(0.65, "#37b8cd");
  fallback.addColorStop(1, "#143366");
  c.fillStyle = fallback;
  c.beginPath();
  c.arc(0, 0, radius, 0, 2 * Math.PI);
  c.fill();

  // Keep the preview asset out of production until level 5 joins the campaign.
  if (import.meta.env.DEV) {
    void import("../assets/images/uranus.webp").then(({ default: url }) => {
      const surface = new Image();
      surface.onload = () => {
        c.drawImage(
          surface,
          -2 * radius,
          -2 * radius,
          canvas.width,
          canvas.height,
        );
      };
      surface.src = url;
    });
  }
  cached = canvas;
  return canvas;
}
