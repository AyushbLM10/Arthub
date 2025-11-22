const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECTION_URL);
        console.info('Database connected successfully');
    } catch (error) {
        console.error('Database connection failed:');
    }
}
module.exports = connectDB;