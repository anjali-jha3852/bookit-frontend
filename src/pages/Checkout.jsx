import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  createBooking,
  validatePromo,
  fetchExperienceById,
  fetchSlots,
} from "../api";

export default function Checkout() {
  const { state } = useLocation();
  const nav = useNavigate();

  const [experience, setExperience] = useState(state?.experience || null);
  const [slots, setSlots] = useState([]);
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [form, setForm] = useState({ name: "", email: "", promo: "" });
  const [seats, setSeats] = useState(1);
  const [discountCents, setDiscountCents] = useState(0);
  const [loadingExp, setLoadingExp] = useState(false);
  const [promoApplying, setPromoApplying] = useState(false);

  // ✅ Load experience if opened directly
  useEffect(() => {
    if (experience?._id) return;

    if (state?.id) {
      setLoadingExp(true);
      fetchExperienceById(state.id)
        .then((res) => {
          console.log("Experience API ->", res.data);
          setExperience(res.data.experience); // ✅ correct
        })
        .catch(() => alert("Experience not found"))
        .finally(() => setLoadingExp(false));
    }
  }, [state, experience]);

  // ✅ Load slots
  useEffect(() => {
    if (!experience?._id) return;

    console.log("Fetching slots for exp:", experience._id);

    fetchSlots(experience._id)
      .then((res) => {
        const list = res.data.slots || []; // ✅ FIX HERE
        console.log("Slots received:", list);
        setSlots(list);

        if (list.length && !selectedSlotId) {
          setSelectedSlotId(list[0]._id);
        }
      })
      .catch((e) => console.log("Slots error", e));
  }, [experience]);

  if (loadingExp) return <div className="p-6">Loading...</div>;
  if (!experience) return <div className="p-6">No experience selected</div>;

  const basePrice = experience.price_cents || 0;
  const subtotal = basePrice * Number(seats);
  const final = Math.max(0, subtotal - discountCents);

  const applyPromo = async () => {
    if (!form.promo) return alert("Enter promo code");
    setPromoApplying(true);

    try {
      const res = await validatePromo(form.promo);
      if (!res.data.valid) return alert("Invalid Promo ❌");

      const promo = res.data.promo;
      const discount = promo.percent_off
        ? Math.round((subtotal * promo.percent_off) / 100)
        : promo.flat_cents;

      setDiscountCents(discount);
      alert("Promo Applied ✅");
    } catch {
      alert("Failed to apply promo 🚫");
    } finally {
      setPromoApplying(false);
    }
  };

  const submit = async () => {
    if (!form.name || !form.email) return alert("Enter all details");
    if (!selectedSlotId) return alert("Select a slot");

    try {
      await createBooking({
        experience_id: experience._id,
        slot_id: selectedSlotId,
        customer_name: form.name,
        customer_email: form.email,
        seats: Number(seats),
        promo_code: form.promo || undefined,
      });

      nav("/result?status=success");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed ❌");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-4">
      <h2 className="text-xl font-bold">Checkout — {experience.title}</h2>

      <input
        className="border p-2 w-full rounded"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="border p-2 w-full rounded"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      {/* Slot Dropdown */}
      <select
        className="border p-2 w-full rounded"
        value={selectedSlotId}
        onChange={(e) => setSelectedSlotId(e.target.value)}
      >
        <option value="">Select a Slot</option>
        {slots.length > 0 ? (
          slots.map((s) => (
            <option key={s._id} value={s._id}>
              {new Date(s.slot_time).toLocaleString()} — Spots:{" "}
              {(s.capacity || 0) - (s.booked_seats || 0)}
            </option>
          ))
        ) : (
          <option disabled>No slots available</option>
        )}
      </select>

      <input
        type="number"
        min="1"
        className="border p-2 w-24 rounded"
        value={seats}
        onChange={(e) => setSeats(e.target.value)}
      />

      <div className="flex gap-2">
        <input
          className="border p-2 flex-1 rounded"
          placeholder="Promo Code"
          value={form.promo}
          onChange={(e) => setForm({ ...form, promo: e.target.value })}
        />
        <button
          onClick={applyPromo}
          disabled={promoApplying}
          className="bg-gray-800 text-white px-4 rounded"
        >
          {promoApplying ? "..." : "Apply"}
        </button>
      </div>

      <div className="bg-gray-100 p-3 rounded">
        <p>Subtotal: ₹{(subtotal / 100).toFixed(2)}</p>
        <p>Discount: ₹{(discountCents / 100).toFixed(2)}</p>
        <p className="font-bold">Total: ₹{(final / 100).toFixed(2)}</p>
      </div>

      <button
        onClick={submit}
        className="bg-blue-600 text-white w-full p-3 rounded"
      >
        Pay & Book
      </button>
    </div>
  );
}

