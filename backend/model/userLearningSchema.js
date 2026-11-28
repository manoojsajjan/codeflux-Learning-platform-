const mongoose = require("mongoose")


const userLearnProgress = new mongoose.Schema({
    userId: { type: mongoose.Schema.ObjectId, required: true },
    pythonLearning: { type: Number, default: 0 },
    javaLearning: { type: Number, default: 0 },
    cLearning: { type: Number, default: 0 },
    javaScriptLearning: { type: Number, default: 0 },
    dartLearning: { type: Number, default: 0 },
    rLearning: { type: Number, default: 0 },
    dsaLearning: {
        type: [Number],
        default: []
    },
    strikeRate: { type: Number, default: 0 },
    lastSolvedDate: { type: Date, default: null }
})

const userLearnProgressModel = mongoose.model("userLearningDetails", userLearnProgress)
module.exports = userLearnProgressModel