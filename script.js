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

  if (from.toLowerCase() === to.toLowerCase()) {
    alert("From and To cannot be the same!");
    return;
  }

  const availableTrains = trains.filter(t => 
    (t.from.toLowerCase() === from.toLowerCase() &&
     t.to.toLowerCase() === to.toLowerCase()) ||

    (t.from.toLowerCase() === to.toLowerCase() &&
     t.to.toLowerCase() === from.toLowerCase()) // reverse route
  );

  if (availableTrains.length === 0) {
    trainList.innerHTML = `<p>No trains available from ${from} to ${to}</p>`;
    return;
  }

  trainList.innerHTML = `<h2>Available Trains:</h2>`;

  availableTrains.forEach(train => {
    const isReverse =
      train.from.toLowerCase() === to.toLowerCase() &&
      train.to.toLowerCase() === from.toLowerCase();

    const div = document.createElement("div");
    div.classList.add("train-card");

    div.innerHTML = `
      <h3>${train.name}</h3>
      <p><b>Route:</b> ${from} → ${to}</p>
      <p><b>Time:</b> ${train.time}</p>
      <p><b>Fare:</b> ₹${train.fare}</p>
      <button onclick="bookTicket('${train.name}', '${from}', '${to}', '${date}', ${train.fare})">
        Book Ticket
      </button>
    `;

    trainList.appendChild(div);
  });
}
