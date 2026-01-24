import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useTransactions } from '../../context/TransactionContext';

const MonthlyBarChart: React.FC = () => {
    const { transactions } = useTransactions();

    const data = React.useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        // Get previous month
        const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

        // Initialize weekly data
        const weeklyData = [
            { name: 'Week 1', currentMonth: 0, previousMonth: 0 },
            { name: 'Week 2', currentMonth: 0, previousMonth: 0 },
            { name: 'Week 3', currentMonth: 0, previousMonth: 0 },
            { name: 'Week 4', currentMonth: 0, previousMonth: 0 },
        ];

        transactions.forEach(t => {
            const d = new Date(t.date);
            const tMonth = d.getMonth();
            const tYear = d.getFullYear();
            const dayOfMonth = d.getDate();

            // Determine which week (1-4)
            const weekIndex = Math.min(Math.floor((dayOfMonth - 1) / 7), 3);

            // Only count income for this calculation
            if (t.type === 'income') {
                if (tMonth === currentMonth && tYear === currentYear) {
                    weeklyData[weekIndex].currentMonth += t.amount;
                } else if (tMonth === prevMonth && tYear === prevYear) {
                    weeklyData[weekIndex].previousMonth += t.amount;
                }
            }
        });

        // Make cumulative for better visualization
        for (let i = 1; i < 4; i++) {
            weeklyData[i].currentMonth += weeklyData[i - 1].currentMonth;
            weeklyData[i].previousMonth += weeklyData[i - 1].previousMonth;
        }

        return weeklyData;
    }, [transactions]);

    return (
        <div className="glass-card p-6 rounded-2xl h-96 border-2 border-emerald/20">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-display font-semibold bg-gradient-to-br from-white to-amber-100 bg-clip-text text-transparent">
                        Performance (MoM)
                    </h3>
                    <p className="text-xs text-amber-200/60 mt-1">Income Comparison</p>
                </div>
            </div>
            <ResponsiveContainer width="100%" height="85%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="currentMonth" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="previousMonth" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis
                        dataKey="name"
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(val) => `₹${val / 1000}k`}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(26, 15, 46, 0.95)',
                            borderColor: 'rgba(255, 183, 77, 0.3)',
                            borderRadius: '12px',
                            color: '#fff',
                            border: '1px solid rgba(255, 183, 77, 0.3)'
                        }}
                        labelStyle={{ color: '#FFB84D', fontWeight: 'bold' }}
                        formatter={(value: any) => [
                            `₹${Number(value || 0).toLocaleString()}`,
                            ''
                        ]}
                    />
                    <Legend
                        wrapperStyle={{ paddingTop: '10px' }}
                        iconType="circle"
                        formatter={(value) => {
                            if (value === 'currentMonth') return 'Current Month';
                            if (value === 'previousMonth') return 'Previous Month';
                            return value;
                        }}
                    />
                    <Area
                        type="monotone"
                        dataKey="previousMonth"
                        stroke="#94a3b8"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        fillOpacity={1}
                        fill="url(#previousMonth)"
                    />
                    <Area
                        type="monotone"
                        dataKey="currentMonth"
                        stroke="#22c55e"
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#currentMonth)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MonthlyBarChart;
