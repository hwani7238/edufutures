import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const DashboardSidebar: React.FC = () => {
  return (
    <aside className="w-80 bg-white border-r border-[#dbe0e6] flex flex-col fixed h-full overflow-y-auto hidden lg:flex z-40">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-primary/10 p-2 rounded-lg">
            <span className="material-symbols-outlined text-primary text-3xl">school</span>
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight">EduNexus</h2>
            <p className="text-xs text-[#617289]">Academic Portal</p>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 border-2 border-primary/20" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDNQE2qO6xpT7xyp5-iDy1EhkmYCYV0NCSd3EgZhjHWlQLtL1wFifA5ziZipYp3yqaEecuni_Q_sAKdyTyfrPgdzBFFmOTJLv5tNAt3Datam0cbfP_xuWNpWww4DqcjCqz9k9IacXshlEsV9WtzbaqoDgX69WMW38QJR4nUano8R_ALmS7gRFKUXIC-nx1pMyL4k95Kj0KRiAbW9OzfoW4FzEr451aHBzQa2sJB2SJ1OR1PuTL9ZYV4H1WLUm16Xcqr7RdrQJ61L0w")' }}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-[#111418] text-base font-semibold">Modern Philosophy</h1>
              <p className="text-[#617289] text-sm">Dr. Aris Kallisti</p>
            </div>
          </div>
          <div className="space-y-1">
            <SidebarLink icon="info" label="Course Overview" active />
            <SidebarLink icon="account_tree" label="Modules" />
            <SidebarLink icon="assignment" label="Assignments" />
            <SidebarLink icon="grade" label="Grades & Feedback" />
            <SidebarLink icon="library_books" label="Resources" />
          </div>
        </div>

        <div className="bg-[#f0f2f4] rounded-xl p-5 mt-auto">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-bold text-[#111418]">Course Progress</span>
            <span className="text-sm font-bold text-primary">65%</span>
          </div>
          <div className="w-full bg-[#dbe0e6] rounded-full h-2 mb-3">
            <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
          </div>
          <p className="text-xs text-[#617289] leading-relaxed">Next: <span className="font-medium text-[#111418]">Rationalism Quiz (Due Friday)</span></p>
          <button className="w-full mt-4 bg-primary text-white text-sm font-bold py-2 rounded-lg hover:bg-primary/90 transition-colors shadow-sm">
            Continue Learning
          </button>
        </div>
      </div>
    </aside>
  );
};

const SidebarLink: React.FC<{ icon: string; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <a href="#" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${active ? 'bg-primary/10 text-primary font-semibold' : 'text-[#617289] hover:bg-[#f0f2f4]'}`}>
    <span className="material-symbols-outlined">{icon}</span>
    <span className="text-sm">{label}</span>
  </a>
);

export const DashboardHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-8 dark:border-slate-800 dark:bg-background-dark">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
            <span className="material-symbols-outlined text-xl">school</span>
          </div>
          <h2 className="text-lg font-bold tracking-tight">My Classroom</h2>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/dashboard" className="text-sm font-semibold text-primary">Dashboard</Link>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400">Library</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400">Schedule</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-400">Assignments</a>
        </nav>
      </div>
      <div className="flex flex-1 items-center justify-end gap-4">
        <div className="relative hidden max-w-sm flex-1 md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input className="h-10 w-full rounded-lg border-slate-200 bg-slate-100 pl-10 text-sm focus:border-primary focus:ring-primary dark:border-slate-700 dark:bg-slate-800" placeholder="Search courses, tutors..." type="text" />
        </div>
        <button className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>
        <div className="h-10 w-10 rounded-full border-2 border-primary bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAOzUoVJuGDlh443RqecCJ7oTSKEHpFmQwvfFvtS1PzNViXgpOHetKiG-Fgm-Z6OIj5V2jy1-Tkmyd8YlD2mSEgRJAIcx_C4dAh-WTVJWJaFIuKPCbaLoYgife8T6ZvaUK2NT70Y77-KWTckMDVxxars4TJaVDnzYAtei4yCUZXkJ7dImBPnCcnjnYMStkGexRLft4Qt_3OK4D8tRGrFSpQnlnbqu_mu0RPyJrP0b823-fxVog4AkhwsW6EBnUuIIh8IHceCnr7EXk')" }}></div>
      </div>
    </header>
  );
};
