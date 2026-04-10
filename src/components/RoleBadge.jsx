export default function RoleBadge({ role }) {
  const colorMap = {
    'Frontend_Engineer': 'text-secondary border-secondary',
    'Backend_Developer': 'text-primary border-primary',
    'DevOps_Architect': 'text-tertiary border-tertiary',
    'ML_Engineer': 'text-[#ff7351] border-[#ff7351]',
    'Systems_Dev': 'text-primary-dim border-primary-dim',
  };

  const colors = colorMap[role] || 'text-secondary border-secondary';

  return (
    <span className={`font-mono text-[11px] px-2 py-0.5 rounded-sm border-l-2 bg-surface-container-highest ${colors}`}>
      {role}
    </span>
  );
}
