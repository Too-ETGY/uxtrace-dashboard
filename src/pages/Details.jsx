import { useState, useEffect } from 'react';
import chartConfigs from '../config/config';
import EventStatsTable from '../components/EventStatsTable';
import { loadStatsData } from '../api/use';
import { fetchStats } from '../api/events';

const EventDetail = ({ title, onBack }) => {

  const today = () => new Date().toISOString().slice(0, 10);

  const [date, setDate] = useState(today()); // Use today's date
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadStatsData(title, date).then(result => {
      setData(result);
      setIsLoading(false);
    });
    setIsLoading(true);
  }, [title, date]);

  return (
    <div className="space-y-6">
      <div className='flex justify-between'>  
        <button 
          onClick={onBack}
          className="px-4 py-2 bg-blue-900 text-white rounded hover:bg-blue-800"
        >
          ← Back
        </button>

        <div className="flex items-center gap-4">
          <label className="font-medium">Select Date:</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="border rounded px-3 py-2"
          />
        </div>
      </div>

      {/* {isLoading && <span className="text-sm text-gray-500">Loading...</span>} */}
      <div className="bg-white border rounded shadow">
        <div className="bg-blue-900 text-white text-center p-3 font-semibold">
          {title.replaceAll('-', ' ').toUpperCase()}
        </div>
        <EventStatsTable data={data} />
      </div>
    </div>
  );
};

export default EventDetail;