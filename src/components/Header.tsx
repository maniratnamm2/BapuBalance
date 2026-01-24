import React from 'react';

const Header: React.FC = () => {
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
                                alt="BapuBalance Logo"
                            />
                        </div>
                        <span
                            className="font-display font-bold text-2xl tracking-tight bg-gradient-to-r from-marigold via-saffron to-gold bg-clip-text text-transparent animate-fade-in"
                            style={{ animationDelay: '0.1s' }}
                        >
                            BapuBalance
                        </span>
                    </div>

                    {/* User Profile / Actions */}
                    <div className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-saffron via-marigold to-peacock p-[2px] cursor-pointer hover:scale-105 transition-transform shadow-lg shadow-saffron/20">
                            <div className="h-full w-full rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-xs font-bold text-marigold">
                                MM
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
