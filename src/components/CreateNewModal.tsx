import React, { useState, useEffect, useRef } from "react";
import { CreateArticlePayload, Category } from "../types";
import { CATEGORIES } from "../data/mockData";

interface CreateNewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (payload: CreateArticlePayload) => void;
}

const INITIAL_FORM: CreateArticlePayload = {
  title: "",
  description: "",
  category: "Engineering",
  tags: [],
};

const CreateNewModal: React.FC<CreateNewModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [form, setForm] = useState<CreateArticlePayload>(INITIAL_FORM);
  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof CreateArticlePayload, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  // Auto-focus title when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => titleRef.current?.focus(), 50);
      setForm(INITIAL_FORM);
      setTagInput("");
      setErrors({});
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!form.title.trim()) newErrors.title = "Title is required.";
    if (form.title.trim().length > 120) newErrors.title = "Title must be under 120 characters.";
    if (!form.description.trim()) newErrors.description = "Description is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (tag && !form.tags.includes(tag) && form.tags.length < 5) {
      setForm((f) => ({ ...f, tags: [...f.tags, tag] }));
      setTagInput("");
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleRemoveTag = (tag: string) => {
    setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsSubmitting(true);
    // Simulate async create
    await new Promise((r) => setTimeout(r, 600));
    onCreate(form);
    setIsSubmitting(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg
                   flex flex-col overflow-hidden animate-fade-in"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h2 id="modal-title" className="text-base font-semibold text-gray-900">
                Create New Article
              </h2>
              <p className="text-xs text-gray-400">Add a new article to the knowledge base</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form body */}
        <div className="px-6 py-5 space-y-4 overflow-y-auto max-h-[60vh]">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="article-title">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              id="article-title"
              ref={titleRef}
              type="text"
              placeholder="e.g. How to Set Up Local Development"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className={`w-full px-3.5 py-2.5 text-sm border rounded-lg focus:outline-none
                          focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition
                          placeholder-gray-300 ${errors.title ? "border-red-400 bg-red-50" : "border-gray-200"}`}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-500">{errors.title}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="article-category">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              id="article-category"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as Category }))}
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                         bg-white transition appearance-none cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="article-desc">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="article-desc"
              rows={3}
              placeholder="Briefly describe what this article covers…"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className={`w-full px-3.5 py-2.5 text-sm border rounded-lg focus:outline-none
                          focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition
                          placeholder-gray-300 resize-none ${
                            errors.description ? "border-red-400 bg-red-50" : "border-gray-200"
                          }`}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-500">{errors.description}</p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Tags <span className="text-gray-400 font-normal">(up to 5)</span>
            </label>
            <div className={`flex flex-wrap gap-1.5 p-2.5 border rounded-lg min-h-[44px]
                             focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent
                             transition border-gray-200`}>
              {form.tags.map((tag) => (
                <span key={tag}
                  className="flex items-center gap-1 text-xs bg-indigo-50 text-indigo-700
                             px-2 py-0.5 rounded-full font-medium">
                  #{tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="text-indigo-400 hover:text-indigo-600 transition"
                  >×</button>
                </span>
              ))}
              {form.tags.length < 5 && (
                <input
                  type="text"
                  placeholder={form.tags.length === 0 ? "Add tags (press Enter or comma)" : ""}
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  onBlur={handleAddTag}
                  className="flex-1 min-w-[120px] text-xs outline-none placeholder-gray-300 bg-transparent"
                />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Fields marked <span className="text-red-500">*</span> are required
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800
                         hover:bg-gray-100 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-700
                         disabled:bg-indigo-400 text-white text-sm font-medium rounded-lg
                         transition active:scale-95 min-w-[110px] justify-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10"
                      stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating…
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24"
                       stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Create Article
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNewModal;
