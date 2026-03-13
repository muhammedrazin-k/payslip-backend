const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.mongo_url)
        return true
        
    } catch (err) {
        console.log("mongo connection is failled due to ",err.message)
        throw err
        
    }
}

module.exports = connectDB;