import React from 'react';

const Header = ({ startDate, onDateChange }) => {
    const formatDate = (dateString) => {
        if (!dateString) return { year: '202_', month: '__', day: '__' };
        const date = new Date(dateString);
        return {
            year: date.getFullYear(),
            month: date.getMonth() + 1,
            day: date.getDate()
        };
    };

    const { year, month, day } = formatDate(startDate);

    return (
        <div className="text-center mb-12">
            <h1 className="text-3xl font-serif font-bold text-gray-800 mb-8 tracking-wide">주간 기록표</h1>
            <div className="flex justify-end items-center text-gray-600 font-medium">
                <label htmlFor="date-picker" className="mr-2">날짜:</label>
                <div className="relative group">
                    <input
                        id="date-picker"
                        type="date"
                        value={startDate}
                        onChange={(e) => onDateChange(e.target.value)}
                        className="w-0 h-0 opacity-0 absolute top-0 left-0"
                    />
                    <div
                        onClick={() => document.getElementById('date-picker').showPicker()}
                        className="cursor-pointer border-b-2 border-gray-300 hover:border-gray-500 transition-colors pb-1 px-1"
                    >
                        {year} 년 {month} 월 {day} 일
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
