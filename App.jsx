import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import Toast from './components/Toast.jsx';

// Key used to save the records in the browser's localStorage
const STORAGE_KEY = 'studentRecords';

// Load saved records (runs once, when the app starts)
function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    // If the saved data is broken or storage is blocked, start empty
    return [];
  }
}

function App() {
  // Main state: the list of all student records (loaded from localStorage)
  const [students, setStudents] = useState(loadStudents);
  // Confirmation dialog (null = closed)
  const [confirm, setConfirm] = useState(null);
  // Small notification at the bottom of the screen (null = hidden)
  const [toast, setToast] = useState(null);

  // Save the records every time the list changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Storage may be full or blocked; the app still works without saving
    }
  }, [students]);

  // Hide the toast after 3 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, key: Date.now() });
  };

  // Add a new student record
  const addStudent = (student) => {
    const newStudent = { ...student, id: Date.now(), addedAt: new Date().toISOString() };
    setStudents((prev) => [...prev, newStudent]);
    showToast(`${student.name} was added.`);
  };

  // Ask before deleting one student
  const requestDelete = (student) => {
    setConfirm({
      title: 'Delete student?',
      message: `${student.name} (${student.studentId}) will be removed from the records.`,
      confirmLabel: 'Delete',
      onConfirm: () => {
        setStudents((prev) => prev.filter((s) => s.id !== student.id));
        showToast(`${student.name} was removed.`, 'info');
      },
    });
  };

  // Ask before clearing all students
  const requestClearAll = () => {
    if (students.length === 0) return;
    setConfirm({
      title: 'Clear all records?',
      message: `All ${students.length} student record${
        students.length === 1 ? '' : 's'
      } will be permanently deleted.`,
      confirmLabel: 'Clear All',
      onConfirm: () => {
        setStudents([]);
        showToast('All records were cleared.', 'info');
      },
    });
  };

  const handleConfirm = () => {
    confirm.onConfirm();
    setConfirm(null);
  };

  const closeConfirm = () => setConfirm(null);

  // Values for the header stats and course suggestions
  const courses = [...new Set(students.map((s) => s.course))].sort();
  const today = new Date().toDateString();
  const addedToday = students.filter(
    (s) => new Date(s.addedAt ?? s.id).toDateString() === today
  ).length;

  return (
    <div className="app">
      <Header
        title="Student Information System"
        total={students.length}
        courseCount={courses.length}
        addedToday={addedToday}
      />

      <main className="container">
        <StudentForm
          onAddStudent={addStudent}
          existingIds={students.map((s) => s.studentId.toLowerCase())}
          courseOptions={courses}
        />
        <StudentList
          students={students}
          onDeleteStudent={requestDelete}
          onClearAll={requestClearAll}
        />
      </main>

      <footer className="footer">
        <p>Student Information Web Application &middot; Built with React</p>
      </footer>

      {confirm && (
        <ConfirmModal
          title={confirm.title}
          message={confirm.message}
          confirmLabel={confirm.confirmLabel}
          onConfirm={handleConfirm}
          onCancel={closeConfirm}
        />
      )}

      {toast && <Toast key={toast.key} message={toast.message} type={toast.type} />}
    </div>
  );
}

export default App;