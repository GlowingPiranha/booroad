import axios from "axios";

const API_URL = "http://localhost:3001/api";

// funzione per inviare i viaggi
export const getTrips = async () => {
  const res = await axios.get(`${API_URL}/trips`);
  return res.data;
};


// Funzione per inviare messaggio di contatto
export const sendContactMessage = async (formData) => {
  const res = await axios.post(`${API_URL}/contact`, formData);
  return res.data;
};
