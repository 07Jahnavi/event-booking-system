import { useEffect, useState } from "react";
import axios from "axios";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "../components/PaymentForm";

const stripePromise = loadStripe("pk_test_51TGvwRCKAJHKpSHicRPcEHFpUrryZ03uyIvgAVRAnBdfLjFHDG0JyF7k8TOAGWzwhx3rv8UgaOw5LHgtycadd2qA00JMVLFdhV");

function Home() {
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tickets, setTickets] = useState(1);
  const [showAll, setShowAll] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/api/events")
      .then(res => setEvents(res.data));
  }, []);

  const filteredEvents = events.filter((event) => {
    const d = new Date(event.date);
    return (
      d.getDate() === selectedDate.getDate() &&
      d.getMonth() === selectedDate.getMonth() &&
      d.getFullYear() === selectedDate.getFullYear()
    );
  });

  const displayEvents = showAll ? events : filteredEvents;

  return (
    <div className="home-container">

      <h2 className="page-title">🎟 Explore Events</h2>

      {/* FILTER */}
      <div className="filter-box">
        <button onClick={() => setShowAll(true)}>All Events</button>
        <button onClick={() => setShowAll(false)}>By Date</button>
      </div>

      {!showAll && (
        <div className="calendar-box">
          <Calendar onChange={setSelectedDate} value={selectedDate} />
        </div>
      )}

      {/* TICKETS */}
      <div className="ticket-box">
        <label>Select Tickets:</label>
        <input
          type="number"
          value={tickets}
          min="1"
          onChange={(e) => setTickets(Number(e.target.value))}
        />
      </div>

      {/* EVENTS */}
      <div className="event-grid">
        {displayEvents.map((event) => (
          <div key={event._id} className="event-card">

            <h3>{event.title}</h3>

            <p className="location">{event.location}</p>
            <p className="date">
              📅 {new Date(event.date).toDateString()}
            </p>

            <p className="price">₹{event.price}</p>

            <p className="seats">
              Available Seats: {event.availableSeats}
            </p>

            {tickets > event.availableSeats && (
              <p className="error">Not enough seats ❌</p>
            )}

            <div className="payment-box">
              <Elements stripe={stripePromise}>
                <PaymentForm
                  eventId={event._id}
                  tickets={tickets}
                  availableSeats={event.availableSeats}
                />
              </Elements>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;