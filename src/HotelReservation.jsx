
import React, { useState } from "react";
import "./HotelReservation.css";

function HotelReservation() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("Single Room");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [booking, setBooking] = useState(null);

  const bookHotel = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !checkIn || !checkOut) {
      alert("Please fill all the details!");
      return;
    }

    if (checkOut <= checkIn) {
      alert("Check-out date must be after check-in date!");
      return;
    }

    const confirmBooking = window.confirm(
      "Confirm Hotel Reservation?\n\n" +
      "Guest: " + name +
      "\nRoom: " + room +
      "\nGuests: " + guests
    );

    if (confirmBooking) {
      setBooking({
        name,
        email,
        room,
        checkIn,
        checkOut,
        guests
      });

      alert("Hotel reservation successful!");
    } else {
      alert("Reservation cancelled!");
    }
  };

  return (
    <div className="hotel-container">

      <div className="hotel-header">
        <h1>Grand Palace Hotel</h1>
        <p>Enjoy a comfortable and luxurious stay</p>
      </div>

      <div className="hotel-card">

        <h2>Hotel Reservation</h2>

        <form onSubmit={bookHotel}>

          <label>Guest Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Room Type</label>
          <select
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          >
            <option>Single Room</option>
            <option>Double Room</option>
            <option>Deluxe Room</option>
            <option>Suite Room</option>
          </select>

          <label>Check-in Date</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            required
          />

          <label>Check-out Date</label>
          <input
            type="date"
            value={checkOut}
            min={checkIn || undefined}
            onChange={(e) => setCheckOut(e.target.value)}
            required
          />

          <label>Number of Guests</label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
          </select>

          <button type="submit">
            Confirm Reservation
          </button>

        </form>

        {booking && (
          <div className="booking-details">
            <h2>Booking Confirmed!</h2>
            <p><b>Guest:</b> {booking.name}</p>
            <p><b>Email:</b> {booking.email}</p>
            <p><b>Room:</b> {booking.room}</p>
            <p><b>Check-in:</b> {booking.checkIn}</p>
            <p><b>Check-out:</b> {booking.checkOut}</p>
            <p><b>Guests:</b> {booking.guests}</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default HotelReservation;
