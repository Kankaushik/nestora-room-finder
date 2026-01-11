import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

function Home() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Rooms</h2>

      {rooms.length === 0 && <p>No rooms available.</p>}

      {rooms.map((room) => (
        <div
          key={room.id}
          style={{
            border: "1px solid #444",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <img
            src={room.image_url}
            alt="Room"
            style={{ width: "100%", maxWidth: "300px" }}
          />
          <h3>{room.title}</h3>
          <p>
            <b>Location:</b> {room.location}
          </p>
          <p>
            <b>Rent:</b> ₹{room.rent}
          </p>
          <p>
            <b>Type:</b> {room.property_type}
          </p>
          <p>
            <b>Tenant:</b> {room.tenant_preference}
          </p>
          <p>
            <b>Contact:</b> {room.contact}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Home;
