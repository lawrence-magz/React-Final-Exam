import { useState } from 'react';
import { UserIcon, IdCardIcon, BookIcon, PlusIcon, AlertIcon } from './Icons.jsx';

const EMPTY_FORM = { name: '', studentId: '', course: '' };

const FIELDS = [
  { name: 'name', label: 'Full Name', placeholder: 'e.g. Juan Dela Cruz', Icon: UserIcon },
  { name: 'studentId', label: 'Student ID', placeholder: 'e.g. 2024-00123', Icon: IdCardIcon },
  { name: 'course', label: 'Course', placeholder: 'e.g. BS Information Technology', Icon: BookIcon },
];

function StudentForm({ onAddStudent, existingIds, courseOptions }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Update one field and clear its error while typing
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (data) => {
    const newErrors = {};
    if (!data.name) newErrors.name = 'Name is required.';
    if (!data.studentId) {
      newErrors.studentId = 'Student ID is required.';
    } else if (existingIds.includes(data.studentId.toLowerCase())) {
      newErrors.studentId = 'This Student ID already exists.';
    }
    if (!data.course) newErrors.course = 'Course is required.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload

    const data = {
      name: form.name.trim(),
      studentId: form.studentId.trim(),
      course: form.course.trim(),
    };

    const newErrors = validate(data);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAddStudent(data); // send data up to App through props
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
  };

  return (
    <section className="card form-card">
      <div className="card-header">
        <div>
          <h2>Add Student</h2>
          <p className="card-subtitle">Fill in the details below.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="student-form" noValidate>
        {FIELDS.map(({ name, label, placeholder, Icon }) => (
          <div className="form-group" key={name}>
            <label htmlFor={name}>{label}</label>
            <div className={`input-wrap ${errors[name] ? 'has-error' : ''}`}>
              <Icon className="input-icon" />
              <input
                id={name}
                name={name}
                type="text"
                placeholder={placeholder}
                value={form[name]}
                onChange={handleChange}
                list={name === 'course' ? 'course-options' : undefined}
                autoComplete="off"
              />
            </div>
            {errors[name] && (
              <p className="field-error">
                <AlertIcon size={14} /> {errors[name]}
              </p>
            )}
          </div>
        ))}

        {/* Suggestions for courses that were already entered */}
        <datalist id="course-options">
          {courseOptions.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" className="btn btn-primary">
            <PlusIcon size={18} /> Add Student
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;