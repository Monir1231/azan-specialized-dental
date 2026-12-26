export function Eyebrow({ children }) {
  return (
    <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-2xl bg-lightblue px-3.5 py-2 text-center text-[11px] font-extrabold uppercase leading-relaxed tracking-[0.1em] text-primary sm:rounded-full sm:px-4 sm:text-xs sm:tracking-[0.14em]">
      {children}
    </span>
  );
}

export default function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 text-[1.7rem] font-bold leading-[1.2] sm:text-4xl sm:leading-tight">{title}</h2>
      {text && <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed sm:text-base">{text}</p>}
    </div>
  );
}
