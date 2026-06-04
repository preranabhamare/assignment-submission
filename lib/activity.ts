export function buildActivity(seed = 1337, weeks = 28): number[] {
  const cells: number[] = [];
  let current = seed;

  // Deterministic pseudo-random data keeps server and client renders identical.
  const nextRandom = () => {
    current = (current * 1103515245 + 12345) & 0x7fffffff;
    return current / 0x7fffffff;
  };

  for (let i = 0; i < weeks * 7; i += 1) {
    const random = nextRandom();
    let level = 0;

    if (random > 0.45) level = 1;
    if (random > 0.68) level = 2;
    if (random > 0.84) level = 3;
    if (random > 0.94) level = 4;

    cells.push(level);
  }

  return cells;
}
