const loginButton = document.querySelector("#login-button")
const logoutButton = document.querySelector("#logout-button")
const profileImage = document.querySelector("#profile-image")
const profileName = document.querySelector("#profile-name")

const redirectUri = "http://localhost:5500"
let clientId = null
let accessToken = null

axios.defaults.baseURL = "http://localhost:3000"
axios.defaults.headers.common["Content-Type"] = "text/plain"
axios.defaults.timeout = 2500

loginButton.addEventListener("click", async () => {
    const response = await axios.get("/env")
    clientId = response.data
    if (!clientId) { debugger }

    const scope = "https://www.googleapis.com/auth/userinfo.profile"
    location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`
})

const updateUi = (name, picture) => {
    if (!name) {
        profileImage.classList.add("hidden")
        logoutButton.classList.add("hidden")
        loginButton.classList.remove("hidden")
    } else {
        profileImage.classList.remove("hidden")
        logoutButton.classList.remove("hidden")
        loginButton.classList.add("hidden")
    }
    profileName.innerText = name
    profileImage.src = picture
}

window.addEventListener("load", async () => {
    const currentUrl = window.location.href
    const url = new URL(currentUrl)
    const searchParams = url.searchParams
    const code = searchParams.get("code")
    if (!code) { return }

    const responseToken = await axios.post("/code-to-token", code)
    accessToken = responseToken.data

    const responseUser = await axios.get("/user", { headers: { "Authorization": `Bearer ${accessToken}` } })
    const { name, picture } = responseUser.data
    updateUi(name, picture)
})

logoutButton.addEventListener("click", () => {
    clientId = null
    accessToken = null
    updateUi("", "")
})