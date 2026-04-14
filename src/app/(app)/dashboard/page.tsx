"use client";

import Link from "next/link";
import {
  usePoolix,
  poolBalance,
  totalContributions,
  inr,
  shortDate,
} from "@/lib/store";
import { Wallet, Receipt, Users, TrendingUp, ArrowRight } from "lucide-react";
import { Group, Expense } from "@/lib/types";

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-zinc-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium text-zinc-500">{label}</p>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <p className="text-2xl font-bold text-zinc-900 tracking-tight">{value}</p>
      {sub && <p className="text-xs text-zinc-400 mt-0.5">{sub}</p>}
    </div>
  );
}

type RecentExpense = Expense & { groupName: string; groupEmoji: string };

export default function DashboardPage() {
  const { state } = usePoolix();
  const { groups } = state;

  // Aggregate stats
  const totalPool = groups.reduce((s, g) => s + poolBalance(g), 0);
  const totalContrib = groups.reduce((s, g) => s + totalContributions(g), 0);
  const totalExpCount = groups.reduce((s, g) => s + g.expenses.length, 0);

  // Recent expenses across all groups (last 5)
  const recentExpenses: RecentExpense[] = groups
    .flatMap((g) =>
      g.expenses.map((e) => ({
        ...e,
        groupName: g.name,
        groupEmoji: g.emoji,
      }))
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  // Member contribution snapshot across all groups
  const myContributions = groups.reduce((s, g) => {
    const mine = g.contributions
      .filter((c) => c.memberId === state.currentUserId)
      .reduce((sum, c) => sum + c.amount, 0);
    return s + mine;
  }, 0);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Dashboard</h1>
        <p className="text-sm text-zinc-400 mt-0.5">
          Overview of your pools and expenses
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total pool balance"
          value={inr(totalPool)}
          sub={totalPool < 0 ? "Deficit — top up needed" : "Available in pools"}
          icon={Wallet}
          color="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          label="Total contributed"
          value={inr(totalContrib)}
          sub="Across all groups"
          icon={TrendingUp}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Your contributions"
          value={inr(myContributions)}
          sub="Your total input"
          icon={Users}
          color="bg-violet-50 text-violet-600"
        />
        <StatCard
          label="Expenses tracked"
          value={totalExpCount.toString()}
          sub={`Across ${groups.length} groups`}
          icon={Receipt}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent expenses */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-50">
            <h2 className="text-sm font-semibold text-zinc-800">Recent expenses</h2>
          </div>
          <div className="divide-y divide-zinc-50">
            {recentExpenses.length === 0 && (
              <p className="text-sm text-zinc-400 text-center py-8">
                No expenses yet.
              </p>
            )}
            {recentExpenses.map((e) => {
              const payer =
                e.paidBy === state.currentUserId ? "You" : e.paidBy;
              const group = groups.find((g) =>
                g.expenses.some((ex) => ex.id === e.id)
              );
              const payerMember = group?.members.find(
                (m) => m.id === e.paidBy
              );
              const payerName = payerMember?.name ?? payer;

              return (
                <div
                  key={e.id}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-zinc-50 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-zinc-100 flex items-center justify-center text-base shrink-0">
                    {e.groupEmoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-800 truncate">
                      {e.title}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {e.groupName} · paid by {payerName} · {shortDate(e.date)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-zinc-900">
                      {inr(e.amount)}
                    </p>
                    {e.deductFromPool && (
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 rounded-full px-1.5 py-0.5 font-medium">
                        pool
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Groups snapshot */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-50">
            <h2 className="text-sm font-semibold text-zinc-800">Your groups</h2>
            <Link
              href="/groups"
              className="text-xs text-indigo-600 font-medium hover:underline flex items-center gap-0.5"
            >
              All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-zinc-50">
            {groups.map((g: Group) => {
              const bal = poolBalance(g);
              return (
                <Link
                  key={g.id}
                  href={`/groups/${g.id}`}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-zinc-50 transition-colors"
                >
                  <span className="text-xl">{g.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-800 truncate">
                      {g.name}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {g.members.length} members
                    </p>
                  </div>
                  <p
                    className={`text-sm font-semibold ${
                      bal < 0 ? "text-red-500" : "text-emerald-600"
                    }`}
                  >
                    {bal < 0 ? "−" : ""}{inr(bal)}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
