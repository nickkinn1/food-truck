//SHOW MENU
async function showMenu() {
    const menu = await fetch("/api/v1/menu")
    const menuJson = await menu.json()

    const menuSection = document.createElement("section")
    menuSection.id = "menu-section"
    menuSection.innerHTML = "<h2>Menu</h2>"

    menuJson.forEach(({ name, description, price, url }) => {
        const menuCard = document.createElement("div")
        menuCard.classList.add("menu-card")
        menuCard.innerHTML = `
                                <img src="${url}" alt="">
                                <p class="menu-title">${name}</p>
                                <p class="menu-desc">${description}</p>
                                <p class="menu-price">${price}</p>
                            `
        menuSection.append(menuCard)
    })

    document.body.appendChild(menuSection)
}

//SHOW EVENTS
async function showEvents() {
    const events = await fetch("/api/v1/events")
    const eventsJson = await events.json()

    const eventsSection = document.createElement("section")
    eventsSection.id = "events-section"
    eventsSection.innerHTML = "<h2>Events</h2>"

    eventsJson.forEach(({ _id, name, location, date, time }) => {
        const eventCard = document.createElement("div")
        eventCard.classList.add("event-card")
        eventCard.innerHTML = `
                                <p class="event-title">${name}</p>
                                <p class="event-loc">${location}</p>
                                <p class="event-date">${date}</p>
                                <p class="event-time">${time}</p>
                            `
        eventCard.addEventListener("click", () => {
            window.location.href = `/event/${_id}`
        })
        eventsSection.append(eventCard)
    })

    document.body.appendChild(eventsSection)
}

//SHOW EVENT by ID
async function showEventByID(id) {
    const event = await fetch(`/api/v1/events/${id}`)
    const { name, location, date, time } = await event.json()
    if (name) {
        const eventsSection = document.createElement("section")
        eventsSection.id = "events-section"

        const eventCard = document.createElement("div")
            eventCard.classList.add("event-card")
            eventCard.innerHTML = `
                                    <p class="event-title">${name}</p>
                                    <p class="event-loc">${location}</p>
                                    <p class="event-date">${date}</p>
                                    <p class="event-time">${time}</p>
                                `
            eventsSection.append(eventCard)
            document.body.appendChild(eventsSection)
    } else {
        window.location.href = "/events"
    }
}

//ROUTER
(async () => {
    
    const { pathname } = window.location
    const [ , searchType, identifer ] = pathname.split("/")


    switch (searchType) {
        case "event":
            showEventByID(identifer)
            break;

        case "events":
            showEvents()
            break

        default:
            await showMenu()
            showEvents()
            break;
    }

})()



