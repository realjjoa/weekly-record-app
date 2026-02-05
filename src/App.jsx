import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DailyReflections from './components/DailyReflections';
import WeeklyTable from './components/WeeklyTable';

const initialData = {
  startDate: new Date().toISOString().split('T')[0],
  reflections: {
    mon: "", tue: "", wed: "", thu: "", fri: "", sat: "", sun: ""
  },
  tracking: {
    mood: { mon: "", tue: "", wed: "", thu: "", fri: "", sat: "", sun: "" },
    breathing: { mon: false, tue: false, wed: false, thu: false, fri: false, sat: false, sun: false },
    journal: { mon: false, tue: false, wed: false, thu: false, fri: false, sat: false, sun: false },
    quickTask: { mon: "", tue: "", wed: "", thu: "", fri: "", sat: "", sun: "" },
    customRows: [
      { id: 1, values: { mon: "", tue: "", wed: "", thu: "", fri: "", sat: "", sun: "" } },
      { id: 2, values: { mon: "", tue: "", wed: "", thu: "", fri: "", sat: "", sun: "" } },
      { id: 3, values: { mon: "", tue: "", wed: "", thu: "", fri: "", sat: "", sun: "" } }
    ]
  }
};

function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('introvertWeeklyData');
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem('introvertWeeklyData', JSON.stringify(data));
  }, [data]);

  const updateReflection = (day, value) => {
    setData(prev => ({
      ...prev,
      reflections: { ...prev.reflections, [day]: value }
    }));
  };

  const updateTracking = (category, day, value, rowId = null) => {
    setData(prev => {
      if (category === 'customRows') {
        const newRows = prev.tracking.customRows.map(row =>
          row.id === rowId ? { ...row, values: { ...row.values, [day]: value } } : row
        );
        return { ...prev, tracking: { ...prev.tracking, customRows: newRows } };
      }
      return {
        ...prev,
        tracking: {
          ...prev.tracking,
          [category]: { ...prev.tracking[category], [day]: value }
        }
      };
    });
  };

  const updateDate = (date) => {
    setData(prev => ({ ...prev, startDate: date }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border border-gray-100 p-8 sm:p-12">
        <Header startDate={data.startDate} onDateChange={updateDate} />

        <div className="mt-8 space-y-8">
          <DailyReflections
            reflections={data.reflections}
            onChange={updateReflection}
          />

          <WeeklyTable
            tracking={data.tracking}
            onChange={updateTracking}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
