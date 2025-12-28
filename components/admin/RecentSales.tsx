import React from 'react';

interface Sale {
    name: string;
    email: string;
    amount: string;
    avatar: string;
}

const RecentSales: React.FC = () => {
    const sales: Sale[] = [
        {
            name: 'Olivia Martin',
            email: 'olivia.martin@email.com',
            amount: '+$1,999.00',
            avatar: 'OM',
        },
        {
            name: 'Jackson Lee',
            email: 'jackson.lee@email.com',
            amount: '+$39.00',
            avatar: 'JL',
        },
        {
            name: 'Isabella Nguyen',
            email: 'isabella.nguyen@email.com',
            amount: '+$299.00',
            avatar: 'IN',
        },
        {
            name: 'William Kim',
            email: 'will@email.com',
            amount: '+$99.00',
            avatar: 'WK',
        },
        {
            name: 'Sofia Davis',
            email: 'sofia.davis@email.com',
            amount: '+$39.00',
            avatar: 'SD',
        },
    ];

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Recent Sales</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">You made 265 sales this month.</p>
            </div>
            <div className="space-y-6">
                {sales.map((sale, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
                            {sale.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                                {sale.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                {sale.email}
                            </p>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {sale.amount}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentSales;
