import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import RoomDetails from "./RoomDetails";

function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  //  MISSING STATES
  const [search, setSearch] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);

  // FILTERED ROOMS
  const filteredRooms = rooms.filter((room) =>
    room.location.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const fetchRooms = async () => {
      const { data, error } = await supabase
        .from("rooms")
        .select("*")
        .order("id", { ascending: false });

      if (!error) {
        setRooms(data);
      }
      setLoading(false);
    };

    fetchRooms();
  }, []);

  if (loading) return <p>Loading rooms...</p>;

  //  DETAILS PAGE
  if (selectedRoom) {
    return (
      <RoomDetails room={selectedRoom} onBack={() => setSelectedRoom(null)} />
    );
  }

  return (
    <>
      {/* HERO */}
      <div className="hero">
        <h2>Find a place you’ll love to stay</h2>
        <p>Comfortable rooms curated for modern living.</p>

        <div className="search-box">
          <input
            placeholder="Search by location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ROOM GRID */}
      <div className="room-grid">
        {filteredRooms.map((room) => (
          <div
            className="room-card"
            key={room.id}
            onClick={() => setSelectedRoom(room)}
            style={{ cursor: "pointer" }}
          >
            <img src={room.image_url} alt="Room" />

            <div className="room-card-content">
              <h3>{room.title}</h3>
              <p className="location">{room.location}</p>

              <div className="card-footer">
                <span>₹{room.rent}</span>
                <span>{room.property_type}</span>
              </div>
            </div>
          </div>
        ))}

        {filteredRooms.length === 0 && <p>No rooms match your search.</p>}
      </div>
    </>
  );
}

export default Home;
