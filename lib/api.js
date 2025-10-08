const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
const request = async (url, method = "GET", data = null, token = null) => {
  const headers = {};
  token = token || localStorage.getItem("token");
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const config = { method, headers, cache: "no-store" };
  if (data instanceof FormData) {
    config.body = data; // FormData handles its own Content-Type
  } else if (data) {
    headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(data);
  }

  const res = await fetch(`${API_BASE}${url}`, config);
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
};

// --- Auth ---
export const loginUser = (data) => request("/auth/login", "POST", data);
export const signupUser = (data) =>
  request("/auth/signup/initiate", "POST", data);
export const verifyOtp = (data) => request("/auth/signup/verify", "POST", data);
export const loginAdmin = (data) => request("/auth/admin-login", "POST", data);
export const loginDoctor = (data) =>
  request("/auth/doctor-login", "POST", data);
// --- User ---
export const fetchUserDetails = (token) =>
  request("/user/me", "GET", null, token);
export const createBooking = (data, token) =>
  request("/book", "POST", data, token);
export const fetchUserBookings = (token) =>
  request("/bookings/mine", "GET", null, token);
export const updateUserDetails = (data, token = null) =>
  request("/user/update", "PUT", data, token);
export const sendOtpForPasswordReset = (number, countryCode) =>
  request("/auth/forgot-password/send-otp", "POST", { number, countryCode });
export const verifyOtpForPasswordReset = (number, otp) =>
  request("/auth/forgot-password/verify-otp", "POST", { number, otp });
export const resetPassword = (number, newPassword) =>
  request("/auth/forgot-password/reset", "POST", { number, newPassword });
export const fetchUsers = async (token) => {
  const response = await fetch(`${API_BASE}/auth/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Failed to fetch users");

  return response.json();
};
export const createReferralCode = async (data, token) => {
  const response = await fetch(`${API_BASE}/auth/users/referral-code`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error("Failed to create referral code");

  return response.json();
};
export const fetchUsersWithReferral = async (token) => {
  const response = await fetch(`${API_BASE}/auth/users-with-referral`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Failed to fetch users with referral codes");

  return response.json();
};

// --- Doctor ---
export const fetchDoctorDetails = (token) =>
  request("/doctor/me", "GET", null, token);
export const fetchDoctorBookings = (token) =>
  request("/doctor/bookings", "GET", null, token);
export const updateDoctorRemarks = (bookingId, remarks, token) =>
  request("/doctor/remarks", "POST", { bookingId, remarks }, token);
export const fetchRemarks = (bookingId, token) =>
  request("/doctor/get-remarks", "POST", { bookingId }, token);
export const updateAvailability = (availability, token) =>
  request("/doctor/availability", "POST", { availability }, token);
export const fetchAvailability = (token) =>
  request("/doctor/availability", "GET", null, token);
export const fetchPrescription = (bookingId, token) =>
  request(`/doctor/prescription/${bookingId}`, "GET", null, token);
export const savePrescription = (data, token) =>
  request("/doctor/prescription", "POST", data, token);

// --- Admin ---
export const fetchAllBookings = (token) =>
  request("/admin/bookings", "GET", null, token);
export const fetchAllDoctors = (token) =>
  request("/admin/doctors", "GET", null, token);
export const assignDoctor = (bookingId, doctorId, token) =>
  request("/admin/assign-doctor", "POST", { bookingId, doctorId }, token);
export const createDoctor = (data, token) =>
  request("/admin/create-doctor", "POST", data, token);

// -- RazorPay --
export const preparePayment = async (amount, token) =>
  request("/bookings/prepare", "POST", { amount }, token);

export const confirmBooking = async (data, token) =>
  request("/bookings/confirm", "POST", data, token);
export const downloadPrescriptionPDF = async (bookingId, token) => {
  const response = await fetch(
    `${API_BASE}/user/prescription/pdf/${bookingId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) throw new Error("Download failed");

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `prescription-${bookingId}.pdf`;
  a.click();
  window.URL.revokeObjectURL(url);
};


  export const handleReferralCodeCount = async (referralCode, token) => {
    try {
      await fetch(`${API_BASE}/auth/users/referral-code-count`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ referralCode }),
      });
    } catch (error) {
      console.error("Failed to update referral code count:", error);
    }
  };
export const getPrescriptionFromDoctor = async (userId, token) => {
  console.log("Fetching prescription for user:", userId);
  const response = await fetch(`${API_BASE}/prescriptions/user/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
console.log("Response:", response);
  if (!response.ok) throw new Error("Failed to fetch prescriptions");

  return response.json();
};
export const getPercentageOfReferral = async (code) => {
  try {
    const response = await fetch(`${API_BASE}/user/validate-referral?code=${code}`);
    const data = await response.json();

    if (response.ok) {
      return { discountPercentage: data.discountPercentage || 0, error: null };
    } else {
      return { discountPercentage: 0, error: data.error || "Invalid referral code" };
    }
  } catch (err) {
    return { discountPercentage: 0, error: "Failed to validate referral code" };
  }
};
