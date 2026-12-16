"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface CategoryRow {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  displayOrder: number;
  isActive: boolean;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [databaseConnected, setDatabaseConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [shortName, setShortName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [displayOrder, setDisplayOrder] = useState(7);
  const [saving, setSaving] = useState(false);

  const fetchCategories = () => {
    fetch("/api/admin/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories ?? []);
        setDatabaseConnected(Boolean(data.databaseConnected));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);

    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        shortName: shortName || name,
        slug:
          slug ||
          name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-"),
        description,
        displayOrder,
        isActive: true,
      }),
    });
    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      setNotice(data.error || "Unable to save category.");
      return;
    }

    setNotice("Category saved successfully.");
    setName("");
    setShortName("");
    setSlug("");
    setDescription("");
    fetchCategories();
  };

  return (
    <AdminShell
      title="Categories & Collections"
      subtitle="Organize saree collections and display hierarchy"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category List */}
        <div className="lg:col-span-7 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6">
          <h2 className="font-serif text-xl font-semibold text-[#240F07] mb-4">
            Storefront Categories ({categories.length})
          </h2>

          {loading ? (
            <p className="text-sm text-[#240F07]/70 py-8 text-center">
              Loading categories...
            </p>
          ) : (
            <div className="divide-y divide-[#F2E0CC]">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="py-3.5 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-1.5 py-0.5 bg-[#FAEAD9] border border-[#CCA888]/50 rounded-sm text-[#500E14] font-semibold">
                        #{cat.displayOrder}
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-[#240F07]">
                        {cat.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[#A57554] mt-0.5">/{cat.slug}</p>
                    {cat.description && (
                      <p className="text-xs text-[#240F07]/75 mt-1">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-sm bg-[#3C6A36]/10 text-[#3C6A36] shrink-0">
                    {cat.isActive ? "Active" : "Hidden"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Category */}
        <div className="lg:col-span-5 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6 h-fit">
          <h2 className="font-serif text-xl font-semibold text-[#240F07] mb-1 flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#500E14]" />
            Add / Update Category
          </h2>
          {!databaseConnected && (
            <p className="text-xs text-[#A57554] mb-3">
              Requires Supabase Service Role key in .env.local to persist changes.
            </p>
          )}

          {notice && (
            <div className="mb-4 p-3 bg-[#FAEAD9] border border-[#CCA888] text-xs text-[#240F07] rounded-sm">
              {notice}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-3.5 mt-3">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Organza Sarees"
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Slug *
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="organza-sarees"
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Short Name
              </label>
              <input
                type="text"
                value={shortName}
                onChange={(e) => setShortName(e.target.value)}
                placeholder="Organza"
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#240F07]/75 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#FBF4E8] border border-[#CCA888]/70 px-3 py-2 text-sm rounded-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 bg-[#500E14] hover:bg-[#3B090E] text-[#FFFBF0] text-sm font-medium rounded-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
            >
              <Save className="w-4 h-4 text-[#CCA888]" />
              {saving ? "Saving..." : "Save Category"}
            </button>
          </form>
        </div>
      </div>
    </AdminShell>
  );
}
