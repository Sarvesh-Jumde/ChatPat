// The ChatPat mark: a leaf whose stem doubles as a speech-bubble tail.
export function LogoMark({ size = 28, inverted = false, className = '' }) {
  const fill = inverted ? '#F4F3EC' : '#2D5A3D'
  const vein = inverted ? '#2D5A3D' : '#F4F3EC'
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M5 27C5 14.5 13.5 5 27 5C27 18.5 18.5 27 5 27Z" fill={fill} />
      <path d="M5 27L17 15" stroke={vein} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={28} />
      <span className="text-xl font-semibold tracking-tight">ChatPat</span>
    </span>
  )
}

export default Logo
