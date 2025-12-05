const express = require("express");
const cors = require("cors");
const scheduleRouter = require("./routes/schedule");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", scheduleRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));