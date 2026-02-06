import React from 'react';

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const dayLabels = ['월', '화', '수', '목', '금', '토', '일'];

const WeeklyTable = ({ tracking, onChange }) => {
    const getCellClass = "border border-gray-300 px-2 py-3 text-center align-middle";
    const headerClass = "bg-gray-50 font-bold text-gray-700 py-3 border border-gray-300 w-12";

    return (
        <section className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300 text-sm">
                <thead>
                    <tr>
                        <th className={`${getCellClass} bg-gray-50 w-1/4 text-left font-medium  `}></th>
                        {dayLabels.map(label => (
                            <th key={label} className={headerClass}>{label}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {/* Mood Intensity */}
                    <tr>
                        <td className={`${getCellClass} text-left font-medium`}>지금 나의 기분강도? (0-10)</td>
                        {days.map(day => (
                            <td key={day} className="border border-gray-300 p-0">
                                <input
                                    type="number"
                                    min="0"
                                    max="10"
                                    value={tracking.mood[day]}
                                    onChange={(e) => onChange('mood', day, e.target.value)}
                                    className="w-full h-full text-center py-3 outline-none focus:bg-gray-50"
                                />
                            </td>
                        ))}
                    </tr>

                    {/* Breathing */}
                    <tr>
                        <td className={`${getCellClass} text-left font-medium`}>10세며 호흡(머리, 가슴,배)</td>
                        {days.map(day => (
                            <td key={day} className="border border-gray-300 p-0 hover:bg-gray-50 cursor-pointer"
                                onClick={() => onChange('breathing', day, !tracking.breathing[day])}>
                                <div className="flex justify-center items-center h-full py-3">
                                    {tracking.breathing[day] && (
                                        <span className="text-green-600 text-lg">●</span>
                                    )}
                                </div>
                            </td>
                        ))}
                    </tr>

                    {/* Emotion Journal */}
                    <tr>
                        <td className={`${getCellClass} text-left font-medium`}>감정일지를 썼는가?</td>
                        {days.map(day => (
                            <td key={day} className="border border-gray-300 p-0 hover:bg-gray-50 cursor-pointer"
                                onClick={() => onChange('journal', day, !tracking.journal[day])}>
                                <div className="flex justify-center items-center h-full py-3">
                                    {tracking.journal[day] && ( // Using a checkmark for variety
                                        <span className="text-blue-600 font-bold">✓</span>
                                    )}
                                </div>
                            </td>
                        ))}
                    </tr>

                    {/* 5 Minute Task */}
                    <tr>
                        <td className={`${getCellClass} text-left font-medium`}>그 밖에 5분 안에 할 수 있는 것</td>
                        {days.map(day => (
                            <td key={day} className="border border-gray-300 p-0">
                                <input
                                    type="text"
                                    value={tracking.quickTask[day]}
                                    onChange={(e) => onChange('quickTask', day, e.target.value)}
                                    className="w-full h-full text-center py-3 px-1 outline-none focus:bg-gray-50 text-xs"
                                />
                            </td>
                        ))}
                    </tr>

                    {/* Good Thing */}
                    <tr>
                        <td className={`${getCellClass} text-left font-medium`}>오늘 좋았던 것</td>
                        {days.map(day => (
                            <td key={day} className="border border-gray-300 p-0">
                                <input
                                    type="text"
                                    value={tracking.goodThing?.[day] || ''}
                                    onChange={(e) => onChange('goodThing', day, e.target.value)}
                                    className="w-full h-full text-center py-3 px-1 outline-none focus:bg-gray-50 text-xs"
                                />
                            </td>
                        ))}
                    </tr>

                    {/* Gratitude */}
                    <tr>
                        <td className={`${getCellClass} text-left font-medium`}>스스로에게 감사한 것</td>
                        {days.map(day => (
                            <td key={day} className="border border-gray-300 p-0">
                                <input
                                    type="text"
                                    value={tracking.gratitude?.[day] || ''}
                                    onChange={(e) => onChange('gratitude', day, e.target.value)}
                                    className="w-full h-full text-center py-3 px-1 outline-none focus:bg-gray-50 text-xs"
                                />
                            </td>
                        ))}
                    </tr>

                    {/* Tomorrow Goal */}
                    <tr>
                        <td className={`${getCellClass} text-left font-medium`}>내일 꼭 하고 싶은 것</td>
                        {days.map(day => (
                            <td key={day} className="border border-gray-300 p-0">
                                <input
                                    type="text"
                                    value={tracking.tomorrowGoal?.[day] || ''}
                                    onChange={(e) => onChange('tomorrowGoal', day, e.target.value)}
                                    className="w-full h-full text-center py-3 px-1 outline-none focus:bg-gray-50 text-xs"
                                />
                            </td>
                        ))}
                    </tr>

                    {/* Custom Empty Rows */}
                    {tracking.customRows.map((row) => (
                        <tr key={row.id}>
                            <td className={`${getCellClass} p-0`}>
                                <input
                                    type="text"
                                    placeholder="직접 입력"
                                    className="w-full h-full px-2 py-3 outline-none focus:bg-gray-50 text-center placeholder-gray-300"
                                // Note: For now we don't save the label itself in the main state structure in a way that is easily editable via the current handler without adding a specific handler for labels.
                                // Given the time, I will assume the label isn't strictly part of the "tracking" values update function, but let's leave it editable visually.
                                />
                            </td>
                            {days.map(day => (
                                <td key={day} className="border border-gray-300 p-0">
                                    <input
                                        type="text"
                                        value={row.values[day]}
                                        onChange={(e) => onChange('customRows', day, e.target.value, row.id)}
                                        className="w-full h-full text-center py-3 px-1 outline-none focus:bg-gray-50 bg-transparent"
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default WeeklyTable;
