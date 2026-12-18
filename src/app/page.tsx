const navigation = [
  { label: "Overview", href: "#overview", icon: "grid", active: true },
  { label: "Students", href: "#students", icon: "users" },
  { label: "Courses", href: "#courses", icon: "book" },
  { label: "Attendance", href: "#attendance", icon: "calendar" },
  { label: "Fees", href: "#fees", icon: "wallet" },
];

const stats = [
  {
    label: "Total students",
    value: "2,480",
    detail: "+3.2% from last term",
    icon: "users",
    color: "bg-blue-50 text-blue-700",
  },
  {
    label: "Attendance rate",
    value: "94.8%",
    detail: "+1.4% this month",
    icon: "calendar",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Active courses",
    value: "86",
    detail: "Across 12 departments",
    icon: "book",
    color: "bg-violet-50 text-violet-700",
  },
  {
    label: "Pending fees",
    value: "124",
    detail: "Needs follow-up",
    icon: "wallet",
    color: "bg-amber-50 text-amber-700",
  },
];

const attendance = [
  { day: "Mon", value: 68 },
  { day: "Tue", value: 82 },
  { day: "Wed", value: 74 },
  { day: "Thu", value: 91 },
  { day: "Fri", value: 78 },
  { day: "Sat", value: 54 },
  { day: "Sun", value: 38 },
];

const classes = [
  { subject: "Mathematics", code: "MATH 204", time: "09:00 AM", room: "Room 204", color: "bg-blue-100 text-blue-700" },
  { subject: "Biology", code: "BIO 110", time: "10:30 AM", room: "Science Lab", color: "bg-emerald-100 text-emerald-700" },
  { subject: "World History", code: "HIST 302", time: "01:00 PM", room: "Room 118", color: "bg-orange-100 text-orange-700" },
];

const students = [
  { name: "Olivia Martinez", id: "STU-2048", course: "Computer Science", year: "Year 2", status: "Active", initials: "OM", color: "bg-rose-100 text-rose-700" },
  { name: "Ethan Chen", id: "STU-2047", course: "Business Administration", year: "Year 1", status: "Active", initials: "EC", color: "bg-sky-100 text-sky-700" },
  { name: "Amara Johnson", id: "STU-2046", course: "Biology", year: "Year 3", status: "Pending", initials: "AJ", color: "bg-violet-100 text-violet-700" },
];

