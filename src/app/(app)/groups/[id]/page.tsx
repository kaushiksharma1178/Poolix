"use client";

import { Suspense, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  usePoolix,
  poolBalance,
  totalContributions,
  poolExpensesTotal,
  memberContributions,
  memberNetBalances,
  minimizeTransactions,
  getUpiId,
  upiLink,
  inr,
  shortDate,
} from "@/lib/store";
import {
  ArrowLeft,
  Plus,
  Wallet,
  Receipt,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { UpiButton } from "@/components/upi-button";

type Tab = "pool" | "expenses" | "members" | "settle";

const CATEGORY_COLORS: Record<string, string> = {
  Food: "bg-orange-100 text-orange-600",
  Transport: "bg-blue-100 text-blue-600",
  Accommodation: "bg-violet-100 text-violet-600",
  Entertainment: "bg-pink-100 text-pink-600",
  Utilities: "bg-teal-100 text-teal-600",
  Shopping: "bg-yellow-100 text-yellow-600",
  Other: "bg-zinc-100 text-zinc-600",
};

// ─── Inner content (uses useSearchParams) ─────────────────────────────────────

function GroupDetailContent() {
  const { id } = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const { state } = usePoolix();

  const group = state.groups.find((g) => g.id === id);
  const initialTab = (searchParams.get("tab") as Tab) ?? "pool";
  const [tab, setTab] = useState<Tab>(initialTab);

  if (!group) {
    return (
      <div className="p-6 text-center text-zinc-400">
        <p className="text-sm">Group not found.</p>
        <Link href="/groups" className="text-indigo-600 text-sm mt-2 inline-block">
          ← Back to groups
        </Link>
      </div>
    );
  }

  const bal = poolBalance(group);
  const contrib = totalContributions(group);
  const poolExp = poolExpensesTotal(group);
  const memberContrib = memberContributions(group);
  const netBalances = memberNetBalances(group);
  const settlements = minimizeTransactions(group);

  const sortedExpenses = [...group.expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const getMember = (mid: string) => group.members.find((m) => m.id === mid);

  // My settlement totals
  const myId = state.currentUserId;
  const myOwed = settlements
    .filter((s) => s.from === myId)
    .reduce((sum, s) => sum + s.amount, 0);
  const myReceive = settlements
    .filter((s) => s.to === myId)
    .reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Back */}
      <Link
        href="/groups"
        className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> All groups
      </Link>

      {/* Group header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100 flex items-center justify-center text-2xl shadow-sm shrink-0">
            {group.emoji}
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-900">{group.name}</h1>
            <p className="text-xs text-zinc-400">
              {group.members.length} members · {group.expenses.length} expenses
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <Link
            href={`/groups/${id}/contribute`}
            className="inline-flex items-center gap-1.5 text-sm font-medium bg-white border border-zinc-200 rounded-xl px-3.5 py-2 hover:bg-zinc-50 transition-colors"
          >
            <Wallet className="w-3.5 h-3.5 text-indigo-500" />
            Contribute
          </Link>
          <Link
            href={`/groups/${id}/expenses/new`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl px-3.5 py-2 hover:opacity-90 transition-opacity shadow-sm shadow-indigo-200"
          >
            <Plus className="w-3.5 h-3.5" />
            Expense
          </Link>
          <button
            onClick={() => setTab("settle")}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold rounded-xl px-3.5 py-2 transition-all ${
              myOwed > 0
                ? "bg-red-500 text-white hover:bg-red-600 shadow-sm shadow-red-100"
                : myReceive > 0
                ? "bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm shadow-emerald-100"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Settle up
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-2xl border border-zinc-100 p-4 shadow-sm">
          <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Pool balance</p>
          <p className={`text-lg font-bold ${bal < 0 ? "text-red-500" : "text-emerald-600"}`}>
            {bal < 0 ? "−" : ""}{inr(bal)}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-zinc-100 p-4 shadow-sm">
          <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Contributed</p>
          <p className="text-lg font-bold text-zinc-900">{inr(contrib)}</p>
        </div>
        <div className="bg-white rounded-2xl border border-zinc-100 p-4 shadow-sm">
          <p className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Pool spent</p>
          <p className="text-lg font-bold text-zinc-900">{inr(poolExp)}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-zinc-100 rounded-xl p-1 mb-6 w-fit">
        {(["pool", "expenses", "members", "settle"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all relative ${
              tab === t
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-700"
            }`}
          >
            {t}
            {/* Red dot on settle tab when user has outstanding debts */}
            {t === "settle" && myOwed > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* ── POOL TAB ────────────────────────────────────────────── */}
      {tab === "pool" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-zinc-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-zinc-800">Pool health</h2>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                bal < 0 ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700"
              }`}>
                {bal < 0 ? "Deficit" : "Healthy"}
              </span>
            </div>
            <div className="h-2 bg-zinc-100 rounded-full overflow-hidden mb-3">
              <div
                className={`h-full rounded-full ${bal < 0 ? "bg-red-400" : "bg-gradient-to-r from-indigo-400 to-violet-500"}`}
                style={{
                  width: contrib > 0
                    ? `${Math.min(100, Math.max(0, ((contrib - poolExp) / contrib) * 100))}%`
                    : "0%",
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-zinc-400">
              <span>{inr(poolExp)} spent from pool</span>
              <span>{inr(contrib)} total contributed</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-zinc-50">
              <h2 className="text-sm font-semibold text-zinc-800">Member contributions</h2>
            </div>
            <div className="divide-y divide-zinc-50">
              {group.members.map((m) => {
                const amount = memberContrib[m.id] ?? 0;
                const pct = contrib > 0 ? (amount / contrib) * 100 : 0;
                return (
                  <div key={m.id} className="px-5 py-3.5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
                        {m.name[0].toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-zinc-800 flex-1">{m.name}</span>
                      <span className="text-sm font-semibold text-zinc-900">{inr(amount)}</span>
                      <span className="text-xs text-zinc-400 w-10 text-right">{pct.toFixed(0)}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden ml-10">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-400 to-violet-400 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-zinc-50 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-800">Contribution history</h2>
              <Link href={`/groups/${id}/contribute`} className="text-xs text-indigo-600 font-medium hover:underline">
                + Add
              </Link>
            </div>
            {group.contributions.length === 0 ? (
              <p className="text-sm text-zinc-400 text-center py-8">
                No contributions yet.{" "}
                <Link href={`/groups/${id}/contribute`} className="text-indigo-600 hover:underline">Add first →</Link>
              </p>
            ) : (
              <div className="divide-y divide-zinc-50">
                {[...group.contributions]
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((c) => {
                    const member = getMember(c.memberId);
                    return (
                      <div key={c.id} className="flex items-center gap-3 px-5 py-3.5">
                        <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-zinc-800">{member?.name ?? "Unknown"}</p>
                          {c.note && <p className="text-xs text-zinc-400 truncate">{c.note}</p>}
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-emerald-600">+{inr(c.amount)}</p>
                          <p className="text-[10px] text-zinc-400">{shortDate(c.date)}</p>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── EXPENSES TAB ────────────────────────────────────────── */}
      {tab === "expenses" && (
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-50 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-800">All expenses</h2>
            <Link href={`/groups/${id}/expenses/new`} className="text-xs text-indigo-600 font-medium hover:underline flex items-center gap-0.5">
              <Plus className="w-3 h-3" /> Add
            </Link>
          </div>
          {sortedExpenses.length === 0 ? (
            <p className="text-sm text-zinc-400 text-center py-12">
              No expenses yet.{" "}
              <Link href={`/groups/${id}/expenses/new`} className="text-indigo-600 hover:underline">Add first →</Link>
            </p>
          ) : (
            <div className="divide-y divide-zinc-50">
              {sortedExpenses.map((e) => {
                const payer = getMember(e.paidBy);
                const perPerson = e.amount / e.splitAmong.length;
                const catColor = CATEGORY_COLORS[e.category] ?? CATEGORY_COLORS.Other;
                return (
                  <div key={e.id} className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-xl ${catColor} flex items-center justify-center shrink-0`}>
                        <Receipt className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-sm font-semibold text-zinc-900">{e.title}</p>
                          {e.deductFromPool && (
                            <span className="text-[10px] bg-indigo-50 text-indigo-600 rounded-full px-1.5 py-0.5 font-medium">pool</span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-400">
                          Paid by {payer?.name ?? "?"} · {shortDate(e.date)} · {e.category}
                        </p>
                        <p className="text-xs text-zinc-400 mt-1">
                          Split among {e.splitAmong.map((mid) => getMember(mid)?.name ?? mid).join(", ")} — {inr(perPerson)} each
                        </p>
                      </div>
                      <p className="text-sm font-bold text-zinc-900 shrink-0">{inr(e.amount)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── MEMBERS TAB ─────────────────────────────────────────── */}
      {tab === "members" && (
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-50">
            <h2 className="text-sm font-semibold text-zinc-800">Members & balances</h2>
            <p className="text-xs text-zinc-400 mt-0.5">Net balance from direct (non-pool) expenses</p>
          </div>
          <div className="divide-y divide-zinc-50">
            {group.members.map((m) => {
              const net = netBalances[m.id] ?? 0;
              const contrib = memberContrib[m.id] ?? 0;
              return (
                <div key={m.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-700 text-sm font-bold">
                    {m.name[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-zinc-900">{m.name}</p>
                    <p className="text-xs text-zinc-400">Pool contribution: {inr(contrib)}</p>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center gap-1 text-sm font-bold ${
                      net > 0 ? "text-emerald-600" : net < 0 ? "text-red-500" : "text-zinc-400"
                    }`}>
                      {net > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : net < 0 ? <TrendingDown className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                      {net === 0 ? "Settled" : `${net > 0 ? "+" : "−"}${inr(net)}`}
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-0.5">
                      {net > 0 ? "is owed" : net < 0 ? "owes" : ""}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── SETTLE TAB ──────────────────────────────────────────── */}
      {tab === "settle" && (
        <div className="space-y-4">
          {/* My summary banner */}
          {myOwed === 0 && myReceive === 0 ? (
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-800">You&apos;re all settled up!</p>
                <p className="text-xs text-emerald-600 mt-0.5">No outstanding balances for you in this group.</p>
              </div>
            </div>
          ) : myOwed > 0 ? (
            <div className="bg-red-50 border border-red-100 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
                <TrendingDown className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-red-800">You owe {inr(myOwed)} total</p>
                <p className="text-xs text-red-500 mt-0.5">Tap &quot;Pay via UPI&quot; to settle instantly.</p>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-800">You will receive {inr(myReceive)}</p>
                <p className="text-xs text-emerald-600 mt-0.5">Others need to pay you. You can remind them below.</p>
              </div>
            </div>
          )}

          {/* Settlements list */}
          {settlements.length === 0 ? (
            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-10 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
              <p className="text-sm font-semibold text-zinc-700">Everyone is settled up</p>
              <p className="text-xs text-zinc-400 mt-1">No outstanding debts from direct expenses.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-zinc-50">
                <h2 className="text-sm font-semibold text-zinc-800">Simplified settlements</h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {settlements.length} transaction{settlements.length !== 1 ? "s" : ""} needed to settle everyone
                </p>
              </div>
              <div className="divide-y divide-zinc-50">
                {settlements.map((s, idx) => {
                  const fromMember = getMember(s.from);
                  const toMember = getMember(s.to);
                  const isMyPayment = s.from === myId;
                  const isMyReceipt = s.to === myId;

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-4 px-5 py-4 ${
                        isMyPayment ? "bg-red-50/50" : isMyReceipt ? "bg-emerald-50/50" : ""
                      }`}
                    >
                      {/* From avatar */}
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        isMyPayment ? "bg-red-100 text-red-700" : "bg-zinc-100 text-zinc-600"
                      }`}>
                        {fromMember?.name[0].toUpperCase() ?? "?"}
                      </div>

                      {/* Arrow + amount */}
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-zinc-900 truncate">
                            {fromMember?.name ?? "?"}{" "}
                            <span className="text-zinc-400 font-normal">pays</span>{" "}
                            {toMember?.name ?? "?"}
                          </p>
                          <p className={`text-xs font-medium mt-0.5 ${
                            isMyPayment ? "text-red-500" : isMyReceipt ? "text-emerald-600" : "text-zinc-400"
                          }`}>
                            {isMyPayment ? "You owe this" : isMyReceipt ? "You receive this" : "Between others"}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                      </div>

                      {/* To avatar */}
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        isMyReceipt ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-600"
                      }`}>
                        {toMember?.name[0].toUpperCase() ?? "?"}
                      </div>

                      {/* Amount + action */}
                      <div className="text-right shrink-0">
                        <p className="text-base font-bold text-zinc-900">{inr(s.amount)}</p>
                        {isMyPayment ? (
                          <UpiButton
                            toName={toMember?.name ?? "unknown"}
                            amount={s.amount}
                            upiId={getUpiId(toMember?.name ?? "unknown")}
                            upiUrl={upiLink(toMember?.name ?? "unknown", s.amount, group.name)}
                          />
                        ) : isMyReceipt ? (
                          <span className="inline-flex items-center gap-1 mt-1 bg-emerald-50 text-emerald-700 text-[10px] font-semibold rounded-lg px-2.5 py-1 border border-emerald-100">
                            You receive
                          </span>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* UPI info note */}
          <p className="text-xs text-zinc-400 text-center pb-2">
            UPI payment links open your payments app on mobile (GPay, PhonePe, Paytm, etc.)
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Page export — Suspense required for useSearchParams ──────────────────────

export default function GroupDetailPage() {
  return (
    <Suspense fallback={
      <div className="p-6 text-center text-zinc-400 text-sm">Loading group…</div>
    }>
      <GroupDetailContent />
    </Suspense>
  );
}
