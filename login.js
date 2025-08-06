const loginButton = document.querySelector("#login-button")
const logoutButton = document.querySelector("#logout-button")
const profileImage = document.querySelector("#profile-image")
const profileName = document.querySelector("#profile-name")

let clientId = null
const redirectUri = "http://localhost:5500"

loginButton.addEventListener("click", async () => {
    const response = await axios.get("http://localhost:3000/env")
    clientId = response.data.clientId
    
    debugger
    const scopeArray = ["https://www.googleapis.com/auth/userinfo.profile", "https://www.googleapis.com/auth/userinfo.email"]
    const scope = scopeArray.join(" ")
    location.href = `https://accounts.google.com/o/oauth2/v2/auth/?client_id=${clientId}&redirect_uri=${redirect_uri}&response_type=token&scope=${scope}`
})
