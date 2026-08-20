export const BRAND_FONT_FAMILY = '"Plus Jakarta Sans", "DM Sans", system-ui, sans-serif';

export const BRAND_NAME = "Hello жи есть";

export const BRAND_COLORS = {
  hello: "hsl(350, 85%, 42%)",
  jiEst: "hsl(219, 98%, 21%)",
} as const;

export function brandPageTitle(pageTitle?: string) {
  return pageTitle ? `${pageTitle} — ${BRAND_NAME}` : BRAND_NAME;
}

export async function loadBrandFont(sizePx = 44, weight = 500): Promise<void> {
  if (!globalThis.document?.fonts) return;
  try {
    await globalThis.document.fonts.load(`${weight} ${sizePx}px ${BRAND_FONT_FAMILY}`);
  } catch {
    // Georgia fallback is fine for canvas export
  }
}

export function drawBrandNameOnCanvas(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  fontSize: number,
  layout: "inline" | "stacked" = "stacked",
) {
  const hello = "Hello";
  const jiEst = layout === "stacked" ? "жи есть" : " жи есть";
  ctx.font = `500 ${fontSize}px ${BRAND_FONT_FAMILY}`;
  ctx.textBaseline = "alphabetic";

  if (layout === "stacked") {
    ctx.textAlign = "center";
    ctx.fillStyle = BRAND_COLORS.hello;
    ctx.fillText(hello, centerX, y);
    ctx.fillStyle = BRAND_COLORS.jiEst;
    ctx.fillText(jiEst, centerX, y + fontSize * 1.05);
    return;
  }

  const helloWidth = ctx.measureText(hello).width;
  const totalWidth = ctx.measureText(`${hello}${jiEst}`).width;
  const startX = centerX - totalWidth / 2;

  ctx.textAlign = "left";
  ctx.fillStyle = BRAND_COLORS.hello;
  ctx.fillText(hello, startX, y);
  ctx.fillStyle = BRAND_COLORS.jiEst;
  ctx.fillText(jiEst, startX + helloWidth, y);
}

export function drawBrandMarkOnCanvas(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  y: number,
  fontSize: number,
) {
  const dash = "—";
  const gap = fontSize * 0.45;
  ctx.font = `500 ${fontSize}px ${BRAND_FONT_FAMILY}`;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";

  const hello = "Hello";
  const jiEst = "жи есть";
  const helloWidth = ctx.measureText(hello).width;
  const jiEstWidth = ctx.measureText(jiEst).width;
  const brandWidth = Math.max(helloWidth, jiEstWidth + fontSize * 0.55);
  const dashWidth = ctx.measureText(dash).width;
  const totalWidth = dashWidth + gap + brandWidth + gap + dashWidth;
  const dashY = y + fontSize * 0.72;

  let x = centerX - totalWidth / 2;

  ctx.fillStyle = "rgba(15, 23, 42, 0.25)";
  ctx.fillText(dash, x, dashY);
  x += dashWidth + gap;

  drawBrandNameOnCanvas(ctx, x + brandWidth / 2, y, fontSize, "stacked");

  x += brandWidth + gap;
  ctx.fillText(dash, x, dashY);
}
