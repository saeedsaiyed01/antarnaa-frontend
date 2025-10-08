"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { fetchPrescription, savePrescription } from "@/lib/api";
import useAuthStore from "@/store/authStore";

const PrescriptionPopup = ({ booking, doctor, onClose }) => {
  const [prescription, setPrescription] = useState(null);
  const { token } = useAuthStore();

  useEffect(() => {
    if (!booking || !token) return;

    fetchPrescription(booking._id, token)
      .then((data) => setPrescription(data || {}))
      .catch(() => toast.error("Failed to load prescription"));
  }, [booking, token]);

  const handleChange = (e) =>
    setPrescription({ ...prescription, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      await savePrescription(
        {
          bookingId: booking._id,
          ...prescription,
        },
        token
      );

      toast.success("Prescription saved!");
      onClose();
    } catch {
      toast.error("Failed to save prescription");
    }
  };

  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg w-full max-w-2xl relative max-h-screen overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-lg text-gray-500 hover:text-red-600"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold text-green-800 mb-4">Prescription</h2>

        <div className="space-y-2">
          <p>
            <strong>Doctor:</strong> Dr. {doctor?.name || "N/A"}
          </p>
          <p>
            <strong>Patient:</strong> {booking?.userId?.username || "N/A"}
          </p>
          <p>
            <strong>Chief Complaint:</strong> {booking?.chiefComplaint || "N/A"}
          </p>
        </div>

        <div className="mt-4 space-y-4">
          {[
            { label: "Roganidana (Diagnosis)", name: "diagnosis" },
            { label: "Chikitsa (Treatment)", name: "treatment" },
            { label: "Pathya-Apathya", name: "diet" },
            { label: "Investigations", name: "investigations" },
            { label: "Follow-up Advice", name: "followup" },
            { label: "Notes / Observations", name: "notes" },
          ].map(({ label, name }) => (
            <div key={name}>
              <label className="block text-sm font-medium">{label}</label>
              <textarea
                rows={2}
                name={name}
                value={prescription?.[name] || ""}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
          ))}
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={handleSubmit}
            className="bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800"
          >
            Save Prescription
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrescriptionPopup;
