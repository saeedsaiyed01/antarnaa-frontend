"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import BookingPopup from "@/components/BookingPopup/BookingPopup";
import { FaRegUserCircle } from "react-icons/fa";
import { IoDocumentTextOutline } from "react-icons/io5";
import { MdDownload, MdLogout } from "react-icons/md";
import {
  fetchUserDetails,
  fetchUserBookings,
  createBooking,
  downloadPrescriptionPDF,
  updateUserDetails,
  getPrescriptionFromDoctor,
} from "@/lib/api";
import toast from "react-hot-toast";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import useAuthStore from "@/store/authStore";
import jsPDF from "jspdf";
import html2pdf from "html2pdf.js";
dayjs.extend(isSameOrAfter);
const backendUrl = process.env.NEXT_PUBLIC_API_BASE;

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("details");
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [bookingTab, setBookingTab] = useState("upcoming");
  const [today, setToday] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editedData, setEditedData] = useState({});
  const [prescriptionDetails, setPrescriptionDetails] = useState(null);
  const [upcomingSubTab, setUpcomingSubTab] = useState("confirmed");

  const router = useRouter();
  const { token, role, isHydrated, logout } = useAuthStore();
  const isUser = role === "user" || !role; // Default to user if no specific role

  useEffect(() => {
    if (typeof window !== "undefined") {
      setToday(dayjs().format("YYYY-MM-DD"));
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    if (!token) {
      router.push("/");
      return;
    }

    fetchUserDetails(token)
      .then((data) => {
        console.log(data);
        setUser(data);
      })
      .catch(() => router.push("/"));

    fetchUserBookings(token)
      .then((data) => {
        console.log("Bookings response:", data);
        setBookings(data);
      })
      .catch((err) => {
        console.error("Error fetching bookings:", err);
      });
  }, [token, isHydrated, router]);

  const handleLogout = () => {
    logout();
    router.push("/");
    setTimeout(() => {
      window.location.href = "/"; // hard redirect instead of router.push
    }, 100);
  };

  const handleBookingSubmit = async (data) => {
    try {
      await createBooking(data, token);
      const updated = await fetchUserBookings(token);
      setBookings(updated);
      setShowPopup(false);
    } catch (err) {
      toast.error("Booking failed");
    }
  };

  const parseStartHour = (timeStr) => {
    const [start] = timeStr.split(" - ");
    const [h, m] = start.split(":").map(Number);
    return { hour: h, minute: m || 0 };
  };

  const now = dayjs();

  const isFutureSlot = (dateStr, timeStr) => {
    const slotDate = dayjs(dateStr);
    const { hour, minute } = parseStartHour(timeStr);
    const fullSlotTime = slotDate.hour(hour).minute(minute).second(0);

    return fullSlotTime.isAfter(now);
  };

  const filteredBookings = {
    upcoming: {
      confirmed: bookings.filter(
        (b) =>
          b.status === "confirmed" &&
          (dayjs(b.date).isAfter(today, "day") ||
            (dayjs(b.date).isSame(today, "day") &&
              isFutureSlot(b.date, b.time)))
      ),
      pending: bookings.filter(
        (b) =>
          b.status === "pending" &&
          (dayjs(b.date).isAfter(today, "day") ||
            (dayjs(b.date).isSame(today, "day") &&
              isFutureSlot(b.date, b.time)))
      ),
    },
    completed: bookings.filter((b) => dayjs(b.date).isBefore(today, "day")),
  };

  const handleShowPrescription = async (userId) => {
    try {
      const prescriptions = await getPrescriptionFromDoctor(userId, token);
      if (prescriptions.length > 0) {
        setPrescriptionDetails(prescriptions[0]);
      } else {
        toast.error("No prescription found");
      }
      console.log("Prescription details:", prescriptions);
    } catch {
      toast.error("Failed to fetch prescription");
    }
  };

  const handleDownloadPrescription = (userId) => {

    handleShowPrescription(userId);
    const prescription = prescriptionDetails;
    console.log("Downloading prescription:", prescription);

    const options = {
      margin: 1,
      filename: `${prescription.patientName}_Prescription.pdf`,
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ['css', 'legacy'] },
    };

    const element = document.createElement("div");
    element.innerHTML = `
    `;

    html2pdf().set(options).from(element).toPdf().get('pdf').then((pdf) => {
      const totalPages = pdf.internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        
        // Ensure header image placement
        // Adjust font size for doctor details to ensure smaller text
        pdf.setFontSize(10); // Set font size to 6 for smaller text
        pdf.setTextColor("#FFFFFF"); // White color for text
        const doctorDetailsX = pdf.internal.pageSize.width - 50; // Adjusted X position for alignment
        const doctorDetailsYStart = 15; // Adjusted Y position for alignment
        pdf.text(`Doctor Name: ${prescription.doctorName}`, doctorDetailsX, doctorDetailsYStart);
        pdf.text(`Degree: ${prescription.doctorDegree}`, doctorDetailsX, doctorDetailsYStart + 5);
        pdf.text(`Reg. No: ${prescription.doctorRegistrationNumber}`, doctorDetailsX, doctorDetailsYStart + 10);

        // Add patient name and consultation date below header
        pdf.setTextColor("#000000"); // Black color for text
        pdf.setFontSize(12);
        const patientDetailsYStart = 60; // Increased Y position for patient details

        // Render 'Patient Name:' in bold
        pdf.setFont("Helvetica", "bold");
        pdf.text("Patient Name:", 10, patientDetailsYStart);

        // Render patient name in normal font
        pdf.setFont("Helvetica", "normal");
        pdf.text(prescription.patientName, 45, patientDetailsYStart);

        // Render 'Date of Consultation:' in bold
        pdf.setFont("Helvetica", "bold");
        pdf.text("Date of Consultation:", pdf.internal.pageSize.width - 80, patientDetailsYStart);

        // Render consultation date in normal font
        pdf.setFont("Helvetica", "normal");
        pdf.text(prescription.date, pdf.internal.pageSize.width - 30, patientDetailsYStart);

        // Add line below patient name and consultation date
        pdf.setDrawColor(0, 0, 0); // Black color
        pdf.line(10, patientDetailsYStart + 5, pdf.internal.pageSize.width - 10, patientDetailsYStart + 5);

        // Ensure header and footer are constant on every page
        const addHeaderAndFooter = (pdf, pageHeight, footerHeight) => {
          pdf.addImage("/logo/Header.jpg", "JPEG", 0, 0, pdf.internal.pageSize.width, 40);
          pdf.addImage("/logo/Footer.jpg", "JPEG", 0, pageHeight - footerHeight, pdf.internal.pageSize.width, footerHeight);

          // Add doctor details in the header
          pdf.setFont("Helvetica", "bold");
          pdf.setFontSize(10);
          pdf.setTextColor("#FFFFFF"); // White color for doctor details
          const doctorDetailsX = pdf.internal.pageSize.width - 50; // Adjusted X position for alignment
          const doctorDetailsYStart = 15; // Adjusted Y position for alignment
          pdf.text(`Doctor Name: ${prescription.doctorName}`, doctorDetailsX, doctorDetailsYStart);
          pdf.text(`Degree: ${prescription.doctorDegree}`, doctorDetailsX, doctorDetailsYStart + 5);
          pdf.text(`Reg. No: ${prescription.doctorRegistrationNumber}`, doctorDetailsX, doctorDetailsYStart + 10);

          // Add signature image above the signature text at the bottom
          const signatureImageUrl = `${process.env.NEXT_PUBLIC_API_BASE}/${prescription.image}`;
          const signatureImageY = pageHeight - footerHeight - 40; // Adjust Y position for signature image
          pdf.addImage(signatureImageUrl, "JPEG", pdf.internal.pageSize.width - 60, signatureImageY, 40, 20);
                   pdf.setFont("Helvetica", "bold");
          pdf.setFontSize(10);
          pdf.setTextColor("#000000"); // Black color for text
          pdf.setFontSize(12);
        pdf.text("Signature", pdf.internal.pageSize.width - 60, pageHeight - footerHeight - signatureHeight);
        pdf.text(`Doctor Name: ${prescription.doctorName}`, pdf.internal.pageSize.width - 60, pageHeight - footerHeight - signatureHeight + 5);
        pdf.text(`Degree: ${prescription.doctorDegree}`, pdf.internal.pageSize.width - 60, pageHeight - footerHeight - signatureHeight + 10);

          // Add disclaimer text in the footer
          pdf.setFont("Helvetica", "bold");
          pdf.setFontSize(10);
          pdf.setTextColor("#FFFFFF"); // White color for disclaimer
          const disclaimerText = "Disclaimer : This prescription is provided based on an Ayurvedic clinical evaluation over teleconsultation. It is intended only for the named patient. If symptoms worsen, seek in-person consultation. Ayurvedic medicines should be taken under guidance and monitored.";
          const disclaimerParts = disclaimerText.split(":");
          const boldPart = disclaimerParts[0] + ":"; // Extract 'Disclaimer:'
          const normalPart = disclaimerParts[1]; // Extract the rest of the text

          const wrappedNormalText = pdf.splitTextToSize(normalPart.trim(), pdf.internal.pageSize.width - 20); // Wrap normal text within page width
          const footerYStart = pageHeight - footerHeight + 10; // Adjust starting Y position within footer

          pdf.text(boldPart, 10, footerYStart); // Render 'Disclaimer:' in bold
          let currentFooterY = footerYStart + 5; // Adjust line spacing for normal text
          pdf.setFont("Helvetica", "normal");
          wrappedNormalText.forEach((line) => {
            pdf.text(line, 10, currentFooterY); // Align normal text to the left
            currentFooterY += 5; // Adjust line spacing
          });

          // Reset text color to black for other content
          pdf.setTextColor("#000000");
        };

        const pageHeight = pdf.internal.pageSize.height;
        const footerHeight = 30;
        const signatureHeight = 15;

        let currentY = 78; // Starting Y position for content

        const contentSections = [
          { title: "Diagnosis:", content: prescription.diagnosis },
          { title: "Treatment:", content: prescription.treatment },
          { title: "Diet Plan:", content: prescription.diet },
          { title: "Follow-up Advice:", content: prescription.followup },
          { title: "Notes:", content: prescription.notes },
        ];

        contentSections.forEach((section) => {
          // Render the title in bold
          pdf.setFont("Helvetica", "bold");
          pdf.setFontSize(12);
          pdf.text(section.title, 10, currentY);
          currentY += 6; // Reduced spacing after title

          // Render the content in normal font
          pdf.setFont("Helvetica", "normal");
          pdf.setFontSize(10);
          const contentLines = pdf.splitTextToSize(section.content, pdf.internal.pageSize.width - 20);
          contentLines.forEach((line) => {
                          addHeaderAndFooter(pdf, pageHeight, footerHeight); // Reapply header and footer on new page
            if (currentY + 8 > pageHeight - footerHeight - signatureHeight) {
              pdf.addPage();
              addHeaderAndFooter(pdf, pageHeight, footerHeight); // Reapply header and footer on new page
              currentY = 60; // Reset Y position for new page
            }
            pdf.text(line, 10, currentY);
            currentY += 8; // Reduced spacing between lines
          });

          currentY += 8; // Reduced spacing after each section
        });

        // Add signature at bottom-right corner
        // pdf.setFontSize(12);
        // pdf.text("Signature", pdf.internal.pageSize.width - 60, pageHeight - footerHeight - signatureHeight);
        // pdf.text(`Doctor Name: ${prescription.doctorName}`, pdf.internal.pageSize.width - 60, pageHeight - footerHeight - signatureHeight + 5);
        // pdf.text(`Degree: ${prescription.doctorDegree}`, pdf.internal.pageSize.width - 60, pageHeight - footerHeight - signatureHeight + 10);

        // Add footer
      }
    }).save();
  };

  const PrescriptionDetails = ({ prescription }) => (
    <div className="p-6 border rounded-lg shadow-sm bg-gray-100">
      <h3 className="text-xl font-bold text-center mb-6">Prescription Details</h3>
      <div className="text-left">
        <p className="mb-4">
          <strong>Doctor:</strong> {prescription.doctorName}
        </p>
        <p className="mb-4">
          <strong>Patient:</strong> {prescription.patientName}
        </p>
        <p className="mb-4">
          <strong>Diagnosis:</strong> {prescription.diagnosis}
        </p>
        <p className="mb-4">
          <strong>Treatment:</strong>
          <ul className="list-disc ml-6">
            {prescription.treatment.split("+").map((item, index) => (
              <li key={index}>{item.trim()}</li>
            ))}
          </ul>
        </p>
        <p className="mb-4">
          <strong>Diet Plan:</strong>
          <ul className="list-disc ml-6">
            {prescription.diet.split("+").map((item, index) => (
              <li key={index}>{item.trim()}</li>
            ))}
          </ul>
        </p>
        <p className="mb-4">
          <strong>Follow-up Advice:</strong> {prescription.followup}
        </p>
        <p className="mb-4">
          <strong>Investigations:</strong> {prescription.investigations}
        </p>
        <p className="mb-4">
          <strong>Notes:</strong>
          <ul className="list-disc ml-6">
            {prescription.notes.split("+").map((item, index) => (
              <li key={index}>{item.trim()}</li>
            ))}
          </ul>
        </p>
      </div>
    </div>
  );

  const BookingList = ({ list }) => (
    <div className="mt-4">
      {list.length === 0 ? (
        <p className="text-gray-500">No bookings</p>
      ) : (
        <div className="space-y-4">
          {list.map((b) => (
            <div
              key={b._id}
              className="p-4 border rounded-lg shadow-sm bg-white flex flex-col md:flex-row justify-between md:items-center gap-4"
            >
              <div className="grid sm:grid-cols-2 gap-y-2 gap-x-6 text-gray-800 w-full">
                <p>
                  <strong>Date:</strong> {b.date}
                </p>
                <p>
                  <strong>Time:</strong> {b.time}
                </p>
                <p>
                  <strong>Speciality:</strong> {b.speciality}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`inline-block px-2 py-1 text-sm rounded ${
                      b.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {b.status}
                  </span>
                </p>
                {b.doctorId?.name && (
                  <p>
                    <strong>Doctor:</strong> Dr. {b.doctorId.name}
                  </p>
                )}
                {b.videoLink && (
                  <p>
                    <strong>Video Call:</strong>{" "}
                    <a
                      href={b.videoLink.user}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      Join
                    </a>
                  </p>
                )}
              </div>
              {b.status === "confirmed" && (
                <div className="flex flex-row gap-4 w-full items-end">
                  <button
                    onClick={() => handleShowPrescription(b.userId)}
                    className="px-4 py-2 bg-green-700 text-white rounded-full hover:bg-green-800 text-sm md:text-base w-2/4"
                  >
                    Show Prescription
                  </button>
                  <button
                    onClick={() => handleDownloadPrescription(b.userId)}
                    className="px-4 py-2 bg-green-700 text-white rounded-full hover:bg-green-800 text-sm md:text-base w-2/4"
                  >
                    Download Prescription
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!token || !user || !today) {
    return <div className="p-10 text-center text-gray-600">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h2 className="text-2xl md:text-4xl mt-12 mb-2 md:mb-12 text-center text-green font-bold">
        My Account
      </h2>

      <div className="w-full flex flex-col md:flex-row gap-4">
        {/* Sidebar */}
        <div className="md:w-64 w-full">
          <div className="bg-white rounded shadow p-4">
            <div className="space-y-2">
              <button
                className={`w-full text-left px-4 py-2 rounded flex items-center gap-2 font-semibold text-sm md:text-base ${
                  activeTab === "details" ? "bg-green-100" : ""
                }`}
                onClick={() => setActiveTab("details")}
              >
                <FaRegUserCircle size={20} /> User Details
              </button>
              <button
                className={`w-full text-left px-4 py-2 rounded flex items-center gap-2 font-semibold text-sm md:text-base ${
                  activeTab === "bookings" ? "bg-green-100" : ""
                }`}
                onClick={() => setActiveTab("bookings")}
              >
                <IoDocumentTextOutline size={20} /> Bookings
              </button>
              <button
                onClick={handleLogout}
                className="w-full mt-4 md:mt-6 bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <MdLogout size={20} /> Logout
              </button>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="flex-1">
          {activeTab === "details" && (
            <div className="bg-white border rounded-lg shadow-sm p-4 md:p-6 relative">
              <h2 className="text-xl font-semibold text-green-800 mb-4">
                My Profile
              </h2>

              {!editMode && (
                <button
                  className="absolute top-4 right-4 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm hover:bg-green-200"
                  onClick={() => {
                    setEditMode(true);
                    setEditedData({
                      username: user.username,
                      email: user.email || "",
                      dob: user.dob || "",
                      gender: user.gender || "",
                      address: user.address || "",
                    });
                  }}
                >
                  Edit
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-800">
                {[
                  { label: "Name", key: "username" },
                  { label: "Email", key: "email" },
                  { label: "DOB", key: "dob" },
                  { label: "Phone", key: "number", disabled: true },
                  { label: "Gender", key: "gender" },
                ].map(({ label, key, disabled }) => (
                  <div key={key}>
                    <p className="text-sm text-gray-600">
                      <strong>{label}:</strong>
                    </p>
                    {editMode && !disabled ? (
                      <input
                        type="text"
                        name={key}
                        value={editedData[key] || ""}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            [key]: e.target.value,
                          })
                        }
                        className="p-3 mt-1 border border-gray-300 rounded-lg bg-white text-sm font-semibold w-full"
                      />
                    ) : (
                      <div className="p-3 mt-1 border border-gray-300 rounded-lg bg-white text-sm font-semibold">
                        {user[key] || "NA"}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {editMode && (
                <div className="mt-6 flex gap-4">
                  <button
                    className="bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800"
                    onClick={async () => {
                      try {
                        await updateUserDetails(editedData, token);
                        toast.success("Details updated");
                        setUser({ ...user, ...editedData });
                        setEditMode(false);
                      } catch (err) {
                        console.error(err);
                        toast.error("Update failed");
                      }
                    }}
                  >
                    Save
                  </button>
                  <button
                    className="bg-gray-300 px-4 py-2 rounded-full hover:bg-gray-400"
                    onClick={() => setEditMode(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
          {activeTab === "bookings" && (
            <>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div className="flex gap-4 border-b">
                  {["upcoming", "completed"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setBookingTab(tab)}
                      className={`pb-2 text-md font-medium ${
                        bookingTab === tab
                          ? "border-b-2 border-green-700 text-green-800"
                          : "text-gray-500"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowPopup(true)}
                  className="bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800 text-sm md:text-base"
                >
                  Book Consultation
                </button>
              </div>

              {bookingTab === "upcoming" && (
                <>
                  <div className="flex gap-4 mb-2">
                    {["confirmed", "pending"].map((subTab) => (
                      <button
                        key={subTab}
                        onClick={() => setUpcomingSubTab(subTab)}
                        className={`text-sm md:text-base font-medium pb-1 ${
                          upcomingSubTab === subTab
                            ? "border-b-2 border-green-700 text-green-800"
                            : "text-gray-500"
                        }`}
                      >
                        {subTab.charAt(0).toUpperCase() + subTab.slice(1)}
                      </button>
                    ))}
                  </div>
                  <BookingList
                    list={filteredBookings.upcoming[upcomingSubTab]}
                  />
                </>
              )}

              {bookingTab === "completed" && (
                <BookingList list={filteredBookings.completed} />
              )}
            </>
          )}
        </div>
      </div>

      {showPopup && (
        <BookingPopup
          isOpen={showPopup}
          onClose={() => setShowPopup(false)}
          onSubmit={handleBookingSubmit}
        />
      )}

      {prescriptionDetails && (
        <div className="mt-6">
          <PrescriptionDetails prescription={prescriptionDetails} />
        </div>
      )}
    </div>
  );
}
