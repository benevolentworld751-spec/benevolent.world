import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  logOutStart,
  logOutSuccess,
  logOutFailure,
  deleteUserAccountStart,
  deleteUserAccountSuccess,
  deleteUserAccountFailure,
} from "../redux/user/userSlice";

import MyBookings from "../Page/user/MyBooking";
import UpdateProfile from "../Page/user/UpdateProfile";
import MyHistory from "../Page/user/MyHistory";
import { toast } from "react-toastify";

/* ✅ Correct API URL for prod + dev */
const API_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:5000"
    : import.meta.env.VITE_SERVER_URL;

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const [activePanelId, setActivePanelId] = useState(1);

  /* 🔐 Redirect if not logged in */
  useEffect(() => {
    if (!currentUser) navigate("/login");
  }, [currentUser, navigate]);

  /* 🖼️ Profile Image Resolver */
  const getProfileImage = () => {
    if (!currentUser?.avatar) {
      return "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTueIx2Jkawe7r91I50VfVAZLS60yx8RjiSfQ&s";
    }
    if (currentUser.avatar.startsWith("http")) {
      return currentUser.avatar;
    }
    return `${API_URL}/images/${currentUser.avatar}`;
  };

  /* 🚪 Logout */
  const handleLogout = async () => {
    try {
      dispatch(logOutStart());

      const res = await fetch(`${API_URL}/api/auth/logout`, {
        method: "GET",
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok || data?.success !== true) {
        dispatch(logOutFailure(data?.message));
        toast.error(data?.message || "Logout failed");
        return;
      }

      dispatch(logOutSuccess());
      toast.success(data?.message || "Logged out successfully");
      navigate("/login");
    } catch (err) {
      dispatch(logOutFailure(err.message));
      toast.error("Server not reachable");
      console.error(err);
    }
  };

  /* ❌ Delete Account */
  const handleDeleteAccount = async () => {
    if (!confirm("Are you sure? This action is permanent.")) return;

    try {
      dispatch(deleteUserAccountStart());

      const res = await fetch(
        `${API_URL}/api/user/delete/${currentUser._id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok || data?.success === false) {
        dispatch(deleteUserAccountFailure(data?.message));
        toast.error(data?.message || "Delete failed");
        return;
      }

      dispatch(deleteUserAccountSuccess());
      toast.success("Account deleted");
      navigate("/login");
    } catch (err) {
      dispatch(deleteUserAccountFailure(err.message));
      toast.error("Server error");
      console.error(err);
    }
  };

  if (!currentUser) {
    return (
      <div className="w-full text-center mt-10 text-red-600 font-semibold">
        Please login first
      </div>
    );
  }

  return (
    <div className="flex w-full flex-wrap max-sm:flex-col p-3">
      {/* LEFT PANEL */}
      <div className="w-[25%] max-sm:w-full p-3">
        <div className="flex flex-col items-center gap-4 p-4 shadow-lg rounded-lg">
          <img
            src={getProfileImage()}
            alt="Profile"
            className="w-36 h-36 rounded-full object-cover border"
          />

          <p className="font-semibold">User Information</p>

          <div className="w-full space-y-2 break-all">
            <p><b>Name:</b> {currentUser.username}</p>
            <p><b>Email:</b> {currentUser.email}</p>
            <p><b>Phone:</b> {currentUser.phone || "N/A"}</p>
            <p><b>Address:</b> {currentUser.address || "N/A"}</p>
          </div>

          <div className="flex gap-2 w-full">
            <button
              onClick={() => setActivePanelId(3)}
              className="flex-1 bg-indigo-600 text-white p-2 rounded"
            >
              Edit Profile
            </button>
          </div>

          <div className="flex justify-between w-full gap-2">
            <button
              onClick={handleLogout}
              className="flex-1 bg-indigo-600 text-white p-2 rounded"
            >
              Logout
            </button>
            <button
              onClick={handleDeleteAccount}
              className="flex-1 bg-red-600 text-white p-2 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-[75%] max-sm:w-full p-3">
        <div className="border-b-4 border-indigo-600 mb-3 flex gap-2">
          <button
            className={`p-2 ${activePanelId === 1 && "bg-indigo-600 text-white"}`}
            onClick={() => setActivePanelId(1)}
          >
            Bookings
          </button>
          <button
            className={`p-2 ${activePanelId === 2 && "bg-indigo-600 text-white"}`}
            onClick={() => setActivePanelId(2)}
          >
            History
          </button>
        </div>

        {activePanelId === 1 && <MyBookings />}
        {activePanelId === 2 && <MyHistory />}
        {activePanelId === 3 && <UpdateProfile />}
      </div>
    </div>
  );
};

export default Profile;
