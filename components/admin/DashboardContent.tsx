import React, { useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import StatsCards from './StatsCards';
import OverviewChart from './OverviewChart';
import RecentSales from './RecentSales';

const DashboardContent: React.FC = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'analytics', label: 'Analytics' },
        { id: 'reports', label: 'Reports' },
        { id: 'notifications', label: 'Notifications' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Welcome back! Here's what's happening with your store today.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <Calendar className="w-4 h-4" />
                        <span className="hidden sm:inline">Jan 20, 2023 - Feb 09, 2023</span>
                        <span className="sm:hidden">Date Range</span>
                    </button>
                    <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Download</span>
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200 dark:border-slate-700">
                <nav className="flex gap-6 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                                    ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Content */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {/* Stats Cards */}
                    <StatsCards />

                    {/* Charts and Recent Sales */}
                    <div className="grid gap-6 lg:grid-cols-7">
                        <div className="lg:col-span-4">
                            <OverviewChart />
                        </div>
                        <div className="lg:col-span-3">
                            <RecentSales />
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'analytics' && (
                <div className="bg-white dark:bg-slate-800 rounded-xl p-12 border border-slate-200 dark:border-slate-700 text-center">
                    <p className="text-slate-500 dark:text-slate-400">Analytics view coming soon...</p>
                </div>
            )}

            {activeTab === 'reports' && (
                <div className="bg-white dark:bg-slate-800 rounded-xl p-12 border border-slate-200 dark:border-slate-700 text-center">
                    <p className="text-slate-500 dark:text-slate-400">Reports view coming soon...</p>
                </div>
            )}

            {activeTab === 'notifications' && (
                <div className="bg-white dark:bg-slate-800 rounded-xl p-12 border border-slate-200 dark:border-slate-700 text-center">
                    <p className="text-slate-500 dark:text-slate-400">Notifications view coming soon...</p>
                </div>
            )}
        </div>
    );
};

export default DashboardContent;