function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    wallet: <><path d="M20 8V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v11H5a3 3 0 0 1-3-3V6" /><path d="M16 14h.01" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name] ?? paths.grid}
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200/80 bg-white px-5 py-6 lg:flex">
        <a className="mb-10 flex items-center gap-3 px-2" href="#overview">
          <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none">
              <path d="M4 19V9l8-5 8 5v10M8 19v-6h8v6M2 19h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>
            <span className="block text-base font-bold tracking-tight">Campusly</span>
            <span className="block text-xs text-slate-500">Student management</span>
          </span>
        </a>

        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          Workspace
        </p>
        <nav aria-label="Main navigation" className="space-y-1">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                item.active
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon name={item.icon} className="size-[18px]" />
              {item.label}
              {item.label === "Fees" && (
                <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                  12
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl bg-slate-900 p-4 text-white">
          <p className="text-sm font-semibold">Need a hand?</p>
          <p className="mt-1 text-xs leading-5 text-slate-300">
            Visit the help center for tips and answers.
          </p>
          <a className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-300" href="#help">
            Get support <Icon name="arrow" className="size-3.5" />
          </a>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
          <div className="grid size-10 place-items-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
            JD
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">Jordan Davis</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
          <Icon name="more" className="size-5 text-slate-400" />
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white">
              <span className="text-lg font-bold">C</span>
            </span>
            <span className="font-bold">Campusly</span>
          </div>
          <label className="hidden w-full max-w-sm items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-400 md:flex">
            <Icon name="search" className="size-[18px]" />
            <input
              aria-label="Search students, courses, and more"
              className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              placeholder="Search students, courses..."
              type="search"
            />
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
              /
            </kbd>
          </label>
          <div className="ml-auto flex items-center gap-3">
            <button
              aria-label="Notifications"
              className="relative grid size-10 place-items-center rounded-xl text-slate-500 hover:bg-slate-100"
              type="button"
            >
              <Icon name="bell" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
            <div className="grid size-9 place-items-center rounded-full bg-amber-100 text-xs font-semibold text-amber-800 md:hidden">
              JD
            </div>
          </div>
        </header>

        <main id="overview" className="mx-auto max-w-[1440px] px-5 py-7 md:px-8 md:py-9">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-medium text-indigo-600">Friday, December 18</p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-[30px]">
                Good morning, Jordan <span aria-hidden="true">☀️</span>
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Here&apos;s what&apos;s happening across your campus today.
              </p>
            </div>
            <button
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 sm:self-auto"
              type="button"
            >
              <span className="text-lg leading-none">+</span>
              Add student
            </button>
          </div>

          <section aria-label="Campus statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <article
                id={stat.label === "Pending fees" ? "fees" : undefined}
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <p className="mt-3 text-[28px] font-bold tracking-tight text-slate-900">{stat.value}</p>
                  </div>
                  <span className={`grid size-11 place-items-center rounded-xl ${stat.color}`}>
                    <Icon name={stat.icon} />
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium text-slate-500">{stat.detail}</p>
              </article>
            ))}
          </section>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_1fr]">
            <section id="attendance" className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 md:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-semibold text-slate-900">Attendance overview</h2>
                  <p className="mt-1 text-sm text-slate-500">Daily student attendance this week</p>
                </div>
                <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50" type="button">
                  This week
                </button>
              </div>
              <div className="mt-7 flex items-end gap-3 sm:gap-5" role="img" aria-label="Attendance was highest on Thursday at 91 percent">
                {attendance.map((item) => (
                  <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-40 w-full items-end rounded-t-lg bg-slate-50">
                      <div
                        className={`w-full rounded-t-lg ${item.day === "Thu" ? "bg-indigo-500" : "bg-indigo-200"}`}
                        style={{ height: `${item.value}%` }}
                      />
                    </div>
                    <span className={`text-xs ${item.day === "Thu" ? "font-semibold text-indigo-700" : "text-slate-400"}`}>
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="size-2 rounded-full bg-indigo-500" />
                <span>Attendance</span>
                <span className="ml-auto font-semibold text-slate-700">Average 76.4%</span>
              </div>
            </section>

            <section id="courses" className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 md:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-semibold text-slate-900">Upcoming classes</h2>
                  <p className="mt-1 text-sm text-slate-500">Your schedule for today</p>
                </div>
                <a className="text-xs font-semibold text-indigo-600 hover:text-indigo-700" href="#students">
                  View schedule
                </a>
              </div>
              <div className="mt-5 divide-y divide-slate-100">
                {classes.map((item) => (
                  <div key={item.code} className="flex items-center gap-3 py-3.5">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-xs font-bold ${item.color}`}>
                      {item.code.slice(0, 2)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">{item.subject}</p>
                      <p className="mt-1 text-xs text-slate-500">{item.room}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-slate-700">{item.time}</p>
                      <p className="mt-1 text-[11px] text-slate-400">{item.code}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a className="mt-3 flex items-center justify-center gap-1 rounded-xl bg-slate-50 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100" href="#students">
                See all classes <Icon name="chevron" className="size-3.5" />
              </a>
            </section>
          </div>

          <section id="students" className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40">
            <div className="flex flex-wrap items-center justify-between gap-3 p-5 md:px-6">
              <div>
                <h2 className="font-semibold text-slate-900">Recent students</h2>
                <p className="mt-1 text-sm text-slate-500">A quick look at the latest student records</p>
              </div>
              <a className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700" href="#students">
                View all students <Icon name="chevron" className="size-4" />
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="border-y border-slate-100 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <tr>
                    <th className="px-6 py-3 font-medium">Student</th>
                    <th className="px-4 py-3 font-medium">Course</th>
                    <th className="px-4 py-3 font-medium">Year</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-5 py-3" aria-label="Actions" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${student.color}`}>
                            {student.initials}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-800">{student.name}</p>
                            <p className="mt-0.5 text-xs text-slate-500">{student.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">{student.course}</td>
                      <td className="px-4 py-3.5 text-slate-600">{student.year}</td>
                      <td className="px-4 py-3.5">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${student.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right text-slate-400">
                        <button aria-label={`More actions for ${student.name}`} className="rounded-lg p-1.5 hover:bg-slate-100" type="button">
                          <Icon name="more" className="size-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="py-6 text-center text-xs text-slate-400">
            Campusly Student Management · Sample dashboard
          </footer>
        </main>
      </div>
    </div>
  );
}
