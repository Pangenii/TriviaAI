const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    options: {
        A: { type: String, required: true },
        B: { type: String, required: true },
        C: { type: String, required: true },
        D: { type: String, required: true },
    },
    correctAnswer: {
        type: String,
        enum: ["A", "B", "C", "D"],
        required: true
    },
    // 1 = easy, 2 = medium, 3 = hard
    difficulty: {
        type: Number,
        min: 1,
        max: 3,
        required: true,
    },

    explanation: {
        type: String,
    },
}, { timestamps: true });

const Question = mongoose.model("Question", questionSchema);

module.exports = Question;