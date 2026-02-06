import React, { useState, useEffect } from 'react';
import Emotion5PartEditor from '../components/Emotion5PartEditor';

const EmotionJournal = () => {
    const [entries, setEntries] = useState([]);
    const [isWriting, setIsWriting] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('emotion_journal_entries');
        if (saved) {
            setEntries(JSON.parse(saved));
        }
    }, []);

    const handleSave = (newEntry) => {
        const updatedEntries = [newEntry, ...entries];
        setEntries(updatedEntries);
        localStorage.setItem('emotion_journal_entries', JSON.stringify(updatedEntries));
        setIsWriting(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('정말 삭제하시겠습니까?')) {
            const updatedEntries = entries.filter(entry => entry.id !== id);
            setEntries(updatedEntries);
            localStorage.setItem('emotion_journal_entries', JSON.stringify(updatedEntries));
        }
    };

    if (isWriting) {
        return (
            <div className="max-w-2xl mx-auto">
                <Emotion5PartEditor
                    onSave={handleSave}
                    onCancel={() => setIsWriting(false)}
                />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">감정 일지</h1>
                <button
                    onClick={() => setIsWriting(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition shadow-sm"
                >
                    + 새 일기 쓰기
                </button>
            </div>

            {entries.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
                    <p className="text-gray-400">작성된 감정 일기가 없습니다.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {entries.map(entry => (
                        <div key={entry.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-2">
                                <span className="text-sm font-bold text-gray-500">{entry.date}</span>
                                <button
                                    onClick={() => handleDelete(entry.id)}
                                    className="text-gray-400 hover:text-red-500 text-sm"
                                >
                                    삭제
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <div className="text-xs font-bold text-blue-600 mb-1">상황</div>
                                    <p className="text-gray-800 whitespace-pre-wrap">{entry.situation}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <div className="text-xs font-bold text-purple-600 mb-1">생각</div>
                                        <p className="text-gray-700 text-sm">{entry.thought}</p>
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-green-600 mb-1">신체감각</div>
                                        <p className="text-gray-700 text-sm">{entry.bodySensation}</p>
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-pink-600 mb-1">감정</div>
                                        <p className="text-gray-700 text-sm">{entry.emotion}</p>
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-orange-600 mb-1">행동/원하는 것</div>
                                        <p className="text-gray-700 text-sm">{entry.action}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default EmotionJournal;
