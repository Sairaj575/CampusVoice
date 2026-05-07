export function DepartmentInsights({ departmentStats, activeDepartment, onDepartmentToggle }) {
  return (
    <section className="insights-strip" aria-label="Department workload">
      {departmentStats.map((item) => {
        const DepartmentIcon = item.icon;
        return (
          <button
            type="button"
            className={activeDepartment === item.key ? "department-stat active" : "department-stat"}
            key={item.key}
            onClick={() => onDepartmentToggle(item.key)}
          >
            <DepartmentIcon size={22} aria-hidden="true" />
            <span>
              <strong>{item.count}</strong>
              {item.label}
            </span>
            <small>
              {item.votes} votes - {item.owner}
            </small>
          </button>
        );
      })}
    </section>
  );
}
