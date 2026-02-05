import React from 'react';

const days = [
    { key: 'mon', label: '월' },
    { key: 'tue', label: '화' },
    { key: 'wed', label: '수' },
    { key: 'thu', label: '목' },
    { key: 'fri', label: '금' },
    { key: 'sat', label: '토' },
    { key: 'sun', label: '일' },
];

const DailyReflections = ({ reflections, onChange }) => {
    return (
        <section>
            <h2 className="text-lg font-medium text-gray-800 mb-6 leading-relaxed">
                오늘 좋았던 일, 내일도 일어났으면 좋겠는 일, 스스로에게 고마운 것은?
            </h2>
            <div className="space-y-3">
                {days.map(({ key, label }) => (
                    <div key={key} className="flex items-start">
                        <span className="w-8 pt-2 font-bold text-gray-700 shrink-0">{label}:</span>
                        <textarea
                            value={reflections[key]}
                            onChange={(e) => onChange(key, e.target.value)}
                            className="w-full bg-transparent border-b border-gray-200 focus:border-gray-500 focus:ring-0 px-2 py-1 min-h-[40px] resize-none transition-colors duration-200 outline-none placeholder-gray-300"
                            rows={1}
                            onInput={(e) => {
                                e.target.style.height = 'auto';
                                e.target.style.height = e.target.scrollHeight + 'px';
                            }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default DailyReflections;
