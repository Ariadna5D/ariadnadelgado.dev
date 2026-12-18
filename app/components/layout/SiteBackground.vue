<script setup lang="ts">
// Decorative squares that drift across the window while rotating, fading in
// when they appear and out before they leave. Each one has its own size, height, speed and
// starting point so the movement never looks like a pattern.
// Purely visual: hidden from screen readers.
type SquareColor = 'primary' | 'accent'

interface Square {
  size: number // px
  top: number // % of the window height
  left: number // % of the window width (also the position when motion is reduced)
  drift: number // seconds to cross the window
  delay: number // negative = it starts mid-way, so the screen is never empty
  rise: number // vh it moves up (-) or down (+) while crossing, like a floating particle
  filled: boolean
  color: SquareColor
  reverse?: boolean // true = travels from right to left
}

// Half go left → right and half right → left, at different heights and speeds.
const squares: Square[] = [
  { size: 140, top: 8, left: 10, drift: 70, delay: -10, rise: 8, filled: false, color: 'primary' },
  {
    size: 64,
    top: 22,
    left: 70,
    drift: 55,
    delay: -30,
    rise: -10,
    filled: true,
    color: 'primary',
    reverse: true,
  },
  { size: 48, top: 30, left: 50, drift: 50, delay: -12, rise: 12, filled: true, color: 'accent' },
  {
    size: 220,
    top: 40,
    left: 35,
    drift: 95,
    delay: -50,
    rise: -6,
    filled: false,
    color: 'primary',
    reverse: true,
  },
  { size: 90, top: 62, left: 85, drift: 60, delay: -5, rise: -14, filled: true, color: 'primary' },
  {
    size: 48,
    top: 78,
    left: 20,
    drift: 45,
    delay: -25,
    rise: 10,
    filled: false,
    color: 'primary',
    reverse: true,
  },
  {
    size: 40,
    top: 70,
    left: 65,
    drift: 65,
    delay: -40,
    rise: -12,
    filled: false,
    color: 'accent',
    reverse: true,
  },
  { size: 170, top: 88, left: 60, drift: 85, delay: -70, rise: -8, filled: true, color: 'primary' },
  {
    size: 32,
    top: 15,
    left: 40,
    drift: 40,
    delay: -8,
    rise: 15,
    filled: true,
    color: 'primary',
    reverse: true,
  },
  {
    size: 24,
    top: 50,
    left: 15,
    drift: 38,
    delay: -20,
    rise: -15,
    filled: false,
    color: 'primary',
  },
  {
    size: 110,
    top: 55,
    left: 55,
    drift: 75,
    delay: -45,
    rise: 6,
    filled: false,
    color: 'primary',
    reverse: true,
  },
  {
    size: 20,
    top: 85,
    left: 30,
    drift: 35,
    delay: -15,
    rise: -18,
    filled: true,
    color: 'primary',
    reverse: true,
  },
  { size: 36, top: 5, left: 85, drift: 48, delay: -33, rise: 14, filled: false, color: 'accent' },
  { size: 56, top: 35, left: 90, drift: 58, delay: -52, rise: -9, filled: true, color: 'primary' },
]

// Violet ones are rounded squares; gold ones are diamonds (drawn with SVG).
const squareClasses = { filled: 'bg-primary-300/25', outline: 'border-2 border-primary-400/35' }
const diamondClasses = { filled: 'text-accent-300/40', outline: 'text-accent-400/55' }
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <span
      v-for="(square, index) in squares"
      :key="index"
      class="bg-square absolute"
      :class="
        square.color === 'primary'
          ? ['rounded-2xl', squareClasses[square.filled ? 'filled' : 'outline']]
          : diamondClasses[square.filled ? 'filled' : 'outline']
      "
      :style="{
        width: `${square.size}px`,
        height: `${square.size}px`,
        top: `${square.top}%`,
        left: `${square.left}%`,
        '--rise': `${square.rise}vh`,
        animationDuration: `${square.drift}s`,
        animationDelay: `${square.delay}s`,
        animationDirection: square.reverse ? 'reverse' : 'normal',
      }"
    >
      <!-- Diamond: taller than wide, like a rhombus -->
      <svg v-if="square.color === 'accent'" viewBox="0 0 60 100" class="size-full">
        <polygon
          points="30,2 58,50 30,98 2,50"
          :fill="square.filled ? 'currentColor' : 'none'"
          :stroke="square.filled ? 'none' : 'currentColor'"
          stroke-width="4"
          stroke-linejoin="round"
        />
      </svg>
    </span>
  </div>
</template>
