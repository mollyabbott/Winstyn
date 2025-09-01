import React from 'react'
import { Card, CardContent } from './Card'
import { Plus, Minus } from 'lucide-react'

interface PointsCardProps {
  label: string
  points: number
  onClick: () => void
  type: 'add' | 'subtract'
}

const PointsCard: React.FC<PointsCardProps> = ({ label, points, onClick, type }) => {
  const isAdd = type === 'add'
  const absPoints = Math.abs(points)
  const bgColor = isAdd ? 'bg-green-50 hover:bg-green-100' : 'bg-red-50 hover:bg-red-100'
  const iconColor = isAdd ? 'text-green-600' : 'text-red-600'
  const borderColor = isAdd ? 'border-green-300' : 'border-red-400'
  const textColor = isAdd ? 'text-green-800' : 'text-red-800'
  const pointsBg = isAdd ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'

  return (
    <Card isClickable variant="outlined" className={`border ${borderColor} transition-all duration-200 ${bgColor}`} onClick={onClick}>
      <CardContent className="p-3">
        <div className="flex flex-col items-center text-center">
          <div className="mb-2">
            {isAdd ? <Plus className={`w-6 h-6 ${iconColor}`} /> : <Minus className={`w-6 h-6 ${iconColor}`} />}
          </div>
          <p className={`font-medium ${textColor} mb-1`}>{label}</p>
          <div className={`border border-dashed rounded-full px-3 py-1 inline-flex items-center justify-center ${pointsBg}`}>
            <span className={`font-bold ${textColor}`}>{absPoints} pts</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default PointsCard


