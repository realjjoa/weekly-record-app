import React, { useState } from 'react';

const Emotion5PartEditor = ({ onSave, onCancel }) => {
    const [entry, setEntry] = useState({
        situation: '',
        thought: '',
        bodySensation: '',
        emotion: '',
        action: '',
        date: new Date().toISOString().split('T')[0]
    });

    const handleChange = (field, value) => {
        setEntry(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...entry, id: Date.now() });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold mb-6 text-center text-gray-800">5단계 감정 일지</h2>

            <div className="mb-4">
                <label className="block text-sm font-bold text-gray-700 mb-1">날짜</label>
                <input
                    type="date"
                    value={entry.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:border-blue-500 outline-none"
                    required
                />
            </div>

            {/* 1. Situation (Top) */}
            <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-1">1. 상황 (Situation)</label>
                <div className="text-xs text-gray-500 mb-2">누가? 언제? 어디서? 무엇을?</div>
                <textarea
                    value={entry.situation}
                    onChange={(e) => handleChange('situation', e.target.value)}
                    className="w-full h-24 p-2 border border-blue-200 rounded focus:border-blue-500 outline-none resize-none bg-blue-50"
                    placeholder="객관적인 사실 관계를 적어주세요."
                />
            </div>

            {/* 2. Thought (Middle) */}
            <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-1">2. 생각 (Thought)</label>
                <div className="text-xs text-gray-500 mb-2">난 스스로 생각하기를... 내가 파악하기로는...</div>
                <textarea
                    value={entry.thought}
                    onChange={(e) => handleChange('thought', e.target.value)}
                    className="w-full h-24 p-2 border border-purple-200 rounded focus:border-purple-500 outline-none resize-none bg-purple-50"
                    placeholder="그 상황에서 든 생각이나 해석을 적어주세요."
                />
            </div>

            {/* 3 & 4. Body & Emotion (Side by Side) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">3. 신체감각 (Body Sensation)</label>
                    <div className="text-xs text-gray-500 mb-2">내 경험은...</div>
                    <textarea
                        value={entry.bodySensation}
                        onChange={(e) => handleChange('bodySensation', e.target.value)}
                        className="w-full h-32 p-2 border border-green-200 rounded focus:border-green-500 outline-none resize-none bg-green-50"
                        placeholder="가슴이 답답하다, 심장이 뛴다 등"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">4. 느낌과 감정 (Feeling & Emotion)</label>
                    <div className="text-xs text-gray-500 mb-2">내가 느끼기에...</div>
                    <textarea
                        value={entry.emotion}
                        onChange={(e) => handleChange('emotion', e.target.value)}
                        className="w-full h-32 p-2 border border-pink-200 rounded focus:border-pink-500 outline-none resize-none bg-pink-50"
                        placeholder="화가 난다, 슬프다, 억울하다 등"
                    />
                </div>
            </div>

            {/* 5. Action (Bottom) */}
            <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-1">5. 행동/원하는 것 (Action/Want)</label>
                <div className="text-xs text-gray-500 mb-2">그 상황에서 당신이 했던 것과 행동/원하는 것</div>
                <textarea
                    value={entry.action}
                    onChange={(e) => handleChange('action', e.target.value)}
                    className="w-full h-24 p-2 border border-orange-200 rounded focus:border-orange-500 outline-none resize-none bg-orange-50"
                    placeholder="내가 취한 행동이나, 실제로 바랐던 것을 적어주세요."
                />
            </div>

            <div className="flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-gray-600 bg-gray-100 rounded hover:bg-gray-200"
                >
                    취소
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700 font-bold"
                >
                    저장하기
                </button>
            </div>
        </form>
    );
};

export default Emotion5PartEditor;
