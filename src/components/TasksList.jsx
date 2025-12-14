import { useState, useEffect, useCallback } from 'react';
import { getTasksForContact, createTask, updateTask, deleteTask } from '../data/api';
import TaskForm from './TaskForm';

function TasksList({ selectedContact, onBack }) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const fetchTasks = useCallback(async () => {
        if (!selectedContact) return;

        setLoading(true);
        setError(null);

        try {
            const result = await getTasksForContact(selectedContact.id);
            setTasks(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [selectedContact]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    // Handle creating a new task
    const handleCreate = async (taskData) => {
        // Optimistic update - add task immediately
        const tempTask = {
            ...taskData,
            id: Date.now(), // temporary ID
            contactId: selectedContact.id,
            createdAt: new Date().toISOString()
        };
        setTasks([...tasks, tempTask]);
        setShowForm(false);

        try {
            const newTask = await createTask({ ...taskData, contactId: selectedContact.id });
            // Replace temp task with real one
            setTasks(prev => prev.map(t => t.id === tempTask.id ? newTask : t));
        } catch (err) {
            // Rollback on error
            setTasks(prev => prev.filter(t => t.id !== tempTask.id));
            alert('Failed to create task: ' + err.message);
        }
    };

    // Handle updating a task
    const handleUpdate = async (taskId, updates) => {
        const originalTask = tasks.find(t => t.id === taskId);

        // Optimistic update
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updates } : t));
        setEditingTask(null);

        try {
            await updateTask(taskId, updates);
        } catch (err) {
            // Rollback on error
            setTasks(prev => prev.map(t => t.id === taskId ? originalTask : t));
            alert('Failed to update task: ' + err.message);
        }
    };

    // Handle toggling task completion
    const handleToggle = (task) => {
        handleUpdate(task.id, { completed: !task.completed });
    };

    // Handle deleting a task
    const handleDelete = async (taskId) => {
        if (!confirm('Are you sure you want to delete this task?')) return;

        const originalTasks = [...tasks];

        // Optimistic update
        setTasks(prev => prev.filter(t => t.id !== taskId));

        try {
            await deleteTask(taskId);
        } catch (err) {
            // Rollback on error
            setTasks(originalTasks);
            alert('Failed to delete task: ' + err.message);
        }
    };

    // No contact selected
    if (!selectedContact) {
        return (
            <div className="h-full flex flex-col items-center justify-center py-16">
                <span className="text-6xl mb-4">📋</span>
                <h2 className="text-xl font-semibold text-white mb-2">No Contact Selected</h2>
                <p className="text-gray-400 text-center">Select a contact to view their tasks</p>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    {/* Back Button (Mobile Only) */}
                    <button
                        onClick={onBack}
                        className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-white transition-colors"
                        aria-label="Back to contacts"
                    >
                        ←
                    </button>

                    <div>
                        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                            <span className="text-2xl">📋</span> Tasks
                        </h2>
                        <p className="text-gray-400 text-sm">
                            for {selectedContact.firstName} {selectedContact.lastName}
                        </p>
                    </div>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-purple-500/25"
                >
                    + Add Task
                </button>
            </div>

            {/* Task Form Modal */}
            {(showForm || editingTask) && (
                <TaskForm
                    task={editingTask}
                    onSubmit={editingTask
                        ? (data) => handleUpdate(editingTask.id, data)
                        : handleCreate
                    }
                    onCancel={() => {
                        setShowForm(false);
                        setEditingTask(null);
                    }}
                />
            )}

            {/* Error State */}
            {error && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-4">
                    <p className="text-red-300 mb-2">❌ {error}</p>
                    <button
                        onClick={fetchTasks}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Loading State */}
            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent"></div>
                    <span className="ml-3 text-gray-400">Loading tasks...</span>
                </div>
            )}

            {/* Empty State */}
            {!loading && !error && tasks.length === 0 && (
                <div className="text-center py-12">
                    <span className="text-4xl mb-4 block">✨</span>
                    <p className="text-gray-400">No tasks yet</p>
                    <p className="text-gray-500 text-sm">Click "Add Task" to create one</p>
                </div>
            )}

            {/* Tasks List */}
            {!loading && !error && tasks.length > 0 && (
                <ul className="space-y-3">
                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            className={`p-4 rounded-lg border transition-all duration-200 ${task.completed
                                    ? 'bg-green-500/10 border-green-500/30'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                                }`}
                        >
                            <div className="flex items-start gap-3">
                                {/* Checkbox */}
                                <button
                                    onClick={() => handleToggle(task)}
                                    className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${task.completed
                                            ? 'bg-green-500 border-green-500 text-white'
                                            : 'border-gray-400 hover:border-purple-500'
                                        }`}
                                    aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                                >
                                    {task.completed && '✓'}
                                </button>

                                {/* Task Info */}
                                <div className="flex-1 min-w-0">
                                    <p className={`font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                                        {task.title}
                                    </p>
                                    {task.description && (
                                        <p className="text-gray-400 text-sm mt-1">{task.description}</p>
                                    )}
                                    <div className="flex items-center gap-3 mt-2">
                                        <span className={`text-xs px-2 py-1 rounded ${task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                                task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    'bg-blue-500/20 text-blue-400'
                                            }`}>
                                            {task.priority}
                                        </span>
                                        {task.dueDate && (
                                            <span className="text-xs text-gray-500">
                                                Due: {new Date(task.dueDate).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setEditingTask(task)}
                                        className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                                        aria-label="Edit task"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        onClick={() => handleDelete(task.id)}
                                        className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                        aria-label="Delete task"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TasksList;
