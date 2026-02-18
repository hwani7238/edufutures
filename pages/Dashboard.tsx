import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardHeader } from '../components/LayoutComponents';

const Dashboard: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-slate-900 dark:text-slate-100 font-display">
      <DashboardHeader />
      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-8">
        
        {/* User Profile Header */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div 
              className="h-16 w-16 rounded-full bg-slate-200 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuARSQavEIi8N_yiH2kJUpJBK2KyHAhrxwtetxRNH4ergJazT6PJzjRP1RsyiQU9Efwwbpern4Xn8MOrd_mCUQETY5vPBg4hmbns-T6qCV2LwLRdlEWP7qMy8cHe-jJ2laBpPeiDk_UwHIRPLFwhJr4uU5mGD_zyzHwSCgdaTl515xzSSirBw0GxGNW0MRz9FVQtkGOAlp1ve472Qecuj4uqZf2eO5AQrI2epirarjN8mBHEP-um2wJQ6jYrBwPayHs2m1vc1hx0w7c')" }}
            ></div>
            <div>
              <h1 className="text-2xl font-bold">Welcome back, Alex Johnson!</h1>
              <p className="text-slate-500 dark:text-slate-400">Grade 11 • Advanced Sciences • Student ID: #882910</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-end rounded-lg bg-primary/10 px-4 py-2 text-primary">
              <span className="text-xs font-bold uppercase">Attendance</span>
              <span className="text-xl font-bold">98.4%</span>
            </div>
            <div className="flex flex-col items-end rounded-lg bg-green-100 px-4 py-2 text-green-700">
              <span className="text-xs font-bold uppercase">GPA</span>
              <span className="text-xl font-bold">3.92</span>
            </div>
          </div>
        </section>

        {/* Stats and Tracking Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Stats Cards */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <span className="material-symbols-outlined mb-2 text-primary">menu_book</span>
                <p className="text-sm font-medium text-slate-500">Active Workbooks</p>
                <h3 className="mt-1 text-3xl font-bold">12</h3>
                <p className="mt-2 text-xs font-medium text-green-600">+2 this week</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <span className="material-symbols-outlined mb-2 text-primary">chat_bubble</span>
                <p className="text-sm font-medium text-slate-500">New Feedbacks</p>
                <h3 className="mt-1 text-3xl font-bold">4</h3>
                <p className="mt-2 text-xs font-medium text-primary">1 new message</p>
              </div>
            </div>
            {/* Promo Card */}
            <div className="rounded-xl bg-primary p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <h4 className="font-bold">Upgrade to Premium</h4>
                <span className="material-symbols-outlined">star</span>
              </div>
              <p className="mt-2 text-sm opacity-90">Get unlimited access to all advanced laboratory simulations.</p>
              <button className="mt-4 w-full rounded-lg bg-white py-2 text-sm font-bold text-primary">Learn More</button>
            </div>
          </div>

          {/* Tracking Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Paper Workbook Delivery</h3>
                <p className="text-sm text-slate-500">Order #WB-77291-AZ</p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">In Transit</span>
            </div>
            
            <div className="relative mb-8 mt-10 flex w-full items-center justify-between">
              <div className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 bg-slate-100 dark:bg-slate-800"></div>
              <div className="absolute left-0 top-1/2 h-1 w-2/3 -translate-y-1/2 bg-primary"></div>
              
              <Step status="completed" label="Ordered" icon="check" />
              <Step status="completed" label="Shipped" icon="check" />
              <Step status="active" label="In Transit" icon="local_shipping" />
              <Step status="pending" label="Delivered" icon="inventory_2" />
            </div>

            <div className="mt-16 flex flex-col gap-4 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/50 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400 tracking-wide">Last Location</p>
                  <p className="text-sm font-semibold">Central Logistics Hub, Seattle, WA</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">calendar_today</span>
                <div>
                  <p className="text-xs font-bold uppercase text-slate-400 tracking-wide">Est. Delivery</p>
                  <p className="text-sm font-semibold">Friday, Oct 27</p>
                </div>
              </div>
              <button className="rounded-lg bg-primary px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90">Track Live</button>
            </div>
          </div>
        </div>

        {/* Library and Feedback Grid */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Digital Library */}
          <section className="xl:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">Digital Library</h3>
              <a className="text-sm font-semibold text-primary hover:underline" href="#">View All Courses</a>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <CourseCard 
                title="Advanced Quantum Physics" 
                module="Module 4: Theoretical Mechanics" 
                progress={75} 
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuBZm8Y8y99ZokvhdgRLaWrZamI0BbHc7jBavZadWTAau5iib6TxQYTey_D54ser3ssPBiw8_D4NOga4GA4Oro5AVE3_JIuN03TZFw0iqd3spNoljYLNXuuSrqIhn_MQGvBwX0NqvExt6sz7zGJ2xI5y8DiIzvm3NFw7n-iZ3gwSDLn8WVJpM2N2p8R4TIn08Vo5BZOqbFL6yBC_VShnHiRVW4PcHDwKOxAP2eM7Pd4yXX2kcyfIouByei2GBG9MxE4L9FuQC3A2awc"
              />
              <CourseCard 
                title="Molecular Biology" 
                module="Module 2: DNA Replication" 
                progress={32} 
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuCcE6jmdh5tV64p6Y4AR6azDunwEVbHo4cTNADUrubuvlaBJ9bbjUeYjysSX9h1d1FMQiTyaNCVi6LaY8TLX8kcM6-zVuRqrJNULMjb4pu0OTqynaSJFl25Kj4nOXqYUIdvMRHwrMxN4IuAdqTSsyD6qecBTYMQfi2MZ77xAyJjeUQnqsupd_f86krFqjACJ8R6QVli9-vklC-eEeXHHxgNGiEHIJA6P_QyicmhIoKm01Q7-qUjyL7KN5X2wzN6VMgqTp_QI_7BzL0"
              />
              <CourseCard 
                title="Multivariable Calculus" 
                module="Module 6: Surface Integrals" 
                progress={92} 
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuCY6PUTsqgbcftowkeqanp0jp45ELj1DSZn1HswxxGjhDgszW8vcEsFUEOwsvUJTDmOuMr4OSDsUT6WcRLVEp3FfSWZdsCH6nhaHSHO7zw8IjWnwZwVFa0rJxgMZ52UAhdHnx9Ezz6L2lMww1k-TEbzjRFg9ba-Q1XgvNmFKCAPejotxT6uAQYHlCnGT3ja6AYD31Kopa2vaSSMH4Ht9Fms74RyNHqr8WYAFcSlPwBjXeAHLEy1zUvJ0pWgHXZggcnVLzSPXXpmpcU"
              />
              <CourseCard 
                title="Algorithmic Logic" 
                module="Module 1: Big O Notation" 
                progress={15} 
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuDODFsnKNmD6NMXh0OtoHzv-qNfhR_sK16f7xWqahxNWrKzdoYXM-xkQlpK4Wcchremo6hrs_-shabamQ98XzwP3e4IufQRzruAj8qpV84jPqSvkUUh2KLqqLRlhKoqndstRAhU3V0exATgdLj8ztgK4WwtsHLunaN4cX1-8mSxU50ptDIoS8VqZFxGDCaMXY_-P4nTacvRrUi26QFWDXgzls8GsEerY5zXu4JyPClfOtT252rNGolbCsPaRBjOIen0sGmji8gJEl8"
              />
            </div>
          </section>

          {/* Recent Feedback */}
          <section className="xl:col-span-1">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">Recent Feedback</h3>
              <span className="material-symbols-outlined text-slate-400 cursor-pointer">more_horiz</span>
            </div>
            <div className="flex flex-col gap-4">
              <FeedbackItem 
                name="Dr. Sarah Miller" 
                avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDd_IoIz79tn7pwksIOmoTjv5hDeOjeIy7vRnbTSSLCOqHNYjCco-oNjDj93V737um1S9pfs6_C0yldUlsycB4HcX3y5AiuQcr95YCzsn-QmmP82BB5ImDl-qnB8H6JxEcdbx_ujVO__UVQ0LElMJNhFa0TC_yhuEEFNdqTwJNGqGKaZBgsEVavS9GmTawIZ2BQJUk-qANV0CND8Dt3PIPtykL80pjXVoxNDVMW15f0WKihcJbkl1Mxt6hZNPhPY2tPrO0y-qID9BI" 
                time="2h ago" 
                content="Great work on the last lab report, Alex. Your analysis of thermodynamic variables was spot on. I've left some specific notes on..."
                highlight
              />
              <FeedbackItem 
                name="Tutor Robert Chen" 
                avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ17HhgJ1EBeYFvEGfswuRmX9ouHeJTx2BPulkZWwbC3zihh_XxDSbLPCTs3TPZDrjfRt4q66SGBk9ExXvFtD2uWP9WThfGEVG4m2KDlbwN4a1wPEjrGmQIOVPl0fU8A2wu_C-QVPM1cpuB6euUdVEnGc4WYs0-rqVLBwS6vLNUPm9OMnVBn6kepEmJUgYChuVf-wuQvTOVfNQv6NDiKoLtb0j7xTk7aebf28_nWiwTZ1KBPazo1SVWhcC2flIirCNA1h3lINc5UM" 
                time="Yesterday" 
                content="The calculus proof for the Stokes theorem was slightly incomplete. Please review the surface integral step again. Happy to hop on a call..."
              />
              <FeedbackItem 
                name="Admin Maria Lopez" 
                avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuBQs9tVL0bdmOldpm29-Li2n2iXkVX-WSWsCRIM2iHHIThO-aWK9qq4G9F2xjwv71rLPxhLpSOPlMDqgFgaL7tBVBgbpAv5xitEWZtMxMLj8GIGI6H5a920V-INejDx9GS7Wnb2SoTroSwmpfLkahLtGZ2x-rSvGBKuqXFLoFoqf-DtVSeyMs1g3ajPIbuGpgQPm7tKZAlZRBpSvcRDiQ3BdI0hm7QZmmpmC2n_6DfVnmvHH6VgtjLeK5rvvw9k7UeAg81u7cHgc0k" 
                time="Oct 20" 
                content="Your scholarship application for next semester has been received. We will update you on the decision by the end of this month."
                faded
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

const Step: React.FC<{ status: 'completed' | 'active' | 'pending'; label: string; icon: string }> = ({ status, label, icon }) => {
  const getStyles = () => {
    switch (status) {
      case 'completed': return { bg: 'bg-primary', text: 'text-white', labelColor: 'text-primary' };
      case 'active': return { bg: 'bg-primary', text: 'text-white', labelColor: 'text-primary', pulse: true };
      default: return { bg: 'bg-slate-200 dark:bg-slate-800', text: 'text-slate-400', labelColor: 'text-slate-400' };
    }
  };
  const style = getStyles();

  return (
    <div className="relative flex flex-col items-center">
      <div className={`flex h-8 w-8 items-center justify-center rounded-full ${style.bg} ${style.text} ring-4 ring-white dark:ring-slate-900`}>
        <span className={`material-symbols-outlined text-sm ${style.pulse ? 'animate-pulse' : ''}`}>{icon}</span>
      </div>
      <span className={`absolute top-10 text-xs font-bold ${status === 'completed' ? 'text-black dark:text-white' : style.labelColor}`}>{label}</span>
    </div>
  );
};

const CourseCard: React.FC<{ title: string; module: string; progress: number; image: string }> = ({ title, module, progress, image }) => (
  <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
    <div className="h-32 w-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: `url('${image}')` }}></div>
    <div className="p-4">
      <Link to="/course" className="font-bold hover:text-primary transition-colors">{title}</Link>
      <p className="text-xs text-slate-500">{module}</p>
      <div className="mt-4 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>Course Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
          <div className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
      <div className="mt-6 flex gap-2">
        <Link to="/course" className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-2 text-xs font-bold text-white hover:bg-primary/90 transition-colors">
          <span className="material-symbols-outlined text-sm">play_circle</span> Continue
        </Link>
        <button className="flex items-center justify-center rounded-lg bg-slate-100 px-3 py-2 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 transition-colors">
          <span className="material-symbols-outlined text-sm">download</span>
        </button>
      </div>
    </div>
  </div>
);

const FeedbackItem: React.FC<{ name: string; avatar: string; time: string; content: string; highlight?: boolean; faded?: boolean }> = ({ name, avatar, time, content, highlight, faded }) => (
  <div className={`rounded-xl p-4 shadow-sm ${highlight ? 'border-l-4 border-primary bg-white dark:bg-slate-900' : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'} ${faded ? 'opacity-80' : ''}`}>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: `url('${avatar}')` }}></div>
        <p className="text-sm font-bold">{name}</p>
      </div>
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{time}</span>
    </div>
    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">"{content}"</p>
    <div className="mt-4 flex justify-end">
      <button className={`flex items-center gap-1 rounded-lg px-4 py-1.5 text-xs font-bold transition-colors ${highlight ? 'bg-primary/10 text-primary hover:bg-primary/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400'}`}>
        <span className="material-symbols-outlined text-sm">{faded ? 'visibility' : 'reply'}</span> {faded ? 'View' : 'Reply'}
      </button>
    </div>
  </div>
);

export default Dashboard;
