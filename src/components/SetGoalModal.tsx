import React, { useState } from 'react';
import { Dialog } from './Dialog';
import { Target } from 'lucide-react';

interface SetGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (goal: number, goalDescription: string) => void;
  initialGoal: number;
  initialGoalDescription: string;
  childName: string;
}

const SetGoalModal: React.FC<SetGoalModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  initialGoal,
  initialGoalDescription,
  childName
}) => {
  const [goal, setGoal] = useState(initialGoal);
  const [goalDescription, setGoalDescription] = useState(initialGoalDescription);

  const handleConfirm = () => {
    onConfirm(goal, goalDescription);
  };

  return <Dialog isOpen={isOpen} onClose={onClose} size="sm">
      <div className="p-6">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center">
            <Target className="w-6 h-6 text-gray-700" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
          Set Goal for {childName}
        </h3>
        <p className="text-gray-600 text-center mb-6">
          Set a points goal and what it's for
        </p>
        <div className="mb-4">
          <label htmlFor="goal-points" className="block text-sm font-medium text-gray-700 mb-1">
            Points Goal
          </label>
          <input id="goal-points" type="number" min="1" className="w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-1 focus:ring-gray-400 focus:border-gray-400" value={goal} onChange={e => setGoal(Number(e.target.value))} />
        </div>
        <div className="mb-6">
          <label htmlFor="goal-description" className="block text-sm font-medium text-gray-700 mb-1">
            What is this goal for?
          </label>
          <input id="goal-description" type="text" className="w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-1 focus:ring-gray-400 focus:border-gray-400" placeholder="e.g. New toy, special outing, etc." value={goalDescription} onChange={e => setGoalDescription(e.target.value)} />
        </div>
        <div className="flex justify-end space-x-3">
          <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
            Cancel
          </button>
          <button type="button" onClick={handleConfirm} className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700">
            Set Goal
          </button>
        </div>
      </div>
    </Dialog>;
};

export default SetGoalModal;


