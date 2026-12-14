import { CheckIcon, TrashIcon } from './Icons.jsx';

function Toast({ message, type }) {
  return (
    <div className={`toast toast-${type}`} role="status">
      {type === 'success' ? <CheckIcon size={18} /> : <TrashIcon size={18} />}
      <span>{message}</span>
    </div>
  );
}

export default Toast;