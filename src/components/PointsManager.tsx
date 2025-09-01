import React, { useState } from 'react'
import { ArrowLeft, Edit, Save, Plus, Minus, Clock } from 'lucide-react'
import PointsCard from './PointsCard'
import PointsDialog from './PointsDialog'
import Celebration from './Celebration'
import { Dialog } from './Dialog'
import PointsHistoryTable, { PointTransaction } from './PointsHistoryTable'
import GoalReachedCelebration from './GoalReachedCelebration'

interface PointsManagerProps {
  childId: string
  childData: {
    points: number
    goal: number
    goalDescription: string
    name: string
    age: number
    profilePic?: string
  }
  pointsHistory: PointTransaction[]
  onAddPoints: (points: number, label: string, note?: string) => void
  onSetGoal: (goal: number) => void
  onBack: () => void
}

const PointsManager: React.FC<PointsManagerProps> = ({
  childId,
  childData,
  pointsHistory,
  onAddPoints,
  onSetGoal,
  onBack,
}) => {
  const [editingGoal, setEditingGoal] = useState(false)
  const [goalValue, setGoalValue] = useState(childData.goal)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false)
  const [selectedOption, setSelectedOption] = useState<{
    label: string
    points: number
    type: 'add' | 'subtract'
  } | null>(null)
  const [showCelebration, setShowCelebration] = useState(false)

  const goalReached = childData.points >= childData.goal

  const addPointsOptions = [
    { label: 'Being proactive', points: 1 },
    { label: 'Begin with end in mind', points: 1 },
    { label: 'First things first', points: 1 },
    { label: 'Win-win', points: 1 },
    { label: 'First Understand', points: 1 },
    { label: 'Synergize', points: 1 },
    { label: 'Sharpen the saw', points: 1 },
    { label: 'Finding your voice', points: 1 },
  ]

  const subtractPointsOptions = [
    { label: 'Not Listening', points: -1 },
    { label: 'Not On Time', points: -1 },
    { label: 'Fighting', points: -1 },
    { label: 'Other', points: -1 },
  ]

  const handleSaveGoal = () => {
    onSetGoal(goalValue)
    setEditingGoal(false)
  }

  const handleCardClick = (option: typeof selectedOption) => {
    setSelectedOption(option)
    setDialogOpen(true)
  }

  const handleDialogClose = () => {
    setDialogOpen(false)
    setSelectedOption(null)
  }

  const handleDialogConfirm = (note: string) => {
    if (selectedOption) {
      onAddPoints(selectedOption.points, selectedOption.label, note.trim() || undefined)
      setDialogOpen(false)
      if (selectedOption.type === 'add') {
        setShowCelebration(true)
      } else {
        setSelectedOption(null)
      }
    }
  }

  const handleCelebrationComplete = () => {
    setShowCelebration(false)
    setSelectedOption(null)
  }

  const openHistoryDialog = () => {
    setHistoryDialogOpen(true)
  }

  return (
    <div className="w-full">
      <button onClick={onBack} className="flex items-center text-red-600 mb-6 hover:text-red-800">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to selection
      </button>

      {goalReached && (
        <GoalReachedCelebration childName={childData.name} points={childData.points} goalDescription={childData.goalDescription} />
      )}

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 p-4 border border-gray-800 rounded-lg bg-gradient-to-r from-gray-100 to-red-50 shadow-md">
        <div className="flex items-center">
          {childData.profilePic ? (
            <div className="w-14 h-14 rounded-full overflow-hidden mr-4 border-2 border-purple-300">
              <img
                src={childData.profilePic}
                alt={`${childData.name}'s profile`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = ''
                  e.currentTarget.onerror = null
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>
          ) : null}
          <div>
            <h2 className="text-2xl font-bold text-black">{childData.name}</h2>
            <p className="text-gray-700">{childData.age} years old</p>
          </div>
        </div>
        <div className="flex items-center mt-4 md:mt-0 space-x-8">
          <div className="text-center">
            <p className="text-sm text-gray-500">Current Points</p>
            <button onClick={openHistoryDialog} className="text-3xl font-bold text-black hover:underline focus:outline-none focus:ring-2 focus:ring-red-300 rounded-md px-2">
              {childData.points}
            </button>
          </div>
          <div className="text-center border-l border-gray-300 pl-8">
            <div className="flex items-center justify-center">
              <p className="text-sm text-gray-500 mr-2">Goal</p>
              {!editingGoal ? (
                <button onClick={() => setEditingGoal(true)} className="p-1 text-red-600 hover:text-red-700">
                  <Edit className="w-3 h-3" />
                </button>
              ) : (
                <button onClick={handleSaveGoal} className="p-1 text-green-600 hover:text-green-700">
                  <Save className="w-3 h-3" />
                </button>
              )}
            </div>
            {!editingGoal ? (
              <div>
                <p className="text-3xl font-bold text-red-700">{childData.goal}</p>
                <p className="text-xs text-gray-600 mt-1">For: {childData.goalDescription || 'Not set'}</p>
              </div>
            ) : (
              <input
                type="number"
                value={goalValue}
                onChange={(e) => setGoalValue(Number(e.target.value))}
                className="w-20 text-center text-3xl font-bold text-red-700 border border-red-300 rounded"
              />
            )}
          </div>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Plus className="w-5 h-5 mr-2 text-green-600" />
          <h3 className="text-xl font-bold text-black">Add Points</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {addPointsOptions.map((option, index) => (
            <PointsCard
              key={index}
              label={option.label}
              points={option.points}
              onClick={() => handleCardClick({ ...option, type: 'add' })}
              type="add"
            />
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center mb-4">
          <Minus className="w-5 h-5 mr-2 text-red-600" />
          <h3 className="text-xl font-bold text-black">Subtract Points</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {subtractPointsOptions.map((option, index) => (
            <PointsCard
              key={index}
              label={option.label}
              points={option.points}
              onClick={() => handleCardClick({ ...option, type: 'subtract' })}
              type="subtract"
            />
          ))}
        </div>
      </div>

      {selectedOption && (
        <PointsDialog
          isOpen={dialogOpen}
          onClose={handleDialogClose}
          onConfirm={handleDialogConfirm}
          points={selectedOption.points}
          label={selectedOption.label}
          type={selectedOption.type}
        />
      )}

      <Dialog isOpen={historyDialogOpen} onClose={() => setHistoryDialogOpen(false)} size="lg">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-gray-700" />
              <h3 className="text-xl font-bold text-black">Points History</h3>
            </div>
            <button onClick={() => setHistoryDialogOpen(false)} className="text-gray-500 hover:text-gray-700">✕</button>
          </div>
          <PointsHistoryTable transactions={pointsHistory} />
        </div>
      </Dialog>

      <Celebration isActive={showCelebration} onComplete={handleCelebrationComplete} />
    </div>
  )
}

export default PointsManager


