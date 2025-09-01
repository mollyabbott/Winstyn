import React, { useState } from 'react'
import { Card, CardContent } from './Card'
import { Star, Award, Edit } from 'lucide-react'
import SetGoalModal from './SetGoalModal'
import EditChildModal from './EditChildModal'

interface ChildData {
  points: number
  goal: number
  goalDescription: string
  name: string
  age: number
  profilePic: string
}

interface ChildSelectorProps {
  selectedChild: string | null
  setSelectedChild: (child: string) => void
  childData: {
    winstyn: ChildData
    finley: ChildData
  }
  onSetGoal: (childId: string, goal: number, goalDescription: string) => void
  onUpdateChild: (
    childId: string,
    data: { name: string; profilePic: string; age: number; goal: number; goalDescription: string },
  ) => void
}

const ChildSelector: React.FC<ChildSelectorProps> = ({
  selectedChild,
  setSelectedChild,
  childData,
  onSetGoal,
  onUpdateChild,
}) => {
  const [goalModalOpen, setGoalModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [activeChild, setActiveChild] = useState<string | null>(null)

  const children = [
    {
      id: 'winstyn',
      name: childData.winstyn.name,
      age: childData.winstyn.age,
      icon: <Star className="w-12 h-12 mb-2 text-gray-700" />,
      profilePic: childData.winstyn.profilePic,
    },
    {
      id: 'finley',
      name: childData.finley.name,
      age: childData.finley.age,
      icon: <Award className="w-12 h-12 mb-2 text-gray-700" />,
      profilePic: childData.finley.profilePic,
    },
  ]

  const handleSetGoalClick = (childId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setActiveChild(childId)
    setGoalModalOpen(true)
  }

  const handleEditClick = (childId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setActiveChild(childId)
    setEditModalOpen(true)
  }

  const handleGoalModalClose = () => {
    setGoalModalOpen(false)
    setActiveChild(null)
  }

  const handleEditModalClose = () => {
    setEditModalOpen(false)
    setActiveChild(null)
  }

  const handleSetGoal = (goal: number, goalDescription: string) => {
    if (activeChild) {
      onSetGoal(activeChild, goal, goalDescription)
      setGoalModalOpen(false)
      setActiveChild(null)
    }
  }

  const handleUpdateChild = (data: { name: string; profilePic: string; age: number; goal: number; goalDescription: string }) => {
    if (activeChild) {
      onUpdateChild(activeChild, data)
      setEditModalOpen(false)
      setActiveChild(null)
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {children.map((child) => (
        <Card
          key={child.id}
          isClickable
          variant={selectedChild === child.id ? 'elevated' : 'outlined'}
          className={`transition-all duration-200 ${selectedChild === child.id ? 'border-2 border-red-600 shadow-lg' : 'border border-gray-300 hover:border-red-400'}`}
          onClick={() => setSelectedChild(child.id)}
        >
          <CardContent>
            <div className="relative">
              <button
                onClick={(e) => handleEditClick(child.id, e)}
                className="absolute top-0 right-0 p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
                aria-label={`Edit ${child.name}`}
              >
                <Edit className="w-4 h-4" />
              </button>
              <div className="flex flex-col items-center py-8 text-center">
                {child.profilePic ? (
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-blue-300">
                    <img
                      src={child.profilePic}
                      alt={`${child.name}'s profile`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = ''
                        e.currentTarget.onerror = null
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  </div>
                ) : child.id === 'winstyn' ? (
                  <Star className="w-12 h-12 mb-2 text-yellow-500" />
                ) : (
                  <Award className="w-12 h-12 mb-2 text-orange-500" />
                )}
                <h3 className="text-2xl font-bold text-red-700">{child.name}</h3>
                <p className="text-gray-700">{child.age} years old</p>
                <p className="text-xs text-gray-500 mt-1">
                  Goal: {childData[child.id as keyof typeof childData].goal} points
                  {childData[child.id as keyof typeof childData].goalDescription && (
                    <span className="ml-1">(
                      {childData[child.id as keyof typeof childData].goalDescription}
                    )</span>
                  )}
                </p>
                <div className="mt-4 border-2 border-dashed border-gray-400 p-3 rounded-md w-full bg-gray-50">
                  <div className="text-gray-600 text-sm">Current Points</div>
                  <div className="text-3xl font-bold text-black">
                    {childData[child.id as keyof typeof childData].points}
                  </div>
                </div>
                <div className="mt-3 flex space-x-2">
                  <button
                    onClick={(e) => handleSetGoalClick(child.id, e)}
                    className="px-3 py-1 text-xs border border-red-300 rounded-md text-red-700 hover:bg-red-50"
                  >
                    Set Goal
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {activeChild && (
        <>
          <SetGoalModal
            isOpen={goalModalOpen}
            onClose={handleGoalModalClose}
            onConfirm={handleSetGoal}
            initialGoal={childData[activeChild as keyof typeof childData].goal}
            initialGoalDescription={childData[activeChild as keyof typeof childData].goalDescription}
            childName={childData[activeChild as keyof typeof childData].name}
          />
          <EditChildModal
            isOpen={editModalOpen}
            onClose={handleEditModalClose}
            onSave={handleUpdateChild}
            initialData={{
              id: activeChild,
              name: childData[activeChild as keyof typeof childData].name,
              age: childData[activeChild as keyof typeof childData].age,
              profilePic: childData[activeChild as keyof typeof childData].profilePic,
              goal: childData[activeChild as keyof typeof childData].goal,
              goalDescription: childData[activeChild as keyof typeof childData].goalDescription,
            }}
          />
        </>
      )}
    </div>
  )
}

export default ChildSelector


