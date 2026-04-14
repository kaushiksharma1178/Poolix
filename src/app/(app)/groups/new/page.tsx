"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePoolix, uid } from "@/lib/store";
import { CURRENT_USER_ID } from "@/lib/mock-data";
import { ArrowLeft, Plus, X } from "lucide-react";

const EMOJIS = ["🏖️", "🏠", "🍱", "✈️", "🎉", "🏔️", "🎮", "🛒", "🏋️", "🚗"];

export default function NewGroupPage() {
  const router = useRouter();
  const { dispatch } = usePoolix();

  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("🏖️");
  const [memberInput, setMemberInput] = useState("");
  const [members, setMembers] = useState<string[]>([]);
  const [error, setError] = useState("");

  function addMember() {
    const trimmed = memberInput.trim();
    if (!trimmed) return;
    if (members.includes(trimmed)) {
      setError("Member already added.");
      return;
    }
    setMembers((prev) => [...prev, trimmed]);
    setMemberInput("");
    setError("");
  }

  function removeMember(name: string) {
    setMembers((prev) => prev.filter((m) => m !== name));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { setError("Group name is required."); return; }

    const groupId = uid();
    const allMembers = [
      { id: CURRENT_USER_ID, name: "You" },
      ...members.map((m) => ({ id: uid(), name: m })),
    ];

    dispatch({
      type: "CREATE_GROUP",
      group: {
        id: groupId,
        name: name.trim(),
        emoji,
        members: allMembers,
        contributions: [],
        expenses: [],
        createdAt: new Date().toISOString(),
      },
    });

    router.push(`/groups/${groupId}`);
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <Link
        href="/groups"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to groups
      </Link>

      <h1 className="text-2xl font-bold text-zinc-900 tracking-tight mb-1">
        New group
      </h1>
      <p className="text-sm text-zinc-400 mb-8">
        Set up a shared pool for your group.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Group name */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1.5 uppercase tracking-wide">
            Group name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Goa Trip, Flat 302…"
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          />
        </div>

        {/* Emoji picker */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1.5 uppercase tracking-wide">
            Icon
          </label>
          <div className="flex flex-wrap gap-2">
            {EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center border transition-all ${
                  emoji === e
                    ? "border-indigo-400 bg-indigo-50 shadow-sm"
                    : "border-zinc-200 hover:border-zinc-300 bg-white"
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Members */}
        <div>
          <label className="block text-xs font-semibold text-zinc-600 mb-1.5 uppercase tracking-wide">
            Members
          </label>

          {/* You are always in */}
          <div className="mb-2 flex items-center gap-2 px-3 py-2 bg-indigo-50 rounded-xl border border-indigo-100">
            <div className="w-6 h-6 rounded-full bg-indigo-200 flex items-center justify-center text-xs font-bold text-indigo-700">
              Y
            </div>
            <span className="text-sm text-indigo-700 font-medium">You (always included)</span>
          </div>

          {members.map((m) => (
            <div
              key={m}
              className="flex items-center gap-2 px-3 py-2 bg-zinc-50 rounded-xl border border-zinc-100 mb-2"
            >
              <div className="w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-600">
                {m[0].toUpperCase()}
              </div>
              <span className="flex-1 text-sm text-zinc-700">{m}</span>
              <button
                type="button"
                onClick={() => removeMember(m)}
                className="text-zinc-400 hover:text-red-500 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          <div className="flex gap-2">
            <input
              type="text"
              value={memberInput}
              onChange={(e) => setMemberInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") { e.preventDefault(); addMember(); }
              }}
              placeholder="Add member name…"
              className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
            <button
              type="button"
              onClick={addMember}
              className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 rounded-xl text-sm font-medium text-zinc-700 transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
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
          Create group
        </button>
      </form>
    </div>
  );
}
