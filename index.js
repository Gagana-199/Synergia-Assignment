import express from "express";

const app = express();
app.use(express.json());

// 🧠 Temporary in-memory data
let bookings = [
  { id: 1, name: "Ravi", email: "ravi@example.com", ticketType: "student" },
  { id: 2, name: "Ananya", email: "ananya@example.com", ticketType: "general" }
];

// ✅ 1. GET all bookings
app.get("/api/bookings", (req, res) => {
  res.status(200).json({ total: bookings.length, bookings });
});

// ✅ 2. POST - Create a new booking
app.post("/api/bookings", (req, res) => {
  const { name, email, ticketType } = req.body;

  if (!name || !email || !ticketType) {
    return res.status(400).json({ error: "Please provide all fields." });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    email,
    ticketType,
    createdAt: new Date()
  };

  bookings.push(newBooking);
  res.status(201).json({ message: "Booking created successfully!", booking: newBooking });
});

// ✅ 3. GET booking by ID
app.get("/api/bookings/:id", (req, res) => {
  const booking = bookings.find(b => b.id === parseInt(req.params.id));
  if (!booking) return res.status(404).json({ error: "Booking not found." });
  res.status(200).json(booking);
});

// ✅ 4. PUT - Update booking details
app.put("/api/bookings/:id", (req, res) => {
  const booking = bookings.find(b => b.id === parseInt(req.params.id));
  if (!booking) return res.status(404).json({ error: "Booking not found." });

  const { name, ticketType } = req.body;
  if (name) booking.name = name;
  if (ticketType) booking.ticketType = ticketType;

  res.status(200).json({ message: "Booking updated successfully!", updatedBooking: booking });
});

// ✅ 5. DELETE - Cancel a booking
app.delete("/api/bookings/:id", (req, res) => {
  const bookingIndex = bookings.findIndex(b => b.id === parseInt(req.params.id));

  if (bookingIndex === -1) {
    return res.status(404).json({ error: "Booking not found." });
  }

  const removedBooking = bookings.splice(bookingIndex, 1)[0];
  res.status(200).json({ message: "Booking cancelled successfully!", cancelled: removedBooking });
});

// ✅ Server setup
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
