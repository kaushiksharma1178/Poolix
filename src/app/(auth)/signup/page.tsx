import Link from "next/link";
import { CircleDollarSign, ArrowRight } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-zinc-50">
      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-3xl border border-zinc-100 shadow-xl shadow-zinc-100 p-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm">
            <CircleDollarSign className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-zinc-900">
            Poolix
          </span>
        </Link>

        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 mb-1">
          Create your account
        </h1>
        <p className="text-sm text-zinc-500 mb-8">
          Start splitting expenses with your group.
        </p>

        {/* Placeholder form */}
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-zinc-600 block mb-1.5">
              Full name
            </label>
            <div className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-400 cursor-not-allowed">
              Your name
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-600 block mb-1.5">
              Email
            </label>
            <div className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-400 cursor-not-allowed">
              you@example.com
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-600 block mb-1.5">
              Password
            </label>
            <div className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-400 cursor-not-allowed">
              ••••••••
            </div>
          </div>

          <div className="pt-2">
            <div className="inline-flex items-center justify-center gap-2 w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl px-5 py-2.5 text-sm opacity-60 cursor-not-allowed">
              Get started free
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          <p className="text-center text-xs text-zinc-400 pt-1">
            Coming soon — auth is under construction.
          </p>
        </div>

        <p className="text-xs text-zinc-400 text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
