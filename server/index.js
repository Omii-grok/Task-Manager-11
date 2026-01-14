const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

// const connectDB = require('./config/db');
// connectDB(); // Disabled for local file mode

const app = express();
const PORT = process.env.PORT || 5000;

const fs = require('fs');
const path = require('path');
const morgan = require('morgan');

// Create a write stream (in append mode)
const accessLogStream = fs.createWriteStream(path.join(__dirname, 'access.log'), { flags: 'a' });

// Setup the logger
app.use(morgan('combined', { stream: accessLogStream }));
app.use(morgan('dev')); // Also log to console

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
