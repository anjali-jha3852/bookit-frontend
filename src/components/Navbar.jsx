import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 bg-white shadow flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">BookIt</Link>

      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/bookings" className="hover:underline">My Bookings</Link>
      </div>
    </nav>
  );
}
