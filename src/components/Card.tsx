import React from 'react'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  isClickable?: boolean
  variant?: 'elevated' | 'outlined'
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  isClickable,
  variant = 'outlined',
  ...rest
}) => {
  const base = 'rounded-lg bg-white'
  const clickable = isClickable ? 'cursor-pointer' : ''
  const styleByVariant =
    variant === 'elevated'
      ? 'shadow-md border border-red-300'
      : 'border border-gray-300'
  return (
    <div className={`${base} ${styleByVariant} ${clickable} ${className}`} {...rest}>
      {children}
    </div>
  )
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className = '',
  ...rest
}) => {
  return (
    <div className={`p-4 ${className}`} {...rest}>
      {children}
    </div>
  )
}


