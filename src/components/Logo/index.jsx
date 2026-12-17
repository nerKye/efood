import { cores } from '../../styles'

// Logo do efood: nome dentro de uma moldura arredondada, com garfo e faca
const Logo = () => (
  <svg width="125" height="58" viewBox="0 0 125 58" role="img" aria-label="efood">
    <rect x="2" y="2" width="121" height="54" rx="6" fill="none" stroke={cores.salmao} strokeWidth="4" />
    <text x="14" y="38" fill={cores.salmao} fontFamily="Roboto, sans-serif" fontSize="26" fontWeight="900" letterSpacing="-0.5">
      efood
    </text>
    <g stroke={cores.salmao} strokeWidth="2.6" strokeLinecap="round" fill="none">
      <path d="M95 14v10M92 14v7a3 3 0 0 0 6 0v-7M95 24v20" />
      <path d="M109 30c-3 0-4-5-4-9s2-7 4-7v30" />
    </g>
  </svg>
)

export default Logo
