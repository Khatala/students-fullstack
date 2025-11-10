
import React, { useEffect, useState } from "react";
import {
  fetchStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../api";
import StudentModal from "../components/StudentModal";
import MessageModal from "../components/MessageModal";
import ConfirmationModal from "../components/ConfirmationModal";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";

export default function Dashboard({ token, logout, showMessage }) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const [messageOpen, setMessageOpen] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [messageType, setMessageType] = useState("info");

  const [searchTerm, setSearchTerm] = useState("");

  const showModalMessage = (text, type = "info") => {
    setMessageText(text);
    setMessageType(type);
    setMessageOpen(true);
  };

  const loadStudents = async () => {
    try {
      const data = await fetchStudents(token);
      setStudents(data);
      setFilteredStudents(data);
    } catch (err) {
      showModalMessage("Failed to load students", "error");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleAdd = () => {
    setEditingStudent(null);
    setModalOpen(true);
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
  };

  const handleDeleteClick = (student) => {
    setStudentToDelete(student);
    setConfirmOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteStudent(token, studentToDelete.id);
      showModalMessage("Student deleted successfully", "success");
      setConfirmOpen(false);
      setStudentToDelete(null);
      loadStudents();
    } catch {
      showModalMessage("Failed to delete student", "error");
    }
  };

  const handleSave = async (student) => {
    try {
      if (editingStudent) {
        await updateStudent(token, editingStudent.id, student);
        showModalMessage("Student updated successfully", "success");
      } else {
        await addStudent(token, student);
        showModalMessage("Student added successfully", "success");
      }
      setModalOpen(false);
      loadStudents();
    } catch {
      showModalMessage("Failed to save student", "error");
    }
  };


  const handleSearch = (term) => {
    setSearchTerm(term);
    if (!term) return setFilteredStudents(students);
    const filtered = students.filter(
      (s) =>
        s.name.toLowerCase().includes(term.toLowerCase()) ||
        s.email.toLowerCase().includes(term.toLowerCase()) ||
        s.course.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredStudents(filtered);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Student Management</h1>
        <div className="header-actions">
          <button className="primary" onClick={handleAdd}>Add Student</button>
          <button className="secondary" onClick={logout}>Logout</button>
        </div>
      </header>

        <div className="search-bar">
        <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
        />
        <FaSearch className="search-icon" />
        </div>


      <div className="stats">
        <p>Total Students: {filteredStudents.length}</p>
      </div>

      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>No students found</td>
            </tr>
          )}
          {filteredStudents.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td className="actions">
                <button className="icon-button edit" onClick={() => handleEdit(s)}>
                  <FaEdit />
                </button>
                <button className="icon-button delete" onClick={() => handleDeleteClick(s)}>
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>


      <StudentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        editingStudent={editingStudent}
      />

      <ConfirmationModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteConfirm}
        message="Are you sure you want to delete this student?"
        confirmText="Yes, Delete"
        cancelText="Cancel"
      />


      {messageOpen && (
        <MessageModal
          message={messageText}
          type={messageType}
          onClose={() => setMessageOpen(false)}
        />
      )}
    </div>
  );
}
