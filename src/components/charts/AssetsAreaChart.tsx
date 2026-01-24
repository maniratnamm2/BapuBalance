import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useTransactions } from '../../context/TransactionContext';

const AssetsAreaChart: React.FC = () => {
    const { transactions } = useTransactions();

    const data = React.useMemo(() => {
        // Simulate cumulative savings from transactions
        // Sort transactions by date
        const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());


        const points: { date: string; value: number }[] = [];

        // Group by month for cleaner chart
        const monthlyGroups: Record<string, number> = {};

        sorted.forEach(t => {
            const d = new Date(t.date);
            const key = d.toLocaleString('default', { month: 'short' });
            monthlyGroups[key] = (monthlyGroups[key] || 0) + (t.type === 'income' ? t.amount : -t.amount);
        });

        // Create cumulative data points
        let runningTotal = 120000; // Starting base for demo "Previous Assets"
        Object.entries(monthlyGroups).forEach(([month, netChange]) => {
            runningTotal += netChange;
            points.push({ date: month, value: runningTotal });
        });

        // If no data, show some dummy baseline or empty
        if (points.length === 0) {
            const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
            return months.map(m => ({ date: m, value: 0 }));
        }

        return points;
    }, [transactions]);

    return (
        <div className="glass-card p-6 rounded-2xl h-80">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display font-semibold text-white">Assets Growth</h3>
                <span className="text-xs text-accent-green bg-accent-green/10 px-2 py-1 rounded-full">
                    +24.5% YTD
                </span>
            </div>
            <ResponsiveContainer width="100%" height="85%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val / 1000}k`} />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default AssetsAreaChart;
