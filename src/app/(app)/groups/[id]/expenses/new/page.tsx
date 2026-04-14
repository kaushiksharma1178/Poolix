"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { usePoolix, uid } from "@/lib/store";
import { ArrowLeft, Receipt } from "lucide-react";

const CATEGORIES = [
  "Food",
  "Transport",
  "Accommodation",
  "Entertainment",
  "Utilities",
  "Shopping",
  "Other",
];

export default function NewExpensePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { state, dispatch } = usePoolix();

  const group = state.groups.find((g) => g.id === id);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(state.currentUserId);
  const [splitAmong, setSplitAmong] = useState<string[]>(
    group?.members.map((m) => m.id) ?? []
  );
  const [deductFromPool, setDeductFromPool] = useState(false);
  const [category, setCategory] = useState("Food");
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

  function toggleMember(mid: string) {
    setSplitAmong((prev) =>
      prev.includes(mid) ? prev.filter((x) => x !== mid) : [...prev, mid]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) { setError("Title is required."); return; }
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0) { setError("Enter a valid amount."); return; }
    if (splitAmong.length === 0) { setError("Select at least one member to split among."); return; }

    dispatch({
      type: "ADD_EXPENSE",
      groupId: id,
      expense: {
        id: uid(),
        title: title.trim(),
        amount: parsed,
        paidBy,
        splitAmong,
        deductFromPool,
        category,
        date: new Date().toISOString(),
      },
    });

    router.push(`/groups/${id}?tab=expenses`);
  }

  const perPerson =
    amount && splitAmong.length > 0
      ? parseFloat(amount) / splitAmong.length
      : 0;

  return (
    <div className="p-6 max-w-md mx-auto">
      <Link
        href={`/groups/${id}`}
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> {group.name}
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center">
          <Receipt className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-zinc-900 tracking-tight">Add expense</h1>
          <p className="text-sm text-zinc-400">{group.emoji} {group.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">
            What was it for?
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Hotel stay, Team lunch…"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          />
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
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-8 pr-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                  category === c
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Paid by */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">
            Paid by
          </label>
          <select
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          >
            {group.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* Split among */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 uppercase tracking-wide mb-1.5">
            Split among
          </label>
          <div className="space-y-2">
            {group.members.map((m) => {
              const checked = splitAmong.includes(m.id);
              return (
                <label
                  key={m.id}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all ${
                    checked
                      ? "border-indigo-200 bg-indigo-50"
                      : "border-zinc-200 bg-zinc-50 hover:border-zinc-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleMember(m.id)}
                    className="accent-indigo-600 w-4 h-4"
                  />
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-700 text-[10px] font-bold">
                    {m.name[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-zinc-800 flex-1">
                    {m.name}
                  </span>
                  {checked && perPerson > 0 && (
                    <span className="text-xs text-indigo-600 font-medium">
                      ₹{perPerson.toFixed(0)}
                    </span>
                  )}
                </label>
              );
            })}
          </div>

          {perPerson > 0 && (
            <p className="text-xs text-zinc-400 mt-2 text-center">
              ₹{perPerson.toFixed(2)} per person · {splitAmong.length} people
            </p>
          )}
        </div>

        {/* Deduct from pool toggle */}
        <div className="flex items-center justify-between bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3.5">
          <div>
            <p className="text-sm font-medium text-zinc-800">Deduct from pool</p>
            <p className="text-xs text-zinc-400">
              Pay this expense from the group pool balance
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDeductFromPool(!deductFromPool)}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              deductFromPool ? "bg-indigo-600" : "bg-zinc-300"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                deductFromPool ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-2.5">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl py-3 text-sm hover:opacity-90 transition-opacity shadow-sm shadow-indigo-200"
        >
          Add expense
        </button>
      </form>
    </div>
  );
}
