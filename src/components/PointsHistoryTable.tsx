import React from 'react'
import { formatDistanceToNow } from 'date-fns'

export interface PointTransaction {
  id: string
  childId: string
  points: number
  label: string
  timestamp: string
  note?: string
}

interface PointsHistoryTableProps {
  transactions: PointTransaction[]
}

const PointsHistoryTable: React.FC<PointsHistoryTableProps> = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center p-4 border-2 border-dashed border-blue-300 rounded-md bg-blue-50">
        <p className="text-blue-500">No point transactions yet</p>
      </div>
    )
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-red-300 bg-red-50">
            <th className="text-left p-3 font-medium text-black">Points</th>
            <th className="text-left p-3 font-medium text-black">Reason</th>
            <th className="text-left p-3 font-medium text-black">Date</th>
            <th className="text-left p-3 font-medium text-black">Note</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => {
            const isPositive = transaction.points > 0
            const pointsColor = isPositive ? 'text-green-600' : 'text-red-600'
            const rowBg = isPositive ? 'hover:bg-green-50' : 'hover:bg-red-50'
            return (
              <tr key={transaction.id} className={`border-b border-blue-100 ${rowBg}`}>
                <td className="p-3">
                  <span className={`font-medium ${pointsColor}`}>
                    {transaction.points > 0 ? '+' : ''}
                    {transaction.points}
                  </span>
                </td>
                <td className="p-3 text-black">{transaction.label}</td>
                <td className="p-3 text-gray-600 whitespace-nowrap">
                  {formatDistanceToNow(new Date(transaction.timestamp), { addSuffix: true })}
                </td>
                <td className="p-3 text-gray-700">{transaction.note || '-'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default PointsHistoryTable


