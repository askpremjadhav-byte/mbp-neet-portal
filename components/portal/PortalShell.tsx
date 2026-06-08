"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  CreditCard,
  Gift,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

import {
  portalNavGroups,
  portalPrimaryNav,
  type PortalNavItem,
} from "./portalData";

type StudentSession = {
  name: string;
  mobile: string;
  rank?: string;
};

type PortalShellProps = {
  children: ReactNode;
  title: string;
  subtitle?: string;
  active: string;
};

const sessionKey = "mbp-student-session";
const paymentKey = "mbp-payment-status";
const sidebarScrollKey = "mbp-portal-sidebar-scroll";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function PortalShell({
  children,
  title,
  subtitle,
  active,
}: PortalShellProps) {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [student, setStudent] =
    useState<StudentSession | null>(null);
  const [paid, setPaid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [portalSearch, setPortalSearch] = useState("");
  const sidebarScrollRef = useRef<HTMLDivElement | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<
    Record<string, boolean>
  >({
    tools: true,
    insights: true,
    analytics: true,
    explore: true,
    support: true,
  });

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        const rawSession =
          window.localStorage.getItem(sessionKey);
        const rawPayment =
          window.localStorage.getItem(paymentKey);

        setStudent(
          rawSession ? JSON.parse(rawSession) : null
        );
        setPaid(rawPayment === "paid");
      } catch {
        setStudent(null);
        setPaid(false);
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const sidebar = sidebarScrollRef.current;

    if (!sidebar) {
      return;
    }

    const savedScroll = Number(
      window.sessionStorage.getItem(sidebarScrollKey) || 0
    );

    sidebar.scrollTop = savedScroll;
  }, []);

  const sidebarGroups = useMemo(() => {
    return portalNavGroups;
  }, []);

  const portalSearchItems = useMemo(() => {
    return [
      ...portalPrimaryNav,
      ...portalNavGroups.flatMap((group) => group.items),
    ];
  }, []);

  const submitPortalSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = portalSearch.trim().toLowerCase();

    if (!query) {
      return;
    }

    const match =
      portalSearchItems.find((item) =>
        item.label.toLowerCase().includes(query)
      ) ??
      portalSearchItems.find((item) =>
        item.id.toLowerCase().includes(query.replace(/\s+/g, "-"))
      );

    if (match) {
      router.push(match.href);
      return;
    }

    router.push(
      `/portal/explore/institutes?search=${encodeURIComponent(
        portalSearch.trim()
      )}`
    );
  };

  const studentName = student?.name || "Student";
  const initials = useMemo(() => {
    return studentName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
  }, [studentName]);

  const needsLogin = hydrated && !student;
  const needsPayment = hydrated && Boolean(student) && !paid;
  const shellTitle =
    active === "dashboard"
      ? `Welcome back, ${studentName} 👋`
      : title;

  const unlockDashboard = () => {
    window.localStorage.setItem(paymentKey, "paid");
    window.localStorage.setItem(
      "mbp-payment-receipt",
      JSON.stringify({
        package: "NEET UG 2026",
        amount: "Rs 2499",
        paidAt: new Date().toISOString(),
      })
    );
    setPaid(true);
  };

  const logout = () => {
    window.localStorage.removeItem(sessionKey);
    window.localStorage.removeItem(paymentKey);
    setStudent(null);
    setPaid(false);
    router.push("/portal/login");
  };

  return (
    <div className="min-h-screen bg-[#F8FBFF] text-slate-950">
      <div className="grid min-h-screen md:h-screen md:grid-cols-[286px_minmax(0,1fr)] md:overflow-hidden">
        <aside className="hidden border-r border-slate-200/80 bg-white shadow-[18px_0_60px_rgba(0,50,93,.06)] md:sticky md:top-0 md:flex md:h-screen md:flex-col">
<div className="flex items-centerpws justify-center py-4">
  <Image
    src="/mbp-education-logo.png"
    alt="MBP Education"
    width={120}
    height={70}
    priority
    className="h-auto w-auto object-contain"
  />
</div>
          <div
            ref={sidebarScrollRef}
            onScroll={(event) => {
              window.sessionStorage.setItem(
                sidebarScrollKey,
                String(event.currentTarget.scrollTop)
              );
            }}
            className="flex-1 overflow-y-auto px-3 pb-4 scroll-smooth"
          >
            <nav className="space-y-1">
              {portalPrimaryNav.map((item) => (
                <SidebarLink
                  key={item.id}
                  item={item}
                  active={active === item.id}
                />
              ))}
            </nav>

            <div className="mt-4 space-y-5">
              {sidebarGroups.map((group) => {
                const GroupIcon = group.icon;
                const isOpen = expandedGroups[group.id];

                return (
                  <div key={group.id}>
                    <button
                      onClick={() =>
                        setExpandedGroups((current) => ({
                          ...current,
                          [group.id]: !current[group.id],
                        }))
                      }
                      className="flex w-full items-center justify-between px-3 py-2 text-[11px] font-black uppercase tracking-[0.24em] text-[#00325D]/58"
                    >
                      <span className="flex items-center gap-2">
                        <GroupIcon size={13} />
                        {group.label}
                      </span>
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {isOpen && (
                      <div className="space-y-1">
                        {group.items.map((item) => (
                          <SidebarLink
                            key={item.id}
                            item={item}
                            active={active === item.id}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-200/80 p-4">
            <Link
              href="/portal/refer"
              className="group flex items-center gap-3 rounded-2xl border border-[#00325D]/10 bg-[#F8FBFF] p-3 shadow-[0_18px_45px_rgba(0,50,93,.08)] transition hover:-translate-y-0.5 hover:border-[#00325D]/20 hover:shadow-[0_24px_55px_rgba(0,50,93,.12)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#176BFF]">
                <Gift size={22} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-black text-[#00325D]">
                  Refer & Earn
                </span>
                <span className="mt-0.5 block text-xs leading-4 text-[#0f2a4a]/70">
                  Invite friends and earn exciting rewards
                </span>
              </span>
              <ArrowRight
                size={18}
                className="text-[#176BFF] transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </aside>

        <div className="min-w-0 overflow-hidden md:h-screen md:overflow-y-auto">
          <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-2xl">
            <div className="flex min-h-[88px] items-center gap-4 px-4 md:px-8">
              <button
                onClick={() => setMobileOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm md:hidden"
                aria-label="Open menu"
              >
                <Menu size={20} />
              </button>

              <div className="min-w-0 flex-1">
                <h1 className="truncate text-xl font-black tracking-normal text-[#00325D] md:text-[26px]">
                  {shellTitle}
                </h1>
                {subtitle && (
                  <p className="mt-1 hidden truncate text-sm text-slate-600 sm:block">
                    {subtitle}
                  </p>
                )}
              </div>

              <form
                onSubmit={submitPortalSearch}
                className="hidden h-12 w-full max-w-[340px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm transition focus-within:border-[#00325D]/30 focus-within:shadow-[0_12px_34px_rgba(0,50,93,.08)] lg:flex 2xl:max-w-[420px]"
              >
                <Search size={18} className="text-[#00325D]" />
                <input
                  value={portalSearch}
                  onChange={(event) =>
                    setPortalSearch(event.target.value)
                  }
                  className="w-full bg-transparent text-sm text-[#00325D] outline-none placeholder:text-slate-400"
                  placeholder="Search colleges, counselling, rank..."
                />
              </form>

              <div className="hidden items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700 2xl:flex">
                <ShieldCheck size={16} />
                {paid ? "Active" : "Locked"}
              </div>

              <button className="relative hidden h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-[#00325D] shadow-sm transition hover:border-[#00325D]/25 md:flex">
                <Bell size={20} />
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-black text-white">
                  3
                </span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setProfileOpen((current) => !current)}
                  className="flex h-12 items-center gap-3 rounded-2xl border border-transparent bg-white px-2 pr-3 text-left transition hover:border-slate-200 hover:shadow-sm"
                  aria-label="Open student profile menu"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00325D] text-sm font-black text-white shadow-[0_10px_24px_rgba(0,50,93,.22)]">
                    {initials || "S"}
                  </span>
                  <span className="hidden min-w-0 2xl:block">
                    <span className="block max-w-32 truncate text-sm font-black text-slate-950">
                      {studentName}
                    </span>
                    <span className="block text-xs font-medium text-slate-500">
                      Student Profile
                    </span>
                  </span>
                  <ChevronDown
                    size={15}
                    className={cn(
                      "hidden text-slate-950 transition 2xl:block",
                      profileOpen && "rotate-180"
                    )}
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-[calc(100%+10px)] z-40 w-72 rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_rgba(0,50,93,.18)]">
                    <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-3">
                      <p className="truncate text-sm font-black text-[#00325D]">
                        {studentName}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-500">
                        {paid ? "NEET UG 2026 Active" : "Payment pending"}
                      </p>
                    </div>

                    <div className="mt-2 space-y-1">
                      {[
                        {
                          label: "Profile",
                          href: "/portal/profile",
                          icon: UserRound,
                        },
                        {
                          label: "My Package",
                          href: "/portal/my-package",
                          icon: Wallet,
                        },
                        {
                          label: "My Device",
                          href: "/portal/my-device",
                          icon: Smartphone,
                        },
                        {
                          label: "Feedback",
                          href: "/portal/feedback",
                          icon: MessageSquare,
                        },
                      ].map((item) => {
                        const Icon = item.icon;

                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setProfileOpen(false)}
                            className="flex h-11 items-center gap-3 rounded-2xl px-3 text-sm font-bold text-slate-700 transition hover:bg-[#EAF4FF] hover:text-[#00325D]"
                          >
                            <Icon size={17} />
                            {item.label}
                          </Link>
                        );
                      })}

                      <button
                        onClick={logout}
                        className="flex h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm font-bold text-red-600 transition hover:bg-red-50"
                      >
                        <LogOut size={17} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          <main
            className={cn(
              "mx-auto w-full max-w-full overflow-hidden px-4 py-5 pb-24 md:max-w-[calc(100vw-286px)] md:px-8 md:py-6 md:pb-8",
              (needsLogin || needsPayment) &&
                "pointer-events-none select-none blur-sm"
            )}
          >
            {children}
          </main>
        </div>
      </div>

      <MobileBottomNav
        active={active}
        onMore={() => setMobileOpen(true)}
      />

      {mobileOpen && (
        <MobileMenu
          active={active}
          onClose={() => setMobileOpen(false)}
          logout={logout}
          paid={paid}
          studentName={studentName}
        />
      )}

      {needsLogin && <LoginRequiredOverlay />}
      {needsPayment && (
        <PaymentOverlay
          studentName={studentName}
          onUnlock={unlockDashboard}
        />
      )}
    </div>
  );
}

function SidebarLink({
  item,
  active,
}: {
  item: PortalNavItem;
  active: boolean;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      scroll={false}
      className={cn(
        "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-semibold transition",
        active
          ? "border-[#00325D] bg-[#00325D] text-white shadow-[0_14px_30px_rgba(0,50,93,.2)]"
          : "border-transparent text-[#0f2a4a]/78 hover:border-[#00325D]/10 hover:bg-[#EAF4FF] hover:text-[#00325D]"
      )}
    >
      <Icon size={18} />
      <span className="min-w-0 flex-1 truncate">
        {item.label}
      </span>
      {item.badge && (
        <span className="rounded-md bg-violet-600 px-1.5 py-0.5 text-[10px] text-white">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

function MobileBottomNav({
  active,
  onMore,
}: {
  active: string;
  onMore: () => void;
}) {
  const items = [
    portalPrimaryNav[0],
    portalNavGroups[0].items[0],
    portalNavGroups[1].items[0],
    portalNavGroups[3].items[3],
  ].filter(Boolean);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#00325d]/10 bg-white/92 backdrop-blur-2xl md:hidden">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium",
                isActive
                  ? "text-[#00325d]"
                  : "text-slate-500"
              )}
            >
              <Icon size={20} />
              <span className="max-w-full truncate px-1">
                {item.label.split(" ")[0]}
              </span>
            </Link>
          );
        })}

        <button
          onClick={onMore}
          className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium text-slate-500"
        >
          <Menu size={20} />
          More
        </button>
      </div>
    </nav>
  );
}

function MobileMenu({
  active,
  onClose,
  logout,
  paid,
  studentName,
}: {
  active: string;
  onClose: () => void;
  logout: () => void;
  paid: boolean;
  studentName: string;
}) {
  const allItems = [
    ...portalPrimaryNav,
    ...portalNavGroups.flatMap((group) => group.items),
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <button
        className="absolute inset-0 bg-[#00325d]/30 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close menu"
      />
      <div className="absolute bottom-0 left-0 right-0 max-h-[86vh] overflow-y-auto border-t border-[#00325d]/10 bg-white p-4 text-slate-950 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-semibold">{studentName}</p>
            <p className="text-sm text-slate-500">
              {paid ? "NEET UG 2026 Active" : "Payment pending"}
            </p>
          </div>
          <button
            className="flex h-10 w-10 items-center justify-center border border-[#00325d]/10 bg-[#f7fbfe]"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {allItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex min-h-16 items-center gap-3 border px-3 py-3 text-sm font-semibold",
                  isActive
                    ? "border-[#00325d] bg-[#00325d] text-white"
                    : "border-[#00325d]/10 text-slate-700"
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <button
          onClick={logout}
          className="mt-4 flex w-full items-center justify-center gap-2 border border-[#00325d]/10 px-4 py-3 text-sm font-semibold text-[#00325d]"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}

function LoginRequiredOverlay() {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#00325d]/35 p-4 backdrop-blur-md">
      <div className="w-full max-w-md border border-[#00325d]/10 bg-white p-6 text-slate-950 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center bg-[#00325d] text-white">
          <UserRound size={22} />
        </div>
        <h2 className="mt-5 text-2xl font-bold">
          Student login required
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Sign in to continue to the student dashboard and complete
          package payment.
        </p>
        <Link
          href="/portal/login"
          className="mt-6 flex h-12 items-center justify-center gap-2 bg-[#00325d] px-4 font-black text-white shadow-[0_18px_40px_rgba(0,50,93,.24)]"
        >
          Go to Login
          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

function PaymentOverlay({
  studentName,
  onUnlock,
}: {
  studentName: string;
  onUnlock: () => void;
}) {
  const [method, setMethod] = useState("card");

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#00325d]/35 p-4 backdrop-blur-md">
      <div className="w-full max-w-3xl border border-[#00325d]/10 bg-white text-slate-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#00325d]/10 px-5 py-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#00325d]">
              Payment Required
            </p>
            <h2 className="text-xl font-bold">
              Unlock NEET UG 2026 Dashboard
            </h2>
          </div>
          <Lock className="text-slate-400" />
        </div>

        <div className="grid gap-0 md:grid-cols-[1fr_1.1fr]">
          <div className="border-b border-[#00325d]/10 p-5 md:border-b-0 md:border-r md:border-[#00325d]/10">
            <div className="border border-[#00325d]/15 bg-[#b8e1f8]/28 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-600">
                    NEET UG 2026
                  </p>
                  <p className="mt-1 text-3xl font-black text-[#00325d]">
                    Rs 2499
                  </p>
                </div>
                <span className="rounded bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                  Active
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-700">
                {[
                  "All India and 40+ state counsellings",
                  "Predictor, closing ranks and choice tools",
                  "Videos, insights, resources and community",
                  "Access throughout the counselling season",
                ].map((item) => (
                  <div key={item} className="flex gap-2">
                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Hi {studentName}, complete payment once to unlock the
              dashboard on web and mobile.
            </p>
          </div>

          <div className="p-5">
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  id: "card",
                  label: "Card",
                  icon: CreditCard,
                },
                {
                  id: "upi",
                  label: "UPI",
                  icon: Smartphone,
                },
                {
                  id: "wallet",
                  label: "Wallet",
                  icon: Wallet,
                },
              ].map((option) => {
                const Icon = option.icon;
                const active = method === option.id;

                return (
                  <button
                    key={option.id}
                    onClick={() => setMethod(option.id)}
                    className={cn(
                      "flex h-12 items-center justify-center gap-2 border text-sm font-semibold",
                      active
                        ? "border-[#00325d] bg-[#b8e1f8]/35 text-[#00325d]"
                        : "border-[#00325d]/10 text-slate-600"
                    )}
                  >
                    <Icon size={16} />
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-3">
              {method === "card" && (
                <>
                  <input
                    className="h-12 w-full border border-[#00325d]/10 bg-[#f8fcff] px-3 text-sm text-[#00325d] outline-none placeholder:text-slate-400 focus:border-[#00325d]/45"
                    placeholder="Card number"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      className="h-12 border border-[#00325d]/10 bg-[#f8fcff] px-3 text-sm text-[#00325d] outline-none placeholder:text-slate-400 focus:border-[#00325d]/45"
                      placeholder="MM / YY"
                    />
                    <input
                      className="h-12 border border-[#00325d]/10 bg-[#f8fcff] px-3 text-sm text-[#00325d] outline-none placeholder:text-slate-400 focus:border-[#00325d]/45"
                      placeholder="CVV"
                    />
                  </div>
                </>
              )}

              {method === "upi" && (
                <input
                  className="h-12 w-full border border-[#00325d]/10 bg-[#f8fcff] px-3 text-sm text-[#00325d] outline-none placeholder:text-slate-400 focus:border-[#00325d]/45"
                  placeholder="name@upi"
                />
              )}

              {method === "wallet" && (
                <input
                  className="h-12 w-full border border-[#00325d]/10 bg-[#f8fcff] px-3 text-sm text-[#00325d] outline-none placeholder:text-slate-400 focus:border-[#00325d]/45"
                  placeholder="Registered mobile number"
                />
              )}
            </div>

            <button
              onClick={onUnlock}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 bg-[#00325d] px-4 font-black text-white shadow-[0_18px_40px_rgba(0,50,93,.24)]"
            >
              Pay Rs 2499 and Unlock
              <ArrowRight size={17} />
            </button>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Demo payment stores access in this browser. Backend
              gateway integration can be wired to the same unlock state.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
