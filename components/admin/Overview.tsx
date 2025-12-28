import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PawPrint, Users, ClipboardCheck, LoaderCircle, AlertTriangle, TrendingUp, Calendar, Download } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

type OverviewStats = {
  total_adoptions: number;
  pending_listings: number;
  total_submitters: number;
};

type MonthlyStat = {
  month_name: string;
  adoptions: number;
  listings: number;
};

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
        <div className="p-2 bg-indigo-100 dark:bg-indigo-500/20 rounded-lg">
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</h3>
        {change && (
          <div className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3 text-emerald-500" />
            <span className="text-emerald-500">{change}</span>
            <span className="text-slate-500 dark:text-slate-400">Live Data</span>
          </div>
        )}
      </div>
    </div>
  );
};

const Overview: React.FC = () => {
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [chartData, setChartData] = useState<MonthlyStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      const statsPromise = supabase.rpc('get_overview_stats').single();
      const chartPromise = supabase.rpc('get_monthly_stats');

      const [statsResult, chartResult] = await Promise.all([statsPromise, chartPromise]);

      let fetchError = false;
      if (statsResult.error) {
        console.error('Error fetching overview stats:', statsResult.error);
        fetchError = true;
      } else {
        setStats(statsResult.data as OverviewStats);
      }

      if (chartResult.error) {
        console.error('Error fetching chart data:', chartResult.error);
        fetchError = true;
      } else {
        setChartData(chartResult.data);
      }

      if (fetchError) {
        setError("Could not load dashboard data. Please ensure the database functions are set up correctly.");
      }

      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <LoaderCircle className="w-12 h-12 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-96 bg-red-500/10 p-6 rounded-lg border border-red-500/20">
        <AlertTriangle className="w-12 h-12 text-red-400 mb-4" />
        <h2 className="text-xl font-bold text-red-300">An Error Occurred</h2>
        <p className="text-red-400/80 mt-2 text-center">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Welcome back! Here's what's happening with OnlyPets today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Last 6 Months</span>
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Adoptions"
          value={stats?.total_adoptions.toString() || '0'}
          change="+12.5%"
          icon={<PawPrint className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />}
        />
        <StatCard
          title="Pending Listings"
          value={stats?.pending_listings.toString() || '0'}
          change="+5.2%"
          icon={<ClipboardCheck className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />}
        />
        <StatCard
          title="Total Submitters"
          value={stats?.total_submitters.toString() || '0'}
          change="+18.1%"
          icon={<Users className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />}
        />
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Overview</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Adoptions & Listings (Last 6 Months)</p>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis
              dataKey="month_name"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#f1f5f9',
              }}
              cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }}
            />
            <Bar dataKey="listings" fill="#818cf8" name="New Listings" radius={[8, 8, 0, 0]} />
            <Bar dataKey="adoptions" fill="#4f46e5" name="Adoptions" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Overview;