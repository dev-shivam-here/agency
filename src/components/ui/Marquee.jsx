/**
 * CSS-driven infinite marquee. The content is duplicated so the -50%
 * translate loops seamlessly. Pauses on hover.
 */
export default function Marquee({
  items = [],
  duration = 32,
  reverse = false,
  className = '',
  renderItem,
}) {
  const content = (
    <div
      className="flex shrink-0 items-center gap-14 pr-14"
      style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
    >
      {items.map((item, i) =>
        renderItem ? (
          renderItem(item, i)
        ) : (
          <span
            key={i}
            className="whitespace-nowrap text-2xl font-medium text-fog-400 md:text-3xl"
          >
            {item}
          </span>
        ),
      )}
    </div>
  )

  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div
        className="flex animate-marquee group-hover:[animation-play-state:paused]"
        style={{ '--marquee-duration': `${duration}s` }}
      >
        {content}
        {content}
      </div>
    </div>
  )
}
