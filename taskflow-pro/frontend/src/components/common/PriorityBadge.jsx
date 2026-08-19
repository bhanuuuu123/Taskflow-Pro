import { PRIORITY_COLORS } from '../../utils/constants';

const PriorityBadge = ({ priority }) => (
  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${PRIORITY_COLORS[priority] || ''}`}>
    {priority}
  </span>
);

export default PriorityBadge;
