import React, { useState } from 'react'
import { Dialog } from './Dialog'
import { Plus, Minus } from 'lucide-react'

interface PointsDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (note: string) => void
  points: number
  label: string
  type: 'add' | 'subtract'
}

const PointsDialog: React.FC<PointsDialogProps> = ({ isOpen, onClose, onConfirm, points, label, type }) => {
  const [note, setNote] = useState('')
  const isAdd = type === 'add'
  const absPoints = Math.abs(points)
  const iconColor = isAdd ? 'text-green-600' : 'text-red-600'
  const borderColor = isAdd ? 'border-green-400' : 'border-red-500'
  const bgColor = isAdd ? 'bg-green-50' : 'bg-red-50'
  const headerColor = isAdd ? 'text-green-700' : 'text-red-700'
  const buttonBg = isAdd ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'

  const handleConfirm = () => {
    onConfirm(note)
    setNote('')
  }

  return (
    <Dialog isOpen={isOpen} onClose={onClose} size="sm">
      <div className={`p-6 ${bgColor}`}>
        <div className="flex items-center justify-center mb-4">
          <div className={`w-12 h-12 rounded-full border-2 ${borderColor} flex items-center justify-center`}>
            {isAdd ? <Plus className={`w-6 h-6 ${iconColor}`} /> : <Minus className={`w-6 h-6 ${iconColor}`} />}
          </div>
        </div>
        <h3 className={`text-xl font-bold ${headerColor} text-center mb-2`}>
          {isAdd ? 'Add' : 'Subtract'} {absPoints} Points
        </h3>
        <p className="text-blue-600 text-center mb-6">{label}</p>
        <div className="mb-6">
          <label htmlFor="note" className="block text-sm font-medium text-purple-600 mb-1">
            Add a note (optional)
          </label>
          <textarea
            id="note"
            rows={3}
            className={`w-full border ${borderColor} rounded-md p-2 text-blue-700 focus:ring-2 focus:outline-none`}
            placeholder="Why are you giving these points?"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <div className="flex justify-end space-x-3">
          <button type="button" onClick={onClose} className="px-4 py-2 border border-purple-300 rounded-md text-purple-700 hover:bg-purple-50">
            Cancel
          </button>
          <button type="button" onClick={handleConfirm} className={`px-4 py-2 ${buttonBg} text-white rounded-md`}>
            Confirm
          </button>
        </div>
      </div>
    </Dialog>
  )
}

export default PointsDialog


