import axios from "axios";

const API_URL = "http://localhost:4001/trips";

export async function getTrips(searchText) {
  const response = await axios.get(`${API_URL}?keywords=${searchText}`);
  return response.data.data;
}
