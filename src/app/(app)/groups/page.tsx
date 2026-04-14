"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  usePoolix,
  poolBalance,
  totalContributions,
  minimizeTransactions,
  inr,
} from "@/lib/store";
import { Plus, Users, Wallet, CheckCircle2, ArrowRight } from "lucide-react";

export default function GroupsPage() {
  const { state } = usePoolix();
  const { groups, currentUserId } = state;
  const router = useRouter();

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Groups</h1>
          <p className="text-sm text-zinc-400 mt-0.5">Manage your shared expense pools</p>
        </div>
        <Link
          href="/groups/new"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold rounded-xl px-4 py-2.5 hover:opacity-90 transition-opacity shadow-sm shadow-indigo-200"
        >
          <Plus className="w-4 h-4" />
          New group
        </Link>
      </div>

      {groups.length === 0 ? (
        <div className="text-center py-20 text-zinc-400">
          <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No groups yet.</p>
          <Link
            href="/groups/new"
            className="mt-4 inline-flex text-sm text-indigo-600 font-medium hover:underline"
          >
            Create your first group →
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g) => {
            const bal = poolBalance(g);
            const contrib = totalContributions(g);
            const poolPct = contrib > 0 ? Math.min(100, (bal / contrib) * 100) : 0;
            const settlements = minimizeTransactions(g);
            const myOwed = settlements
              .filter((s) => s.from === currentUserId)
              .reduce((sum, s) => sum + s.amount, 0);
            const myReceive = settlements
              .filter((s) => s.to === currentUserId)
              .reduce((sum, s) => sum + s.amount, 0);
            const allSettled = settlements.length === 0;

            return (
              <div
                key={g.id}
                className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
              >
                {/* Main body — clickable */}
                <div
                  className="p-5 flex flex-col gap-4 cursor-pointer flex-1"
                  onClick={() => router.push(`/groups/${g.id}`)}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 flex items-center justify-center text-xl">
                        {g.emoji}
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-900 text-[15px]">{g.name}</p>
                        <p className="text-xs text-zinc-400 flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {g.members.length} members
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-300" />
                  </div>

                  {/* My settlement status */}
                  {!allSettled && (
                    <div className={`rounded-xl px-3 py-2 text-xs font-medium flex items-center gap-2 ${
                      myOwed > 0
                        ? "bg-red-50 text-red-600"
                        : myReceive > 0
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-zinc-50 text-zinc-500"
                    }`}>
                      {myOwed > 0 ? (
                        <><span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" /> You owe {inr(myOwed)}</>
                      ) : myReceive > 0 ? (
                        <><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" /> You receive {inr(myReceive)}</>
                      ) : (
                        <><CheckCircle2 className="w-3.5 h-3.5" /> You&apos;re settled up</>
                      )}
                    </div>
                  )}

                  {allSettled && (
                    <div className="rounded-xl px-3 py-2 text-xs font-medium flex items-center gap-2 bg-emerald-50 text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" /> All settled up
                    </div>
                  )}

                  {/* Pool balance bar */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-zinc-500 flex items-center gap-1">
                        <Wallet className="w-3 h-3" /> Pool balance
                      </span>
                      <span className={`text-sm font-bold ${bal < 0 ? "text-red-500" : "text-emerald-600"}`}>
                        {bal < 0 ? "−" : ""}{inr(bal)}
                      </span>
                    </div>
                    <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          bal < 0 ? "bg-red-400" : "bg-gradient-to-r from-indigo-400 to-violet-500"
                        }`}
                        style={{ width: `${Math.max(0, poolPct)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer — action buttons */}
                <div className="flex border-t border-zinc-50 divide-x divide-zinc-50">
                  <Link
                    href={`/groups/${g.id}`}
                    className="flex-1 text-center text-xs font-medium text-zinc-500 hover:text-zinc-800 hover:bg-zinc-50 py-3 transition-colors rounded-bl-2xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View group
                  </Link>
                  <Link
                    href={`/groups/${g.id}?tab=settle`}
                    className={`flex-1 text-center text-xs font-semibold py-3 transition-colors rounded-br-2xl ${
                      myOwed > 0
                        ? "text-red-600 hover:bg-red-50"
                        : myReceive > 0
                        ? "text-emerald-700 hover:bg-emerald-50"
                        : "text-indigo-600 hover:bg-indigo-50"
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Settle up
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
