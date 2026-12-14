import { CapIcon, UsersIcon, BookIcon, CalendarIcon } from './Icons.jsx';

function Header({ title, total, courseCount, addedToday }) {
  const stats = [
    { label: 'Total Students', value: total, Icon: UsersIcon },
    { label: 'Courses', value: courseCount, Icon: BookIcon },
    { label: 'Added Today', value: addedToday, Icon: CalendarIcon },
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-icon">
            <CapIcon size={28} />
          </div>
          <div>
            <h1>{title}</h1>
            <p className="subtitle">Add, view, and manage student records in one place.</p>
          </div>
        </div>

        <div className="stats">
          {stats.map(({ label, value, Icon }) => (
            <div className="stat" key={label}>
              <div className="stat-icon">
                <Icon size={20} />
              </div>
              <div>
                <p className="stat-value">{value}</p>
                <p className="stat-label">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;