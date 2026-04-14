"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { usePoolix, uid } from "@/lib/store";
import { ArrowLeft, Wallet } from "lucide-react";

export default function ContributePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { state, dispatch } = usePoolix();

  const group = state.groups.find((g) => g.id === id);

  const [memberId, setMemberId] = useState(state.currentUserId);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  if (!group) {
    return (
      <div className="p-6 text-center text-zinc-400">
        <p className="text-sm">Group not found.</p>
        <Link href="/groups" className="text-indigo-600 text-sm mt-2 inline-block">
          ← Back
        </Link>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0) { setError("Enter a valid amount."); return; }
    if (!memberId) { setError("Select a member."); return; }

    dispatch({
      type: "ADD_CONTRIBUTION",
      groupId: id,
      contribution: {
        id: uid(),
        memberId,
        amount: parsed,
        note: note.trim(),
        date: new Date().toISOString(),
      },
    });

    router.push(`/groups/${id}`);
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <Link
        href={`/groups/${id}`}
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> {group.name}
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center">
          <Wallet className="w-5 h-5 text-emerald-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-zinc-900 tracking-tight">Add contribution</h1>
          <p className="text-sm text-zinc-400">Top up the {group.emoji} {group.name} pool</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Member */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">
            Contributing member
          </label>
          <select
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          >
            {group.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">
            Amount (₹)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm font-medium">
              ₹
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-8 pr-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
          </div>

          {/* Quick amounts */}
          <div className="flex gap-2 mt-2">
            {[500, 1000, 2000, 5000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmount(v.toString())}
                className="flex-1 py-1.5 text-xs font-medium bg-zinc-100 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors text-zinc-600"
              >
                ₹{v.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
        </div>

        {/* Note */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">
            Note <span className="normal-case text-zinc-400 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. March share, trip contribution…"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          />
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-2.5">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl py-3 text-sm hover:opacity-90 transition-opacity shadow-sm shadow-emerald-100"
        >
          Add to pool
        </button>
      </form>
    </div>
  );
}
