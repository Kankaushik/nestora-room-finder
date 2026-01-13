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

  <input
    type="file"
    multiple
    onChange={(e) => setImages([...e.target.files])}
  />;

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image");
      return;
    }

    setLoading(true);

    try {
      // Upload image
      const fileName = `${Date.now()}-${image.name}`;

      const { error: uploadError } = await supabase.storage
        .from("room-images")
        .upload(fileName, image);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: imageData } = supabase.storage
        .from("room-images")
        .getPublicUrl(fileName);

      const image_url = imageData.publicUrl;

      //  Get logged-in user
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      //  Insert room
      const { error } = await supabase.from("rooms").insert([
        {
          ...form,
          image_url,
          user_id: user.id,
        },
      ]);

      if (error) throw error;

      alert("Room added successfully!");

      // Reset form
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
    <div className="addroom-page">
      <div className="addroom-card">
        <h2>Add a New Room</h2>
        <p className="addroom-subtitle">
          Fill in the details below to publish your room listing.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              placeholder="Room title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
            <input
              placeholder="Location"
              name="location"
              value={form.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              placeholder="Monthly rent"
              name="rent"
              value={form.rent}
              onChange={handleChange}
              required
            />
            <input
              placeholder="Property type (PG, 1BHK…) "
              name="property_type"
              value={form.property_type}
              onChange={handleChange}
              required
            />
          </div>

          <input
            placeholder="Tenant preference"
            name="tenant_preference"
            value={form.tenant_preference}
            onChange={handleChange}
          />

          <input
            placeholder="Contact number"
            name="contact"
            value={form.contact}
            onChange={handleChange}
            required
          />

          <div className="file-upload">
            <label>Room image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Publishing..." : "Publish Room"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddRoom;
