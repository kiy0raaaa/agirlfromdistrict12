export default function ScoreGauge({ score = 0, total = 12, locked = false }) {
  const filled = score >= 11 ? 'bg-ember' : 'bg-bone'
  return (
    <div className="flex gap-[5px]" role="img" aria-label={`${score} out of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-14 w-[22px] ${locked ? 'bg-onyx opacity-50' : i < score ? filled : 'bg-onyx'}`}
        />
      ))}
    </div>
  )
}