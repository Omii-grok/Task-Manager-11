const { getDb, saveDb } = require('../utils/jsonDb');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const User = {
    findOne: async ({ email }) => {
        const db = getDb();
        const user = db.users.find(u => u.email === email);
        if (!user) return null;

        // Add matchPassword method to the returned object
        user.matchPassword = async function (enteredPassword) {
            return await bcrypt.compare(enteredPassword, this.password);
        };
        return user;
    },
    findById: async (id) => {
        const db = getDb();
        const user = db.users.find(u => u._id === id);
        return user || null;
    },
    create: async ({ name, email, password }) => {
        const db = getDb();

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = {
            _id: crypto.randomUUID(), // Generate a string ID
            name,
            email,
            password: passwordHash,
            createdAt: new Date().toISOString()
        };

        db.users.push(newUser);
        saveDb(db);

        return newUser;
    }
};

module.exports = User;
