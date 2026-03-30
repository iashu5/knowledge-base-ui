import React from "react";

interface StatsBarProps {
  totalArticles: number;
  filteredCount: number;
  totalViews: number;
}

const StatsBar: React.FC<StatsBarProps> = ({ totalArticles, filteredCount, totalViews }) => {
  return (
    <div className="flex items-center gap-6 px-6 py-3 bg-indigo-50 border-b border-indigo-100">
      <Stat label="Total Articles" value={totalArticles} />
      <div className="w-px h-5 bg-indigo-200" />
      <Stat label="Showing" value={filteredCount} />
      <div className="w-px h-5 bg-indigo-200" />
      <Stat label="Total Views" value={totalViews.toLocaleString()} />
    </div>
  );
};

const Stat: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="flex items-center gap-2 text-sm">
    <span className="font-bold text-indigo-700">{value}</span>
    <span className="text-indigo-400">{label}</span>
  </div>
);

export default StatsBar;
