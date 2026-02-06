import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const MainLayout = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? "text-blue-600 border-b-2 border-blue-600 font-bold" : "text-gray-500 hover:text-gray-800";
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <nav className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="font-bold text-xl text-gray-800">Weekly Record</span>
                        </div>
                        <div className="flex space-x-8">
                            <Link
                                to="/"
                                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/')}`}
                            >
                                주간 기록
                            </Link>
                            <Link
                                to="/journal"
                                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${isActive('/journal')}`}
                            >
                                감정 일지
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="max-w-4xl mx-auto px-4 py-6">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
