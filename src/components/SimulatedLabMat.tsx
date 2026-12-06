import React from "react";
import { Experiment, ExperimentStep, Language } from "../types.ts";

interface SimulatedLabMatProps {
  experimentId: Experiment["id"];
  stepIndex: number;
}

export const SimulatedLabMat: React.FC<SimulatedLabMatProps> = ({
  experimentId,
  stepIndex,
}) => {
  // 29.7 cm x 21.0 cm A4 sheet at 30px/cm => 891 x 630 centered inside 920 x 660
  const holesCols = Array.from({ length: 17 }, (_, i) => i);

  return (
    <svg
      viewBox="0 0 920 660"
      className="w-full h-full object-cover select-none bg-amber-50"
      role="img"
      aria-label="Simulated 4-Zone Printed STEM Lab Mat (29.7 cm by 21.0 cm) with centered 8.4 cm by 5.7 cm breadboard"
    >
      {/* Desk Wood Background */}
      <rect x="0" y="0" width="920" height="660" fill="#E6D2B5" />
      <line x1="0" y1="90" x2="920" y2="90" stroke="#DCC3A1" strokeWidth="2" />
      <line x1="0" y1="240" x2="920" y2="240" stroke="#DCC3A1" strokeWidth="2" />
      <line x1="0" y1="420" x2="920" y2="420" stroke="#DCC3A1" strokeWidth="2" />
      <line x1="0" y1="560" x2="920" y2="560" stroke="#DCC3A1" strokeWidth="2" />

      {/* A4 Mat Paper Sheet: 29.7 cm (891) x 21.0 cm (630) */}
      <rect
        x="14.5"
        y="15"
        width="891"
        height="630"
        rx="10"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="2"
      />

      {/* Subtle Blueprint Grid */}
      <defs>
        <pattern
          id="matGrid"
          width="30"
          height="30"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 30 0 L 0 0 0 30"
            fill="none"
            stroke="#F1F5F9"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect x="28" y="54" width="864" height="574" fill="url(#matGrid)" />

      {/* Mat Header Strip */}
      <text
        x="34"
        y="40"
        fill="#1E293B"
        fontSize="13"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        E-CYCLE STEM LAB · 4-ZONE LAB MAT (29.7 cm × 21.0 cm)
      </text>
      <text
        x="886"
        y="40"
        textAnchor="end"
        fill="#64748B"
        fontSize="11"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        SCALE 1:1 CLASS 8
      </text>

      {/* ZONE 1. POWER (Left Column) */}
      <rect
        x="34"
        y="62"
        width="180"
        height="560"
        rx="10"
        fill="#FEF2F2"
        fillOpacity="0.65"
        stroke="#FCA5A5"
        strokeWidth="1.75"
        strokeDasharray="6 4"
      />
      <text
        x="48"
        y="86"
        fill="#B91C1C"
        fontSize="13"
        fontWeight="800"
      >
        1. POWER
      </text>
      <text
        x="48"
        y="104"
        fill="#DC2626"
        fontSize="10.5"
        fontWeight="600"
      >
        9V Battery (+ / -)
      </text>

      {/* ZONE 2. INPUT / SENSOR (Top-Center) */}
      <rect
        x="232"
        y="62"
        width="456"
        height="152"
        rx="10"
        fill="#EFF6FF"
        fillOpacity="0.7"
        stroke="#93C5FD"
        strokeWidth="1.75"
        strokeDasharray="6 4"
      />
      <text
        x="248"
        y="86"
        fill="#1D4ED8"
        fontSize="13"
        fontWeight="800"
      >
        2. INPUT / SENSOR
      </text>
      <text
        x="672"
        y="86"
        textAnchor="end"
        fill="#2563EB"
        fontSize="10.5"
        fontWeight="600"
      >
        Resistors · LDR · Switch
      </text>

      {/* ZONE 3. BREADBOARD (Exact Center: 8.4 cm x 5.7 cm = 252 x 171) */}
      <rect
        x="232"
        y="228"
        width="456"
        height="394"
        rx="10"
        fill="#F8FAFC"
        fillOpacity="0.85"
        stroke="#CBD5E1"
        strokeWidth="1.75"
        strokeDasharray="6 4"
      />
      <text
        x="248"
        y="252"
        fill="#334155"
        fontSize="13"
        fontWeight="800"
      >
        3. BREADBOARD (8.4 cm × 5.7 cm)
      </text>

      {/* Centered Breadboard Footprint: center (460, 348), width 252, height 171 */}
      <g transform="translate(334, 262)">
        {/* Outer Breadboard Shadow & Body */}
        <rect
          x="3"
          y="4"
          width="252"
          height="171"
          rx="8"
          fill="#0F172A"
          fillOpacity="0.1"
        />
        <rect
          x="0"
          y="0"
          width="252"
          height="171"
          rx="8"
          fill="#FFFFFF"
          stroke="#94A3B8"
          strokeWidth="2"
        />

        {/* Red Top-Left Corner Alignment Dot */}
        <circle
          cx="14"
          cy="14"
          r="6.5"
          fill="#FF1744"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />

        {/* Top Power Rails (+ Red / - Blue) */}
        <line x1="28" y1="12" x2="238" y2="12" stroke="#EF4444" strokeWidth="1.8" />
        <line x1="28" y1="28" x2="238" y2="28" stroke="#2563EB" strokeWidth="1.8" />
        <text x="19" y="15" fill="#EF4444" fontSize="9" fontWeight="800">+</text>
        <text x="19" y="31" fill="#2563EB" fontSize="9" fontWeight="800">-</text>

        {/* Bottom Power Rails (+ Red / - Blue) */}
        <line x1="28" y1="143" x2="238" y2="143" stroke="#EF4444" strokeWidth="1.8" />
        <line x1="28" y1="159" x2="238" y2="159" stroke="#2563EB" strokeWidth="1.8" />
        <text x="19" y="146" fill="#EF4444" fontSize="9" fontWeight="800">+</text>
        <text x="19" y="162" fill="#2563EB" fontSize="9" fontWeight="800">-</text>

        {/* Center IC Trench */}
        <rect x="16" y="79" width="224" height="13" rx="2" fill="#E2E8F0" />

        {/* Breadboard Tie-Point Pin Grid */}
        {holesCols.map((col) => {
          const cx = 30 + col * 12.5;
          return (
            <g key={col}>
              {/* Top & Bottom Rail Holes */}
              <rect x={cx - 1.5} y="16" width="3" height="3" rx="0.5" fill="#475569" />
              <rect x={cx - 1.5} y="22" width="3" height="3" rx="0.5" fill="#475569" />
              <rect x={cx - 1.5} y="146" width="3" height="3" rx="0.5" fill="#475569" />
              <rect x={cx - 1.5} y="152" width="3" height="3" rx="0.5" fill="#475569" />

              {/* Upper 5 rows (a-e) */}
              {[38, 46, 54, 62, 70].map((cy) => (
                <rect
                  key={`u-${cy}`}
                  x={cx - 1.5}
                  y={cy}
                  width="3"
                  height="3"
                  rx="0.5"
                  fill="#334155"
                />
              ))}

              {/* Lower 5 rows (f-j) */}
              {[98, 106, 114, 122, 130].map((cy) => (
                <rect
                  key={`l-${cy}`}
                  x={cx - 1.5}
                  y={cy}
                  width="3"
                  height="3"
                  rx="0.5"
                  fill="#334155"
                />
              ))}
            </g>
          );
        })}
      </g>

      {/* Dimension Guide Under Center Breadboard */}
      <g transform="translate(334, 448)">
        <line x1="0" y1="6" x2="252" y2="6" stroke="#64748B" strokeWidth="1.5" />
        <line x1="0" y1="1" x2="0" y2="11" stroke="#64748B" strokeWidth="1.5" />
        <line x1="252" y1="1" x2="252" y2="11" stroke="#64748B" strokeWidth="1.5" />
        <text
          x="126"
          y="24"
          textAnchor="middle"
          fill="#475569"
          fontSize="11"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          8.4 cm × 5.7 cm · Align Red Corner Dot ↗
        </text>
      </g>

      {/* ZONE 4. OUTPUT (Right Column) */}
      <rect
        x="706"
        y="62"
        width="180"
        height="560"
        rx="10"
        fill="#ECFDF5"
        fillOpacity="0.7"
        stroke="#6EE7B7"
        strokeWidth="1.75"
        strokeDasharray="6 4"
      />
      <text
        x="720"
        y="86"
        fill="#047857"
        fontSize="13"
        fontWeight="800"
      >
        4. OUTPUT
      </text>
      <text
        x="720"
        y="104"
        fill="#059669"
        fontSize="10.5"
        fontWeight="600"
      >
        LED · Cooling Fan
      </text>

      {/* 9V Battery inside Zone 1 (POWER - Left) */}
      <g transform="translate(76, 230)">
        <rect
          x="0"
          y="22"
          width="96"
          height="152"
          rx="10"
          fill="#1E293B"
          stroke="#0F172A"
          strokeWidth="2"
        />
        <rect x="0" y="22" width="96" height="46" rx="8" fill="#D97706" />
        <text
          x="48"
          y="52"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          9V
        </text>
        <text
          x="48"
          y="114"
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="11"
          fontWeight="700"
        >
          BATTERY
        </text>
        <rect x="16" y="4" width="64" height="20" rx="5" fill="#0F172A" />

        {/* Red (+) wire going toward Breadboard top rail */}
        <path
          d="M 68 12 C 110 8, 165 48, 286 50"
          fill="none"
          stroke="#EF4444"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Black (-) wire going toward Breadboard blue rail */}
        <path
          d="M 28 12 C 10 26, 20 185, 286 194"
          fill="none"
          stroke="#1E293B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Experiment-Specific Components across Zone 2, Zone 3 (Breadboard), Zone 4 */}
      {experimentId === "magic-dimmer" && (
        <g>
          {/* Resistor in Zone 2 (Input/Sensor) */}
          <g transform="translate(395, 118)">
            <line x1="0" y1="18" x2="130" y2="18" stroke="#64748B" strokeWidth="4" />
            <rect
              x="32"
              y="6"
              width="66"
              height="24"
              rx="10"
              fill="#FDE68A"
              stroke="#B45309"
              strokeWidth="2"
            />
            <rect x="42" y="6" width="7" height="24" fill={stepIndex === 2 ? "#78350F" : "#DC2626"} />
            <rect x="56" y="6" width="7" height="24" fill={stepIndex === 2 ? "#0F172A" : "#DC2626"} />
            <rect x="70" y="6" width="7" height="24" fill={stepIndex === 2 ? "#F97316" : "#78350F"} />
            <rect x="83" y="6" width="5" height="24" fill="#D97706" />
            <text
              x="65"
              y="50"
              textAnchor="middle"
              fill="#1E3A8A"
              fontSize="12"
              fontWeight="800"
              fontFamily="JetBrains Mono, monospace"
            >
              {stepIndex === 2 ? "1kΩ / 10kΩ" : "220Ω"}
            </text>
          </g>

          {/* Jumper wire from breadboard to Zone 4 Output */}
          {stepIndex >= 1 && (
            <>
              <path
                d="M 520 318 C 600 318, 650 300, 745 300"
                fill="none"
                stroke="#F97316"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 520 422 C 610 422, 660 358, 765 358"
                fill="none"
                stroke="#1E293B"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </>
          )}

          {/* 5mm Red LED in Zone 4 (OUTPUT - Right) */}
          <g transform="translate(740, 235)">
            {stepIndex >= 1 && (
              <circle
                cx="50"
                cy="36"
                r={stepIndex === 2 ? 26 : 42}
                fill="#EF4444"
                fillOpacity={stepIndex === 2 ? 0.22 : 0.36}
              />
            )}
            <path
              d="M 32 54 L 32 28 A 18 18 0 0 1 68 28 L 68 54 Z"
              fill={stepIndex >= 1 ? "#EF4444" : "#FCA5A5"}
              stroke="#991B1B"
              strokeWidth="2"
            />
            <rect x="28" y="54" width="44" height="8" rx="3" fill="#DC2626" />
            <line x1="42" y1="62" x2="42" y2="112" stroke="#64748B" strokeWidth="4" />
            <line x1="58" y1="62" x2="58" y2="96" stroke="#64748B" strokeWidth="4" />
            <text x="26" y="106" fill="#DC2626" fontSize="13" fontWeight="800">+</text>
            <text x="66" y="96" fill="#334155" fontSize="13" fontWeight="800">-</text>
          </g>
        </g>
      )}

      {experimentId === "cooling-fan" && (
        <g>
          {/* Breadboard bridge jumpers */}
          <path
            d="M 410 318 C 520 318, 630 330, 745 370"
            fill="none"
            stroke={stepIndex === 2 ? "#1E293B" : "#EF4444"}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 410 422 C 540 422, 660 400, 795 370"
            fill="none"
            stroke={stepIndex === 2 ? "#EF4444" : "#1E293B"}
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* DC Motor + Fan Propeller in Zone 4 (OUTPUT - Right) */}
          <g transform="translate(725, 240)">
            <circle
              cx="70"
              cy="75"
              r="46"
              fill="#CBD5E1"
              stroke="#475569"
              strokeWidth="3"
            />
            <circle cx="70" cy="75" r="14" fill="#64748B" />
            <g className={stepIndex >= 1 ? "fan-spin" : ""}>
              <ellipse
                cx="70"
                cy="34"
                rx="13"
                ry="34"
                fill="#0EA5E9"
                fillOpacity="0.85"
                stroke="#0369A1"
                strokeWidth="2"
              />
              <ellipse
                cx="70"
                cy="116"
                rx="13"
                ry="34"
                fill="#0EA5E9"
                fillOpacity="0.85"
                stroke="#0369A1"
                strokeWidth="2"
              />
              <circle cx="70" cy="75" r="9" fill="#0F172A" />
            </g>
            <rect x="24" y="120" width="14" height="18" rx="3" fill="#D97706" />
            <rect x="102" y="120" width="14" height="18" rx="3" fill="#D97706" />
            <text
              x="70"
              y="160"
              textAnchor="middle"
              fill="#047857"
              fontSize="12"
              fontWeight="800"
            >
              {stepIndex === 2 ? "REVERSE SPIN ↺" : "DC MOTOR FAN"}
            </text>
          </g>
        </g>
      )}

      {experimentId === "auto-night-lamp" && (
        <g>
          {/* LDR Light Sensor in Zone 2 (INPUT / SENSOR - Top Center) */}
          <g transform="translate(425, 108)">
            <circle cx="35" cy="28" r="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
            <path
              d="M 19 22 Q 35 12 51 22 M 19 30 Q 35 40 51 30"
              fill="none"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            <line x1="25" y1="52" x2="25" y2="80" stroke="#64748B" strokeWidth="3.5" />
            <line x1="45" y1="52" x2="45" y2="80" stroke="#64748B" strokeWidth="3.5" />
            <text x="35" y="96" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">
              LDR SENSOR
            </text>
          </g>

          {/* BC547 Transistor plugged in Zone 3 (Center Breadboard) */}
          <g transform="translate(420, 308)">
            <rect
              x="16"
              y="0"
              width="48"
              height="36"
              rx="6"
              fill="#1E293B"
              stroke="#0F172A"
              strokeWidth="2"
            />
            <text
              x="40"
              y="22"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="11"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              BC547
            </text>
            <line x1="26" y1="36" x2="26" y2="62" stroke="#64748B" strokeWidth="3.5" />
            <line x1="40" y1="36" x2="40" y2="62" stroke="#64748B" strokeWidth="3.5" />
            <line x1="54" y1="36" x2="54" y2="62" stroke="#64748B" strokeWidth="3.5" />
          </g>

          {/* Auto Night-Lamp LED in Zone 4 (OUTPUT - Right) */}
          <g transform="translate(752, 248)">
            {stepIndex === 2 && (
              <circle cx="38" cy="34" r="42" fill="#FACC15" fillOpacity="0.45" />
            )}
            <path
              d="M 20 50 L 20 26 A 18 18 0 0 1 56 26 L 56 50 Z"
              fill={stepIndex === 2 ? "#FACC15" : "#FEF08A"}
              stroke="#B45309"
              strokeWidth="2"
            />
            <line x1="30" y1="52" x2="30" y2="98" stroke="#64748B" strokeWidth="4" />
            <line x1="46" y1="52" x2="46" y2="90" stroke="#64748B" strokeWidth="4" />
            <text x="38" y="118" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800">
              NIGHT LAMP
            </text>
          </g>
        </g>
      )}
    </svg>
  );
};

