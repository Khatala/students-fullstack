
import axios from "axios";

const API_URL = "http://localhost:5000";

export const registerAdmin = async (username, password) => {
  const res = await axios.post(`${API_URL}/register`, { username, password });
  return res.data;
};

export const loginAdmin = async (username, password) => {
  const res = await axios.post(`${API_URL}/login`, { username, password });
  return res.data;
};

export const fetchStudents = async (token) => {
  const res = await axios.get(`${API_URL}/students`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const addStudent = async (token, student) => {
  const res = await axios.post(`${API_URL}/students`, student, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateStudent = async (token, id, student) => {
  const res = await axios.put(`${API_URL}/students/${id}`, student, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteStudent = async (token, id) => {
  const res = await axios.delete(`${API_URL}/students/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
