"use client";

import React, { useEffect, useState } from "react";
import { Check, Download, EyeOff, Star, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface ProfileRow {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: string;
  created_at: string;
}

interface ReviewRow {
  id: string;
  customer_name: string;
  city: string | null;
  rating: number;
  title: string | null;
  comment: string;
  is_approved: boolean;
  created_at: string;
}

interface SubscriberRow {
  id: string;
  email: string;
  created_at: string;
}

export default function AdminCustomersPage() {
  const [tab, setTab] = useState<"reviews" | "subscribers" | "profiles">(
    "reviews"
  );
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberRow[]>([]);
  const [databaseConnected, setDatabaseConnected] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const loadData = () => {
    fetch("/api/admin/customers")
      .then((res) => res.json())
      .then((data) => {
        setProfiles(data.profiles ?? []);
        setReviews(data.reviews ?? []);
        setSubscribers(data.subscribers ?? []);
        setDatabaseConnected(Boolean(data.databaseConnected));
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAction = async (
    type: "review_toggle" | "review_delete" | "subscriber_delete",
    id: string,
    isApproved?: boolean
  ) => {
    if (!databaseConnected) {
      setNotice("Connect Supabase Service Role key to moderate live records.");
      return;
    }
    const res = await fetch("/api/admin/customers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id, isApproved }),
    });
    if (res.ok) {
      loadData();
    }
  };

  const downloadSubscribersCsv = () => {
    const csv = [
      "email,subscribed_at",
      ...subscribers.map((s) => `${s.email},${s.created_at}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "pariivartan-newsletter-subscribers.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell
      title="Patrons, Reviews & Subscribers"
      subtitle="Moderate verified saree reviews and manage your exclusive mailing list"
    >
      <div className="space-y-5">
        {notice && (
          <div className="p-3 bg-[#FAEAD9] border border-[#CCA888] rounded-sm text-xs text-[#240F07]">
            {notice}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#CCA888]/40 pb-3">
          {[
            { id: "reviews", label: `Product Reviews (${reviews.length})` },
            {
              id: "subscribers",
              label: `Newsletter Subscribers (${subscribers.length})`,
            },
            { id: "profiles", label: `Registered Patrons (${profiles.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() =>
                setTab(t.id as "reviews" | "subscribers" | "profiles")
              }
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm border transition-colors ${
                tab === t.id
                  ? "bg-[#500E14] text-[#FFFBF0] border-[#500E14]"
                  : "bg-[#FFFBF0] text-[#240F07] border-[#CCA888]/60 hover:border-[#500E14]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Reviews Tab */}
        {tab === "reviews" && (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#CCA888] text-[#CCA888]"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#240F07]">
                      {rev.customer_name}
                    </span>
                    {rev.city && (
                      <span className="text-xs text-[#A57554]">· {rev.city}</span>
                    )}
                  </div>
                  {rev.title && (
                    <p className="mt-1 font-serif text-lg font-semibold text-[#240F07]">
                      {rev.title}
                    </p>
                  )}
                  <p className="mt-1 text-xs sm:text-sm text-[#240F07]/80">
                    {rev.comment}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleAction("review_toggle", rev.id, !rev.is_approved)
                    }
                    className={`px-3 py-1.5 text-xs rounded-sm border flex items-center gap-1 ${
                      rev.is_approved
                        ? "border-[#3C6A36]/40 text-[#3C6A36] bg-[#3C6A36]/10"
                        : "border-[#CCA888] text-[#240F07]"
                    }`}
                  >
                    {rev.is_approved ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Approved
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Hidden
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction("review_delete", rev.id)}
                    aria-label="Delete review"
                    className="p-1.5 border border-[#500E14]/40 text-[#500E14] rounded-sm hover:bg-[#500E14] hover:text-[#FFFBF0]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Subscribers Tab */}
        {tab === "subscribers" && (
          <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-semibold text-[#240F07]">
                Exclusive Family Mailing List
              </h2>
              {subscribers.length > 0 && (
                <button
                  type="button"
                  onClick={downloadSubscribersCsv}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#500E14] text-[#FFFBF0] text-xs rounded-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              )}
            </div>
            {subscribers.length === 0 ? (
              <p className="text-xs text-[#240F07]/65 py-8 text-center">
                No newsletter subscribers stored in Supabase yet.
              </p>
            ) : (
              <div className="divide-y divide-[#F2E0CC] text-sm">
                {subscribers.map((sub) => (
                  <div
                    key={sub.id}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <span>{sub.email}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#240F07]/60">
                        {new Date(sub.created_at).toLocaleDateString("en-IN")}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAction("subscriber_delete", sub.id)}
                        className="text-[#500E14] p-1"
                        aria-label="Remove subscriber"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profiles Tab */}
        {tab === "profiles" && (
          <div className="bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm p-6">
            {profiles.length === 0 ? (
              <p className="text-xs text-[#240F07]/65 py-8 text-center">
                No patron profiles found in Supabase yet.
              </p>
            ) : (
              <div className="divide-y divide-[#F2E0CC] text-sm">
                {profiles.map((p) => (
                  <div
                    key={p.id}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-[#240F07]">
                        {p.full_name || "Unnamed Patron"}
                      </p>
                      <p className="text-xs text-[#240F07]/65">
                        {p.phone || "No phone"} · Role: {p.role}
                      </p>
                    </div>
                    <span className="text-xs text-[#A57554]">
                      Joined {new Date(p.created_at).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
