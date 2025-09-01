import React, { useState } from 'react'
import Header from './components/Header'
import ChildSelector from './components/ChildSelector'
import PointsManager from './components/PointsManager'
import { PointTransaction } from './components/PointsHistoryTable'

export function App() {
  const [selectedChild, setSelectedChild] = useState<string | null>(null)
  const [childData, setChildData] = useState({
    winstyn: {
      points: 0,
      goal: 50,
      goalDescription: 'New toy',
      name: 'Winstyn',
      age: 6,
      profilePic: '',
    },
    finley: {
      points: 0,
      goal: 100,
      goalDescription: 'Video game',
      name: 'Finley',
      age: 8,
      profilePic: '',
    },
  })
  const [pointsHistory, setPointsHistory] = useState<PointTransaction[]>([])

  const handleAddPoints = (
    childId: string,
    points: number,
    label: string,
    note?: string,
  ) => {
    setChildData((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId as keyof typeof prev],
        points: prev[childId as keyof typeof prev].points + points,
      },
    }))
    const newTransaction: PointTransaction = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      childId,
      points,
      label,
      timestamp: new Date().toISOString(),
      note,
    }
    setPointsHistory((prev) => [newTransaction, ...prev])
  }

  const handleSetGoal = (
    childId: string,
    goal: number,
    goalDescription: string,
  ) => {
    setChildData((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId as keyof typeof prev],
        goal,
        goalDescription,
      },
    }))
  }

  const handleUpdateChild = (
    childId: string,
    updatedData: {
      name: string
      profilePic: string
      age: number
      goal: number
      goalDescription: string
    },
  ) => {
    setChildData((prev) => ({
      ...prev,
      [childId]: {
        ...prev[childId as keyof typeof prev],
        name: updatedData.name,
        profilePic: updatedData.profilePic,
        age: updatedData.age,
        goal: updatedData.goal,
        goalDescription: updatedData.goalDescription,
      },
    }))
  }

  const handleBack = () => {
    setSelectedChild(null)
  }

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center p-4">
      <Header />
      <main className="w-full max-w-3xl mx-auto mt-8 px-4">
        {!selectedChild ? (
          <>
            <h2 className="text-xl font-bold text-red-700 mb-4 text-center">
              Who are we giving points to today?
            </h2>
            <ChildSelector
              selectedChild={selectedChild}
              setSelectedChild={setSelectedChild}
              childData={childData}
              onSetGoal={handleSetGoal}
              onUpdateChild={handleUpdateChild}
            />
          </>
        ) : (
          <PointsManager
            childId={selectedChild}
            childData={childData[selectedChild as keyof typeof childData]}
            pointsHistory={pointsHistory.filter(
              (t) => t.childId === selectedChild,
            )}
            onAddPoints={(points, label, note) =>
              handleAddPoints(selectedChild, points, label, note)
            }
            onSetGoal={(goal) =>
              handleSetGoal(
                selectedChild,
                goal,
                childData[selectedChild as keyof typeof childData]
                  .goalDescription,
              )
            }
            onBack={handleBack}
          />
        )}
      </main>
    </div>
  )
}


