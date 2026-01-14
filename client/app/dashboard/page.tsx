"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import api from "@/lib/api";

interface Task {
    _id: string;
    title: string;
    description: string;
    status: string;
}

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [newTaskDesc, setNewTaskDesc] = useState("");
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get("/tasks");
            setTasks(data);
        } catch (error) {
            console.error("Failed to fetch tasks", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post("/tasks", { title: newTaskTitle, description: newTaskDesc });
            setNewTaskTitle("");
            setNewTaskDesc("");
            fetchTasks();
        } catch (error) {
            console.error("Failed to create task", error);
        }
    };

    const handleUpdateTask = async (task: Task) => {
        try {
            await api.put(`/tasks/${task._id}`, { ...task });
            setEditingTask(null);
            fetchTasks();
        } catch (error) {
            console.error("Failed to update task", error);
        }
    }

    const handleDeleteTask = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            await api.delete(`/tasks/${id}`);
            fetchTasks();
        } catch (error) {
            console.error("Failed to delete task", error);
        }
    }

    const filteredTasks = tasks.filter(task => {
        const matchesFilter = filter === "all" || task.status === filter;
        const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) || task.description.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-100">
                <nav className="bg-white shadow p-4 flex justify-between items-center">
                    <h1 className="text-xl font-bold">Task Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <span>Welcome, {user?.name}</span>
                        <button onClick={logout} className="text-red-500 hover:text-red-700">Logout</button>
                    </div>
                </nav>

                <div className="p-8 max-w-6xl mx-auto">
                    {/* Add Task Form */}
                    <div className="bg-white p-6 rounded-lg shadow mb-8">
                        <h2 className="text-lg font-bold mb-4">Add New Task</h2>
                        <form onSubmit={handleCreateTask} className="flex flex-col md:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Title"
                                value={newTaskTitle}
                                onChange={(e) => setNewTaskTitle(e.target.value)}
                                className="border p-2 rounded flex-1 text-black"
                                required
                            />
                            <input
                                type="text"
                                placeholder="Description"
                                value={newTaskDesc}
                                onChange={(e) => setNewTaskDesc(e.target.value)}
                                className="border p-2 rounded flex-1 text-black"
                            />
                            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Task</button>
                        </form>
                    </div>

                    {/* Filters */}
                    <div className="flex justify-between mb-4">
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border p-2 rounded w-full md:w-1/3 text-black"
                        />
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="border p-2 rounded text-black"
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    {/* Task List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredTasks.map(task => (
                            <div key={task._id} className="bg-white p-4 rounded shadow border-l-4 border-blue-500">
                                {editingTask?._id === task._id ? (
                                    <div className="flex flex-col gap-2">
                                        <input value={editingTask.title} onChange={e => setEditingTask({ ...editingTask, title: e.target.value })} className="border p-1 text-black" />
                                        <input value={editingTask.description} onChange={e => setEditingTask({ ...editingTask, description: e.target.value })} className="border p-1 text-black" />
                                        <select value={editingTask.status} onChange={e => setEditingTask({ ...editingTask, status: e.target.value })} className="border p-1 text-black">
                                            <option value="pending">Pending</option>
                                            <option value="in-progress">In Progress</option>
                                            <option value="completed">Completed</option>
                                        </select>
                                        <div className="flex gap-2">
                                            <button onClick={() => handleUpdateTask(editingTask)} className="bg-green-500 text-white px-2 py-1 rounded">Save</button>
                                            <button onClick={() => setEditingTask(null)} className="bg-gray-500 text-white px-2 py-1 rounded">Cancel</button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <h3 className="font-bold text-lg">{task.title}</h3>
                                        <p className="text-gray-600 mb-2">{task.description}</p>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className={`px-2 py-1 rounded ${task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {task.status}
                                            </span>
                                            <div className="flex gap-2">
                                                <button onClick={() => setEditingTask(task)} className="text-blue-500 hover:text-blue-700">Edit</button>
                                                <button onClick={() => handleDeleteTask(task._id)} className="text-red-500 hover:text-red-700">Delete</button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                    {filteredTasks.length === 0 && <p className="text-center text-gray-500 mt-8">No tasks found.</p>}
                </div>
            </div>
        </ProtectedRoute>
    );
}
