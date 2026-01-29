const app = require('./src/app')
require("./src/services/notification.service");

const dotenv = require('dotenv')
const connectDb = require('./src/configs/db')
connectDb()
dotenv.config()

const port = process.env.PORT||5000

app.listen(port,()=>{
    console.log(`Server is running on ${port}`)
})