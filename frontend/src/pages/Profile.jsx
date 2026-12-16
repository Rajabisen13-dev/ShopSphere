
import { useState } from "react";

function Profile({ profile, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  // Profile Completion Calculation
  const completedFields = [
    formData.name,
    formData.email,
    formData.phone,
    formData.address,
    formData.image,
  ].filter((field) => String(field || "").trim() !== "").length;

  const completion = Math.round((completedFields / 5) * 100);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle Profile Image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image!");
      return;
    }

    // 2 MB Image Limit
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2 MB!");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Save Profile
  const handleSave = () => {
    onSave(formData);
    setIsEditing(false);
    alert("Profile updated successfully! 🎉");
  };

  // Cancel Editing
  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  return (
    <section className="profile-section">

      <div className="profile-container">

        {/* Profile Heading */}
        <div className="profile-heading">
          <span className="section-tag">MY ACCOUNT</span>

          <h1>My Profile</h1>

          <p>Manage your personal information.</p>
        </div>

        {/* Profile Completion */}
        <div className="profile-progress">

          <div className="progress-info">
            <div>
              <h3>Profile Completion</h3>
              <p>Complete your profile information</p>
            </div>

            <span>{completion}%</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${completion}%` }}
            ></div>
          </div>

          <div className="progress-footer">
            <span>
              {completedFields} of 5 fields completed
            </span>

            <span>
              {completion === 100
                ? "Profile Complete 🎉"
                : "Keep going!"}
            </span>
          </div>

        </div>

        {/* Profile Card */}
        <div className="profile-card">

          {/* Profile Avatar */}
          <div className="profile-avatar">

            {formData.image ? (
              <img
                src={formData.image}
                alt="Profile"
              />
            ) : (
              <span>
                {formData.name?.charAt(0)?.toUpperCase() || "U"}
              </span>
            )}

            {isEditing && (
              <label className="upload-photo-btn">
                📷 Change Photo

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}

          </div>

          {/* Profile Form */}
          <div className="profile-form">

            <div className="profile-field">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone || ""}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div className="profile-field">
              <label>Delivery Address</label>

              <textarea
                name="address"
                placeholder="Enter your delivery address"
                value={formData.address || ""}
                onChange={handleChange}
                disabled={!isEditing}
                rows="3"
              />
            </div>

          </div>

          {/* Profile Actions */}
          <div className="profile-actions">

            {isEditing ? (
              <>
                <button
                  className="profile-save-btn"
                  onClick={handleSave}
                >
                  💾 Save Changes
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
                ✏️ Edit Profile
              </button>
            )}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Profile;
