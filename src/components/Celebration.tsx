import React, { useEffect, useState } from 'react'

interface CelebrationProps {
  isActive: boolean
  onComplete: () => void
}

const Celebration: React.FC<CelebrationProps> = ({ isActive, onComplete }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isActive) {
      setVisible(true)
      const timer = setTimeout(() => {
        setVisible(false)
        onComplete()
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [isActive, onComplete])

  const confettiColors = ['bg-red-600', 'bg-black']

  if (!visible) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <div className="relative">
        {Array.from({ length: 30 }).map((_, i) => {
          const randomColor = confettiColors[Math.floor(Math.random() * confettiColors.length)]
          const translateY = Math.random() * 200 + 100
          const rotate = Math.random() * 360
          const opacity = Math.random() * 0.7 + 0.3
          const left = Math.random() * 300 - 150
          const top = Math.random() * 300 - 150
          const duration = Math.random() * 2 + 1
          return (
            <div
              key={i}
              className={`absolute w-2 h-2 ${randomColor} rounded-full`}
              style={{
                left: `${left}px`,
                top: `${top}px`,
                opacity,
                animation: `confetti-fall-${i} ${duration}s linear forwards`,
              }}
            />
          )
        })}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-40 h-40 opacity-20 bg-red-600 rounded-full animate-ping" />
        </div>

        <div className="relative animate-bounce text-2xl font-bold text-black bg-gradient-to-r from-red-100 to-gray-100 bg-opacity-90 px-4 py-2 rounded-md border-2 border-dashed border-red-400">
          Points Added!
        </div>
      </div>

      <style>{`
        ${Array.from({ length: 30 })
          .map((_, i) => {
            const translateY = Math.random() * 200 + 100
            const rotate = Math.random() * 360
            return `@keyframes confetti-fall-${i} {
              0% { transform: translateY(0) rotate(0deg); opacity: 1; }
              100% { transform: translateY(${translateY}px) rotate(${rotate}deg); opacity: 0; }
            }`
          })
          .join('\n')}
      `}</style>
    </div>
  )
}

export default Celebration


