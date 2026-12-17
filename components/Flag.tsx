export default function Flag({ className = "flag" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 6 3" role="img" aria-label="Flag of Palestine">
      <rect width="6" height="1" fill="#000" />
      <rect y="1" width="6" height="1" fill="#fff" />
      <rect y="2" width="6" height="1" fill="#007A3D" />
      <path d="M0 0L2 1.5 0 3z" fill="#CE1126" />
    </svg>
  );
}
