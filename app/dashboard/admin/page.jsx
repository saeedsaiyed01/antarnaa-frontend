"use client";

import { useEffect, useState } from "react";
import {
  fetchAllBookings,
  fetchAllDoctors,
  assignDoctor as assignDoctorAPI,
  createDoctor as createDoctorAPI,
  fetchUsers,
  createReferralCode,
  fetchUsersWithReferral,
} from "@/lib/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";

const backendUrl = process.env.NEXT_PUBLIC_API_BASE;

export default function AdminDashboard() {
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctors, setSelectedDoctors] = useState({});
  const [newDoctor, setNewDoctor] = useState({
    name: "",
    number: "",
    experience: "",
    password: "",
    email: "",
  });
  const [showPopup, setShowPopup] = useState(false);
  const [referralCodes, setReferralCodes] = useState([]);
  const [users, setUsers] = useState([]);
  const [newReferral, setNewReferral] = useState({ userName: "", email: "", referralCode: "", percentage: "" });
  const [showReferralPopup, setShowReferralPopup] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { token, role, isHydrated } = useAuthStore();
  const isAdmin = role === "admin";

  const router = useRouter();

  useEffect(() => {
    if (!isHydrated) return;

    if (isAdmin && token) {
      fetchAllBookings(token).then((data) => {
        setBookings(data);
        const defaultSelection = {};
        data.forEach((b) => {
          if (b.doctorId) defaultSelection[b._id] = b.doctorId._id;
        });
        setSelectedDoctors(defaultSelection);
      });
      fetchAllDoctors(token).then(setDoctors);
    } else {
      toast.error("Login as admin first");
      router.push("/admin");
    }
  }, [token, isAdmin, isHydrated, router]);

  useEffect(() => {
    if (tab === "referralCodes" && token) {
      fetchUsersWithReferral(token).then((data) => {
        console.log("Fetched referral codes:", data); // Debugging log
        setReferralCodes(data);
      });
    }
  }, [tab, token]);

  useEffect(() => {
    if (tab === "referralCodes" && token) {
      fetchUsers(token).then(setUsers);
    }
  }, [tab, token]);

  const handleSelectChange = (bookingId, doctorId) => {
    setSelectedDoctors((prev) => ({ ...prev, [bookingId]: doctorId }));
  };

  const handleAssignDoctor = async (bookingId) => {
    try {
      const doctorId = selectedDoctors[bookingId];
      if (!doctorId) return toast.error("Please select a doctor");
      await assignDoctorAPI(bookingId, doctorId, token);
      const updated = await fetchAllBookings(token);
      setBookings(updated);
      toast.success("Doctor assigned!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to assign doctor");
    }
  };

  const handleCreateDoctor = async () => {
    try {
      const formData = new FormData();

      // Append all fields except the image
      Object.keys(newDoctor).forEach((key) => {
        if (key !== "image") {
          formData.append(key, newDoctor[key]);
        }
      });

      // Validate and append the image file
      if (newDoctor.image instanceof File) {
        formData.append("image", newDoctor.image);
      } else if (newDoctor.image) {
        toast.error("Invalid image file");
        return;
      }

      await createDoctorAPI(formData, token);
      setShowPopup(false);
      setNewDoctor({
        name: "",
        number: "",
        experience: "",
        password: "",
        email: "",
        registrationNumber: "",
        degree: "",
        image: null,
      });
      const updated = await fetchAllDoctors(token);
      setDoctors(updated);
      toast.success("Doctor created successfully");
    } catch {
      toast.error("Doctor creation failed");
    }
  };

  const handleCreateReferralCode = async () => {
    try {
      await createReferralCode(newReferral, token);
      toast.success("Referral code created successfully!");
      setShowReferralPopup(false);
    } catch (err) {
      toast.error("Failed to create referral code");
    }
  };

  const filteredReferralCodes = referralCodes.filter((r) =>
    r.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="md:w-64 w-full bg-white border-r px-4 py-6">
        <h2 className="text-xl font-bold text-green-700 mb-6 text-center md:text-left">
          Admin Panel
        </h2>
        <div className="flex md:block justify-around md:space-y-2 space-x-2 md:space-x-0">
          {["bookings", "doctors", "referralCodes"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-md text-sm md:text-base ${tab === t ? "bg-green-100 text-green-800" : "text-gray-700"
                }`}
            >
              {t === "bookings"
                ? "All Bookings"
                : t === "doctors"
                  ? "Manage Doctors"
                  : "Referral Codes"}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 md:p-6 space-y-10">
        {tab === "bookings" && (
          <div className="bg-white rounded shadow p-4 overflow-x-auto">
            <h2 className="text-xl font-semibold mb-4 text-green-700">
              All Bookings
            </h2>
            {bookings.length === 0 ? (
              <p className="text-gray-500 text-sm">No bookings available.</p>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div
                    key={b._id}
                    className="bg-white shadow-md rounded-xl p-4 flex flex-col md:flex-row justify-between gap-4 text-sm md:text-base"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 flex-1 text-gray-800">
                      <p>
                        <strong>Patient:</strong> {b.userId?.username || "-"}
                      </p>
                      <p>
                        <strong>Date:</strong> {b.date}
                      </p>
                      <p>
                        <strong>Time:</strong> {b.time}
                      </p>
                      <p>
                        <strong>Status:</strong>{" "}
                        <span className="capitalize">{b.status}</span>
                      </p>
                      <p>
                        <strong>Speciality:</strong> {b.speciality}
                      </p>
                      <p>
                        <strong>Complaint:</strong> {b.chiefComplaint || "-"}
                      </p>
                      {b.videoLink?.user && (
                        <p>
                          <strong>Video:</strong>{" "}
                          <a
                            href={b.videoLink.user}
                            target="_blank"
                            className="text-blue-600 underline"
                          >
                            Link
                          </a>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col md:flex-row gap-2 md:items-center">
                      <select
                        value={selectedDoctors[b._id] || ""}
                        onChange={(e) =>
                          handleSelectChange(b._id, e.target.value)
                        }
                        className="border border-gray-300 rounded px-3 py-1 text-sm"
                      >
                        <option value="">Unassigned</option>
                        {doctors.map((d) => (
                          <option key={d._id} value={d._id}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => handleAssignDoctor(b._id)}
                        className="bg-green-700 text-white px-4 py-1 rounded hover:bg-green-800 text-sm"
                      >
                        Assign
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "doctors" && (
          <div className="bg-white p-4 md:p-6 rounded shadow overflow-x-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
              <h2 className="text-xl font-semibold text-green-700">
                Manage Doctors
              </h2>
              <button
                onClick={() => setShowPopup(true)}
                className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
              >
                Create Doctor
              </button>
            </div>
            {doctors.length === 0 ? (
              <p className="text-gray-500 text-sm">No doctors found.</p>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {doctors.map((d) => (
                  <div
                    key={d._id}
                    className="bg-white shadow-md rounded-xl p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-sm md:text-base"
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 flex-1 text-gray-800">
                      <p>
                        <strong>Name:</strong> {d.name}
                      </p>
                      <p>
                        <strong>Phone:</strong> {d.number || "-"}
                      </p>
                      <p>
                        <strong>Email:</strong> {d.email || "-"}
                      </p>
                      <p>
                        <strong>Experience:</strong> {d.experience || "-"}
                      </p>
                      <p>
                        <strong>Degree:</strong> {d.degree || "-"}
                      </p>
                      <p>
                        <strong>Registration Number:</strong> {d.registrationNumber || "-"}
                      </p>
                      <p>
                        <strong>Image:</strong>
                        {d.image ? (
                          <img
                            src={`${backendUrl}/${d.image}`}
                            alt="Doctor"
                            className="w-16 h-16 object-cover rounded-full border"
                          />
                        ) : (
                          "-"
                        )}
                      </p>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          await fetch(`${backendUrl}/admin/delete-doctor/${d._id}`, {
                            method: "DELETE",
                            headers: {
                              Authorization: `Bearer ${token}`,
                            },
                          });
                          const updatedDoctors = await fetchAllDoctors(token);
                          setDoctors(updatedDoctors);
                          toast.success("Doctor deleted successfully");
                        } catch (err) {
                          console.error(err);
                          toast.error("Failed to delete doctor");
                        }
                      }}
                      className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "referralCodes" && (
          <div className="bg-white p-4 md:p-6 rounded shadow overflow-x-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
              <h2 className="text-xl font-semibold text-green-700">Referral Codes</h2>
              <button
                onClick={() => setShowReferralPopup(true)}
                className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
              >
                Create Referral Code
              </button>
            </div>

            {/* Search Input */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search by User Name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border rounded text-sm"
              />
            </div>

            {/* Referral Codes List */}
            {filteredReferralCodes.length === 0 ? (
              <p className="text-gray-500 text-sm">No referral codes found.</p>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredReferralCodes.map((referral) => (
                  <div
                    key={referral._id}
                    className="bg-white shadow-md rounded-xl p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-sm md:text-base"
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 flex-1 text-gray-800">
                      <p>
                        <strong>User Name:</strong> {referral.userName}
                      </p>
                      <p>
                        <strong>Email:</strong> {referral.email}
                      </p>
                      <p>
                        <strong>Referral Code:</strong> {referral.referralCode}
                      </p>
                      <p>
                        <strong>Percentage:</strong> {referral.percentage}%
                      </p>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          await fetch(`${backendUrl}/admin/delete-referral/${referral._id}`, {
                            method: "DELETE",
                            headers: {
                              Authorization: `Bearer ${token}`,
                            },
                          });
                          const updatedReferralCodes = await fetchUsersWithReferral(token);
                          setReferralCodes(updatedReferralCodes);
                          toast.success("Referral code deleted successfully");
                        } catch (err) {
                          console.error(err);
                          toast.error("Failed to delete referral code");
                        }
                      }}
                      className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-2">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md w-full max-w-md relative">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-600 text-xl"
            >
              ✕
            </button>
            <h3 className="text-lg font-semibold text-green-800 mb-4">
              Create Doctor
            </h3>
            <div className="space-y-3">
              {[
                "name",
                "number",
                "email",
                "experience",
                "password",
                "registrationNumber",
                "degree",
              ].map((field) => (
                <input
                  key={field}
                  placeholder={field[0].toUpperCase() + field.slice(1)}
                  type={field === "password" ? "password" : "text"}
                  value={newDoctor[field] || ""}
                  onChange={(e) =>
                    setNewDoctor({ ...newDoctor, [field]: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              ))}

              {/* Image Upload Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setNewDoctor({ ...newDoctor, image: e.target.files[0] })
                  }
                  className="w-full px-3 py-2 border rounded text-sm"
                />
              </div>

              <button
                onClick={handleCreateDoctor}
                className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 w-full"
              >
                Save Doctor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Referral Code Modal */}
      {showReferralPopup && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-2">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md w-full max-w-md relative">
            <button
              onClick={() => setShowReferralPopup(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-600 text-xl"
            >
              ✕
            </button>
            <h3 className="text-lg font-semibold text-green-800 mb-4">
              Create Referral Code
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="User Name"
                value={newReferral.userName}
                onChange={(e) =>
                  setNewReferral({ ...newReferral, userName: e.target.value })
                }
                className="w-full px-3 py-2 border rounded text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                value={newReferral.email}
                onChange={(e) =>
                  setNewReferral({ ...newReferral, email: e.target.value })
                }
                className="w-full px-3 py-2 border rounded text-sm"
              />
              <input
                type="text"
                placeholder="Referral Code"
                value={newReferral.referralCode}
                onChange={(e) =>
                  setNewReferral({ ...newReferral, referralCode: e.target.value })
                }
                className="w-full px-3 py-2 border rounded text-sm"
              />
              <input
                type="number"
                placeholder="Referral Percentage"
                value={newReferral.percentage}
                onChange={(e) =>
                  setNewReferral({ ...newReferral, percentage: e.target.value })
                }
                className="w-full px-3 py-2 border rounded text-sm"
              />
              <button
                onClick={handleCreateReferralCode}
                className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 w-full"
              >
                Save Referral Code
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
