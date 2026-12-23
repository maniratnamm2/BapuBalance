import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const AuthPage: React.FC = () => {
    const { loginWithEmail, signUpWithEmail, error: authError } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState<string | null>(null);
    const displayError = error ?? authError;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            if (isLogin) {
                await loginWithEmail(email, password);
            } else {
                await signUpWithEmail(email, password, name);
            }
        } catch (error: unknown) {
            console.error("Auth error:", error);
            setError(error instanceof Error ? error.message : "An unexpected error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#1a0f2e]">
            {/* Left Side: Interaction */}
            <div className="w-full lg:w-[45%] flex flex-col justify-center p-8 lg:p-20 relative overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-saffron/5 blur-[100px] -z-10" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-peacock/5 blur-[100px] -z-10" />

                <div className="max-w-md w-full mx-auto space-y-10">
                    {/* Brand */}
                    <div className="flex items-center gap-3 animate-fade-in">
                        <div className="h-8 w-8 relative">
                            <div className="absolute inset-0 bg-marigold opacity-20 blur-lg rounded-full animate-pulse" />
                            <img src="/logo.png" alt="Baapu Balance" className="h-8 w-auto relative z-10" />
                        </div>
                        <span className="font-display font-black text-xl text-transparent bg-clip-text bg-gradient-to-r from-marigold via-saffron to-gold tracking-tighter drop-shadow-[0_2px_10px_rgba(255,184,77,0.2)]">
                            Baapu Balance
                        </span>
                    </div>

                    <div className="space-y-3 animate-slide-up">
                        <h1 className="text-3xl lg:text-4xl font-display font-bold text-white tracking-tight">
                            {isLogin ? 'Welcome back, Beta' : 'Create an account'}
                        </h1>
                        <p className="text-slate-400 text-base">
                            {isLogin
                                ? 'Welcome back! Please enter your details.'
                                : 'Join the family and start your journey of wisdom.'}
                        </p>
                    </div>

                    <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        {displayError && (
                            <div className="bg-ruby/10 border border-ruby/30 text-ruby text-sm px-4 py-3 rounded-xl animate-shake">
                                {displayError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {!isLogin && (
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-slate-300 ml-1">Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-marigold/50 focus:ring-4 focus:ring-marigold/5 transition-all"
                                        required={!isLogin}
                                    />
                                </div>
                            )}
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-marigold/50 focus:ring-4 focus:ring-marigold/5 transition-all"
                                    required
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    minLength={10}
                                    maxLength={72}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-marigold/50 focus:ring-4 focus:ring-marigold/5 transition-all"
                                    required
                                />
                            </div>

                            {isLogin && (
                                <div className="flex items-center justify-between px-1">
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="w-4 h-4 rounded border-white/10 bg-white/5 text-marigold focus:ring-marigold/20"
                                        />
                                        <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">Remember for 30 days</span>
                                    </label>
                                    <button type="button" className="text-sm font-semibold text-marigold hover:text-saffron transition-colors">
                                        Forgot password
                                    </button>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-slate-100 hover:bg-white text-slate-900 font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-white/5 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Processing...' : (isLogin ? 'Log in' : 'Create account')}
                            </button>
                        </form>

                        <div className="text-center pt-2">
                            <p className="text-slate-500 text-sm">
                                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                                <button
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="text-marigold font-bold hover:underline underline-offset-4"
                                >
                                    {isLogin ? 'Sign up for free' : 'Log in instead'}
                                </button>
                            </p>
                        </div>
                    </div>

                    {/* Footer / Quote */}
                    <div className="pt-8 border-t border-slate-800/50 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <div className="flex gap-1 mb-2">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <span key={i} className="text-marigold text-xs">★</span>
                            ))}
                        </div>
                        <p className="text-slate-400 italic text-xs leading-relaxed">
                            "Bapu always said, a penny saved is a future earned. Using this app makes him proud"
                            <br />
                            <span className="text-marigold font-medium">-- Mani 🥳</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Image only */}
            <div className="hidden lg:block lg:w-[55%] relative">
                {/* Background Image Container */}
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src="/auth_image.png"
                        alt="Desi Wisdom"
                        className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000 scale-[1.02] hover:scale-100"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f2e] via-[#1a0f2e]/10 to-transparent" />
                    <div className="absolute inset-0 bg-saffron/5 mix-blend-overlay" />
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
