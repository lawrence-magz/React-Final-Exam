import { TrashIcon } from './Icons.jsx';

// Get initials from a name, e.g. "Juan Dela Cruz" -> "JC"
function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

// Pick a stable color for each name
function getAvatarHue(name) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return hash;
}

function formatDate(student) {
  // Older records may not have addedAt, so fall back to the id (a timestamp)
  const date = new Date(student.addedAt ?? student.id);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function StudentItem({ student, onDelete }) {
  const hue = getAvatarHue(student.name);

  return (
    <tr className="student-row">
      <td data-label="Student">
        <div className="student-cell">
          <span
            className="avatar"
            style={{ background: `hsl(${hue} 70% 92%)`, color: `hsl(${hue} 55% 35%)` }}
          >
            {getInitials(student.name)}
          </span>
          <span className="student-name">{student.name}</span>
        </div>
      </td>
      <td data-label="Student ID">
        <span className="mono">{student.studentId}</span>
      </td>
      <td data-label="Course">
        <span className="pill">{student.course}</span>
      </td>
      <td data-label="Date Added" className="muted">
        {formatDate(student)}
      </td>
      <td className="actions">
        <button
          className="icon-btn"
          onClick={() => onDelete(student)}
          title={`Delete ${student.name}`}
          aria-label={`Delete ${student.name}`}
        >
          <TrashIcon size={18} />
        </button>
      </td>
    </tr>
  );
}

export default StudentItem;