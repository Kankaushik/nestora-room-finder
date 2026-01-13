import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import EditRoom from "./EditRoom";

function MyListings() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  //  MISSING STATE
  const [editingRoom, setEditingRoom] = useState(null);

  useEffect(() => {
    const fetchMyRooms = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      const { data, error } = await supabase
        .from("rooms")
        .select("*")
        .eq("user_id", user.id)
        .order("id", { ascending: false });

      if (!error) setRooms(data);
      setLoading(false);
    };

    fetchMyRooms();
  }, []);

  if (loading) return <p>Loading your listings...</p>;

  return (
    <div>
      {editingRoom && (
        <EditRoom
          room={editingRoom}
          onClose={() => setEditingRoom(null)}
          onUpdated={() => window.location.reload()}
        />
      )}

      <h2 className="page-title">My Listings</h2>

      {rooms.length === 0 && (
        <p className="empty-state">You haven’t listed any rooms yet.</p>
      )}

      <div className="room-grid">
        {rooms.map((room) => (
          <div className="room-card" key={room.id}>
            <img src={room.image_url} alt="Room" />

            <div className="card-actions">
              <button className="edit-btn" onClick={() => setEditingRoom(room)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={async () => {
                  if (!window.confirm("Delete this listing?")) return;

                  await supabase.from("rooms").delete().eq("id", room.id);
                  setRooms(rooms.filter((r) => r.id !== room.id));
                }}
              >
                Delete
              </button>
            </div>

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
      </div>
    </div>
  );
}

export default MyListings;
