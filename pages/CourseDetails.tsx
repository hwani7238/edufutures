import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardSidebar } from '../components/LayoutComponents';
import { AIChat } from '../components/AIChat';

const CourseDetails: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-[#111418] flex">
      <DashboardSidebar />
      <main className="flex-1 lg:ml-80 p-8">
        <div className="max-w-5xl mx-auto">
          {/* Header / Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-[#617289] mb-4">
            <Link to="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <a className="hover:text-primary transition-colors" href="#">Philosophy Department</a>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-[#111418] font-medium">Modern Philosophy</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-[#111418] mb-2">Modern Philosophy</h1>
              <p className="text-lg text-[#617289] max-w-2xl">Exploring the fundamental shifts in thought from Descartes' meditations to Kant's critiques and the rise of empiricism.</p>
            </div>
            <div className="flex gap-3">
              <button className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-primary/90 transition-all shadow-md">
                <span className="material-symbols-outlined text-lg">download</span>
                Download Workbook
              </button>
              <button className="inline-flex items-center gap-2 bg-white border border-[#dbe0e6] text-[#111418] px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-[#f0f2f4] transition-all">
                <span className="material-symbols-outlined text-lg">local_shipping</span>
                Request Paper Copy
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Overview & Upload */}
            <div className="lg:col-span-2 space-y-8">
              {/* Course Overview */}
              <section className="bg-white rounded-xl p-8 border border-[#dbe0e6] shadow-sm">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">menu_book</span>
                  Course Overview
                </h3>
                <div className="prose prose-slate max-w-none text-[#4a5568] leading-relaxed space-y-4">
                  <p>This course traces the development of Western philosophy from the 17th to the 19th centuries. We focus on the tension between rationalism and empiricism, and how these traditions culminated in the transcendental idealism of Immanuel Kant.</p>
                  <p>Key themes include the nature of the self, the possibility of knowledge, the existence of God, and the relationship between mind and body. Students will engage directly with primary texts to develop critical analytical skills.</p>
                  <ul className="list-disc pl-5 space-y-2 mt-4">
                    <li>Descartes & The Search for Certainty</li>
                    <li>Spinoza and Leibniz: Continental Rationalism</li>
                    <li>Locke, Berkeley, and Hume: British Empiricism</li>
                    <li>Kant’s Copernican Revolution</li>
                  </ul>
                </div>
              </section>

              {/* Assignment Submission */}
              <section className="bg-white rounded-xl p-8 border border-[#dbe0e6] shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">upload_file</span>
                    Submit Assignment
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-700 px-2 py-1 rounded">Due in 3 days</span>
                </div>
                <div className="mb-6">
                  <h4 className="font-bold text-[#111418]">Essay 3: The Problem of Induction</h4>
                  <p className="text-sm text-[#617289]">Analyze David Hume's critique of causal reasoning. Maximum 2,500 words.</p>
                </div>
                <div className="border-2 border-dashed border-[#dbe0e6] rounded-xl p-10 flex flex-col items-center justify-center bg-[#fcfdfe] hover:border-primary transition-colors cursor-pointer group">
                  <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: '40px' }}>cloud_upload</span>
                  </div>
                  <p className="text-[#111418] font-semibold mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-[#617289]">PDF, DOCX up to 10MB</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-all shadow-md disabled:opacity-50">
                    Submit Final Version
                  </button>
                </div>
              </section>
            </div>

            {/* Right Column: Feedback & Progress */}
            <div className="space-y-8">
              {/* Instructor Feedback */}
              <section className="bg-white rounded-xl p-6 border border-[#dbe0e6] shadow-sm h-fit">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">reviews</span>
                  Instructor Feedback
                </h3>
                <div className="space-y-6">
                  <div className="border-b border-[#f0f2f4] pb-6 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-sm text-[#111418]">Assignment 2: Rationalism</h4>
                        <p className="text-xs text-[#617289]">Feb 12, 2024</p>
                      </div>
                      <div className="bg-green-100 text-green-700 font-bold text-sm px-2 py-1 rounded">A-</div>
                    </div>
                    <p className="text-sm text-[#4a5568] italic leading-relaxed">
                      "Excellent analysis of Spinoza's ethics. You handled the geometric method with great precision. Watch your citations in the second half."
                    </p>
                  </div>
                  <div className="border-b border-[#f0f2f4] pb-6 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-sm text-[#111418]">Assignment 1: Descartes</h4>
                        <p className="text-xs text-[#617289]">Jan 28, 2024</p>
                      </div>
                      <div className="bg-primary/10 text-primary font-bold text-sm px-2 py-1 rounded">B+</div>
                    </div>
                    <p className="text-sm text-[#4a5568] italic leading-relaxed">
                      "Good grasp of the Meditations. I'd like to see more depth on the wax argument in your future work."
                    </p>
                  </div>
                </div>
                <button className="w-full mt-6 text-primary text-sm font-bold flex items-center justify-center gap-1 hover:underline">
                  View Full Gradebook
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </button>
              </section>

              {/* Quick Resources */}
              <section className="bg-[#111418] text-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-bold mb-4">Reading List</h3>
                <ul className="space-y-4">
                  <ReadingItem title="Meditation on First Philosophy" author="René Descartes" />
                  <ReadingItem title="An Enquiry Concerning Human Understanding" author="David Hume" />
                  <ReadingItem title="Critique of Pure Reason" author="Immanuel Kant" />
                </ul>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="bg-primary/20 p-4 rounded-lg">
                    <p className="text-xs font-bold text-primary mb-1 uppercase tracking-tighter">Office Hours</p>
                    <p className="text-sm">Tuesdays: 2:00 PM - 4:00 PM</p>
                    <p className="text-xs text-gray-400 mt-1">Building B, Room 402</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      {/* Floating AI Tutor */}
      <AIChat topic="Modern Philosophy (Descartes to Kant)" />
    </div>
  );
};

const ReadingItem: React.FC<{ title: string; author: string }> = ({ title, author }) => (
  <li className="flex items-start gap-3">
    <span className="material-symbols-outlined text-primary/80">article</span>
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-gray-400">{author}</p>
    </div>
  </li>
);

export default CourseDetails;
