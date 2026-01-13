import { useState } from "react";
import { supabase } from "./supabaseClient";

function EditRoom({ room, onClose, onUpdated }) {
  const [form, setForm] = useState({
    title: room.title,
    location: room.location,
    rent: room.rent,
    property_type: room.property_type,
    tenant_preference: room.tenant_preference,
    contact: room.contact,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from("rooms")
      .update(form)
      .eq("id", room.id);

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      onUpdated();
      onClose();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="addroom-card">
        <h2>Edit Room</h2>

        <form onSubmit={handleUpdate}>
          <input name="title" value={form.title} onChange={handleChange} />
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
          />
          <input name="rent" value={form.rent} onChange={handleChange} />
          <input
            name="property_type"
            value={form.property_type}
            onChange={handleChange}
          />
          <input
            name="tenant_preference"
            value={form.tenant_preference}
            onChange={handleChange}
          />
          <input name="contact" value={form.contact} onChange={handleChange} />

          <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
            <button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Room"}
            </button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditRoom;
