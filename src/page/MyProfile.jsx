import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const MyProfile = () => {
  const navigate = useNavigate();
  const savedPhoto = localStorage.getItem("profilePhoto");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    position: "Software Engineer",
    department: "IT",
    doj: "2022-01-15",
    address: "",
    photo: savedPhoto || null,
    password: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Fetch all registered user info from sessionStorage
  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setProfile((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        dob: user.dob || "",
        gender: user.gender || "",
        position: user.position || "Software Engineer",
        department: user.department || "IT",
        doj: user.doj || "2022-01-15",
        address: user.address || "",
        password: user.password || "",
      }));
    }
  }, []);

  // Handle photo upload
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, photo: reader.result }));
        localStorage.setItem("profilePhoto", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Save updated profile to sessionStorage
    const updatedUser = { ...profile };
    sessionStorage.setItem("user", JSON.stringify(updatedUser));

    setIsEditing(false);
    toast.success("✅ Profile updated successfully!", { position: "top-center", autoClose: 3000 });
  };

  const handleLogout = () => {
    toast.info("🚪 You have been logged out!", { position: "top-center", autoClose: 3000 });
    setTimeout(() => navigate("/"), 3000);
  };

  // Password handlers
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordSave = () => {
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }
    if (currentPassword !== profile.password) {
      toast.error("Current password is incorrect");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setProfile((prev) => ({ ...prev, password: newPassword }));
    const updatedUser = { ...profile, password: newPassword };
    sessionStorage.setItem("user", JSON.stringify(updatedUser));

    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setIsPasswordModalOpen(false);
    toast.success("✅ Password changed successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 font-roboto">
      <ToastContainer />

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border">
        {/* Header */}
        <div className="bg-blue-700 p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold font-poppins">My Profile</h2>
            <p className="text-blue-200 font-roboto">Employee Details & Personal Info</p>
          </div>

          <div className="flex gap-3">
            <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-md text-white hover:bg-red-600 transition">
              🚪 Logout
            </button>

            <button onClick={() => (isEditing ? handleSave() : setIsEditing(true))} className="bg-yellow-500 px-4 py-2 rounded-md text-white hover:bg-yellow-600 transition">
              {isEditing ? "💾 Save" : "✏️ Edit"}
            </button>

            <button onClick={() => setIsPasswordModalOpen(true)} className="bg-green-500 px-4 py-2 rounded-md text-white hover:bg-green-600 transition">
              🔑 Change Password
            </button>
          </div>
        </div>

        {/* Profile Content */}
        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Profile Card */}
          <div className="col-span-1 flex flex-col items-center bg-gradient-to-br from-indigo-50 to-blue-100 rounded-xl p-6 shadow-md">
            <img
              src={profile.photo || "https://via.placeholder.com/150x150.png?text=Profile"}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 mb-4 shadow-md"
            />
            <h3 className="text-xl font-semibold text-gray-800">{profile.name}</h3>
            <p className="text-gray-600">{profile.position}</p>

            <label className="mt-4 cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
              Upload Photo
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            </label>

            <button onClick={() => navigate("/attendance")} className="mt-4 w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition">
              📊 View Attendance
            </button>

            <button onClick={() => navigate("/payslips")} className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition">
              💰 View Payslips
            </button>
          </div>

          {/* Right Side */}
          <div className="col-span-2 space-y-6">
            {/* Personal Info */}
            <div className="bg-gray-50 border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-600">
                {isEditing ? (
                  <>
                    <input type="text" name="name" value={profile.name} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                    <input type="email" name="email" value={profile.email} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                    <input type="text" name="phone" value={profile.phone} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                    <input type="date" name="dob" value={profile.dob} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                    <input type="text" name="gender" value={profile.gender} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                  </>
                ) : (
                  <>
                    <p><strong>Name:</strong> {profile.name}</p>
                    <p><strong>Email:</strong> {profile.email}</p>
                    <p><strong>Phone:</strong> {profile.phone}</p>
                    <p><strong>Date of Birth:</strong> {profile.dob}</p>
                    <p><strong>Gender:</strong> {profile.gender}</p>
                  </>
                )}
              </div>
            </div>

            {/* Job Details */}
            <div className="bg-gray-50 border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Job Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-600">
                {isEditing ? (
                  <>
                    <input type="text" name="position" value={profile.position} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                    <input type="text" name="department" value={profile.department} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                    <input type="date" name="doj" value={profile.doj} onChange={handleChange} className="border px-3 py-2 rounded-md" />
                    <textarea name="address" value={profile.address} onChange={handleChange} className="border px-3 py-2 rounded-md col-span-full" placeholder="Address" />
                  </>
                ) : (
                  <>
                    <p><strong>Position:</strong> {profile.position}</p>
                    <p><strong>Department:</strong> {profile.department}</p>
                    <p><strong>Date of Joining:</strong> {profile.doj}</p>
                    <p><strong>Address:</strong> {profile.address}</p>
                  </>
                )}
              </div>
            </div>

            {/* Announcements */}
            <div className="bg-gray-50 border rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-4">📢 Announcements / Notices</h3>
              <ul className="space-y-3 text-gray-600 list-disc pl-6">
                <li>Latest company HR policy update effective from Sept 2025.</li>
                <li>Holiday notice: Office closed on 2nd Oct for Gandhi Jayanti.</li>
                <li>New health insurance plan details available on the portal.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setIsPasswordModalOpen(false)}>
          <div className="bg-white rounded-lg p-6 w-full max-w-md relative" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-semibold mb-4">🔑 Change Password</h3>
            <button onClick={() => setIsPasswordModalOpen(false)} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold">✖</button>
            <div className="grid grid-cols-1 gap-4">
              <input type="password" name="currentPassword" placeholder="Current Password" value={passwordForm.currentPassword} onChange={handlePasswordChange} className="border px-3 py-2 rounded-md" />
              <input type="password" name="newPassword" placeholder="New Password" value={passwordForm.newPassword} onChange={handlePasswordChange} className="border px-3 py-2 rounded-md" />
              <input type="password" name="confirmPassword" placeholder="Confirm New Password" value={passwordForm.confirmPassword} onChange={handlePasswordChange} className="border px-3 py-2 rounded-md" />
            </div>
            <button onClick={handlePasswordSave} className="mt-4 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition">
              💾 Save Password
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
