import React from 'react'
import { Trophy, Star, Sparkles, PartyPopper } from 'lucide-react'

interface GoalReachedCelebrationProps {
  childName: string
  points: number
  goalDescription?: string
}

const GoalReachedCelebration: React.FC<GoalReachedCelebrationProps> = ({
  childName,
  points,
  goalDescription,
}) => {
  return (
    <div className="w-full mb-6 border-2 border-dashed border-red-600 rounded-lg p-6 bg-gradient-to-r from-red-100 to-gray-100">
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center mb-3">
          <Trophy className="w-8 h-8 text-red-600 mr-2" />
          <PartyPopper className="w-8 h-8 text-black" />
        </div>
        <h3 className="text-2xl font-bold text-black mb-2">Goal Reached!</h3>
        <p className="text-gray-700 mb-4">
          {childName} has reached {points} points!
          {goalDescription && (
            <span>
              {' '}
              Time to get: <strong className="text-green-600">{goalDescription}</strong>!
            </span>
          )}
        </p>
        <div className="flex justify-center w-full mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="mx-1 animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
              <Star className="w-6 h-6 text-red-600" />
            </div>
          ))}
        </div>
        <div className="w-full border border-gray-300 p-3 rounded-md bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <Sparkles className="w-5 h-5 text-black" />
            <span className="text-black font-medium">Achievement Unlocked!</span>
            <Sparkles className="w-5 h-5 text-black" />
          </div>
          <div className="flex justify-center">
            <div className="px-4 py-2 border border-red-400 rounded-md bg-red-100">
              <span className="font-bold text-red-700">Goal Achiever</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GoalReachedCelebration


