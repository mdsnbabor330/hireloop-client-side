"use client";

import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
  Form,
  Button,
  Input,
  InputGroup,
  TextField,
  Label,
  Checkbox,
  Radio,
  RadioGroup,
} from "@heroui/react";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";

import { authClient } from "@/lib/auth-client";
import { useState } from "react";

export default function SignUpPage() {

  const[role, setRole] = useState();

  const handleSignup = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = Object.fromEntries(formData.entries());

    console.log("Form Data:", data,role);

    const { data: res, error } = await authClient.signUp.email({
      name: data.fullname,
      email: data.email,
      password: data.password,
      phone: data.phone,
      role: role,
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message);
      return;
    }
    if (res) {
      toast.success("Account created successfully!");
      redirect("/");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white mt-10">
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5b4df6]/10 blur-[140px]" />

        <div className="relative z-10 w-full max-w-107.5">
          {/* Card */}
          <div className="rounded-2xl border border-white/10 bg-[#0b0b0b]/90 p-6 shadow-[0_0_80px_rgba(91,77,246,0.08)] backdrop-blur-xl sm:p-8">
            {/* Heading */}
            <div className="text-center">
              <h1 className="text-2xl font-semibold tracking-[-0.8px] text-white">
                Create your account
              </h1>

              <p className="mt-2 text-xs leading-5 text-white/40">
                Join HireLoop and find your next opportunity.
              </p>
            </div>

            {/* HeroUI v3 Form */}
            <Form
              onSubmit={handleSignup}
              validationBehavior="native"
              className="mt-7 flex flex-col gap-4"
            >
              {/* Full Name */}
              <TextField name="fullname" type="text" isRequired fullWidth>
                <Label className="mb-1 text-[11px] font-medium text-white/60">
                  Full Name
                </Label>

                <InputGroup
                  variant="secondary"
                  fullWidth
                  className="h-11 rounded-lg border border-white/10 bg-[#111111] shadow-none"
                >
                  <InputGroup.Prefix>
                    <FaUser size={14} className="text-white/30" />
                  </InputGroup.Prefix>

                  <InputGroup.Input
                    type="text"
                    name="fullname"
                    placeholder="Enter your full name"
                    className="text-xs text-white placeholder:text-white/30"
                  />
                </InputGroup>
              </TextField>

              {/* Email */}
              <TextField name="email" type="email" isRequired fullWidth>
                <Label className="mb-1 text-[11px] font-medium text-white/60">
                  Email Address
                </Label>

                <InputGroup
                  variant="secondary"
                  fullWidth
                  className="h-11 rounded-lg border border-white/10 bg-[#111111] shadow-none"
                >
                  <InputGroup.Prefix>
                    <FaEnvelope size={14} className="text-white/30" />
                  </InputGroup.Prefix>

                  <InputGroup.Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="text-xs text-white placeholder:text-white/30"
                  />
                </InputGroup>
              </TextField>

              {/* Phone */}
              <TextField name="phone" type="tel" isRequired fullWidth>
                <Label className="mb-1 text-[11px] font-medium text-white/60">
                  Phone Number
                </Label>

                <InputGroup
                  variant="secondary"
                  fullWidth
                  className="h-11 rounded-lg border border-white/10 bg-[#111111] shadow-none"
                >
                  <InputGroup.Prefix>
                    <FaPhone size={14} className="text-white/30" />
                  </InputGroup.Prefix>

                  <InputGroup.Input
                    type="tel"
                    name="phone"
                    placeholder="+880 1XXXXXXXXX"
                    className="text-xs text-white placeholder:text-white/30"
                  />
                </InputGroup>
              </TextField>

              {/* Password */}
              <TextField name="password" type="password" isRequired fullWidth>
                <Label className="mb-1 text-[11px] font-medium text-white/60">
                  Password
                </Label>

                <InputGroup
                  variant="secondary"
                  fullWidth
                  className="h-11 rounded-lg border border-white/10 bg-[#111111] shadow-none"
                >
                  <InputGroup.Prefix>
                    <FaLock size={14} className="text-white/30" />
                  </InputGroup.Prefix>

                  <InputGroup.Input
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    minLength={8}
                    maxLength={128}
                    className="text-xs text-white placeholder:text-white/30"
                  />
                </InputGroup>
              </TextField>

              {/* Role Selection */}
              <div className="flex flex-col gap-4 ">
                <Label className="mb-1 text-[11px] font-medium text-white/60">
                  Role Selection
                </Label>
                <RadioGroup
                  defaultValue="jobseeker"
                  name="role"
                  onChange={(value) => setRole(value)}
                  orientation="horizontal"
                >
                  <Radio value="jobseeker">
                    <Radio.Content className="text-white/60">
                      <Radio.Control>
                        <Radio.Indicator />
                      </Radio.Control>
                      Job Seeker
                    </Radio.Content>
                  </Radio>
                  <Radio value="recruiter">
                    <Radio.Content className="text-white/60">
                      <Radio.Control>
                        <Radio.Indicator />
                      </Radio.Control>
                      Recruiter
                    </Radio.Content>
                  </Radio>
                </RadioGroup>
              </div>

              {/* Create Account */}
              <Button
                type="submit"
                className="group mt-2 h-11 w-full rounded-lg bg-[#5b4df6] text-xs font-medium text-white shadow-[0_0_25px_rgba(91,77,246,0.25)] transition hover:bg-[#6b5dfb]"
              >
                Create Account
                <FaArrowRight
                  size={14}
                  className="ml-1 transition-transform group-hover:translate-x-1"
                />
              </Button>
            </Form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/8" />

              <span className="text-[10px] text-white/25">OR</span>

              <div className="h-px flex-1 bg-white/8" />
            </div>

            {/* Login */}
            <p className="text-center text-[11px] text-white/35">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="font-medium text-white/70 transition hover:text-white"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
