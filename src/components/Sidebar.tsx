import React from "react";
import { Category } from "../types";
import { MOCK_ARTICLES, CATEGORY_COLORS } from "../data/mockData";

interface SidebarProps {
  activeCategory: Category | "All";
  onCategoryChange: (c: Category | "All") => void;
}

const NAV_ITEMS = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3
             m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: "articles",
    label: "All Articles",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293
             l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: "pinned",
    label: "Pinned",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    ),
  },
  {
    id: "recent",
    label: "Recently Viewed",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const FOOTER_ITEMS = [
  {
    id: "settings",
    label: "Settings",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066
             c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924
             0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724
             0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066
             c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756
             -2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37
             .996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: "help",
    label: "Help & Support",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006
             2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onCategoryChange }) => {
  const categoryCounts = MOCK_ARTICLES.reduce<Record<string, number>>((acc, a) => {
    acc[a.category] = (acc[a.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <aside className="w-60 flex-shrink-0 bg-[#1E1B4B] text-white flex flex-col h-full">
      {/* Logo / Brand */}
      <div className="h-16 flex items-center px-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969
                       7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14
                       c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29
                       -3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
          </div>
          <span className="font-semibold text-sm tracking-wide">Knowledge Base</span>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                       text-white/70 hover:text-white hover:bg-white/10 transition text-left"
          >
            {item.icon}
            {item.label}
          </button>
        ))}

        {/* Categories section */}
        <div className="pt-5 pb-1">
          <p className="px-3 text-xs font-semibold text-white/40 uppercase tracking-widest mb-2">
            Categories
          </p>

          <button
            onClick={() => onCategoryChange("All")}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm
                        transition ${
                          activeCategory === "All"
                            ? "bg-indigo-600 text-white"
                            : "text-white/70 hover:text-white hover:bg-white/10"
                        }`}
          >
            <span>All Articles</span>
            <span className="text-xs bg-white/20 rounded-full px-2 py-0.5">
              {MOCK_ARTICLES.length}
            </span>
          </button>

          {Object.entries(categoryCounts).map(([cat, count]) => {
            const category = cat as Category;
            const colors = CATEGORY_COLORS[category];
            const isActive = activeCategory === category;
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(category)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm
                            transition ${
                              isActive
                                ? "bg-indigo-600 text-white"
                                : "text-white/70 hover:text-white hover:bg-white/10"
                            }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-2 h-2 rounded-full ${colors.bg.replace("bg-", "bg-")}`}
                        style={{ background: isActive ? "white" : undefined }} />
                  {cat}
                </div>
                <span className="text-xs bg-white/20 rounded-full px-2 py-0.5">{count}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer links */}
      <div className="border-t border-white/10 px-3 py-3 space-y-0.5">
        {FOOTER_ITEMS.map((item) => (
          <button
            key={item.id}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                       text-white/50 hover:text-white hover:bg-white/10 transition"
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* User section */}
      <div className="border-t border-white/10 p-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center
                        text-xs font-bold text-white flex-shrink-0">
          YO
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">Your Name</p>
          <p className="text-xs text-white/40 truncate">Admin</p>
        </div>
        <button className="text-white/40 hover:text-white/70 transition">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3
                 h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
