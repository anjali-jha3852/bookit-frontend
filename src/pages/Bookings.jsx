import { useEffect, useState } from "react";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

 useEffect(() => {
  fetch("https://bookit-backend-2jbd.onrender.com/bookings")
    .then(res => res.json())
    .then(data => {
      console.log("Bookings UI data:", data);
      setBookings(data || []);
    })
    .catch(console.error);
}, []);

  if (!bookings.length) {
    return (
      <div className="text-center min-h-screen flex items-center justify-center text-lg">
        No bookings found
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">All Bookings</h1>

      <div className="grid gap-4">
        {bookings.map((b) => {
          const exp = b.experience_id || b.experience;
          const slot = b.slot_id || b.slot;

          const slotTime = slot?.slot_time ? new Date(slot.slot_time) : null;
          const date = slotTime ? slotTime.toLocaleDateString() : "N/A";
          const time = slotTime ? slotTime.toLocaleTimeString() : "N/A";

          return (
            <div key={b._id} className="bg-white shadow-md p-4 rounded-xl border">
              <h2 className="text-lg font-bold">{exp?.title || "Experience"}</h2>

              <p className="text-gray-600">{date} • {time}</p>

              <p><b>Name:</b> {b.customer_name}</p>
              <p><b>Email:</b> {b.customer_email}</p>
              <p><b>Seats:</b> {b.seats}</p>
              <p><b>Paid:</b> ₹{(b.final_amount || 0) / 100}</p>

              <p className="text-gray-500 text-sm">Booking ID: {b._id}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
