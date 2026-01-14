const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, '../../database.json');

const getDb = () => {
    if (!fs.existsSync(dbPath)) {
        fs.writeFileSync(dbPath, JSON.stringify({ users: [], tasks: [] }, null, 2));
    }
    try {
        return JSON.parse(fs.readFileSync(dbPath));
    } catch (e) {
        return { users: [], tasks: [] };
    }
}

const saveDb = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

module.exports = { getDb, saveDb };
