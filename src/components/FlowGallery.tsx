import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface FlowGalleryItem {
  src: string;
  title?: string;
  subtitle?: string;
  href?: string;
  positionY?: number;
  zoomedCrop?: boolean;
  onClick?: () => void;
}

export interface FlowGalleryProps {
  items: readonly FlowGalleryItem[];
  children?: ReactNode;
  tileWidth?: number;
  gap?: number;
  borderRadius?: number;
  curvature?: number;
  speed?: number;
  opacity?: number;
  fade?: number;
  smudge?: number;
  brushSize?: number;
  hoverDelay?: number;
  lift?: number;
  grayscale?: boolean;
  dark?: boolean;
  className?: string;
  onItemSelect?: (item: FlowGalleryItem, index: number) => void;
}

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

interface TileRect {
  x: number;
  y: number;
  w: number;
  h: number;
  item: FlowGalleryItem;
  itemIndex: number;
  key: string;
}

const MAX_TRAILS = 24;

const VERT_SHADER = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SHADER = `
precision mediump float;
varying vec2 vUv;

uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uCurvature;
uniform float uFade;
uniform float uBrushRadius;
uniform float uSmudgeStrength;
uniform float uDimFactor;
uniform vec3 uBg;
uniform float uGrayscale;
uniform vec4 uTrailPos[${MAX_TRAILS}];
uniform vec3 uTrailVel[${MAX_TRAILS}];

void main() {
  vec2 centered = vUv - 0.5;
  float aspect = uRes.x / max(uRes.y, 1.0);

  // Subtle curved wall projection (edges bend toward viewer)
  float r2 = centered.x * centered.x * 1.15 + centered.y * centered.y * 0.45;
  float warp = 1.0 - uCurvature * 0.14 * r2;
  vec2 uv = centered * warp + 0.5;

  // Liquid directional smudge from pointer trail velocity
  vec2 disp = vec2(0.0);
  float smudgeGlow = 0.0;
  if (uSmudgeStrength > 0.001) {
    for (int i = 0; i < ${MAX_TRAILS}; i++) {
      vec4 tp = uTrailPos[i];
      vec3 tv = uTrailVel[i];
      float life = tp.z;
      if (life > 0.001) {
        vec2 d = (vUv - tp.xy);
        d.x *= aspect;
        float dist = length(d);
        float influence = exp(-(dist * dist) / max(uBrushRadius * uBrushRadius, 0.0001));
        disp -= tv.xy * influence * life * uSmudgeStrength * 0.085;
        smudgeGlow = max(smudgeGlow, influence * life);
      }
    }
  }

  vec2 sampleUv = uv + disp;

  // Small chromatic velocity smear for tactile liquid smudge feel
  float speedMag = length(disp);
  vec2 rgbShift = disp * 0.28;
  vec4 cR = texture2D(uTex, sampleUv + rgbShift);
  vec4 cG = texture2D(uTex, sampleUv);
  vec4 cB = texture2D(uTex, sampleUv - rgbShift);
  vec3 color = vec3(cR.r, cG.g, cB.b);
  float alpha = cG.a;

  // Soft directional blur blend while actively smudging
  if (speedMag > 0.0015) {
    vec3 b1 = texture2D(uTex, sampleUv + disp * 0.55).rgb;
    vec3 b2 = texture2D(uTex, sampleUv - disp * 0.35).rgb;
    color = mix(color, (color + b1 + b2) / 3.0, clamp(speedMag * 28.0, 0.0, 0.55));
  }

  if (uGrayscale > 0.5) {
    float lum = dot(color, vec3(0.299, 0.587, 0.114));
    color = vec3(lum);
  }

  // Blend against background
  color = mix(uBg, color, alpha);

  // Dim subtly when a focused card lifts off the wall
  color = mix(color, uBg, uDimFactor);

  // Edge fade along viewport perimeter
  float outOfBounds = step(sampleUv.x, 0.0) + step(1.0, sampleUv.x) + step(sampleUv.y, 0.0) + step(1.0, sampleUv.y);
  if (outOfBounds > 0.0) {
    color = uBg;
  } else if (uFade > 0.001) {
    float edgeX = smoothstep(0.0, uFade, vUv.x) * smoothstep(0.0, uFade, 1.0 - vUv.x);
    float edgeY = smoothstep(0.0, uFade, vUv.y) * smoothstep(0.0, uFade, 1.0 - vUv.y);
    float mask = edgeX * edgeY;
    color = mix(uBg, color, mask);
  }

  // Subtle sheen where brush passes
  color += vec3(0.015) * smudgeGlow * clamp(uSmudgeStrength, 0.0, 1.0);

  gl_FragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  if (radius === 0) {
    ctx.rect(x, y, w, h);
  } else {
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
  }
  ctx.closePath();
}

export function FlowGallery({
  items,
  children,
  tileWidth = 220,
  gap = 14,
  borderRadius = 0,
  curvature = 0.85,
  speed = 14,
  opacity = 1,
  fade = 0.14,
  smudge = 1.0,
  brushSize = 96,
  hoverDelay = 360,
  lift = 48,
  grayscale = false,
  dark = false,
  className = '',
  onItemSelect,
}: FlowGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const trailsRef = useRef<TrailPoint[]>([]);
  const pointerRef = useRef<{
    x: number;
    y: number;
    lastX: number;
    lastY: number;
    inside: boolean;
  }>({ x: 0, y: 0, lastX: 0, lastY: 0, inside: false });

  const scrollRef = useRef(0);
  const currentSpeedRef = useRef(speed);
  const hoverTimerRef = useRef<number | null>(null);
  const lastHoveredKeyRef = useRef<string | null>(null);
  const dimFactorRef = useRef(0);

  const [focusedTile, setFocusedTile] = useState<{
    key: string;
    x: number;
    y: number;
    w: number;
    h: number;
    item: FlowGalleryItem;
    itemIndex: number;
  } | null>(null);

  const focusedTileRef = useRef(focusedTile);
  focusedTileRef.current = focusedTile;

  const [size, setSize] = useState({ width: 1200, height: 560 });
  const sizeRef = useRef(size);
  sizeRef.current = size;

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Preload images (same-origin local assets)
  useEffect(() => {
    items.forEach((item) => {
      if (imagesRef.current.has(item.src)) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = item.src;
      imagesRef.current.set(item.src, img);
    });
  }, [items]);

  // Measure container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Compute tile grid for a given scroll offset
  const computeTiles = useCallback(
    (w: number, h: number, scrollY: number): TileRect[] => {
      if (!items.length) return [];
      const effectiveTileW = Math.max(
        130,
        Math.min(tileWidth, (w - gap * 2) / (w < 640 ? 2 : 3))
      );
      const tileH = effectiveTileW * (5 / 8);
      const stepX = effectiveTileW + gap;
      const stepY = tileH + gap;

      const cols = Math.max(3, Math.ceil(w / stepX) + 2);
      const totalGridW = cols * stepX - gap;
      const startX = (w - totalGridW) / 2;

      const rects: TileRect[] = [];
      for (let col = 0; col < cols; col++) {
        // Subtle staggered vertical drift per column for editorial rhythm
        const colDrift = (col % 2 === 0 ? 1 : 0.78) * scrollY + (col % 3) * (tileH * 0.42);
        const firstRow = Math.floor((-stepY - colDrift) / stepY);
        const lastRow = Math.ceil((h + stepY - colDrift) / stepY);

        for (let worldRow = firstRow; worldRow <= lastRow; worldRow++) {
          const x = startX + col * stepX;
          const y = worldRow * stepY + colDrift;
          if (y > h + stepY || y + tileH < -stepY) continue;

          // Stable item index tied to immutable worldRow so tiles never swap mid-drift
          const rawIdx = worldRow * 5 + col * 3;
          const itemIndex = ((rawIdx % items.length) + items.length) % items.length;
          const item = items[itemIndex];
          rects.push({
            x,
            y,
            w: effectiveTileW,
            h: tileH,
            item,
            itemIndex,
            key: `${col}-${worldRow}`,
          });
        }
      }
      return rects;
    },
    [items, tileWidth, gap]
  );

  // Convert pointer coordinates through inverse wall curvature for accurate hit-testing
  const mapPointerToWall = useCallback(
    (px: number, py: number, w: number, h: number) => {
      const cx = px / Math.max(w, 1) - 0.5;
      const cy = py / Math.max(h, 1) - 0.5;
      const r2 = cx * cx * 1.15 + cy * cy * 0.45;
      const warp = 1.0 - curvature * 0.14 * r2;
      return {
        x: (cx * warp + 0.5) * w,
        y: (cy * warp + 0.5) * h,
      };
    },
    [curvature]
  );

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      const prev = pointerRef.current;
      const vx = prev.inside ? (px - prev.lastX) / Math.max(rect.width, 1) : 0;
      const vy = prev.inside ? (py - prev.lastY) / Math.max(rect.height, 1) : 0;
      const moveSpeed = Math.hypot(vx, vy);

      pointerRef.current = {
        x: px,
        y: py,
        lastX: px,
        lastY: py,
        inside: true,
      };

      // Inject smudge impulse when pointer is moving
      if (!reducedMotion && smudge > 0 && moveSpeed > 0.0012) {
        trailsRef.current.unshift({
          x: px / Math.max(rect.width, 1),
          y: py / Math.max(rect.height, 1),
          vx: Math.max(-0.08, Math.min(0.08, vx * 14)),
          vy: Math.max(-0.08, Math.min(0.08, vy * 14)),
          life: Math.min(1, moveSpeed * 90),
        });
        if (trailsRef.current.length > MAX_TRAILS) {
          trailsRef.current.length = MAX_TRAILS;
        }
      }

      // Hit test tile underneath pointer
      const mapped = mapPointerToWall(px, py, rect.width, rect.height);
      const tiles = computeTiles(rect.width, rect.height, scrollRef.current);
      const hit = tiles.find(
        (t) =>
          mapped.x >= t.x &&
          mapped.x <= t.x + t.w &&
          mapped.y >= t.y &&
          mapped.y <= t.y + t.h
      );

      // Keep focused card alive while moving inside it
      const curFocused = focusedTileRef.current;
      if (
        curFocused &&
        px >= curFocused.x - 16 &&
        px <= curFocused.x + curFocused.w + 16 &&
        py >= curFocused.y - 16 &&
        py <= curFocused.y + curFocused.h + 16
      ) {
        return;
      }

      if (hit) {
        if (moveSpeed > 0.012 || lastHoveredKeyRef.current !== hit.key) {
          setFocusedTile(null);
          clearHoverTimer();
          lastHoveredKeyRef.current = hit.key;
          hoverTimerRef.current = window.setTimeout(() => {
            const latestTiles = computeTiles(
              sizeRef.current.width,
              sizeRef.current.height,
              scrollRef.current
            );
            const target = latestTiles.find((t) => t.key === hit.key);
            if (target && pointerRef.current.inside) {
              setFocusedTile({
                key: target.key,
                x: target.x,
                y: target.y,
                w: target.w,
                h: target.h,
                item: target.item,
                itemIndex: target.itemIndex,
              });
            }
          }, hoverDelay);
        }
      } else {
        lastHoveredKeyRef.current = null;
        clearHoverTimer();
        setFocusedTile(null);
      }
    },
    [clearHoverTimer, computeTiles, hoverDelay, mapPointerToWall, reducedMotion, smudge]
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.inside = false;
    lastHoveredKeyRef.current = null;
    clearHoverTimer();
    setFocusedTile(null);
  }, [clearHoverTimer]);

  const handleCanvasClick = useCallback(() => {
    if (focusedTileRef.current) {
      const { item, itemIndex } = focusedTileRef.current;
      if (onItemSelect) onItemSelect(item, itemIndex);
      else if (item.onClick) item.onClick();
      return;
    }
    const el = containerRef.current;
    if (!el || !pointerRef.current.inside) return;
    const rect = el.getBoundingClientRect();
    const mapped = mapPointerToWall(
      pointerRef.current.x,
      pointerRef.current.y,
      rect.width,
      rect.height
    );
    const tiles = computeTiles(rect.width, rect.height, scrollRef.current);
    const hit = tiles.find(
      (t) =>
        mapped.x >= t.x &&
        mapped.x <= t.x + t.w &&
        mapped.y >= t.y &&
        mapped.y <= t.y + t.h
    );
    if (hit) {
      if (onItemSelect) onItemSelect(hit.item, hit.itemIndex);
      else if (hit.item.onClick) hit.item.onClick();
    }
  }, [computeTiles, mapPointerToWall, onItemSelect]);

  // Main animation loop (offscreen 2D wall + WebGL smudge shader)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = size.width;
    const h = size.height;

    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));

    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement('canvas');
    }
    const offscreen = offscreenRef.current;
    offscreen.width = canvas.width;
    offscreen.height = canvas.height;
    const ctx2d = offscreen.getContext('2d');
    if (!ctx2d) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      premultipliedAlpha: false,
    });

    let program: WebGLProgram | null = null;
    let tex: WebGLTexture | null = null;
    let uLoc: Record<string, WebGLUniformLocation | null> = {};

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
              gl.STATIC_DRAW
            );
            const aPos = gl.getAttribLocation(program, 'aPos');
            gl.enableVertexAttribArray(aPos);
            gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

            tex = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

            uLoc = {
              uTex: gl.getUniformLocation(program, 'uTex'),
              uRes: gl.getUniformLocation(program, 'uRes'),
              uCurvature: gl.getUniformLocation(program, 'uCurvature'),
              uFade: gl.getUniformLocation(program, 'uFade'),
              uBrushRadius: gl.getUniformLocation(program, 'uBrushRadius'),
              uSmudgeStrength: gl.getUniformLocation(program, 'uSmudgeStrength'),
              uDimFactor: gl.getUniformLocation(program, 'uDimFactor'),
              uBg: gl.getUniformLocation(program, 'uBg'),
              uGrayscale: gl.getUniformLocation(program, 'uGrayscale'),
              uTrailPos: gl.getUniformLocation(program, 'uTrailPos[0]'),
              uTrailVel: gl.getUniformLocation(program, 'uTrailVel[0]'),
            };
          } else {
            gl.deleteProgram(program);
            program = null;
          }
        }
      }
    }

    const bgHex = dark ? [0.075, 0.075, 0.086] : [0.984, 0.973, 0.988]; // #131316 or #FBF8FC
    const placeholderFill = dark ? '#1F1F22' : '#EAE7EB';
    const tileBorder = dark ? 'rgba(255,255,255,0.08)' : 'rgba(27,27,30,0.12)';

    const trailPosArray = new Float32Array(MAX_TRAILS * 4);
    const trailVelArray = new Float32Array(MAX_TRAILS * 3);

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isPaused = Boolean(focusedTileRef.current);
      const targetSpeed = reducedMotion || isPaused ? 0 : speed;
      currentSpeedRef.current +=
        (targetSpeed - currentSpeedRef.current) * Math.min(1, dt * 6);
      scrollRef.current += currentSpeedRef.current * dt;

      const targetDim = isPaused ? 0.38 : 0;
      dimFactorRef.current += (targetDim - dimFactorRef.current) * Math.min(1, dt * 7);

      // Decay pointer smudge trails smoothly back into focus
      const decay = Math.pow(0.18, dt);
      for (let i = trailsRef.current.length - 1; i >= 0; i--) {
        const tp = trailsRef.current[i];
        tp.life *= decay;
        tp.vx *= 0.96;
        tp.vy *= 0.96;
        if (tp.life < 0.015) {
          trailsRef.current.splice(i, 1);
        }
      }

      // Draw crisp drifting wall onto offscreen 2D canvas
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = dark ? '#131316' : '#FBF8FC';
      ctx2d.fillRect(0, 0, w, h);

      const tiles = computeTiles(w, h, scrollRef.current);
      ctx2d.globalAlpha = opacity;

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        const img = imagesRef.current.get(t.item.src);

        ctx2d.save();
        drawRoundedRectPath(ctx2d, t.x, t.y, t.w, t.h, borderRadius);
        ctx2d.clip();

        ctx2d.fillStyle = placeholderFill;
        ctx2d.fillRect(t.x, t.y, t.w, t.h);

        if (img && img.complete && img.naturalWidth > 0) {
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const tileRatio = t.w / t.h;
          const zoom = t.item.zoomedCrop ? 1.18 : 1;
          let drawW = t.w * zoom;
          let drawH = t.h * zoom;

          if (imgRatio > tileRatio) {
            drawH = t.h * zoom;
            drawW = drawH * imgRatio;
          } else {
            drawW = t.w * zoom;
            drawH = drawW / imgRatio;
          }

          const posY = t.item.positionY ?? 0.5;
          const dx = t.x + (t.w - drawW) / 2;
          const dy = t.y + (t.h - drawH) * posY;
          ctx2d.drawImage(img, dx, dy, drawW, drawH);
        }

        ctx2d.restore();

        // Crisp hairline border around each tile
        ctx2d.save();
        drawRoundedRectPath(ctx2d, t.x, t.y, t.w, t.h, borderRadius);
        ctx2d.strokeStyle = tileBorder;
        ctx2d.lineWidth = 1;
        ctx2d.stroke();
        ctx2d.restore();
      }
      ctx2d.globalAlpha = 1;

      if (gl && program && tex) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(program);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          offscreen
        );

        trailPosArray.fill(0);
        trailVelArray.fill(0);
        const count = Math.min(MAX_TRAILS, trailsRef.current.length);
        for (let i = 0; i < count; i++) {
          const tp = trailsRef.current[i];
          trailPosArray[i * 4] = tp.x;
          trailPosArray[i * 4 + 1] = tp.y;
          trailPosArray[i * 4 + 2] = tp.life;
          trailPosArray[i * 4 + 3] = 0;
          trailVelArray[i * 3] = tp.vx;
          trailVelArray[i * 3 + 1] = tp.vy;
          trailVelArray[i * 3 + 2] = 0;
        }

        gl.uniform1i(uLoc.uTex, 0);
        gl.uniform2f(uLoc.uRes, w, h);
        gl.uniform1f(uLoc.uCurvature, curvature);
        gl.uniform1f(uLoc.uFade, fade);
        gl.uniform1f(uLoc.uBrushRadius, brushSize / Math.max(Math.min(w, h), 1));
        gl.uniform1f(uLoc.uSmudgeStrength, smudge);
        gl.uniform1f(uLoc.uDimFactor, dimFactorRef.current);
        gl.uniform3f(uLoc.uBg, bgHex[0], bgHex[1], bgHex[2]);
        gl.uniform1f(uLoc.uGrayscale, grayscale ? 1 : 0);
        gl.uniform4fv(uLoc.uTrailPos, trailPosArray);
        gl.uniform3fv(uLoc.uTrailVel, trailVelArray);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        const fallback = canvas.getContext('2d');
        if (fallback) {
          fallback.clearRect(0, 0, canvas.width, canvas.height);
          fallback.drawImage(offscreen, 0, 0);
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearHoverTimer();
    };
  }, [
    size,
    computeTiles,
    borderRadius,
    curvature,
    fade,
    brushSize,
    smudge,
    speed,
    opacity,
    grayscale,
    dark,
    reducedMotion,
    clearHoverTimer,
  ]);

  const liftScale = focusedTile ? 1 + lift / Math.max(focusedTile.w * 2.2, 180) : 1;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleCanvasClick}
      className={`relative w-full h-full overflow-hidden select-none cursor-pointer ${
        dark ? 'bg-[#131316]' : 'bg-light-surface'
      } ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        aria-label="Interactive drifting showcase gallery"
      />

      {/* Optional centered foreground slot */}
      {children && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10 p-6">
          <div className="pointer-events-auto">{children}</div>
        </div>
      )}

      {/* Lifted crisp focused card when user pauses over a tile */}
      {focusedTile && (
        <div
          className="pointer-events-auto absolute z-20 transition-all duration-200 ease-out"
          style={{
            left: Math.max(
              16,
              Math.min(size.width - focusedTile.w - 16, focusedTile.x)
            ),
            top: Math.max(
              16,
              Math.min(size.height - focusedTile.h - 48, focusedTile.y)
            ),
            width: focusedTile.w,
            transform: `scale(${liftScale}) translateY(-8px)`,
            transformOrigin: 'center center',
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (onItemSelect) onItemSelect(focusedTile.item, focusedTile.itemIndex);
              else if (focusedTile.item.onClick) focusedTile.item.onClick();
            }}
            className={`group w-full text-left overflow-hidden border transition-colors cursor-pointer ${
              dark
                ? 'bg-[#1B1B1E] border-white/40 text-white shadow-2xl'
                : 'bg-white border-light-primary text-light-on-surface shadow-2xl'
            }`}
            style={{ borderRadius }}
          >
            <div
              className="w-full overflow-hidden bg-light-surface-container"
              style={{ height: focusedTile.h }}
            >
              <img
                src={focusedTile.item.src}
                alt={focusedTile.item.title || 'Project study'}
                className={`w-full h-full object-cover ${
                  focusedTile.item.zoomedCrop ? 'scale-[1.18]' : ''
                }`}
                style={{
                  objectPosition: `center ${Math.round(
                    (focusedTile.item.positionY ?? 0.5) * 100
                  )}%`,
                }}
              />
            </div>

            {focusedTile.item.title && (
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-t border-light-outline-variant">
                <div className="min-w-0">
                  <div className="font-headline text-sm font-medium leading-tight truncate">
                    {focusedTile.item.title}
                  </div>
                  {focusedTile.item.subtitle && (
                    <div
                      className={`font-label text-[11px] truncate ${
                        dark ? 'text-white/70' : 'text-light-secondary'
                      }`}
                    >
                      {focusedTile.item.subtitle}
                    </div>
                  )}
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </div>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default FlowGallery;
