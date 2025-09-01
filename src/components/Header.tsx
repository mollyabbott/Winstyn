import React from 'react'
import { Trophy } from 'lucide-react'

const Header = () => {
  return (
    <header className="w-full py-4 border-b border-gray-800 bg-gradient-to-r from-black to-red-700">
      <div className="max-w-3xl mx-auto flex items-center justify-center">
        <Trophy className="w-6 h-6 mr-2 text-red-400" />
        <h1 className="text-2xl font-bold text-white">Points Tracker</h1>
      </div>
    </header>
  )
}

export default Header


