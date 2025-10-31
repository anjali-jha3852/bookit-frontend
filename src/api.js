import axios from "axios";

const API = axios.create({
  baseURL: "https://bookit-backend-2jbd.onrender.com",
});

// Experiences
export const fetchExperiences = () => API.get("/experiences");
export const fetchExperienceById = (id) => API.get(`/experiences/${id}`);

// Promo Code
export const validatePromo = (code) => API.post("/promo/validate", { code });

// Bookings
export const createBooking = (data) => API.post("/bookings", data);
export const fetchUserBookings = (email) => API.get(`/bookings/user/${email}`);
export const fetchAllBookings = () => API.get("/bookings");

// Slots ✅ FIXED
export const fetchSlots = (experienceId) => API.get(`/slots/experience/${experienceId}`);
export const createSlot = (slotData) => API.post("/slots/create", slotData);

export default API;
