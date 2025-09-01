import React, { useState } from 'react';
import { Dialog } from './Dialog';
import { User, ImageIcon, Target, Gift, Upload, Trash2 } from 'lucide-react';

interface EditChildModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (childData: {
    name: string;
    profilePic: string;
    age: number;
    goal: number;
    goalDescription: string;
  }) => void;
  initialData: {
    id: string;
    name: string;
    age: number;
    profilePic: string;
    goal: number;
    goalDescription: string;
  };
}

const EditChildModal: React.FC<EditChildModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [name, setName] = useState(initialData.name);
  const [profilePic, setProfilePic] = useState(initialData.profilePic);
  const [age, setAge] = useState(initialData.age);
  const [goal, setGoal] = useState(initialData.goal);
  const [goalDescription, setGoalDescription] = useState(initialData.goalDescription);

  const handleSave = () => {
    onSave({ name, profilePic, age, goal, goalDescription });
  };

  const handleFileChange: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      setProfilePic(result)
    }
    reader.readAsDataURL(file)
  }

  const clearImage = () => {
    setProfilePic('')
  }

  return (
    <Dialog isOpen={isOpen} onClose={onClose} size="md">
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 text-center mb-6">Edit Profile for {initialData.name}</h3>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <div className="flex items-center mb-1">
                <User className="w-4 h-4 mr-1 text-gray-600" />
                <span>Name</span>
              </div>
            </label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-1 focus:ring-gray-400 focus:border-gray-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <div className="flex items-center mb-1">
                <User className="w-4 h-4 mr-1 text-gray-600" />
                <span>Age</span>
              </div>
            </label>
            <input type="number" min="1" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-1 focus:ring-gray-400 focus:border-gray-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <div className="flex items-center mb-1">
                <ImageIcon className="w-4 h-4 mr-1 text-gray-600" />
                <span>Profile Picture</span>
              </div>
            </label>
            <div className="space-y-2">
              <div className="flex space-x-3 items-center">
                <input
                  type="text"
                  value={profilePic}
                  onChange={(e) => setProfilePic(e.target.value)}
                  placeholder="Enter image URL or upload a file"
                  className="flex-1 border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                />
                <label className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">
                  <Upload className="w-4 h-4 mr-1" />
                  Upload
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
                {profilePic && (
                  <button type="button" onClick={clearImage} className="p-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50" aria-label="Remove image">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              {profilePic && (
                <div className="w-20 h-20 border border-gray-300 rounded-md overflow-hidden flex items-center justify-center bg-gray-50">
                  <img
                    src={profilePic}
                    alt={`${name}'s profile`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = ''
                      e.currentTarget.onerror = null
                      e.currentTarget.className = 'hidden'
                    }}
                  />
                </div>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">Paste a URL or upload a file. Uploads are stored locally as data URLs.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <div className="flex items-center mb-1">
                <Target className="w-4 h-4 mr-1 text-gray-600" />
                <span>Points Goal</span>
              </div>
            </label>
            <input type="number" min="1" value={goal} onChange={(e) => setGoal(Number(e.target.value))} className="w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-1 focus:ring-gray-400 focus:border-gray-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <div className="flex items-center mb-1">
                <Gift className="w-4 h-4 mr-1 text-gray-600" />
                <span>Reward</span>
              </div>
            </label>
            <input type="text" value={goalDescription} onChange={(e) => setGoalDescription(e.target.value)} className="w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-1 focus:ring-gray-400 focus:border-gray-400" placeholder="e.g. New toy, special outing, etc." />
          </div>
        </div>
        <div className="flex justify-end space-x-3 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
            Cancel
          </button>
          <button type="button" onClick={handleSave} className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700">
            Save Changes
          </button>
        </div>
      </div>
    </Dialog>
  )
}

export default EditChildModal;


