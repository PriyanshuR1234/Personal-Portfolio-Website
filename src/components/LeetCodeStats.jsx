import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LeetCodeStats = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Using a public proxy for LeetCode stats to avoid CORS issues
                const response = await axios.get('https://leetcode-stats-api.herokuapp.com/Priyanshu_Rajput123');
                if (response.data.status === 'success') {
                    setStats(response.data);
                } else {
                    setError('Failed to fetch data');
                }
            } catch (err) {
                console.error(err);
                setError('Error connecting to LeetCode API');
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div className="animate-pulse h-48 bg-[var(--card-bg)] rounded-xl"></div>;
    if (error) return <div className="text-red-500">LeetCode stats unavailable</div>;

    return (
        <div className="p-6 rounded-xl bg-[var(--card-bg)] border border-white/5 hover:border-[var(--accent-color)] transition-all">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">LeetCode Stats</h3>
                    <span className="text-sm text-[var(--accent-color)]">Rank: {stats.ranking}</span>
                </div>
                <div className="text-right">
                    <span className="text-xs text-[var(--text-secondary)] block">Acceptance Rate</span>
                    <span className="text-lg font-bold text-[var(--text-primary)]">{stats.acceptanceRate}%</span>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8">
                {/* Clock-like Doughnut Chart */}
                <div className="relative w-32 h-32 flex-shrink-0">
                    <div
                        className="w-full h-full rounded-full"
                        style={{
                            background: `conic-gradient(
                                #22c55e 0% ${(stats.easySolved / stats.totalSolved) * 100}%,
                                #eab308 ${(stats.easySolved / stats.totalSolved) * 100}% ${((stats.easySolved + stats.mediumSolved) / stats.totalSolved) * 100}%,
                                #ef4444 ${((stats.easySolved + stats.mediumSolved) / stats.totalSolved) * 100}% 100%
                            )`
                        }}
                    >
                        <div className="absolute inset-2 bg-[var(--card-bg)] rounded-full flex flex-col items-center justify-center z-10">
                            <span className="text-2xl font-bold text-[var(--text-primary)]">{stats.totalSolved}</span>
                            <span className="text-[10px] text-[var(--text-secondary)] uppercase tracking-wider">Solved</span>
                        </div>
                    </div>
                </div>

                {/* Stats Breakdown */}
                <div className="flex-1 w-full grid grid-cols-1 gap-3">
                    <div className="flex justify-between items-center p-2 rounded-lg bg-green-500/10 border border-green-500/20">
                        <span className="text-sm font-medium text-green-500">Easy</span>
                        <span className="font-bold text-[var(--text-primary)]">{stats.easySolved}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                        <span className="text-sm font-medium text-yellow-500">Medium</span>
                        <span className="font-bold text-[var(--text-primary)]">{stats.mediumSolved}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                        <span className="text-sm font-medium text-red-500">Hard</span>
                        <span className="font-bold text-[var(--text-primary)]">{stats.hardSolved}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeetCodeStats;
