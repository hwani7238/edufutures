import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// LOGIN PAGE
export const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-[#111418]">
      {/* Left Side: Illustration Panel (Visible on md and up) */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-10 left-10 flex items-center gap-2">
          <div className="size-8 text-primary">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z"></path>
            </svg>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#111418] dark:text-white">EduPlatform</h1>
        </div>
        <div className="max-w-xl text-center z-10">
          <div className="mb-8 relative">
            <div className="w-full aspect-square rounded-xl bg-white/40 backdrop-blur-sm border border-primary/10 shadow-xl flex items-center justify-center overflow-hidden">
              <img alt="Library" className="w-full h-full object-cover mix-blend-multiply opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRM4ulWrcpkYGIajLBBjg8ujvldiAvyS5Uk1edKhXlAh3FC9GNWvvVlJK8VYjUC-jkiJed9OVbUUNAeuQNdZJBfQrvXY_iYw8-GGfwOXKAL6VxX7NhLyswH2eXyhjm_k1PFy4Ww4wnJyXSXIyxQW_RYBLZiVsKPP3F8qimQEq3FzhUPKHnwMjTTqVmYnzCXemLcIN9tcOp-S2TSRtp7t000avZvbGHQpnt7X4YA9dHDtyJ9ol_7xhAnMzhibHefP3WHYUn8SlL2JI" />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
          </div>
          <h2 className="text-3xl font-bold text-[#111418] dark:text-white mb-4">Master Philosophy, Arts, and Science</h2>
          <p className="text-lg text-[#617289] dark:text-slate-300 leading-relaxed">
            Join over 2 million learners worldwide and start your journey towards academic excellence today.
          </p>
        </div>
        <div className="absolute bottom-10 left-10 flex gap-6 text-sm text-[#617289] font-medium">
          <a className="hover:text-primary transition-colors" href="#">About Us</a>
          <a className="hover:text-primary transition-colors" href="#">Curriculum</a>
          <a className="hover:text-primary transition-colors" href="#">Partners</a>
        </div>
      </div>
      
      {/* Right Side: Login Form */}
      <div className="w-full md:w-1/2 lg:w-2/5 bg-white dark:bg-slate-950 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-20 relative">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-[#111418] dark:text-white mb-2">Welcome back</h2>
            <p className="text-[#617289] dark:text-slate-400">Please enter your details to sign in to your account.</p>
          </div>
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#111418] dark:text-white">Email Address</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#617289] group-focus-within:text-primary transition-colors">mail</span>
                <input className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-[#dbe0e6] dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-[#617289]/60" placeholder="e.g., alex@university.com" type="email" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#111418] dark:text-white">Password</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#617289] group-focus-within:text-primary transition-colors">lock</span>
                <input className="w-full pl-12 pr-12 py-3.5 rounded-lg border border-[#dbe0e6] dark:border-slate-700 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-[#617289]/60" placeholder="Enter your password" type="password" />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#617289] hover:text-[#111418]" type="button">
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input className="size-4 rounded border-[#dbe0e6] text-primary focus:ring-primary/30" type="checkbox" />
                <span className="text-sm font-medium text-[#617289] dark:text-slate-400">Remember me</span>
              </label>
              <Link to="/reset-password" className="text-sm font-bold text-primary hover:underline underline-offset-4">Forgot password?</Link>
            </div>
            <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2" type="submit">
              Sign In <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </button>
          </form>
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#f0f2f4] dark:border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-slate-950 px-4 text-[#617289] font-medium tracking-wider">Or continue with</span>
            </div>
          </div>
          <SocialButtons />
          <p className="mt-10 text-center text-sm text-[#617289] font-medium">
            Don't have an account? <Link to="/signup" className="text-primary font-bold hover:underline underline-offset-4">Sign up for free</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

// SIGN UP PAGE
export const Signup: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 bg-white dark:bg-background-dark px-6 md:px-20 py-3">
                <div className="flex items-center gap-4 text-primary">
                    <div className="size-8 flex items-center justify-center">
                        <span className="material-symbols-outlined text-3xl">school</span>
                    </div>
                    <h2 className="text-[#111418] dark:text-white text-xl font-bold leading-tight">EduPlatform</h2>
                </div>
                <div className="flex items-center gap-4">
                    <span className="hidden md:block text-sm text-[#617289] dark:text-gray-400">Already have an account?</span>
                    <Link to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20 transition-colors">Sign In</Link>
                </div>
            </header>
            <main className="flex-1 flex items-center justify-center py-12 px-4">
                <div className="max-w-[1000px] w-full grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-background-dark rounded-xl shadow-xl overflow-hidden border border-primary/5">
                    {/* Left Panel */}
                    <div className="hidden lg:flex flex-col justify-between p-12 bg-primary text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-8">
                                <span className="material-symbols-outlined text-4xl">rocket_launch</span>
                                <span className="text-2xl font-black uppercase tracking-wider">EduPlatform</span>
                            </div>
                            <h1 className="text-4xl font-extrabold leading-tight mb-6">Start your learning journey today.</h1>
                            <p className="text-primary-100 text-lg opacity-90 leading-relaxed">Join over 500,000+ students worldwide and get access to premium courses, expert instructors, and a supportive community.</p>
                        </div>
                        <div className="relative z-10 mt-12">
                            <div className="flex -space-x-3 mb-4">
                                <img alt="User 1" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKCS5mWzoUNHxU437rUwlTWgIwPzi6PSZuf0pvV6VFMhcsKKAtz1Qe6rIl1Cq4EaFNLxKK8nDCS3vB1gF-Hs1_YmoRJ-mWc8Ld--1sv5qpiBpMwl65gfjdFKqP9_ODe8donhLTQX1SGfsMSRRcjwgi3QOk1GM48cFCyTmQD58OSbDJ-U_k_GKqzOVS7Ms5l-WeiOCkmf6WZka-dhM6V3_YH5siRDbMuTZ5tyFOOdjRmsNw4Wx6BHnXI_oTtwCrjJImBnM1JZbqKsA" />
                                <img alt="User 2" className="w-10 h-10 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwKSBY6vxPtcAQC-kyVqSoZbzToUpyNCh_O05A5Py-0vSCIHUCySF3lm9QD7Tbtt5Mi6EsVEPgtNAKa3fECp5etdNy1odCa3LRBN6M5AKvYVye7Sn_foWx2LN02J_RZLqE2U9zN62UdR_cvXNFOLbdiYkMDBGuLaAbqHFbqdOodlWPVL2UeH8Bk1SCcIErfR7Yw-Eu7iBbRje2HS-xccfuXmYZc7WuSLa1ApEB09j728iq0T9hgE7iyQ4ytlWFYPH694LSP1elVLs" />
                                <div className="w-10 h-10 rounded-full border-2 border-primary bg-primary/80 flex items-center justify-center text-xs font-bold">+2k</div>
                            </div>
                            <p className="text-sm font-medium">New students joined in the last 24 hours</p>
                        </div>
                         {/* Abstract Bubbles */}
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mb-20"></div>
                        <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-10 -mt-10"></div>
                    </div>
                    {/* Form */}
                    <div className="p-8 md:p-12">
                        <div className="mb-8">
                            <h2 className="text-[#111418] dark:text-white text-3xl font-black mb-2">Create Account</h2>
                            <p className="text-[#617289] dark:text-gray-400">Join our community of lifelong learners.</p>
                        </div>
                        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
                            <div className="flex flex-col gap-2">
                                <label className="text-[#111418] dark:text-white text-sm font-semibold">Full Name</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">person</span>
                                    <input className="flex w-full rounded-lg bg-white dark:bg-slate-800 border border-[#dbe0e6] dark:border-gray-700 h-12 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-[#617289]" placeholder="John Doe" type="text" />
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[#111418] dark:text-white text-sm font-semibold">Email Address</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">mail</span>
                                    <input className="flex w-full rounded-lg bg-white dark:bg-slate-800 border border-[#dbe0e6] dark:border-gray-700 h-12 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-[#617289]" placeholder="email@example.com" type="email" />
                                </div>
                            </div>
                             <div className="flex flex-col gap-2">
                                <label className="text-[#111418] dark:text-white text-sm font-semibold">Password</label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">lock</span>
                                    <input className="flex w-full rounded-lg bg-white dark:bg-slate-800 border border-[#dbe0e6] dark:border-gray-700 h-12 pl-12 pr-12 focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-[#617289]" placeholder="••••••••" type="password" />
                                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl cursor-pointer">visibility</span>
                                </div>
                            </div>
                            <button className="w-full flex items-center justify-center rounded-lg h-14 bg-primary text-white text-base font-bold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95" type="submit">Create Account</button>
                        </form>
                         <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#dbe0e6] dark:border-gray-700"></div></div>
                            <div className="relative flex justify-center text-sm"><span className="bg-white dark:bg-background-dark px-2 text-[#617289]">Or sign up with</span></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center gap-2 rounded-lg border border-[#dbe0e6] dark:border-gray-700 h-12 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAH93eOMnKrd-9jQElHOdN3KvXFbNIsO7yd9jF03reEPO6I7drePyVrpmlyeRxP5B2koVSFBG7mMDIgsZXZom9eAEeR_XHYfIg2R5yYzudMtYbYismzmF2WEfbSJoPuwMbsYbEignknvP1aA6Od5Rstlvhigm14hPbK0-eebo0KDMC-B1mRxE9lCY1x4Wbr2h1bGMBTl7E4qOjDKcSmXYNy4SM8K9kwKObcswlB4LdpEnjL9ZHITiT387bJKhJejDjVFC5gln4SyO4"/>
                                <span className="text-sm font-semibold">Google</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 rounded-lg border border-[#dbe0e6] dark:border-gray-700 h-12 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                <img alt="Apple" className="w-5 h-5 dark:invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWjoaI5nXYE19BUp---O29lPfU-9Ykx36lOvtMxU9sksCDyIIyq4C9IdG9y1LbD2WAYHINbR4Wkb4FfUxlmC73QD1drkwYbyczNGikW06Uj4u3AreLNykk-YzuFQniF7PhaVV0GqfdrAAyMsWjyDf0vNij-dZekY-ifx4E_BHTDmf_w0rbVkbDSAaHbAQ1rv1NfkPtDAXY72qwarwxXSGdhuTYH0pt1m3usnYgmoOmagUqP0FNObh-ZSTFTyOEbecXo3LqtxKvJac"/>
                                <span className="text-sm font-semibold">Apple</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// RESET PASSWORD
export const ResetPassword: React.FC = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/10 bg-white dark:bg-background-dark px-6 md:px-10 py-3">
                <div className="flex items-center gap-3 text-primary">
                     <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white"><span className="material-symbols-outlined">school</span></div>
                     <h2 className="text-[#111418] dark:text-white text-xl font-extrabold leading-tight">EduPlatform</h2>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/" className="hidden md:block text-[#111418] dark:text-gray-300 text-sm font-semibold hover:text-primary transition-colors">Courses</Link>
                    <Link to="/signup" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-all shadow-sm">Sign Up</Link>
                </div>
            </header>
            <main className="flex-1 flex items-center justify-center p-6 bg-gradient-to-b from-primary/5 to-transparent">
                <div className="w-full max-w-[480px] bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-primary/5 p-8 md:p-10">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                            <span className="material-symbols-outlined !text-4xl">lock_reset</span>
                        </div>
                        <h1 className="text-[#111418] dark:text-white text-2xl md:text-3xl font-bold tracking-tight text-center">Reset Password</h1>
                        <p className="mt-3 text-gray-500 dark:text-gray-400 text-center text-base leading-relaxed">Enter your email address and we'll send you instructions to reset your password.</p>
                    </div>
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-[#111418] dark:text-gray-200">Email Address</label>
                             <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">mail</span>
                                </div>
                                <input className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-[#111418] dark:text-white placeholder:text-gray-400 text-base" placeholder="e.g., alex@example.com" required type="email"/>
                            </div>
                        </div>
                        <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary py-4 px-6 text-white text-base font-bold hover:bg-primary/90 transition-all shadow-md active:scale-[0.98]" type="submit">
                            <span>Send Reset Link</span>
                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                        </button>
                    </form>
                    <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-800 text-center">
                        <Link to="/login" className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:underline decoration-2 underline-offset-4">
                            <span className="material-symbols-outlined text-[18px]">arrow_back</span> Back to Login
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
};

const SocialButtons = () => (
    <div className="grid grid-cols-2 gap-4">
        <button className="flex items-center justify-center gap-3 py-3 px-4 border border-[#dbe0e6] dark:border-slate-700 rounded-lg hover:bg-background-light dark:hover:bg-slate-800 transition-colors font-semibold text-sm text-[#111418] dark:text-white">
            <svg className="size-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"></path>
            </svg>
            Google
        </button>
        <button className="flex items-center justify-center gap-3 py-3 px-4 border border-[#dbe0e6] dark:border-slate-700 rounded-lg hover:bg-background-light dark:hover:bg-slate-800 transition-colors font-semibold text-sm text-[#111418] dark:text-white">
            <svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.96.95-2.06 1.92-3.37 1.92-1.27 0-1.7-.78-3.15-.78-1.47 0-1.95.76-3.15.78-1.28.02-2.52-1.11-3.48-2.06-1.93-1.92-3.41-5.43-3.41-8.73 0-5.22 3.38-7.98 6.57-7.98 1.68 0 2.97.63 3.9 1.15.93.53 2.06 1.15 3.52 1.15 1.3 0 2.37-.53 3.31-1.07.95-.55 2.12-1.23 3.8-1.23 4.1 0 6.1 4.3 6.1 4.3s-3.32 1.6-3.32 5.4c0 3.75 3.2 5.12 3.2 5.12s-1.03 3.22-3.47 4.07zM15.48 4.2c-.88 1.05-2.12 1.76-3.35 1.76-1.22 0-2.31-.75-3.08-1.72C8.2 3.17 8.92 1.93 10.16 1c1.24-.93 2.5-.18 3.27.78.77.96 1.05 2.42.05 3.42z"></path>
            </svg>
            Apple
        </button>
    </div>
);
