import Link from "next/link";
import {
  ArrowRight,
  Users,
  Receipt,
  BarChart3,
  Zap,
  Shield,
  ChevronRight,
  CircleDollarSign,
  TrendingUp,
  CheckCircle2,
  LayoutDashboard,
  Plus,
} from "lucide-react";

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm group-hover:shadow-indigo-200 transition-shadow">
            <CircleDollarSign className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-zinc-900">
            Poolix
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          <Link href="/dashboard" className="text-sm text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors px-3 py-2 rounded-lg">
            Dashboard
          </Link>
          <Link href="/groups" className="text-sm text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors px-3 py-2 rounded-lg">
            Groups
          </Link>
          <Link href="/groups/new" className="text-sm text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors px-3 py-2 rounded-lg">
            Create group
          </Link>
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors px-3 py-2"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center gap-1.5 bg-zinc-900 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-zinc-700 transition-colors"
          >
            Get started
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Gradient blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[600px] opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 40% 50%, #818cf8 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, #c084fc 0%, transparent 55%)",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1.5 mb-8">
          <Zap className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-xs font-medium text-indigo-700 tracking-wide uppercase">
            Smart group expense tracking
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-zinc-900 mb-6">
          Split expenses.
          <br />
          <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 bg-clip-text text-transparent">
            Not friendships.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-zinc-500 max-w-xl mx-auto mb-10 leading-relaxed">
          Poolix makes shared money effortless — track contributions, split costs
          fairly, and settle up in seconds. Built for people who value clarity.
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold rounded-2xl px-7 py-3.5 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all text-sm"
          >
            Start for free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#preview"
            className="inline-flex items-center gap-2 bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 font-medium rounded-2xl px-7 py-3.5 transition-all text-sm"
          >
            See how it works
            <ChevronRight className="w-4 h-4 text-zinc-400" />
          </Link>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 bg-zinc-100 hover:bg-zinc-200 rounded-xl px-4 py-2 transition-colors font-medium"
          >
            <LayoutDashboard className="w-4 h-4" /> Go to Dashboard
          </Link>
          <Link
            href="/groups"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 bg-zinc-100 hover:bg-zinc-200 rounded-xl px-4 py-2 transition-colors font-medium"
          >
            <Users className="w-4 h-4" /> View Groups
          </Link>
          <Link
            href="/groups/new"
            className="inline-flex items-center gap-2 text-sm text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl px-4 py-2 transition-colors font-medium"
          >
            <Plus className="w-4 h-4" /> Create Group
          </Link>
        </div>

        {/* Social proof */}
        <div className="flex items-center justify-center gap-8 text-sm text-zinc-400">
          {[
            { value: "10k+", label: "groups created" },
            { value: "₹2Cr+", label: "expenses tracked" },
            { value: "4.9★", label: "avg. rating" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-0.5">
              <span className="text-base font-semibold text-zinc-700">{s.value}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Dashboard Preview ────────────────────────────────────────────────────────

function DashboardPreview() {
  const expenses = [
    { name: "Goa Trip Flights", paidBy: "Rahul", amount: 12400, split: 3, color: "bg-violet-100 text-violet-600" },
    { name: "Hotel Stay (3 nights)", paidBy: "You", amount: 8700, split: 4, color: "bg-indigo-100 text-indigo-600" },
    { name: "Dinner at Fisherman's", paidBy: "Priya", amount: 3200, split: 4, color: "bg-pink-100 text-pink-600" },
  ];

  const balances = [
    { name: "Rahul", owes: false, amount: 1850 },
    { name: "Priya", owes: true, amount: 940 },
    { name: "Aditya", owes: true, amount: 3100 },
  ];

  return (
    <section id="preview" className="px-6 pb-28">
      <div className="max-w-5xl mx-auto">
        {/* Label */}
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-widest text-indigo-500 font-semibold mb-2">
            Live preview
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            Everything at a glance
          </h2>
        </div>

        {/* Mock dashboard shell */}
        <div className="rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-100 overflow-hidden">
          {/* Window chrome */}
          <div className="border-b border-zinc-100 bg-zinc-50 px-5 py-3.5 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <div className="flex-1 flex justify-center">
              <div className="bg-white border border-zinc-200 rounded-lg px-4 py-1 text-xs text-zinc-400 font-mono">
                app.poolix.com/groups/goa-trip
              </div>
            </div>
          </div>

          {/* Dashboard content */}
          <div className="flex flex-col md:flex-row">
            {/* Left sidebar */}
            <div className="md:w-56 border-b md:border-b-0 md:border-r border-zinc-100 bg-zinc-50 p-4 flex md:flex-col gap-2">
              {["Dashboard", "Groups", "Expenses", "Settlements", "Settings"].map(
                (item, i) => (
                  <button
                    key={item}
                    className={`text-left text-xs font-medium px-3 py-2 rounded-xl transition-colors ${
                      i === 1
                        ? "bg-indigo-600 text-white"
                        : "text-zinc-500 hover:text-zinc-800 hover:bg-white"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            {/* Main */}
            <div className="flex-1 p-6">
              {/* Group header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                      G
                    </div>
                    <h3 className="text-base font-semibold text-zinc-900">Goa Trip 🏖️</h3>
                  </div>
                  <p className="text-xs text-zinc-400">4 members · 8 expenses</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-zinc-400 mb-0.5">Total spent</p>
                  <p className="text-xl font-bold text-zinc-900">₹34,600</p>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: "Your share", value: "₹8,650", up: false },
                  { label: "You paid", value: "₹8,700", up: true },
                  { label: "Net balance", value: "+₹50", up: true },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-zinc-50 rounded-2xl p-3 border border-zinc-100"
                  >
                    <p className="text-[10px] text-zinc-400 mb-1">{s.label}</p>
                    <p className={`text-sm font-bold ${s.up ? "text-emerald-600" : "text-zinc-800"}`}>
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Two column layout */}
              <div className="grid md:grid-cols-2 gap-4">
                {/* Expenses list */}
                <div>
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                    Recent expenses
                  </p>
                  <div className="space-y-2">
                    {expenses.map((e) => (
                      <div
                        key={e.name}
                        className="flex items-center justify-between bg-zinc-50 rounded-xl px-3 py-2.5 border border-zinc-100"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-7 h-7 rounded-lg ${e.color} flex items-center justify-center`}>
                            <Receipt className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-zinc-800 leading-tight">
                              {e.name}
                            </p>
                            <p className="text-[10px] text-zinc-400">
                              Paid by {e.paidBy}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-semibold text-zinc-800">
                            ₹{e.amount.toLocaleString("en-IN")}
                          </p>
                          <p className="text-[10px] text-zinc-400">÷ {e.split}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Balances */}
                <div>
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                    Who owes who
                  </p>
                  <div className="space-y-2 mb-4">
                    {balances.map((b) => (
                      <div
                        key={b.name}
                        className="flex items-center justify-between bg-zinc-50 rounded-xl px-3 py-2.5 border border-zinc-100"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-600 text-[10px] font-bold">
                            {b.name[0]}
                          </div>
                          <p className="text-xs font-medium text-zinc-700">{b.name}</p>
                        </div>
                        <span
                          className={`text-xs font-semibold ${
                            b.owes ? "text-red-500" : "text-emerald-600"
                          }`}
                        >
                          {b.owes ? "−" : "+"}₹{b.amount.toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-semibold rounded-xl py-2.5 hover:opacity-90 transition-opacity">
                    Settle up →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

const features = [
  {
    icon: Users,
    title: "Groups made simple",
    description:
      "Create a group, invite friends via link, and start tracking expenses instantly. No sign-up friction.",
    color: "from-indigo-500 to-indigo-600",
    bg: "bg-indigo-50",
    text: "text-indigo-600",
  },
  {
    icon: Receipt,
    title: "Flexible expense splitting",
    description:
      "Split equally, by percentage, or custom amounts. Handle any situation life throws at you.",
    color: "from-violet-500 to-violet-600",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  {
    icon: BarChart3,
    title: "Clear contribution view",
    description:
      "See a breakdown of who paid what, and how much each person owes — no confusion, ever.",
    color: "from-purple-500 to-purple-600",
    bg: "bg-purple-50",
    text: "text-purple-600",
  },
  {
    icon: TrendingUp,
    title: "Smart settlements",
    description:
      "Our algorithm minimizes the number of transactions needed to settle the entire group.",
    color: "from-pink-500 to-rose-500",
    bg: "bg-pink-50",
    text: "text-pink-600",
  },
  {
    icon: Shield,
    title: "Transparent history",
    description:
      "Every edit is logged. Nothing gets deleted silently. Full audit trail for every group.",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  {
    icon: Zap,
    title: "Instant updates",
    description:
      "Add an expense and every group member sees updated balances in real time.",
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    text: "text-amber-600",
  },
];

function Features() {
  return (
    <section id="features" className="px-6 py-24 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-indigo-500 font-semibold mb-3">
            Features
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight mb-4">
            Built for real life situations
          </h2>
          <p className="text-zinc-500 max-w-md mx-auto text-base">
            From weekend trips to shared apartments — Poolix handles the math so
            you can focus on the memories.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-5 h-5 ${f.text}`} strokeWidth={2} />
                </div>
                <h3 className="font-semibold text-zinc-900 mb-2 text-[15px]">
                  {f.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────

const steps = [
  {
    step: "01",
    title: "Create a group",
    description: "Name your group and share an invite link with everyone involved.",
  },
  {
    step: "02",
    title: "Log expenses",
    description:
      "Add expenses as they happen. Choose who paid and how to split it.",
  },
  {
    step: "03",
    title: "Track balances",
    description:
      "Poolix calculates who owes what automatically. No spreadsheets needed.",
  },
  {
    step: "04",
    title: "Settle up",
    description:
      "When you're ready, Poolix tells you the fewest payments needed to clear all debts.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-indigo-500 font-semibold mb-3">
            How it works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
            Up and running in minutes
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-5 left-[calc(100%_-_12px)] w-6 h-px bg-zinc-200 z-10" />
              )}
              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-100">
                  <span className="text-xs font-bold text-white">{s.step}</span>
                </div>
                <h3 className="font-semibold text-zinc-900 text-[15px]">{s.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 px-10 py-16 text-center shadow-2xl shadow-indigo-200">
          {/* Decorative blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #c4b5fd 0%, transparent 70%)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #a5f3fc 0%, transparent 70%)" }}
          />

          <div className="relative">
            <div className="flex items-center justify-center gap-2 mb-5">
              {[CheckCircle2, CheckCircle2, CheckCircle2].map((Icon, i) => (
                <Icon
                  key={i}
                  className="w-4 h-4 text-indigo-200 fill-indigo-400"
                  strokeWidth={0}
                />
              ))}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Ready to stop doing mental math?
            </h2>
            <p className="text-indigo-200 mb-8 max-w-sm mx-auto text-base">
              Join thousands of groups already using Poolix to stay fair and
              stress-free with shared expenses.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold rounded-2xl px-8 py-3.5 text-sm hover:bg-indigo-50 transition-colors shadow-lg"
            >
              Create your first group
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-zinc-100 px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <CircleDollarSign className="w-3 h-3 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold text-zinc-700">Poolix</span>
        </div>
        <p className="text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} Poolix. Built with clarity in mind.
        </p>
        <div className="flex items-center gap-5 text-xs text-zinc-400">
          <a href="#" className="hover:text-zinc-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-600 transition-colors">Terms</a>
          <a href="#" className="hover:text-zinc-600 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <DashboardPreview />
        <Features />
        <HowItWorks />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
