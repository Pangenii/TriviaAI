require("dotenv").config();
const express = require("express");
const logger = require("./Utils/logger")
const cors = require("cors");
const app = express();
const QuestionRoutes = require("./Routes/Question.routes")
const { connectDB } = require("./Config/connectToDB")

const PORT = process.env.PORT;
const DB_URL = process.env.MONGO_URL;

connectDB(DB_URL);

//middleware
app.use(express.json())
app.use(cors())


app.use("/api/question", QuestionRoutes);

app.listen(PORT, () => {
    logger.info(`Server is running on the PORT : ${PORT}`)
})




