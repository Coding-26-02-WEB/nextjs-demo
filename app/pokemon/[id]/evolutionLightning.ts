// Hier steht, wie lange der ganze Blitzeffekt dauert.
const lightningDurationMs = 540;
const boltSegments = 24;
const maxPixelRatio = 2;
const branchStart = 4;
const branchInterval = 5;
const trunkWidths = [5, 2.4, 1] as const;
const branchWidths = [2.4, 1.15, 0.6] as const;

type Point = { x: number; y: number };

function jitter(amount: number) {
  return (Math.random() * 2 - 1) * amount;
}

function makeBolt(origin: Point, end: Point) {
  const horizontal = end.x - origin.x;
  const vertical = end.y - origin.y;
  const length = Math.hypot(horizontal, vertical) || 1;
  const forward = { x: horizontal / length, y: vertical / length };
  const sideways = { x: -forward.y, y: forward.x };
  const trunk = Array.from({ length: boltSegments + 1 }, (_, step) => {
    const progress = step / boltSegments;
    const deviation = step === 0 || step === boltSegments ? 0 : jitter(12);
    return {
      x: origin.x + horizontal * progress + sideways.x * deviation,
      y: origin.y + vertical * progress + sideways.y * deviation,
    };
  });

  const branches = [];
  for (
    let index = branchStart;
    index < boltSegments - branchStart;
    index += branchInterval
  ) {
    const start = trunk[index];
    const side = index % 2 === 0 ? 1 : -1;
    const points = [start];
    for (let step = 1; step <= 4; step += 1) {
      const along = step * 6 + jitter(4);
      const across = step * 6 * side + jitter(5);
      points.push({
        x: start.x + forward.x * along + sideways.x * across,
        y: start.y + forward.y * along + sideways.y * across,
      });
    }
    branches.push({ index, points });
  }
  return { trunk, branches };
}

function stroke(
  context: CanvasRenderingContext2D,
  points: Point[],
  color: string,
  alpha: number,
  widths: readonly [number, number, number],
) {
  if (points.length < 2) return;
  context.beginPath();
  context.moveTo(points[0].x, points[0].y);
  for (const point of points.slice(1)) context.lineTo(point.x, point.y);

  context.strokeStyle = color;
  context.shadowColor = color;
  context.shadowBlur = 9;
  context.lineWidth = widths[0];
  context.globalAlpha = alpha * 0.35;
  context.stroke();

  context.lineWidth = widths[1];
  context.globalAlpha = alpha * 0.85;
  context.stroke();

  context.shadowBlur = 0;
  context.strokeStyle = "white";
  context.lineWidth = widths[2];
  context.globalAlpha = alpha;
  context.stroke();
}

export function playEvolutionLightning(
  canvas: HTMLCanvasElement,
  color: string,
  origin: Point,
): Promise<void> | undefined {
  const context = canvas.getContext("2d");
  const { clientWidth: width, clientHeight: height } = canvas;
  if (!context || !width || !height) return;

  const scale = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.lineCap = "round";
  context.lineJoin = "round";

  // Hier stehen die Ziele. Alle Blitze starten in der Bildmitte und laufen dorthin.
  const targets = [
    { x: width * 0.18, y: 0 },
    { x: width * 0.82, y: 0 },
    { x: 0, y: height * 0.48 },
    { x: width, y: height * 0.34 },
    { x: width * 0.24, y: height },
    { x: width * 0.81, y: height },
  ];
  const bolts = targets.map((target) => makeBolt(origin, target));

  return new Promise((resolve) => {
    const started = performance.now();
    let frame = 0;
    let finished = false;
    const timeout = window.setTimeout(finish, lightningDurationMs);
    function finish() {
      if (finished) return;
      finished = true;
      window.clearTimeout(timeout);
      window.cancelAnimationFrame(frame);
      context!.clearRect(0, 0, width, height);
      resolve();
    }

    function draw(now: number) {
      if (finished) return;
      if (!canvas.isConnected || now - started >= lightningDurationMs) {
        finish();
        return;
      }

      const progress = Math.max(0, now - started) / lightningDurationMs;
      // Der Faktor bestimmt, wie schnell die Spitze vom Blitz nach außen läuft.
      const tip = Math.min(boltSegments, Math.floor(progress * boltSegments * 1.7));
      const tail = Math.max(0, tip - Math.ceil(boltSegments * 0.55));
      const alpha = Math.min(progress * 7, (1 - progress) * 3, 1);

      context!.clearRect(0, 0, width, height);
      for (const bolt of bolts) {
        stroke(context!, bolt.trunk.slice(tail, tip + 1), color, alpha, trunkWidths);
        for (const branch of bolt.branches) {
          if (branch.index < tail || branch.index > tip) continue;
          stroke(
            context!,
            branch.points.slice(0, tip - branch.index + 2),
            color,
            alpha * 0.7,
            branchWidths,
          );
        }
      }
      frame = window.requestAnimationFrame(draw);
    }
    frame = window.requestAnimationFrame(draw);
  });
}
