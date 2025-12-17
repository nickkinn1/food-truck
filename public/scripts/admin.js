function checkInputs(container) {
  const inputs = document.querySelectorAll(`${container} input`);

  for (const input of inputs) {
    if (input.value.trim() === "") {
      return false;
    }
  }

  return true
}

(async () => {

    const menuForm = document.querySelector("#menuForm")
    const menuName = document.querySelector("#menuName")
    const menuDescription = document.querySelector("#menuDescription")
    const menuPrice = document.querySelector("#menuPrice")
    const menuUrl = document.querySelector("#menuUrl")
    const menuSubmit = document.querySelector("#menuSubmit")

    menuSubmit.addEventListener("click", async () => {
        if(checkInputs("#menuForm")) {
            const data = {
                "menuItems" : [
                    {
                        "name": menuName.value,
                        "description": menuDescription.value,
                        "price": menuPrice.value,
                        "url": menuUrl.value
                    }
                ]
            }

            const res = await fetch("/api/v1/menu", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json' // *HEADER* indicates the body format
                },
                body: JSON.stringify(data) 
            })
        } else {
            alert("Complete all fields for new menu item")
        }
    })




    const eventForm = document.querySelector("#eventForm")
    const eventName = document.querySelector("#eventName")
    const eventLocation = document.querySelector("#eventLocation")
    const eventDate = document.querySelector("#eventDate")
    const eventTime = document.querySelector("#eventTime")
    const eventSubmit = document.querySelector("#eventSubmit")

    eventSubmit.addEventListener("click", async () => {
        if(checkInputs("#eventForm")) {
            const data = {
                "events" : [
                    {
                        "name": eventName.value,
                        "location": eventLocation.value,
                        "date": eventDate.value,
                        "time": eventTime.value
                    }
                ]
            }

            const res = await fetch("/api/v1/events", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json' // *HEADER* indicates the body format
                },
                body: JSON.stringify(data) 
            })
        } else {
            alert("Complete all fields for new event")
        }
    })

})()