"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Bars, Xmark } from "@gravity-ui/icons";
import Link from "next/link";
import Image from "next/image";

import hirelooplogo from "@/assets/images/logo.png";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import {Dropdown} from "@heroui/react";

const navItems = [
  { name: "Browse Jobs", href: "/jobs" },
  { name: "Company", href: "/company" },
  { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const Router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  const firstLetter = user?.name?.slice(0, 1).toUpperCase() || "U";

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out successfully");
          Router.push("/signin");
          Router.refresh();
        },
      },
    });
  };

  return (
    <nav className="w-full fixed top-0 bg-black px-4 py-3 z-11">
      <div className="mx-auto w-full max-w-300">
        <div className="relative flex h-13.5 items-center justify-between rounded-xl bg-[#202020] px-4 sm:px-5">
          {/* Logo */}
          <Link href="/" className="flex w-25 items-center">
            <Image
              src={hirelooplogo}
              alt="Hireloop"
              width={100}
              height={100}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center md:flex">
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-[13px] text-white/60 transition hover:text-white"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="mx-6 h-5 w-px bg-white/15" />

            {/* Auth Section */}
            {isPending ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-20 animate-pulse rounded bg-white/10" />
                <div className="h-8 w-8 animate-pulse rounded-full bg-white/10" />
              </div>
            ) : user ? (
              <div className="flex items-center gap-2">
                <p className="max-w-37.5 truncate text-sm text-white">
                  {user.name}
                </p>

                <div>
                  <Dropdown>
                    <Dropdown.Trigger>
                      <Button isIconOnly aria-label="Menu" variant="secondary">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5b4df6] text-sm font-medium text-white">
                          {firstLetter}
                        </div>
                      </Button>
                    </Dropdown.Trigger>

                    <Dropdown.Popover
                      placement="bottom end"
                      className="rounded-lg border border-white/10 bg-black text-white p-1 shadow-xl hover:bg-black"
                    >
                      <Dropdown.Menu
                        onAction={(key) => console.log(`Selected: ${key}`)}
                      >
                        <Dropdown.Section>
                          <Dropdown.Item
                            id="dashboard"
                            textValue="dashboard"
                            className="hover:bg-transparent data-[hovered]:bg-transparent cursor-pointer"
                          >
                            <Link
                              href="/dashboard/recruiter"
                              className="block w-full cursor-pointer"
                            >
                              Dashboard
                            </Link>
                          </Dropdown.Item>

                          <Dropdown.Item
                            id="logout"
                            textValue="logout"
                            className="hover:bg-transparent data-[hovered]:bg-transparent cursor-pointer"
                          >
                            <p
                              onClick={handleLogout}
                              className="w-full text-left font-bold text-[#8b72ff] cursor-pointer"
                            >
                              Sign Out
                            </p>
                          </Dropdown.Item>
                        </Dropdown.Section>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-7">
                <Link
                  href="/signin"
                  className="text-[13px] text-[#8b72ff] transition hover:text-[#a594ff]"
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  className="rounded-lg bg-[#5b4df6] px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#685aff]"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            isIconOnly
            variant="light"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onPress={() => setIsOpen((prev) => !prev)}
            className="min-w-0 text-white md:hidden"
          >
            {isOpen ? (
              <Xmark width={20} height={20} />
            ) : (
              <Bars width={20} height={20} />
            )}
          </Button>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="absolute left-0 right-0 top-15.5 z-50 rounded-xl border border-white/10 bg-[#202020] p-4 shadow-2xl md:hidden">
              <div className="flex flex-col">
                {/* Navigation Links */}
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg px-3 py-3 text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/dashboard/recruiter"
                  className="rounded-lg px-3 py-3 text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-3 text-left text-[#8b72ff] font-bold transition hover:bg-white/5 hover:text-white"
                >
                  Sign Out
                </button>

                <div className="my-2 h-px bg-white/10" />

                {/* Mobile Auth */}
                {isPending ? (
                  <div className="px-3 py-3">
                    <div className="h-4 w-24 animate-pulse rounded bg-white/10" />
                  </div>
                ) : user ? (
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5b4df6] text-sm font-medium text-white">
                      {firstLetter}
                    </div>
                    <p className="max-w-37.5 truncate text-sm text-white">
                      {user.name}
                    </p>
                  </div>
                ) : (
                  <>
                    <Link
                      href="/signin"
                      onClick={() => setIsOpen(false)}
                      className="rounded-lg px-3 py-3 text-sm text-[#8b72ff] transition hover:bg-white/5"
                    >
                      Sign In
                    </Link>

                    <Link
                      href="/signup"
                      onClick={() => setIsOpen(false)}
                      className="mt-2 w-full rounded-lg bg-[#5b4df6] px-3 py-2.5 text-center text-sm text-white transition hover:bg-[#685aff]"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
