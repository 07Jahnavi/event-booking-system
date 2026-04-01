import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    date: "",
    price: "",
    totalSeats: ""
  });

  const token = localStorage.getItem("token");

  const fetchEvents = async () => {
    const res = await axios.get("http://localhost:5000/api/events");
    setEvents(res.data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const createEvent = async () => {
    await axios.post(
      "http://localhost:5000/api/events",
      {
        title: form.title,
        description: "Event",
        date: form.date,
        location: "Hyderabad",
        price: Number(form.price),
        totalSeats: Number(form.totalSeats),
        availableSeats: Number(form.totalSeats)
      },
      {
        headers: { Authorization: "Bearer " + token }
      }
    );

    setForm({ title: "", date: "", price: "", totalSeats: "" });
    fetchEvents();
  };

  return (
    <div className="admin-container">

      <h2 className="admin-title">⚙️ Admin Dashboard</h2>

      {/* FORM */}
      <div className="admin-form">
        <input
          placeholder="Event Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Seats"
          value={form.totalSeats}
          onChange={(e) => setForm({ ...form, totalSeats: e.target.value })}
        />

        <button onClick={createEvent}>Create Event</button>
      </div>

      {/* EVENTS */}
      <h3 className="admin-subtitle">All Events</h3>

      <div className="admin-grid">
        {events.map((event) => (
          <div key={event._id} className="admin-card">
            <h3>{event.title}</h3>

            <p>📅 {new Date(event.date).toDateString()}</p>
            <p>💰 ₹{event.price}</p>
            <p>🎟 Seats: {event.availableSeats}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Admin;