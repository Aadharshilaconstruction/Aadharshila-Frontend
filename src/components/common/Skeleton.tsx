export function PageSkeleton() {
  return (
    <div className="sk-page" role="status" aria-label="Loading page">
      <div className="sk sk-eyebrow" />
      <div className="sk sk-title" />
      <div className="sk sk-title sk-short" />
      <div className="sk sk-line" />
      <div className="sk sk-line sk-mid" />
      <CardsSkeleton count={3} />
    </div>
  );
}

export function CardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="sk-cards" role="status" aria-label="Loading">
      {Array.from({ length: count }, (_, index) => (
        <div className="sk sk-card" key={index} />
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="sk-table" role="status" aria-label="Loading list">
      {Array.from({ length: rows }, (_, index) => (
        <div className="sk-row" key={index}>
          <div className="sk sk-thumb" />
          <div className="sk-col">
            <div className="sk sk-line sk-thin" />
            <div className="sk sk-line sk-thin sk-short" />
          </div>
          <div className="sk sk-pill" />
        </div>
      ))}
    </div>
  );
}

export function AdminPageSkeleton() {
  return (
    <div className="admin-page sk-fade" role="status" aria-label="Loading page">
      <div className="sk sk-eyebrow" />
      <div className="sk sk-title sk-admin-title" />
      <div className="sk-stats">
        {Array.from({ length: 5 }, (_, index) => (
          <div className="sk sk-stat" key={index} />
        ))}
      </div>
      <TableSkeleton rows={5} />
    </div>
  );
}