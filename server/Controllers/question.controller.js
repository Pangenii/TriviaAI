const logger = require("../Utils/logger")
const Question = require("../Models/Question.model");
const questionBank = require("../assets/questionBank")


const randomQuestion = async (req, res) => {
    try {
        const difficulty = Number(req.query.difficulty) || 1;
        const question = await Question.aggregate([
            { $match: { difficulty: difficulty } },
            { $sample: { size: 1 } }
        ])
        if (!question.length) {
            return res.status(404).json({
                success: false,
                message: "No Questions Found !!!"
            })
        }
        res.status(200).json({
            success: true,
            result: question[0]
        })
    } catch (error) {
        logger.error("Internal server error occured", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error occurred"
        })
    }
}

const pushQuestion = async (req, res) => {
    try {
        const insertedQuestions = await Question.insertMany(questionBank);

        res.status(201).json({
            success: true,
            message: `${insertedQuestions.length} questions added successfully!`,
        });
    } catch (error) {
        console.error("Error inserting questions:", error);
        res.status(500).json({ message: "Failed to add questions", error: error.message });
    }
};

module.exports = { randomQuestion, pushQuestion };