export function drawFrozenOverlayToCanvas(
  canvas: HTMLCanvasElement,
  step: ExperimentStep,
  language: Language,
  videoEl: HTMLVideoElement | null,
  experimentId: Experiment["id"]
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const width = videoEl && videoEl.videoWidth > 0 ? videoEl.videoWidth : 920;
  const height = videoEl && videoEl.videoHeight > 0 ? videoEl.videoHeight : 660;
  canvas.width = width;
  canvas.height = height;

  if (videoEl && videoEl.videoWidth > 0) {
    ctx.drawImage(videoEl, 0, 0, width, height);
  } else {
    // Draw exact 4-zone center-breadboard mat backdrop when freezing simulated view
    ctx.fillStyle = "#E6D2B5";
    ctx.fillRect(0, 0, width, height);

    const padX = width * 0.016;
    const padY = height * 0.023;
    const matW = width - padX * 2;
    const matH = height - padY * 2;

    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 3;
    ctx.fillRect(padX, padY, matW, matH);
    ctx.strokeRect(padX, padY, matW, matH);

    const drawZone = (
      x: number,
      y: number,
      w: number,
      h: number,
      fill: string,
      stroke: string,
      title: string
    ) => {
      ctx.save();
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.setLineDash([8, 6]);
      ctx.lineWidth = 2;
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = stroke;
      ctx.font = `800 ${Math.round(width * 0.015)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(title, x + 12, y + 24);
      ctx.restore();
    };

    // 1. POWER (Left)
    drawZone(
      padX + matW * 0.02,
      padY + matH * 0.075,
      matW * 0.2,
      matH * 0.89,
      "rgba(254, 242, 242, 0.85)",
      "#EF4444",
      "1. POWER"
    );

    // 2. INPUT / SENSOR (Top-Center)
    drawZone(
      padX + matW * 0.24,
      padY + matH * 0.075,
      matW * 0.51,
      matH * 0.24,
      "rgba(239, 246, 255, 0.85)",
      "#2563EB",
      "2. INPUT / SENSOR"
    );

    // 3. BREADBOARD (Center)
    drawZone(
      padX + matW * 0.24,
      padY + matH * 0.34,
      matW * 0.51,
      matH * 0.625,
      "rgba(248, 250, 252, 0.95)",
      "#475569",
      `3. BREADBOARD (8.4 × 5.7 cm) · ${experimentId.toUpperCase()}`
    );

    // Centered Breadboard rectangle + Red top-left corner dot
    const bbW = matW * 0.283;
    const bbH = matH * 0.271;
    const bbX = padX + matW * 0.5 - bbW / 2;
    const bbY = padY + matH * 0.53 - bbH / 2;
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 2.5;
    ctx.fillRect(bbX, bbY, bbW, bbH);
    ctx.strokeRect(bbX, bbY, bbW, bbH);

    ctx.beginPath();
    ctx.arc(bbX + 14, bbY + 14, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#FF1744";
    ctx.fill();

    // 4. OUTPUT (Right)
    drawZone(
      padX + matW * 0.77,
      padY + matH * 0.075,
      matW * 0.21,
      matH * 0.89,
      "rgba(236, 253, 245, 0.85)",
      "#059669",
      "4. OUTPUT"
    );
  }

  // Draw Red Dot 1 and Green Dot 2 on top of frozen canvas
  const dots = [
    { dot: step.dot1, bg: "#FF1744", border: "#FFFFFF" },
    { dot: step.dot2, bg: "#00C853", border: "#FFFFFF" },
  ];

  const radius = Math.max(18, Math.round(width * 0.03));

  dots.forEach(({ dot, bg, border }) => {
    const cx = (dot.x / 100) * width;
    const cy = (dot.y / 100) * height;

    ctx.beginPath();
    ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = border;
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 ${Math.round(radius * 1.05)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(dot.id, cx, cy + 1);

    const labelText = dot.label[language];
    ctx.font = `700 ${Math.max(13, Math.round(width * 0.018))}px "Plus Jakarta Sans", sans-serif`;
    const metrics = ctx.measureText(labelText);
    const boxW = metrics.width + 18;
    const boxH = Math.max(26, Math.round(width * 0.032));
    const boxX = Math.min(Math.max(8, cx - boxW / 2), width - boxW - 8);
    const boxY = Math.min(height - boxH - 8, cy + radius + 8);

    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 8);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(labelText, boxX + boxW / 2, boxY + boxH / 2 + 1);
  });
}
