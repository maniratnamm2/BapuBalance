import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { LogOut, Settings } from 'lucide-react';

const Header: React.FC = () => {
    const { currentUser, logout } = useAuth();
    const [showDropdown, setShowDropdown] = useState(false);
    const [logoutError, setLogoutError] = useState<string | null>(null);

    const handleLogout = async () => {
        setLogoutError(null);
        try {
            await logout();
        } catch (error) {
            setLogoutError(error instanceof Error ? error.message : 'Sign out failed');
        }
    };

    const getInitials = (name: string | null) => {
        if (!name) return '??';
        return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    };

    return (
        <header className="glass-header fixed top-0 w-full z-50 transition-all duration-300">
            {/* Decorative top border */}
            <div className="h-1 bg-gradient-to-r from-saffron via-marigold to-peacock"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Branding */}
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-saffron to-marigold opacity-20 blur-lg rounded-full"></div>
                            <img
                                className="h-10 w-auto animate-fade-in relative z-10"
                                src="/logo.png"
                                alt="Baapu Balance Logo"
                            />
                        </div>
                        <span
                            className="font-display font-black text-2xl tracking-tighter bg-gradient-to-r from-marigold via-saffron to-gold bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,184,77,0.3)] hover:drop-shadow-[0_2px_15px_rgba(255,184,77,0.5)] transition-all duration-500 cursor-default select-none"
                            style={{ animationDelay: '0.1s' }}
                        >
                            Baapu Balance
                        </span>
                    </div>

                    {/* User Profile / Actions */}
                    <div className="flex items-center gap-4 animate-fade-in relative" style={{ animationDelay: '0.2s' }}>
                        <div
                            className="h-10 w-10 rounded-full bg-gradient-to-tr from-saffron via-marigold to-peacock p-[2px] cursor-pointer hover:scale-105 transition-transform shadow-lg shadow-saffron/20 group"
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            <div className="h-full w-full rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-xs font-bold text-marigold">
                                {getInitials(currentUser?.name || null)}
                            </div>
                        </div>

                        {/* Dropdown Menu */}
                        {showDropdown && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setShowDropdown(false)}></div>
                                <div className="absolute right-0 top-14 w-64 glass-card rounded-2xl border-white/10 p-2 z-20 animate-slide-up">
                                    <div className="p-3 border-b border-white/5 mb-2">
                                        <p className="text-sm font-bold text-white truncate">{currentUser?.name}</p>
                                        <p className="text-xs text-slate-400 truncate">{currentUser?.email}</p>
                                    </div>
                                    <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:bg-white/5 rounded-xl transition-colors">
                                        <Settings className="w-4 h-4 text-marigold" />
                                        Settings
                                    </button>
                                    <button
                                        onClick={() => void handleLogout()}
                                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-ruby hover:bg-ruby/5 rounded-xl transition-colors mt-1"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Sign out
                                    </button>
                                    {logoutError && <p role="alert" className="px-3 py-2 text-xs text-ruby">{logoutError}</p>}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
