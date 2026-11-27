const ProductivityChart = ({ tasks = [] }) => {
  const total = tasks.length;
  const todo = tasks.filter((t) => t.status === 'TODO').length;
  const inProgress = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const done = tasks.filter((t) => t.status === 'DONE').length;

  const getPercent = (count) => (total === 0 ? 0 : Math.round((count / total) * 100));

  const bars = [
    { label: 'To Do', count: todo, percent: getPercent(todo), color: 'bg-amber-500' },
    { label: 'In Progress', count: inProgress, percent: getPercent(inProgress), color: 'bg-blue-500' },
    { label: 'Completed', count: done, percent: getPercent(done), color: 'bg-emerald-500' }
  ];

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-800">Task Progress Overview</h3>
        <span className="text-sm font-semibold text-indigo-600">
          {getPercent(done)}% Done
        </span>
      </div>

      {/* Summary Boxes */}
      <div className="grid grid-cols-3 gap-3 mb-6 text-center">
        <div className="p-3 bg-gray-50 rounded border">
          <p className="text-xs text-gray-500">Total Tasks</p>
          <p className="text-xl font-bold text-gray-800">{total}</p>
        </div>
        <div className="p-3 bg-blue-50 rounded border border-blue-100">
          <p className="text-xs text-blue-600">Active</p>
          <p className="text-xl font-bold text-blue-700">{inProgress}</p>
        </div>
        <div className="p-3 bg-emerald-50 rounded border border-emerald-100">
          <p className="text-xs text-emerald-600">Completed</p>
          <p className="text-xl font-bold text-emerald-700">{done}</p>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="space-y-4">
        {bars.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs font-medium text-gray-600 mb-1">
              <span>{item.label}</span>
              <span>{item.count} ({item.percent}%)</span>
            </div>
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
              <div
                className={`${item.color} h-full rounded-full transition-all duration-300`}
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductivityChart;