"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import PrescriptionPopup from "@/components/prescription/PrescriptionPopup";
import dayjs from "dayjs";
import {
  fetchDoctorBookings,
  fetchDoctorDetails,
  fetchAvailability,
  updateAvailability,
} from "@/lib/api";
import useAuthStore from "@/store/authStore";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const timeSlots = Array.from(
  { length: 12 },
  (_, i) => `${9 + i}:00 - ${10 + i}:00`
);

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState("details");
  const [bookingSubTab, setBookingSubTab] = useState("upcoming");
  const [doctor, setDoctor] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [availability, setAvailability] = useState({});
  const [prescriptionPopupId, setPrescriptionPopupId] = useState(null);

  const router = useRouter();
  const { token, role, isHydrated } = useAuthStore();
  const isDoctor = role === "doctor";

  useEffect(() => {
    if (!isHydrated) return;

    if (!isDoctor) {
      toast.error("Login as a Doctor First");
      return router.push("/doctor");
    }

    if (!token) return;

    fetchDoctorDetails(token)
      .then(setDoctor)
      .catch(() => toast.error("Failed to load profile"));
    fetchDoctorBookings(token)
      .then((data) => {
        console.log(data);
        setBookings(data);
      })
      .catch(() => toast.error("Failed to load bookings"));
    fetchAvailability(token)
      .then(setAvailability)
      .catch(() => toast.error("Failed to load availability"));
  }, [token, isDoctor, isHydrated, router]);

  const toggleSlot = (day, slot) => {
    setAvailability((prev) => ({
      ...prev,
      [day]: prev[day]?.includes(slot)
        ? prev[day].filter((s) => s !== slot)
        : [...(prev[day] || []), slot],
    }));
  };

  const saveAvailabilityHandler = async () => {
    try {
      await updateAvailability(availability, token);
      toast.success("Availability saved!");
    } catch {
      toast.error("Failed to save availability");
    }
  };
  const parseStartHour = (timeStr) => {
    const [start] = timeStr.split(" - ");
    const [h, m] = start.split(":").map(Number);
    return { hour: h, minute: m || 0 };
  };

  const now = dayjs();

  const isUpcoming = (b) => {
    const slotDate = dayjs(b.date);
    const { hour, minute } = parseStartHour(b.time);
    const fullTime = slotDate.hour(hour).minute(minute).second(0);
    return fullTime.isAfter(now);
  };

  const filteredBookings =
    bookingSubTab === "upcoming"
      ? bookings.filter((b) => isUpcoming(b))
      : bookings.filter((b) => !isUpcoming(b));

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
      <div className="md:w-64 w-full bg-white border-r px-4 py-4 md:py-6 md:px-4">
        <h2 className="text-xl font-bold text-green-800 mb-4 text-center md:text-left">
          Doctor Panel
        </h2>
        <div className="flex md:block justify-around md:space-y-2 space-x-2 md:space-x-0">
          {["details", "bookings", "slots"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm md:text-base ${
                activeTab === tab
                  ? "bg-green-100 text-green-800"
                  : "text-gray-700"
              }`}
            >
              {tab === "details"
                ? "Profile"
                : tab === "bookings"
                ? "Bookings"
                : "Available Slots"}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 py-4 md:px-6 md:py-6">
        {/* PROFILE */}
        {activeTab === "details" && doctor && (
          <div className="bg-white p-4 md:p-6 rounded-xl shadow mb-6">
            <h3 className="text-xl font-semibold text-green-800 mb-4">
              Doctor Profile
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {["name", "email", "number", "experience", "speciality"].map(
                (key) => (
                  <div
                    key={key}
                    className="p-4 border rounded-lg bg-gray-50 text-gray-800 text-sm md:text-base"
                  >
                    <strong className="block capitalize">{key}:</strong>
                    <span>{doctor[key] || "N/A"}</span>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {activeTab === "bookings" && (
          <div className="bg-white p-4 md:p-6 rounded-xl shadow">
            <div className="flex gap-6 border-b mb-4">
              {["upcoming", "completed"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setBookingSubTab(tab)}
                  className={`pb-2 font-medium text-sm md:text-base ${
                    bookingSubTab === tab
                      ? "text-green-800 border-b-2 border-green-700"
                      : "text-gray-500"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredBookings.map((b) => (
                <div
                  key={b._id}
                  className="p-4 bg-gray-50 rounded-lg shadow-sm text-sm md:text-base"
                >
                  <p>
                    <strong>Patient:</strong> {b.userId.username || "-"}
                  </p>
                  <p>
                    <strong>Date:</strong> {b.date}
                  </p>
                  <p>
                    <strong>Time:</strong> {b.time}
                  </p>
                  {b.chiefComplaint && (
                    <p>
                      <strong>Chief Complaint:</strong> {b.chiefComplaint}
                    </p>
                  )}
                  {b.videoLink && (
                    <p>
                      <strong>Video:</strong>{" "}
                      <a
                        href={b.videoLink.doctor}
                        target="_blank"
                        className="text-blue-600 underline"
                      >
                        <button>Join Video</button>
                      </a>
                    </p>
                  )}

                  {bookingSubTab === "completed" && (
                    <div className="mt-2">
                      <button
                        onClick={() => setPrescriptionPopupId(b._id)}
                        className="text-green-700 hover:underline text-sm mt-2"
                      >
                        View/Edit Prescription
                      </button>
                      {prescriptionPopupId === b._id && (
                        <PrescriptionPopup
                          booking={b}
                          doctor={doctor}
                          onClose={() => setPrescriptionPopupId(null)}
                          onSave={(prescription) => {
                            setBookings((prev) =>
                              prev.map((x) =>
                                x._id === b._id ? { ...x, prescription } : x
                              )
                            );
                            setPrescriptionPopupId(null);
                          }}
                        />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AVAILABILITY */}
        {activeTab === "slots" && (
          <div className="bg-white p-4 md:p-6 rounded-xl shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-green-800">
                Available Time Slots
              </h3>
              <button
                onClick={saveAvailabilityHandler}
                className="bg-green-700 text-white px-4 py-2 rounded text-sm md:text-base hover:bg-green-800"
              >
                Save Slots
              </button>
            </div>
            <div className="space-y-6">
              {days.map((day) => (
                <div key={day}>
                  <h4 className="font-semibold text-gray-800 mb-2">{day}</h4>
                  <div className="flex flex-wrap gap-2 overflow-x-auto">
                    {timeSlots.map((slot) => {
                      const selected = availability?.[day]?.includes(slot);
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => toggleSlot(day, slot)}
                          className={`px-3 py-1 rounded-md text-sm border whitespace-nowrap ${
                            selected
                              ? "bg-green-700 text-white"
                              : "bg-white text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
