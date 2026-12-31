export default function ScoreGauge({ score = 0, total = 12, locked = false }) {
  const filled = score >= 11 ? 'bg-ember' : 'bg-bone'
  return (
    <div className="flex w-full max-w-[319px] gap-[5px]" role="img" aria-label={`${score} out of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-10 max-w-[22px] flex-1 xl:h-14 ${locked ? 'bg-onyx opacity-50' : i < score ? filled : 'bg-onyx'}`}
        />
      ))}
    </div>
  )
}