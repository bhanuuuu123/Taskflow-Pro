import { STATUS_COLORS } from '../../utils/constants';

const StatusBadge = ({ status }) => (
  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[status] || ''}`}>
    {status}
  </span>
);

export default StatusBadge;
