import { API_BASE_URL } from "../config/config.js";

const DOCTOR_API = `${API_BASE_URL}/doctor`;

export async function getDoctors() {
  try {
    const response = await fetch(DOCTOR_API);
    const data = await response.json();
    return data.doctors || [];
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return [];
  }
}

export async function deleteDoctor(id, token) {
  try {
    const response = await fetch(`${DOCTOR_API}/${id}/${token}`, {
      method: "DELETE"
    });
    const data = await response.json();
    return {
      success: response.ok,
      message: data.message || "Operation completed"
    };
  } catch (error) {
    console.error("Error deleting doctor:", error);
    return { success: false, message: "Error deleting doctor" };
  }
}

export async function saveDoctor(doctor, token) {
  try {
    const response = await fetch(`${DOCTOR_API}/${token}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(doctor)
    });
    const data = await response.json();
    return {
      success: response.ok,
      message: data.message || "Doctor saved"
    };
  } catch (error) {
    console.error("Error saving doctor:", error);
    return { success: false, message: "Error saving doctor" };
  }
}

export async function filterDoctors(name, time, specialty) {
  try {
    const n = name ? encodeURIComponent(name) : "null";
    const t = time ? encodeURIComponent(time) : "null";
    const s = specialty ? encodeURIComponent(specialty) : "null";
    const response = await fetch(`${DOCTOR_API}/filter/${n}/${t}/${s}`);
    if (response.ok) {
      return await response.json();
    }
    return { doctors: [] };
  } catch (error) {
    console.error("Error filtering doctors:", error);
    return { doctors: [] };
  }
}