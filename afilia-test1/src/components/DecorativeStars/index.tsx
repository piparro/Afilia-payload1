interface Props {}

export const DecorativeStars = (props: Props) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      <svg
        viewBox="0 0 20 20"
        aria-hidden
        className=" pointer-events-none absolute -top-2.5 right-0.5 size-5 overflow-visible fill-chart-2 transition-[filter] duration-150 group-active:filter-[drop-shadow(0_0_2px_#fff)_drop-shadow(0_0_5px_var(--accent))_drop-shadow(0_0_10px_var(--accent))] [stroke-linejoin:round] "
      >
        <path d="M10 0A10 10 0 0 0 20 10A10 10 0 0 0 10 20A10 10 0 0 0 0 10A10 10 0 0 0 10 0Z" />
      </svg>
      <svg
        viewBox="0 0 20 20"
        aria-hidden
        className="pointer-events-none absolute top-1 right-3.5 size-3 overflow-visible fill-chart-2"
      >
        <path d="M10 0A10 10 0 0 0 20 10A10 10 0 0 0 10 20A10 10 0 0 0 0 10A10 10 0 0 0 10 0Z" />
      </svg>
    </div>
  )
}
