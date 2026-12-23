
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Profile.css";

function Profile() {

   const [photo, setPhoto] = useState(
  () => localStorage.getItem("foodieProfilePhoto") || ""
);
  const [profile, setProfile] = useState({
    username: "Food",
    email: "mail2eshafna@gmail.com",
    mobile: "9876543210",
    address:
      "18/2/13, near Karuppu Kovil Street, Usilampatti, Madurai (Dt)-625532",
     
  });

 const handlePhotoChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    return;
  }

  // Check image size (maximum 2 MB)
  if (file.size > 2 * 1024 * 1024) {
    alert("Please select an image below 2 MB.");
    return;
  }

  const reader = new FileReader();

  reader.onloadend = () => {
    const imageData = reader.result;

    try {
      localStorage.setItem("foodieProfilePhoto", imageData);
      setPhoto(imageData);
      alert("Profile picture updated successfully!");
    } catch (error) {
      alert("Unable to save image. Please choose a smaller image.");
    }
  };

  reader.readAsDataURL(file);
};

  return (
    <div className="profile-page">

      <div className="profile-card">

        {/* LEFT SIDE - PROFILE PHOTO */}
        <div className="profile-left">

          <h2>My Profile</h2>

          <div className="profile-picture-container">

            <div className="profile-picture">

              {photo ? (
                <img src={photo} alt="Profile" />
              ) : (
                <span>👤</span>
              )}

            </div>

            <label
              htmlFor="profile-upload"
              className="camera-button"
              title="Change profile picture"
            >
              📷
            </label>

            <input
              type="file"
              id="profile-upload"
              accept="image/*"
              onChange={handlePhotoChange}
              hidden
            />

          </div>

          <h3>{profile.username}</h3>
          <p className="profile-role">Foodie Member</p>

          <p className="profile-description">
            Welcome to your Foodie profile!
            Manage your personal details here.
          </p>

          

        </div>

        {/* RIGHT SIDE - USER DETAILS */}
        <div className="profile-right">

          <div className="profile-heading">
            <h2>Personal Information</h2>
            <p>Your account details</p>
          </div>

          <div className="profile-details">

            <div className="profile-detail">
              <span className="detail-icon">👤</span>
              <div>
                <label>Username</label>
                <h3>{profile.username}</h3>
              </div>
            </div>

            <div className="profile-detail">
              <span className="detail-icon">📧</span>
              <div>
                <label>Email ID</label>
                <h3>{profile.email}</h3>
              </div>
            </div>

            

            <div className="profile-detail">
              <span className="detail-icon">📱</span>
              <div>
                <label>Mobile Number</label>
                <h3>{profile.mobile}</h3>
              </div>
            </div>


            <div className="profile-detail">
              <span className="detail-icon">🏠</span>
              <div>
                <label>Address</label>
                <h3>{profile.address}</h3>
              </div>
            </div>

            

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;
