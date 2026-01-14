const { getDb, saveDb } = require('../utils/jsonDb');
const crypto = require('crypto');

const Task = {
    find: async ({ user }) => {
        const db = getDb();
        // user is the ID string here
        return db.tasks.filter(t => t.user === user.toString());
    },
    create: async ({ user, title, description, status }) => {
        const db = getDb();
        const newTask = {
            _id: crypto.randomUUID(),
            user: user.toString(),
            title,
            description,
            status: status || 'pending',
            createdAt: new Date().toISOString()
        };

        db.tasks.push(newTask);
        saveDb(db);

        return newTask;
    },
    findById: async (id) => {
        const db = getDb();
        const task = db.tasks.find(t => t._id === id);

        if (!task) return null;

        // Attach methods
        task.save = async function () {
            const currentDb = getDb();
            const index = currentDb.tasks.findIndex(t => t._id === this._id);
            if (index !== -1) {
                currentDb.tasks[index] = this;
                saveDb(currentDb);
            }
            return this;
        };

        task.deleteOne = async function () {
            const currentDb = getDb();
            const newTasks = currentDb.tasks.filter(t => t._id !== this._id);
            currentDb.tasks = newTasks;
            saveDb(currentDb);
        };

        return task;
    }
};

module.exports = Task;
