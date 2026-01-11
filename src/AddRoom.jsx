import { useState } from "react";
import { supabase } from "./supabaseClient";

function AddRoom() {
  const [form, setForm] = useState({
    title: "",
    location: "",
    rent: "",
    property_type: "",
    tenant_preference: "",
    contact: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Upload image
      const fileName = `${Date.now()}-${image.name}`;
      const { error: uploadError } = await supabase.storage
        .from("room-images")
        .upload(fileName, image);

      if (uploadError) throw uploadError;

      // 2. Get public URL
      const { data } = supabase.storage
        .from("room-images")
        .getPublicUrl(fileName);

      // 3. Insert room data
      const { error } = await supabase.from("rooms").insert([
        {
          ...form,
          rent: Number(form.rent),
          image_url: data.publicUrl,
        },
      ]);

      if (error) throw error;

      alert("Room added successfully!");
      setForm({
        title: "",
        location: "",
        rent: "",
        property_type: "",
        tenant_preference: "",
        contact: "",
      });
      setImage(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Room</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          name="location"
          placeholder="Location"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          name="rent"
          type="number"
          placeholder="Rent"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          name="property_type"
          placeholder="Property Type"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          name="tenant_preference"
          placeholder="Tenant Preference"
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <input
          name="contact"
          placeholder="Contact Number"
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />
        <br />
        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Room"}
        </button>
      </form>
    </div>
  );
}

export default AddRoom;
