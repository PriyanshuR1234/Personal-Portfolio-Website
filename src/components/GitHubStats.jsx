import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GitHubStats = () => {
    const [profile, setProfile] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [profileRes, reposRes] = await Promise.all([
                    axios.get('https://api.github.com/users/PriyanshuR1234'),
                    axios.get('https://api.github.com/users/PriyanshuR1234/repos?sort=updated&per_page=4')
                ]);
                setProfile(profileRes.data);
                setRepos(reposRes.data);
            } catch (err) {
                console.error("GitHub API Error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div className="animate-pulse h-48 bg-[var(--card-bg)] rounded-xl"></div>;
    if (!profile) return null;

    return (
        <div className="space-y-6">
            <div className="p-6 rounded-xl bg-[var(--card-bg)] border border-white/5 hover:border-[var(--accent-color)] transition-all">
                <div className="flex items-center gap-4 mb-6">
                    <img src={profile.avatar_url} alt="Profile" className="w-16 h-16 rounded-full border-2 border-[var(--accent-color)]" />
                    <div>
                        <h3 className="text-xl font-bold text-[var(--text-primary)]">{profile.name || profile.login}</h3>
                        <p className="text-[var(--text-secondary)]">{profile.bio}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 rounded-lg bg-white/5">
                        <div className="text-xl font-bold text-[var(--text-primary)]">{profile.public_repos}</div>
                        <div className="text-xs text-[var(--text-secondary)]">Repos</div>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                        <div className="text-xl font-bold text-[var(--text-primary)]">{profile.followers}</div>
                        <div className="text-xs text-[var(--text-secondary)]">Followers</div>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5">
                        <div className="text-xl font-bold text-[var(--text-primary)]">{profile.following}</div>
                        <div className="text-xs text-[var(--text-secondary)]">Following</div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {repos.map(repo => (
                    <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-xl bg-[var(--card-bg)] border border-white/5 hover:border-[var(--accent-color)] transition-all group"
                    >
                        <h4 className="font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-color)] truncate">
                            {repo.name}
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mt-2 h-10">
                            {repo.description || "No description available"}
                        </p>
                        <div className="flex items-center gap-4 mt-4 text-xs text-[var(--text-secondary)]">
                            <span className="flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-[var(--accent-color)]"></span>
                                {repo.language || "Code"}
                            </span>
                            <span>⭐ {repo.stargazers_count}</span>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default GitHubStats;
