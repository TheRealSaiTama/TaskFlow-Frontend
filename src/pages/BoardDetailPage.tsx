import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';

interface Card {
  id: number;
  title: string;
  description: string;
  column_id: number; // Added column_id to card interface
}

interface Column {
  id: number;
  name: string;
  cards: Card[];
}

interface Board {
  id: number;
  name: string;
  columns: Column[];
}

const BoardDetailPage: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const { token } = useAuth();
  const [board, setBoard] = useState<Board | null>(null);

  useEffect(() => {
    const fetchBoard = async () => {
      if (!token || !boardId) return;
      try {
        const response = await axios.get(`http://localhost:8000/boards/${boardId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBoard(response.data);
      } catch (error) {
        console.error('Failed to fetch board details:', error);
      }
    };
    fetchBoard();
  }, [boardId, token]);

  const onDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    if (!board) return;

    const startColumn = board.columns.find(col => col.id.toString() === source.droppableId);
    const endColumn = board.columns.find(col => col.id.toString() === destination.droppableId);

    if (!startColumn || !endColumn) return;

    const newBoard = { ...board };

    // Remove card from source column
    const [movedCard] = startColumn.cards.splice(source.index, 1);

    if (startColumn.id === endColumn.id) {
      // Reordering within the same column
      endColumn.cards.splice(destination.index, 0, movedCard);
      setBoard(newBoard);
    } else {
      // Moving to a different column
      movedCard.column_id = endColumn.id; // Update column_id for the moved card
      endColumn.cards.splice(destination.index, 0, movedCard);
      setBoard(newBoard);

      // API call to update the card's column in the backend
      try {
        await axios.put(`http://localhost:8000/cards/${movedCard.id}`, { column_id: endColumn.id }, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (error) {
        console.error('Failed to update card column:', error);
        // Optionally, revert the UI change if API call fails
      }
    }
  };

  if (!board) {
    return <div className="flex justify-center items-center h-screen text-xl">Loading board...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Board: {board.name}</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex space-x-4 overflow-x-auto">
          {board.columns.map(column => (
            <Droppable droppableId={column.id.toString()} key={column.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex-shrink-0 w-80 bg-gray-100 rounded-lg shadow-md p-4"
                >
                  <h2 className="text-xl font-semibold text-gray-700 mb-4">{column.name}</h2>
                  <div className="space-y-4">
                    {column.cards.map((card, index) => (
                      <Draggable draggableId={card.id.toString()} index={index} key={card.id}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="bg-white p-3 rounded-md shadow-sm border border-gray-200 cursor-grab"
                          >
                            <h3 className="font-medium text-gray-900">{card.title}</h3>
                            <p className="text-sm text-gray-600">{card.description}</p>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default BoardDetailPage;
