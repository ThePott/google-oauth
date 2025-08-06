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

const redirectUri = "http://localhost:5500"
const clientId = process.env.GOOGLE_CLIENT_ID
/** NEVER send to client */
const clientSecret = process.env.GOOGLE_CLIENT_SECRET

app.get("/env", (req, res) => {
    try {
        res.status(200).send(clientId)
    } catch (error) {
        console.log("---- ERROR OCCURED in env")
        res.status(500).json(error)
    }
})

app.post("/code-to-token", async (req, res) => {
    try {
        const code = req.body
        // const url = `https://oauth2.googleapis.com/token?client_id=${clientId}&client_secret=${clientSecret}&code=${code}&grant_type=authorization_code&redirect_uri=${redirectUri}`
        // const response = await axios.get("url")
        const url = "https://oauth2.googleapis.com/token"
        const response = await axios.post(url, {
            client_id: clientId,
            client_secret: clientSecret,
            code: code,
            grant_type: "authorization_code",
            redirect_uri: redirectUri
        })
        const accessToken = response.data.access_token
        console.log("---- access token:", accessToken)
        res.send(accessToken)
    } catch (error) {
        console.log("---- ERROR OCCURED in code to token")
        res.status(500).json(error)
    }
})

app.get("/user", async (req, res) => {
    try {
        const accessToken = req.headers.authorization.split(" ")[1]
        // 구글 공식문서에서 어떻게 찾는지 모르겠다
        const url = `https://www.googleapis.com/oauth2/v2/userinfo`

        const response = await axios.get(url, {headers: {"Authorization": `Bearer ${accessToken}`}})
        const { name, picture } = response.data
        res.status(200).json({name, picture})
    } catch (error) {
        console.log("---- ERROR OCCURED in user ----")
        // console.log("code:", error.code)
        // console.log("status code:", error.response.status)
        // console.log("status text:", error.response.statusText)
        // console.log("data:", error.response.data)
        // console.log("staus:", error.status)
        // res.status(500).json(error)
    }
})

const PORT = 3000
app.listen(PORT, () => console.log("server is on port:", PORT))