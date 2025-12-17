const EventStatsTable = ({ data }) => {
  return (
    <table className="w-full">
      <thead className="bg-gray-50">
        <tr>
          {['Name', 'Count', 'Minimum', 'Maximum', 'Average'].map(h => (
            <th key={h} className="px-6 py-3 text-sm font-semibold text-left">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {data.length === 0 ? (
          <tr>
            <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
              No data available
            </td>
          </tr>
        ) : (
          data.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="px-6 py-4">{row.key}</td>
              <td className="px-6 py-4 text-center">{row.count}</td>
              <td className="px-6 py-4 text-center">{row.min}</td>
              <td className="px-6 py-4 text-center">{row.max}</td>
              <td className="px-6 py-4 text-center">{row.avg.toFixed(2)}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default EventStatsTable;