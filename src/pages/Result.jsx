import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Result() {
  const [params] = useSearchParams();
  const status = params.get("status");
  const [info, setInfo] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("lastBooking");
    if (data) setInfo(JSON.parse(data));
  }, []);

  if (status !== "success") {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-red-600">Booking Failed ❌</h1>
        <p>Please try again.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-lg mx-auto text-center space-y-4">
      <h1 className="text-2xl font-bold text-green-600">Booking Successful ✅</h1>

      {info && (
        <div className="bg-white shadow rounded p-4 text-left">
          <p><b>Experience:</b> {info.title}</p>
          <p><b>Name:</b> {info.name}</p>
          <p><b>Email:</b> {info.email}</p>
          <p><b>Paid:</b> ₹{info.amount}</p>
        </div>
      )}

      <a 
        href="/bookings" 
        className="block bg-blue-600 text-white py-2 rounded mt-4"
      >
        View My Bookings
      </a>
    </div>
  );
}

