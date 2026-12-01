"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { toast } from "react-toastify";

import {
  Form,
  Button,
  InputGroup,
  TextField,
  Label,
  Checkbox,
} from "@heroui/react";

import {
  FaUser,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";

import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const handleSignin = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    console.log("Form Data:", data);

    const { data: res, error } = await authClient.signIn.email({
      email: data.email,
      password: data.password,
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    if (res) {
      toast.success("Sign in successful");

      redirect("/");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">

        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5b4df6]/10 blur-[140px]" />

        <div className="relative z-10 w-full max-w-[430px]">

          {/* Card */}
          <div className="rounded-2xl border border-white/10 bg-[#0b0b0b]/90 p-6 shadow-[0_0_80px_rgba(91,77,246,0.08)] backdrop-blur-xl sm:p-8">

            {/* Heading */}
            <div className="text-center">
              <h1 className="text-2xl font-semibold tracking-[-0.8px] text-white">
                Welcome back
              </h1>

              <p className="mt-2 text-xs leading-5 text-white/40">
                Sign in to your HireLoop account.
              </p>
            </div>

            {/* Form */}
            <Form
              onSubmit={handleSignin}
              validationBehavior="native"
              className="mt-7 flex flex-col gap-4"
            >

              {/* Email */}
              <TextField
                name="email"
                type="email"
                isRequired
                fullWidth
              >
                <Label className="mb-1 text-[11px] font-medium text-white/60">
                  Email Address
                </Label>

                <InputGroup
                  variant="secondary"
                  fullWidth
                  className="h-11 rounded-lg border border-white/10 bg-[#111111] shadow-none"
                >
                  <InputGroup.Prefix>
                    <FaUser
                      size={14}
                      className="text-white/30"
                    />
                  </InputGroup.Prefix>

                  <InputGroup.Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="text-xs text-white placeholder:text-white/30"
                  />
                </InputGroup>
              </TextField>

              {/* Password */}
              <TextField
                name="password"
                type="password"
                isRequired
                fullWidth
              >
                <Label className="mb-1 text-[11px] font-medium text-white/60">
                  Password
                </Label>

                <InputGroup
                  variant="secondary"
                  fullWidth
                  className="h-11 rounded-lg border border-white/10 bg-[#111111] shadow-none"
                >
                  <InputGroup.Prefix>
                    <FaLock
                      size={14}
                      className="text-white/30"
                    />
                  </InputGroup.Prefix>

                  <InputGroup.Input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    minLength={8}
                    maxLength={128}
                    className="text-xs text-white placeholder:text-white/30"
                  />
                </InputGroup>
              </TextField>

              {/* Remember / Terms */}
              <Checkbox
                name="checkbox"
                value="on"
                className="mt-1"
              >
                <Checkbox.Content className="items-start gap-2">

                  <Checkbox.Control className="mt-0.5 size-3 rounded-[3px] border-white/20">
                    <Checkbox.Indicator />
                  </Checkbox.Control>

                  <span className="text-[10px] leading-4 text-white/35">
                    I agree to the{" "}
                    <Link
                      href="/terms"
                      className="text-white/60 transition hover:text-white"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-white/60 transition hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>

                </Checkbox.Content>
              </Checkbox>

              {/* Sign In Button */}
              <Button
                type="submit"
                className="group mt-2 h-11 w-full rounded-lg bg-[#5b4df6] text-xs font-medium text-white shadow-[0_0_25px_rgba(91,77,246,0.25)] transition hover:bg-[#6b5dfb]"
              >
                Sign In

                <FaArrowRight
                  size={14}
                  className="ml-1 transition-transform group-hover:translate-x-1"
                />
              </Button>
            </Form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/8" />

              <span className="text-[10px] text-white/25">
                OR
              </span>

              <div className="h-px flex-1 bg-white/8" />
            </div>

            {/* Sign Up */}
            <p className="text-center text-[11px] text-white/35">
              Don`t have an account?{" "}
              <Link
                href="/signup"
                className="font-medium text-white/70 transition hover:text-white"
              >
                Sign up
              </Link>
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}