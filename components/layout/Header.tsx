"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

const LOGIN_HREF = "/portal/login";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activePanel, setActivePanel] = useState<
    string | null
  >(null);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        onScroll
      );
  }, []);

  return (
    <>
      <header className="fixed top-5 left-0 right-0 z-50 px-5">

        <div className="max-w-[1280px] mx-auto">

          <motion.div
            animate={{
              scale: scrolled ? 0.98 : 1,
            }}
            transition={{
              duration: 0.3,
            }}
            className={`
              h-20
              rounded-full
              border
              flex
              items-center
              justify-between
              px-8
              backdrop-blur-2xl
              transition-all
              duration-300

              ${
                scrolled
                  ? `
                    bg-white/80
                    border-white/40
                    shadow-[0_20px_60px_rgba(0,0,0,.08)]
                  `
                  : `
                    bg-white/70
                    border-white/30
                    shadow-[0_10px_40px_rgba(0,0,0,.05)]
                  `
              }
            `}
          >

            {/* LOGO */}

            <Link
              href="/"
              className="relative block h-12 w-36"
              aria-label="MBP Education home"
            >
              <Image
                src="/mbp-education-logo.png"
                alt="M.B. Patil Education"
                fill
                priority
                className="object-contain"
                sizes="144px"
              />
            </Link>

            {/* NAVIGATION */}

<nav
  className="
  hidden
  lg:flex
  items-center
  gap-12
"
>

              <DockItem
                title="Features"
                href={LOGIN_HREF}
                onHover={() =>
                  setActivePanel("features")
                }
              />

              <DockItem
                title="Counselling"
                href={LOGIN_HREF}
                onHover={() =>
                  setActivePanel(
                    "counselling"
                  )
                }
              />

              <DockItem
                title="Explore"
                href={LOGIN_HREF}
                onHover={() =>
                  setActivePanel("explore")
                }
              />

              <DockItem
                title="Pricing"
              />

              <DockItem
                title="About"
                onHover={() =>
                  setActivePanel("about")
                }
              />

            </nav>

            {/* ACTIONS */}

            <div
              className="
              hidden
              lg:flex
              items-center
              gap-3
            "
            >

              <Link
                href={LOGIN_HREF}
                className="
                px-4
                py-2
                rounded-full
                text-slate-700
                font-medium
                hover:bg-black/5
              "
              >
                Login
              </Link>

              <Link
                href={LOGIN_HREF}
                className="
                flex
                items-center
                gap-2
                rounded-full
                px-6
                py-3
                text-white
                font-medium
                bg-gradient-to-r
                from-[#00325D]
                to-[#2563EB]
                shadow-xl
                hover:scale-105
                transition-all
              "
              >
                Start Free
                
                <ArrowRight size={16} />
                
              </Link>

            </div>

            {/* MOBILE */}

            <button
              className="lg:hidden"
              onClick={() =>
                setMobileOpen(!mobileOpen)
              }
            >
              {mobileOpen ? (
                <X />
              ) : (
                <Menu />
              )}
            </button>

          </motion.div>

        </div>

{/* MEGA PANELS */}

<div
  className="hidden lg:block"
  onMouseLeave={() => setActivePanel(null)}
>
  <AnimatePresence>

    {activePanel === "features" && (
      <MegaPanel
        title="FEATURES"
        description="Everything you need for NEET counselling"
        items={[
          {
            title: "College Predictor",
            href: LOGIN_HREF,
            desc: "Predict admission chances instantly",
          },
          {
            title: "Closing Rank Explorer",
            href: LOGIN_HREF,
            desc: "Analyze previous year cutoffs",
          },
          {
            title: "Choice Filling Assistant",
            href: LOGIN_HREF,
            desc: "Build smarter preference lists",
          },
          {
            title: "College Compare",
            href: LOGIN_HREF,
            desc: "Compare fees, bonds and ROI",
          },
          {
            title: "AI Counsellor",
            href: LOGIN_HREF,
            desc: "24×7 personalized guidance",
          },
          {
            title: "Parent Dashboard",
            href: LOGIN_HREF,
            desc: "Cost, safety and ROI insights",
          },
        ]}
      />
    )}

    {activePanel === "counselling" && (
      <MegaPanel
        title="COUNSELLING"
        description="Track every counselling round"
        items={[
          {
            title: "MCC Counselling",
            href: LOGIN_HREF,
            desc: "All India counselling updates",
          },
          {
            title: "Maharashtra",
            href: LOGIN_HREF,
            desc: "State counselling tracking",
          },
          {
            title: "Karnataka",
            href: LOGIN_HREF,
            desc: "Schedules and notices",
          },
          {
            title: "Tamil Nadu",
            href: LOGIN_HREF,
            desc: "Rules and seat matrix",
          },
          {
            title: "Seat Matrix",
            href: LOGIN_HREF,
            desc: "Latest seat availability",
          },
          {
            title: "Counselling Calendar",
            href: LOGIN_HREF,
            desc: "Never miss deadlines",
          },
        ]}
      />
    )}

    {activePanel === "explore" && (
      <MegaPanel
        title="EXPLORE"
        description="Learn, discover and stay updated"
        items={[
          {
            title: "Videos",
            href: LOGIN_HREF,
            desc: "Counselling tutorials and guides",
          },
          {
            title: "Blogs",
            href: LOGIN_HREF,
            desc: "Latest NEET insights",
          },
          {
            title: "Colleges",
            href: LOGIN_HREF,
            desc: "Explore 900+ institutions",
          },
          {
            title: "Documents",
            href: LOGIN_HREF,
            desc: "Required certificates and forms",
          },
          {
            title: "Community",
            href: LOGIN_HREF,
            desc: "Discuss with students",
          },
          {
            title: "Announcements",
            href: LOGIN_HREF,
            desc: "Official updates and notices",
          },
        ]}
      />
    )}

    {activePanel === "about" && (
      <MegaPanel
        title="ABOUT MBP"
        description="Helping students make confident decisions"
        items={[
          {
            title: "About MBP",
            desc: "Our mission and vision",
          },
          {
            title: "Testimonials",
            desc: "Success stories from students",
          },
          {
            title: "Careers",
            desc: "Join our growing team",
          },
          {
            title: "Contact Us",
            desc: "We'd love to hear from you",
          },
        ]}
      />
    )}

  </AnimatePresence>
</div>

      </header>

      {/* MOBILE DRAWER */}

      <AnimatePresence>

        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              x: "100%",
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: "100%",
            }}
            className="
            fixed
            top-0
            right-0
            h-screen
            w-[90%]
            max-w-sm
            bg-white
            z-[100]
            shadow-2xl
            p-8
          "
          >

            <div className="space-y-6 mt-10">

              <MobileLink href={LOGIN_HREF}>
                Features
              </MobileLink>

              <MobileLink href={LOGIN_HREF}>
                Counselling
              </MobileLink>

              <MobileLink href={LOGIN_HREF}>
                Explore
              </MobileLink>

              <MobileLink>
                Pricing
              </MobileLink>

              <MobileLink>
                About
              </MobileLink>

            </div>

            <div className="mt-12">

              <Link
                href={LOGIN_HREF}
                className="
                block
                text-center
                w-full
                border
                rounded-2xl
                py-3
              "
              >
                Login
              </Link>

              <Link
                href={LOGIN_HREF}
                className="
                block
                text-center
                w-full
                mt-3
                rounded-2xl
                py-3
                text-white
                bg-gradient-to-r
                from-[#00325D]
                to-[#2563EB]
              "
              >
                Start Free
              </Link>

            </div>

          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}

/* COMPONENTS */

function DockItem({
  title,
  onHover,
  href,
}: {
  title: string;
  onHover?: () => void;
  href?: string;
}) {
  const content = (
    <>
      <span
        className="
        absolute
        inset-0
        rounded-full
        bg-[#00325D]/5
        scale-0
        group-hover:scale-100
        transition-transform
        duration-300
      "
      />

      <span className="relative z-10">
        {title}
      </span>
    </>
  );

  const className = `
      relative
      px-2
      py-2
      text-[15px]
      font-medium
      text-slate-700
      hover:text-[#00325D]
      transition-all
      duration-300
      group
    `;

  if (href) {
    return (
      <Link
        href={href}
        onMouseEnter={onHover}
        className={className}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onMouseEnter={onHover}
      className={className}
    >
      {content}
    </button>
  );
}

function MegaPanel({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
items: {
  title: string;
  desc: string;
  href?: string;
}[];
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
        scale: 0.98,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: 10,
        scale: 0.98,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
      absolute
      left-1/2
      -translate-x-1/2
      top-[95px]
      w-[1100px]
      rounded-[32px]
      overflow-hidden
      bg-white/95
      backdrop-blur-3xl
      border
      border-white/50
      shadow-[0_40px_100px_rgba(0,0,0,.12)]
    "
    >
      <div className="grid grid-cols-[1.4fr_.8fr]">

        {/* LEFT */}

        <div className="p-10">

          <div
            className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-slate-400
          "
          >
            {title}
          </div>

          <h3
            className="
            mt-4
            text-3xl
            font-bold
            tracking-tight
          "
          >
            {description}
          </h3>

          <div className="mt-8 space-y-2">

{items.map((item) => (
  <Link
    key={item.title}
    href={item.href || "#"}
    className="
    block
    w-full
    text-left
    rounded-2xl
    px-4
    py-4
    hover:bg-slate-50
    transition-all
  "
  >
    <div className="font-semibold">
      {item.title}
    </div>

    <div
      className="
      text-sm
      text-slate-500
      mt-1
    "
    >
      {item.desc}
    </div>
  </Link>
))}


          </div>

        </div>

        {/* RIGHT */}

        <div
          className="
          bg-gradient-to-br
          from-[#00325D]
          via-[#0A4C91]
          to-[#2563EB]
          p-8
          text-white
          flex
          flex-col
          justify-between
        "
        >

          <div>

            <div className="text-white/70">
              MBP Intelligence
            </div>

            <h3
              className="
              text-2xl
              font-bold
              mt-3
            "
            >
              Predict Smarter
            </h3>

            <p
              className="
              text-sm
              text-white/70
              mt-3
            "
            >
              AI powered counselling
              insights for every rank.
            </p>

          </div>

          <div
            className="
            rounded-3xl
            bg-white/10
            backdrop-blur-xl
            p-6
          "
          >

            <div className="text-white/60 text-sm">
              Admission Chance
            </div>

            <div
              className="
              text-5xl
              font-bold
              mt-2
            "
            >
              82%
            </div>

            <div className="mt-4 text-sm">
              Recommended College
            </div>

            <div className="font-medium mt-1">
              AIIMS Bilaspur
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

function MobileLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href?: string;
}) {
  const className = `
      text-lg
      font-medium
      border-b
      pb-3
    `;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <div className={className}>
      {children}
    </div>
  );
}
