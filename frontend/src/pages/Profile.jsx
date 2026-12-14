import { useState } from "react";

function Profile({ profile, onSave }) {
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState(profile);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image!");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData({
        ...formData,
        image: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    onSave(formData);
    setIsEditing(false);
    alert("Profile updated successfully! 🎉");
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  return (
    <section className="profile-section">

      <div className="profile-container">

        <div className="profile-heading">
          <span className="section-tag">MY ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Manage your personal information.</p>
        </div>

        <div className="profile-card">

          <div className="profile-avatar">

            {formData.image ? (
              <img src={formData.image} alt="Profile" />
            ) : (
              <span>
                {formData.name?.charAt(0)?.toUpperCase() || "U"}
              </span>
            )}

            {isEditing && (
              <label className="upload-photo-btn">
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}

          </div>

          <div className="profile-form">

            <div className="profile-field">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Address</label>

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                disabled={!isEditing}
                rows="3"
              />
            </div>

          </div>

          <div className="profile-actions">

            {isEditing ? (
              <>
                <button
                  className="profile-save-btn"
                  onClick={handleSave}
                >
                  Save Changes
                </button>

                <button
                  className="profile-cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                className="profile-edit-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile ✏️
              </button>
            )}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Profile;