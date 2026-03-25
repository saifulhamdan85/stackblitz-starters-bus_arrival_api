const busStopIdInput = document.getElementById("busstopID")
const arrivalSchedule = document.getElementById("arrivalschedule")

async function fetchBusArrival(busStopID) {
  const response = await fetch(`https://sg-bus-arrivals.vercel.app/?id=${busStopID}`)

  if (response.ok) {
    const busArrival = await response.json()
    return busArrival
  } else {
    throw new Error("Error fetching data.")
  }
}

function formatArrivalData(arrivalData) {
  const buses = arrivalData.services
  
  //Start the table before the loop
  let html = `
    <table>
    <thead>
      <tr>
        <th>Bus No.</th>
        <th>Operator</th>
        <th>Next Arrival</th>
      </tr>
    </thead>
    <tbody>
  `
  //Loop only thru the rows
  for (const bus of buses) {
    html += `
      <tr>
        <td>${bus.bus_no}</td>
        <td>${bus.operator}</td>
        <td>${bus.next_bus_mins <= 0 ? 'Arrived' : bus.next_bus_mins + ' min'}</td>
      </tr>
    `
  }

  // Close the table tags
  html += `</tbody></table>`
  return html
}

function displayBusArrival(busStopId) {
  arrivalSchedule.innerHTML = 'Loading..'

  fetchBusArrival(busStopId)
  .then((arrivalData) => {
    //Check if service exist and not empty
    if (!arrivalData.services || arrivalData.services.length === 0) {
      arrivalSchedule.innerHTML = "No buses found for this stop."
      return
    }
    const formattedArrivalData = formatArrivalData(arrivalData)
    arrivalSchedule.innerHTML = formattedArrivalData
  })
  .catch((error) => {
    arrivalSchedule.innerHTML = "Failed to load data. Please check the bus stop ID."
    console.error("Error: ", error)
  })
}

function showArrival() {
  const id = busStopIdInput.value
  if (id) {
    displayBusArrival(id)
  } else {
    alert("Please enter a Bus Stop ID");
  }
}

window.showArrival = showArrival