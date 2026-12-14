import { useState } from 'react';
import StudentItem from './StudentItem.jsx';
import { SearchIcon, UsersIcon, TrashIcon } from './Icons.jsx';

function StudentList({ students, onDeleteStudent, onClearAll }) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Filter by search text (name, ID, or course), then sort
  const query = search.trim().toLowerCase();
  const visibleStudents = students
    .filter(
      (s) =>
        !query ||
        [s.name, s.studentId, s.course].some((value) => value.toLowerCase().includes(query))
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'oldest') return a.id - b.id;
      return b.id - a.id; // newest first
    });

  return (
    <section className="card list-card">
      <div className="card-header">
        <div>
          <h2>Student Records</h2>
          <p className="card-subtitle">
            Showing {visibleStudents.length} of {students.length} student
            {students.length === 1 ? '' : 's'}
          </p>
        </div>
        <button
          className="btn btn-danger-outline"
          onClick={onClearAll}
          disabled={students.length === 0}
        >
          <TrashIcon size={16} /> Clear All
        </button>
      </div>

      {students.length > 0 && (
        <div className="toolbar">
          <div className="search">
            <SearchIcon className="input-icon" />
            <input
              type="search"
              placeholder="Search by name, ID, or course…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search students"
            />
          </div>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort students"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>
      )}

      {students.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">
            <UsersIcon size={36} />
          </div>
          <h3>No students yet</h3>
          <p>Add your first student using the form.</p>
        </div>
      ) : visibleStudents.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">
            <SearchIcon size={36} />
          </div>
          <h3>No matches</h3>
          <p>No students match “{search}”.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Course</th>
                <th>Date Added</th>
                <th aria-label="Actions"></th>
              </tr>
            </thead>
            <tbody>
              {visibleStudents.map((student) => (
                <StudentItem key={student.id} student={student} onDelete={onDeleteStudent} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;