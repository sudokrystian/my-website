// Seeded value noise keeps every ridge in the same place across retries.
export function createNoise(seed: number) {
  const grid = Float32Array.from({ length: 65536 }, () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  });
  return function noise(x: number, y: number) {
    const i = Math.floor(x),
      j = Math.floor(y);
    const a = i + j * 256;
    x -= i;
    y -= j;
    x *= x * (3 - 2 * x);
    y *= y * (3 - 2 * y);
    const top = grid[a & 65535] * (1 - x) + grid[(a + 1) & 65535] * x;
    const bottom =
      grid[(a + 256) & 65535] * (1 - x) + grid[(a + 257) & 65535] * x;
    return top * (1 - y) + bottom * y;
  };
}
