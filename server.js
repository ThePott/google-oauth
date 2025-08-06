const dotenv = require("dotenv")
dotenv.config()
const axios = require("axios")
const cors = require("cors")
const express = require("express")

const app = express()
app.use(express.json())
app.use(express.text())

const corsOptions = {
    origin: ["http://localhost:5500"],
    methods: ["GET", "POST"],
    // allowHeaders: ["Content-Type", "Authorization"]
}
app.use(cors(corsOptions))

const clientId = process.env.GOOGLE_CLIENT_ID
/** NEVER send to client */
const clientSecret = process.env.GOOGLE_CLIENT_SECRET

app.get("/env", (req, res) => {
    try {
        res.status(200).send(clientId)
    } catch (error) {
        console.log("---- ERROR OCCURED:", error)
        res.status(500).json(error)
    }
})

const PORT = 3000
app.listen(PORT, () => console.log("server is on port:", PORT))