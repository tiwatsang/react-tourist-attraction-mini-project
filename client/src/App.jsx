import React, { useState, useEffect } from "react";
import { getTrips } from "./services/tripService";
import SearchBar from "./components/SearchBar";
import TripCard from "./components/TripCard";

function App() {
  const [searchText, setSearchText] = useState("");
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await getTrips(searchText);
      setTrips(data);
    }
    loadData();
  }, [searchText]);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 font-sans">
      <h1 className="text-4xl font-bold text-center text-sky-500 mb-8">
        เที่ยวไหนดี
      </h1>

      <SearchBar word={searchText} onSearchChange={setSearchText} />

      <div className="space-y-12">
        {trips.map((trip) => (
          <TripCard
            key={trip.eid}
            trip={trip}
            onTagClick={setSearchText}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
