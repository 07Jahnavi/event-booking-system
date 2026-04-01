function EventCard({ event, onBook }) {
  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p>{event.location}</p>
      <p>₹{event.price}</p>
      <p>Seats: {event.availableSeats}</p>

      <button onClick={() => onBook(event._id)}>Book</button>
    </div>
  );
}

export default EventCard;