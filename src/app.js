const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()
const authRoutes = require("./routes/auth.routes");
const libraryRoutes = require("./routes/library.routes");
const studentRoutes = require("./routes/student.routes");
const feeRoutes = require("./routes/fee.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const seatRoutes = require("./routes/seat.routes");

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes);
app.use("/api/library", libraryRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/fee", feeRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/seat",seatRoutes );

app.get("/",(req,res)=>{
    res.send("Backend is working")
})
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error"
  });
});

module.exports = app