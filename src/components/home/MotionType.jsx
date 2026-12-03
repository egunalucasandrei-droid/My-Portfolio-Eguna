// The heading supplies the complete accessible name; glyphs are visual only.
export default function MotionType({ text }) {
  return <span aria-hidden="true" className="motion-type">{text.split(' ').map((word, index) =>
    <span key={`${index}-${word}`}><span className="motion-word">{Array.from(word).map((letter, i) =>
      <span className="motion-letter-mask" key={i}><span className="motion-letter">{letter}</span></span>
    )}</span>{index < text.split(' ').length - 1 ? ' ' : ''}</span>
  )}</span>;
}
