const variants = {
  primary: 'bg-ember border-ember text-bone hover:bg-ember-dark hover:border-ember-dark',
  secondary: 'border-bone text-bone hover:bg-bone hover:text-soot',
}

export default function Button({
  variant = 'primary',
  as: Tag = 'button',
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={`stamp inline-block border-[1.5px] px-7 py-[18px] ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}