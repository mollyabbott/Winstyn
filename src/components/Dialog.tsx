import React, { useEffect } from 'react'

interface DialogProps {
  isOpen: boolean
  onClose: () => void
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const sizeToClass: Record<NonNullable<DialogProps['size']>, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-3xl',
}

export const Dialog: React.FC<DialogProps> = ({ isOpen, onClose, size = 'md', children }) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handler)
    }
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative bg-white rounded-lg shadow-xl w-full ${sizeToClass[size]} mx-4`}>
        <div onClick={(e) => e.stopPropagation()}>{children}</div>
      </div>
    </div>
  )
}


