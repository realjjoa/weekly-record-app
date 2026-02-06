import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import WeeklyTable from './components/WeeklyTable';
import EmotionJournal from './pages/EmotionJournal';

// Wrapper for the existing Weekly Record functionality to behave as a page
const WeeklyRecordPage = () => {
  const [tracking, setTracking] = useState(() => {
    const saved = localStorage.getItem('weekly_tracking');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Migration for existing data that might be missing new fields
      if (!parsed.goodThing) parsed.goodThing = { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' };
      if (!parsed.gratitude) parsed.gratitude = { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' };
      if (!parsed.tomorrowGoal) parsed.tomorrowGoal = { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' };
      return parsed;
    }
    return {
      mood: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
      breathing: { mon: false, tue: false, wed: false, thu: false, fri: false, sat: false, sun: false },
      journal: { mon: false, tue: false, wed: false, thu: false, fri: false, sat: false, sun: false },
      quickTask: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
      goodThing: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
      gratitude: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
      tomorrowGoal: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
      customRows: []
    };
  });

  useEffect(() => {
    localStorage.setItem('weekly_tracking', JSON.stringify(tracking));
  }, [tracking]);

  const handleChange = (section, day, value, rowId = null) => {
    setTracking(prev => {
      if (section === 'customRows') {
        return {
          ...prev,
          customRows: prev.customRows.map(row =>
            row.id === rowId
              ? { ...row, values: { ...row.values, [day]: value } }
              : row
          )
        };
      }
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [day]: value
        }
      };
    });
  };

  const addCustomRow = () => {
    const newRow = {
      id: Date.now(),
      values: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' }
    };
    setTracking(prev => ({
      ...prev,
      customRows: [...prev.customRows, newRow]
    }));
  };

  const resetData = () => {
    if (window.confirm('이번 주 데이터를 모두 초기화하시겠습니까?')) {
      const initial = {
        mood: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
        breathing: { mon: false, tue: false, wed: false, thu: false, fri: false, sat: false, sun: false },
        journal: { mon: false, tue: false, wed: false, thu: false, fri: false, sat: false, sun: false },
        quickTask: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
        goodThing: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
        gratitude: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
        tomorrowGoal: { mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: '' },
        customRows: []
      };
      setTracking(initial);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">이번 주 기록</h2>
        <div className="space-x-2">
          <button
            onClick={addCustomRow}
            className="text-sm bg-gray-100 px-3 py-1 rounded hover:bg-gray-200 text-gray-600"
          >
            + 행 추가
          </button>
          <button
            onClick={resetData}
            className="text-sm text-red-500 hover:text-red-700 underline"
          >
            초기화
          </button>
        </div>
      </div>
      <WeeklyTable tracking={tracking} onChange={handleChange} />
    </div>
  );
};

// Use the base URL from vite config if deploying to subpath (e.g. GitHub Pages)
const basename = import.meta.env.BASE_URL;

const App = () => {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<WeeklyRecordPage />} />
          <Route path="journal" element={<EmotionJournal />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
