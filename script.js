const trains = [
  { id: 1, name: "Rajdhani Express", from: "Delhi", to: "Mumbai", time: "06:00 AM", fare: 1200 },
  { id: 2, name: "Shatabdi Express", from: "Delhi", to: "Chandigarh", time: "07:30 AM", fare: 800 },
  { id: 3, name: "Duronto Express", from: "Hyderabad", to: "Kolkata", time: "08:45 AM", fare: 1500 },
  { id: 4, name: "Chennai Express", from: "Chennai", to: "Bangalore", time: "09:15 AM", fare: 900 }
];

function searchTrains() {
  const from = document.getElementById('from').value.trim();
  const to = document.getElementById('to').value.trim();
  const date = document.getElementById('journeyDate').value;
  const trainList = document.getElementById('trainList');
  const bookingDetails = document.getElementById('bookingDetails');

  bookingDetails.innerHTML = "";
  trainList.innerHTML = "";

  if (!from || !to || !date) {
    alert("Please fill all fields!");
    return;
  }

  const availableTrains = trains.filter(t => 
    t.from.toLowerCase() === from.toLowerCase() &&
    t.to.toLowerCase() === to.toLowerCase()
  );

  if (availableTrains.length === 0) {
    trainList.innerHTML = `<p>No trains available from ${from} to ${to}</p>`;
    return;
  }

  trainList.innerHTML = `<h2>Available Trains:</h2>`;
  availableTrains.forEach(train => {
    const div = document.createElement("div");
    div.classList.add("train-card");
    div.innerHTML = `
      <h3>${train.name}</h3>
      <p><b>Time:</b> ${train.time}</p>
      <p><b>Fare:</b> ₹${train.fare}</p>
      <button onclick="bookTicket('${train.name}', '${from}', '${to}', '${date}', ${train.fare})">Book Ticket</button>
    `;
    trainList.appendChild(div);
  });
}

function bookTicket(trainName, from, to, date, fare) {
  const bookingDetails = document.getElementById('bookingDetails');
  bookingDetails.innerHTML = `
    <div class="train-card">
      <h2>🎟 Booking Confirmed!</h2>
      <p><b>Train:</b> ${trainName}</p>
      <p><b>From:</b> ${from}</p>
      <p><b>To:</b> ${to}</p>
      <p><b>Date:</b> ${date}</p>
      <p><b>Total Fare:</b> ₹${fare}</p>
      <button onclick="returnBooking('${to}', '${from}')">Book Return Ticket</button>
    </div>
  `;
}

function returnBooking(from, to) {
  document.getElementById('from').value = from;
  document.getElementById('to').value = to;
  document.getElementById('journeyDate').value = "";
  document.getElementById('trainList').innerHTML = "";
  document.getElementById('bookingDetails').innerHTML = "";
  alert("You can now book your return ticket!");
}
