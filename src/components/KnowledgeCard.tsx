import React from "react";
import { Article } from "../types";
import { CATEGORY_COLORS } from "../data/mockData";

interface KnowledgeCardProps {
  article: Article;
  viewMode: "grid" | "list";
}

const KnowledgeCard: React.FC<KnowledgeCardProps> = ({ article, viewMode }) => {
  const colors = CATEGORY_COLORS[article.category];

  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-center
                      gap-4 hover:border-indigo-200 hover:shadow-sm transition cursor-pointer group">
        {/* Category dot */}
        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${colors.bg.replace("100","500")}`} />

        {/* Title + description */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {article.pinned && (
              <svg className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 5a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
                <path d="M10 12v6m-3 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
            <h3 className="text-sm font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition">
              {article.title}
            </h3>
          </div>
          <p className="text-xs text-gray-500 truncate mt-0.5">{article.description}</p>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 flex-shrink-0 text-xs text-gray-400">
          <span className={`px-2 py-0.5 rounded-full font-medium ${colors.bg} ${colors.text}`}>
            {article.category}
          </span>
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7
                   -1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {article.views.toLocaleString()}
          </div>
          <span>{article.updatedAt}</span>
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-indigo-900 text-white text-[9px] font-bold flex items-center justify-center">
              {article.author.initials}
            </div>
            <span>{article.author.name.split(" ")[0]}</span>
          </div>
        </div>
      </div>
    );
  }

  // Grid card
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3
                    hover:border-indigo-200 hover:shadow-md transition cursor-pointer group
                    relative overflow-hidden">
      {/* Pinned indicator */}
      {article.pinned && (
        <div className="absolute top-3 right-3 text-indigo-400">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5 5a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
            <path d="M10 12v6m-3 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      )}

      {/* Category badge */}
      <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full ${colors.bg} ${colors.text}`}>
        {article.category}
      </span>

      {/* Title */}
      <h3 className="text-sm font-semibold text-gray-900 leading-snug group-hover:text-indigo-600 transition line-clamp-2">
        {article.title}
      </h3>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 flex-1">
        {article.description}
      </p>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {article.tags.slice(0, 3).map((tag) => (
            <span key={tag}
              className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full font-medium">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-400">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-[#1E1B4B] text-white text-[9px] font-bold
                          flex items-center justify-center">
            {article.author.initials}
          </div>
          <span className="font-medium text-gray-600">{article.author.name.split(" ")[0]}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7
                   -1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {article.views.toLocaleString()}
          </div>
          <span>{article.updatedAt}</span>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeCard;
