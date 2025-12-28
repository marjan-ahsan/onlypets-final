import React from 'react';
import { DollarSign, Users, CreditCard, Activity, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive, icon }) => {
    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
                <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                    {icon}
                </div>
            </div>
            <div className="space-y-1">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</h3>
                <div className="flex items-center gap-1 text-xs">
                    {isPositive ? (
                        <TrendingUp className="w-3 h-3 text-emerald-500" />
                    ) : (
                        <TrendingDown className="w-3 h-3 text-red-500" />
                    )}
                    <span className={isPositive ? 'text-emerald-500' : 'text-red-500'}>
                        {change}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">from last month</span>
                </div>
            </div>
        </div>
    );
};

const StatsCards: React.FC = () => {
    const stats = [
        {
            title: 'Total Revenue',
            value: '$45,231.89',
            change: '+20.1%',
            isPositive: true,
            icon: <DollarSign className="w-4 h-4 text-slate-600 dark:text-slate-400" />,
        },
        {
            title: 'Subscriptions',
            value: '+2,350',
            change: '+180.1%',
            isPositive: true,
            icon: <Users className="w-4 h-4 text-slate-600 dark:text-slate-400" />,
        },
        {
            title: 'Sales',
            value: '+12,234',
            change: '+19%',
            isPositive: true,
            icon: <CreditCard className="w-4 h-4 text-slate-600 dark:text-slate-400" />,
        },
        {
            title: 'Active Now',
            value: '+573',
            change: '+201',
            isPositive: true,
            icon: <Activity className="w-4 h-4 text-slate-600 dark:text-slate-400" />,
        },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
};

export default StatsCards;
