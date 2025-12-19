const path = require("path")
const root = path.join(__dirname, "..", "public")

const router = require("express").Router()

router.get("/admin", (req, res) => {
    res.sendFile("admin.html", { root })
})

//Wildcard Route
router.get(/^(.*)$/, (req, res) => {
    res.sendFile("index.html", { root })
})


module.exports = router