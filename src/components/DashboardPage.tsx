import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Board {
  id: number;
  name: string;
}

function DashboardPage() {
  const { token } = useAuth();
  const [boards, setBoards] = useState<Board[]>([]);
  const [newBoardName, setNewBoardName] = useState('');

  useEffect(() => {
    const fetchBoards = async () => {
      if (!token) return;
      try {
        const response = await axios.get('http://localhost:8000/boards/', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBoards(response.data);
      } catch (error) {
        console.error('Failed to fetch boards:', error);
      }
    };
    fetchBoards();
  }, [token]);

  const handleCreateBoard = async () => {
    if (!newBoardName.trim() || !token) return;
    try {
      const response = await axios.post('http://localhost:8000/boards/', { name: newBoardName }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBoards(prev => [...prev, response.data]);
      setNewBoardName('');
    } catch (error) {
      console.error('Failed to create board:', error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Boards</h1>

      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Create a New Board</h2>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="New board name"
            value={newBoardName}
            onChange={(e) => setNewBoardName(e.target.value)}
            className="flex-grow border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleCreateBoard}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
          >
            Create Board
          </button>
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your Boards</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {boards.map(board => (
          <Link
            key={board.id}
            to={`/board/${board.id}`}
            className="block bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition duration-200 ease-in-out transform hover:-translate-y-1"
          >
            <h3 className="text-xl font-semibold text-gray-800">{board.name}</h3>
            <p className="text-gray-500 mt-2">Click to view details</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;