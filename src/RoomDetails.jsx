function RoomDetails({ room, onBack }) {
  return (
    <div className="details-page">
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      <div className="details-wrapper">
        {/* LEFT: IMAGE */}
        <div className="details-image">
          <img src={room.image_url} alt="Room" />
        </div>

        {/* RIGHT: INFO */}
        <div className="details-info">
          <h1>{room.title}</h1>
          <p className="location">{room.location}</p>

          <div className="price">
            ₹{room.rent} <span>/ month</span>
          </div>

          <div className="details-grid">
            <div>
              <span>Property Type</span>
              <p>{room.property_type}</p>
            </div>

            <div>
              <span>Tenant Preference</span>
              <p>{room.tenant_preference}</p>
            </div>

            <div>
              <span>Nearby</span>
              <p>{room.nearby || "—"}</p>
            </div>

            <div>
              <span>Contact</span>
              <p>{room.contact}</p>
            </div>
          </div>

          <button className="contact-btn">Contact Owner</button>
        </div>
      </div>
    </div>
  );
}

export default RoomDetails;
