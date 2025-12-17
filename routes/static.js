const path = require("path")
const root = path.join(__dirname, "..", "public")

const router = require("express").Router()

router.get("/", (req, res) => {
    res.sendFile("index.html", { root })
})

router.get("/events", (req, res) => {
    res.sendFile("index.html", { root })
})

router.get("/event/:id", (req, res) => {
    res.sendFile("index.html", { root })
})

router.get("/admin", (req, res) => {
    res.sendFile("admin.html", { root })
})

module.exports = router