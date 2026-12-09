interface StickFigureDoodleProps {
  greeting: string;
}

export function StickFigureDoodle({ greeting }: StickFigureDoodleProps) {
  return (
    <div
      className="inline-flex select-none items-end text-paper-ink/90 dark:text-blueprint-ink/95"
      aria-hidden="true"
    >
      <svg
        width="184"
        height="124"
        viewBox="0 0 184 124"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="overflow-visible"
      >
        {/* Dashed ground shadow */}
        <path
          d="M16 116C26 114.8 41 115.2 52 116"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="stick-shadow-anim text-paper-muted/60 dark:text-blueprint-muted/60"
        />

        {/* Stick Figure Body (waves smoothly + hops occasionally) */}
        <g className="stick-hop-anim">
          {/* Tiny attention / vibration ticks around head */}
          <g
            className="doodle-jitter-anim text-paper-rust dark:text-blueprint-amber"
            strokeWidth="1.5"
          >
            <path d="M18 48L14 45" />
            <path d="M17 54L12.5 53.5" />
          </g>

          {/* Head */}
          <path d="M34 47C39.2 46.8 43.2 50.8 42.8 56C42.4 61.2 38.1 64.8 33.3 64.6C28.2 64.3 24.8 60.1 25.3 55C25.8 50.2 29.6 47.2 34 47Z" />

          {/* Friendly eyes & smile */}
          <circle cx="31.3" cy="54.5" r="1.05" fill="currentColor" stroke="none" />
          <circle cx="37" cy="54.2" r="1.05" fill="currentColor" stroke="none" />
          <path d="M31.2 58.8C33 60.6 35.8 60.5 37.6 58.6" strokeWidth="1.5" />

          {/* Torso */}
          <path d="M34 65.2C33.6 74 34.4 82 34 90" />

          {/* Left resting arm */}
          <path d="M34 73C28 76 23.5 80 19.5 84.5" />

          {/* Right raised waving arm + comic vibration lines next to hand */}
          <g className="stick-wave-anim">
            <path d="M34 73C41 69.5 47 63.5 51.5 55.5" />
            {/* Little comic vibration / wave ticks */}
            <g
              className="doodle-jitter-anim text-paper-rust dark:text-blueprint-amber"
              strokeWidth="1.4"
            >
              <path d="M55.5 51.5C57.2 53 58 55.2 57.6 57.5" />
              <path d="M59 49.8C61.2 52 62.2 55 61.6 58.2" />
            </g>
          </g>

          {/* Legs */}
          <path d="M34 90C30 98 27.2 105 25 113.5" />
          <path d="M34 90C38 98 41.8 105 44.5 113.5" />
        </g>

        {/* Diagonal Thought Bubble (düşünce balonu) rising top-right from head */}
        <g>
          {/* Two trailing thought bubbles leading diagonally from head to cloud */}
          <circle
            cx="50"
            cy="46"
            r="2.4"
            className="fill-paper-card stroke-paper-ink/75 dark:fill-blueprint-card dark:stroke-blueprint-accent/85"
            strokeWidth="1.5"
          />
          <circle
            cx="60"
            cy="37"
            r="3.8"
            className="fill-paper-card stroke-paper-ink/75 dark:fill-blueprint-card dark:stroke-blueprint-accent/85"
            strokeWidth="1.5"
          />

          {/* Generously sized puffy hand-drawn cloud thought bubble */}
          <path
            d="M78 36C70.5 35.8 66 30.2 68.2 23.8C69.5 20.1 73 18 77 18.2C79.6 11.2 87.8 7.8 95.6 10.6C101 5.6 111.5 5 118.2 9.4C125.8 6 135.8 7.8 140.4 13.8C147.8 13.2 155 17 157.5 22.8C160.2 29.2 155.8 36.2 148.2 37.2C145.6 42.2 137.2 44.4 130 41.8C124.2 45.2 114.2 45.4 108 41.8C101.6 45 91.8 44.4 86.4 40.4C82.4 41.2 79 39.2 78 36Z"
            className="fill-paper-card stroke-paper-ink/80 dark:fill-blueprint-card dark:stroke-blueprint-accent/85"
            strokeWidth="1.65"
          />

          {/* Subtle attention sparkle ticks on top-right corner of the thought cloud */}
          <g
            className="doodle-jitter-anim text-paper-rust dark:text-blueprint-amber"
            strokeWidth="1.4"
          >
            <path d="M161 11L166 7.5" />
            <path d="M163 17.5L169 16.5" />
          </g>

          {/* Handwritten text centered cleanly inside the enlarged thought cloud */}
          <text
            x="114"
            y="30.5"
            textAnchor="middle"
            stroke="none"
            className="fill-paper-accent font-hand text-[22px] font-bold dark:fill-blueprint-amber"
          >
            {greeting}
          </text>
        </g>
      </svg>
    </div>
  );
}
