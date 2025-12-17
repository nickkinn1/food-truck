const router = require("express").Router()

const { getCollection, ObjectId } = require("../../../dbconnect")

let menuCollection = null
const getMenu = async () => {
    if(!menuCollection) menuCollection = await getCollection("foodTruckDB", "menu")
    return menuCollection 
}

let eventCollection = null
const getEvents = async () => {
    if(!eventCollection) eventCollection = await getCollection("foodTruckDB", "events")
    return eventCollection 
}

router.get("/menu", async (req, res) => {
    const collection = await getMenu()
    const found = await collection.find().toArray()

    if(found) res.send(found)
    else res.send({ error: {message: `Could not find any menu items`} })
})

router.get("/menu/:id", async (req, res) => {
    const { id } = req.params

    const collection = await getMenu()
    try{
        const found = await collection.findOne({_id: new ObjectId(id)})

        if(found) res.send(found)
        else res.send({ error: {message: `Could not find menu item with id: ${id}`} })
    }
    catch{
        res.send({ error: {message: `Could not find menu item with id: ${id}`} })
    }
})

router.get("/events", async (req, res) => {
    const collection = await getEvents()
    const found = await collection.find().toArray()

    if(found) res.send(found)
    else res.send({ error: {message: `Could not find any events`} })
})

router.get("/events/:id", async (req, res) => {
    const { id } = req.params

    const collection = await getEvents()
    try{
        const found = await collection.findOne({_id: new ObjectId(id)})

        if(found) res.send(found)
        else res.send({ error: {message: `Could not find an event with id: ${id}`} })
    }
    catch{
        res.send({ error: {message: `Could not find an event with id: ${id}`} })
    }
})







router.post("/menu", async (req, res) => {
    const { menuItems } = req.body

    const menuCollection = await getMenu()
    const { insertedIds } = await menuCollection.insertMany(menuItems)
    
    res.send(insertedIds)
})

router.post("/events", async (req, res) => {
    const { events } = req.body
    
    const eventCollection = await getEvents()
    const { insertedIds } = await eventCollection.insertMany(events)
    
    res.send(insertedIds)
})

module.exports = router