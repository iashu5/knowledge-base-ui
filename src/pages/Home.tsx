import React, { useState, useMemo } from "react";
import { Article, Category, CreateArticlePayload, SortOption, ViewMode } from "../types";
import { MOCK_ARTICLES } from "../data/mockData";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import KnowledgeCard from "../components/KnowledgeCard";
import CreateNewModal from "../components/CreateNewModal";
import StatsBar from "../components/StatsBar";

const HomePage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ── Derived data ─────────────────────────────────────────────────────────

  const filtered = useMemo(() => {
    let result = articles;

    if (activeCategory !== "All") {
      result = result.filter((a) => a.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.tags.some((t) => t.includes(q)) ||
          a.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "views":
        return [...result].sort((a, b) => b.views - a.views);
      case "title":
        return [...result].sort((a, b) => a.title.localeCompare(b.title));
      case "recent":
      default:
        return [...result].sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
    }
  }, [articles, activeCategory, searchQuery, sortBy]);

  const pinnedArticles = useMemo(() => filtered.filter((a) => a.pinned), [filtered]);
  const regularArticles = useMemo(() => filtered.filter((a) => !a.pinned), [filtered]);
  const totalViews = useMemo(() => articles.reduce((s, a) => s + a.views, 0), [articles]);

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleCreate = (payload: CreateArticlePayload) => {
    const newArticle: Article = {
      id: `${Date.now()}`,
      ...payload,
      author: { name: "Your Name", avatar: "", initials: "YO" },
      views: 0,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setArticles((prev) => [newArticle, ...prev]);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCreateNew={() => setIsModalOpen(true)}
        />

        <StatsBar
          totalArticles={articles.length}
          filteredCount={filtered.length}
          totalViews={totalViews}
        />

        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-medium text-gray-800">
              {activeCategory === "All" ? "All Articles" : activeCategory}
            </span>
            {searchQuery && (
              <>
                <span className="text-gray-300">·</span>
                <span className="text-gray-400">
                  {filtered.length} result{filtered.length !== 1 ? "s" : ""} for
                  <span className="ml-1 font-medium text-indigo-600">"{searchQuery}"</span>
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 bg-white
                         focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer"
            >
              <option value="recent">Sort: Recent</option>
              <option value="views">Sort: Most Viewed</option>
              <option value="title">Sort: Title A–Z</option>
            </select>

            {/* View toggle */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 transition ${
                  viewMode === "grid"
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-gray-400 hover:text-gray-600"
                }`}
                title="Grid view"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z
                       M14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z
                       M4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z
                       M14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 transition ${
                  viewMode === "list"
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-gray-400 hover:text-gray-600"
                }`}
                title="List view"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

          {/* Pinned section */}
          {pinnedArticles.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 5a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
                  <path d="M10 12v6m-3 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <h2 className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">
                  Pinned
                </h2>
              </div>
              <ArticleGrid articles={pinnedArticles} viewMode={viewMode} />
            </section>
          )}

          {/* Main articles */}
          {regularArticles.length > 0 ? (
            <section>
              {pinnedArticles.length > 0 && (
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  All Articles
                </h2>
              )}
              <ArticleGrid articles={regularArticles} viewMode={viewMode} />
            </section>
          ) : filtered.length === 0 ? (
            <EmptyState query={searchQuery} onClear={() => { setSearchQuery(""); setActiveCategory("All"); }} />
          ) : null}
        </main>
      </div>

      <CreateNewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  );
};

// ── Sub-components ───────────────────────────────────────────────────────────

const ArticleGrid: React.FC<{ articles: Article[]; viewMode: ViewMode }> = ({ articles, viewMode }) => (
  <div className={
    viewMode === "grid"
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      : "flex flex-col gap-2"
  }>
    {articles.map((a) => (
      <KnowledgeCard key={a.id} article={a} viewMode={viewMode} />
    ))}
  </div>
);

const EmptyState: React.FC<{ query: string; onClear: () => void }> = ({ query, onClear }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4">
      <svg className="w-8 h-8 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
      </svg>
    </div>
    <h3 className="text-base font-semibold text-gray-800 mb-1">No articles found</h3>
    <p className="text-sm text-gray-400 mb-4">
      {query ? `No results for "${query}"` : "Nothing in this category yet."}
    </p>
    <button
      onClick={onClear}
      className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition"
    >
      Clear filters
    </button>
  </div>
);

export default HomePage;
