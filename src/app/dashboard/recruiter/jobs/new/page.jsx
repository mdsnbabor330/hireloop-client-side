"use client";

import { useState } from "react";
import {
  Form,
  Fieldset,
  TextField,
  TextArea,
  Select,
  Label,
  Input,
  ListBox,
  Button,
} from "@heroui/react";

import {
  FaBuilding,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaGlobe,
  FaMoneyBillWave,
} from "react-icons/fa";

const inputClass =
  "mt-1 w-full rounded-lg border border-white/10 bg-[#1b1b1e] text-white shadow-none outline-none placeholder:text-white/30 focus:border-[#6547f5] focus:ring-0";

const textAreaClass =
  "mt-1 w-full rounded-lg border border-white/10 bg-[#1b1b1e] text-white shadow-none outline-none placeholder:text-white/30 focus:border-[#6547f5] focus:ring-0";

const selectTriggerClass =
  "mt-1 w-full rounded-lg border border-white/10 bg-[#1b1b1e] text-white shadow-none";

export default function PostJobPage() {
  const [remote, setRemote] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const jobData = {
      jobTitle: formData.get("jobTitle"),
      category: formData.get("category"),
      jobType: formData.get("jobType"),

      companyName: formData.get("companyName"),

      location: {
        city: remote ? null : formData.get("city"),
        country: remote ? null : formData.get("country"),
        remote,
      },

      deadline: formData.get("deadline"),

      salary: {
        min: formData.get("minSalary"),
        max: formData.get("maxSalary"),
        currency: formData.get("currency"),
      },

      responsibilities: formData.get("responsibilities"),
      requirements: formData.get("requirements"),
      benefits: formData.get("benefits"),

      status: "active",
    };

    console.log("Job Data:", jobData);
  };

  return (
    <main className="min-h-screen bg-[#0d0d0f] px-4 py-6 text-white sm:px-6 lg:px-8 rounded-2xl ">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">
              Post a New Job
            </h1>

            <p className="mt-1 text-sm text-white/40">
              Fill in the position specifications to attract qualified talent.
            </p>
          </div>
        </div>

        <Form id="job-form" onSubmit={handleSubmit} className="space-y-5">
          {/* =========================
              1. BASIC INFORMATION
          ========================= */}
          <Fieldset className="rounded-xl border border-white/10 bg-[#131315] p-5 sm:p-6">
            <Fieldset.Legend className="mb-5 text-sm font-semibold text-white">
              <span className="mr-2 text-[#7257ff]">●</span>
              1. Basic Information
            </Fieldset.Legend>

            <Fieldset.Group className="space-y-5">
              {/* Job Title */}
              <TextField name="jobTitle" isRequired>
                <Label className="text-xs font-medium text-white/70">
                  Job Title
                </Label>

                <Input
                  name="jobTitle"
                  placeholder="Frontend Developer"
                  className={inputClass}
                />
              </TextField>

              {/* Company + Category */}
              <div className="grid gap-4 md:grid-cols-2">
                {/* Company */}
                <TextField name="companyName" isRequired isReadOnly>
                  <Label className="flex items-center gap-2 text-xs font-medium text-white/70">
                    <FaBuilding className="text-white/40" />
                    Company Name
                  </Label>

                  <Input
                    name="companyName"
                    value="HirePulse Network"
                    readOnly
                    className={inputClass}
                  />
                </TextField>

                {/* Category */}
                <Select name="category" isRequired>
                  <Label className="text-xs font-medium text-white/70">
                    Job Category
                  </Label>

                  <Select.Trigger className={selectTriggerClass}>
                    <Select.Value placeholder="Select category" />
                    <Select.Indicator className="text-white/40" />
                  </Select.Trigger>

                  <Select.Popover className="border border-white/10 bg-[#18181b] text-white">
                    <ListBox className="bg-[#18181b] text-white">
                      <ListBox.Item id="Engineering & Tech">
                        <Label className="text-white">Engineering & Tech</Label>
                        <ListBox.ItemIndicator />
                      </ListBox.Item>

                      <ListBox.Item id="Design">
                        <Label className="text-white">Design</Label>
                        <ListBox.ItemIndicator />
                      </ListBox.Item>

                      <ListBox.Item id="Marketing">
                        <Label className="text-white">Marketing</Label>
                        <ListBox.ItemIndicator />
                      </ListBox.Item>

                      <ListBox.Item id="Sales">
                        <Label className="text-white">Sales</Label>
                        <ListBox.ItemIndicator />
                      </ListBox.Item>

                      <ListBox.Item id="Finance">
                        <Label className="text-white">Finance</Label>
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>

              {/* Job Type */}
              <Select name="jobType" defaultValue="Full-time" isRequired>
                <Label className="text-xs font-medium text-white/70">
                  Job Type
                </Label>

                <Select.Trigger className={selectTriggerClass}>
                  <Select.Value />
                  <Select.Indicator className="text-white/40" />
                </Select.Trigger>

                <Select.Popover className="border border-white/10 bg-[#18181b]">
                  <ListBox className="bg-[#18181b]">
                    <ListBox.Item id="Full-time">
                      <Label className="text-white">Full-time</Label>
                      <ListBox.ItemIndicator />
                    </ListBox.Item>

                    <ListBox.Item id="Part-time">
                      <Label className="text-white">Part-time</Label>
                      <ListBox.ItemIndicator />
                    </ListBox.Item>

                    <ListBox.Item id="Contract">
                      <Label className="text-white">Contract</Label>
                      <ListBox.ItemIndicator />
                    </ListBox.Item>

                    <ListBox.Item id="Internship">
                      <Label className="text-white">Internship</Label>
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>
            </Fieldset.Group>
          </Fieldset>

          {/* =========================
              2. LOCATION
          ========================= */}
          <Fieldset className="rounded-xl border border-white/10 bg-[#131315] p-5 sm:p-6">
            <Fieldset.Legend className="mb-5 text-sm font-semibold text-white">
              <span className="mr-2 text-[#7257ff]">●</span>
              2. Location, Compensation & Timeline
            </Fieldset.Legend>

            <Fieldset.Group className="space-y-5">
              {/* Remote */}
              <div className="flex items-center justify-between rounded-xl bg-[#1b1b1e] p-4">
                <div className="flex items-center gap-3">
                  <FaGlobe className="text-[#7257ff]" />

                  <div>
                    <p className="text-sm font-medium text-white">
                      Remote Work Allowed
                    </p>

                    <p className="mt-1 text-xs text-white/30">
                      Enable worldwide or distributed applications
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setRemote(!remote)}
                  aria-label="Toggle remote work"
                  className={`relative h-6 w-11 rounded-full transition ${
                    remote ? "bg-[#6547f5]" : "bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      remote ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              {/* City + Country */}
              <div className="grid gap-4 md:grid-cols-2">
                <TextField name="city" isRequired={!remote} isDisabled={remote}>
                  <Label className="flex items-center gap-2 text-xs font-medium text-white/70">
                    <FaMapMarkerAlt className="text-white/40" />
                    City
                  </Label>

                  <Input
                    name="city"
                    placeholder="New York"
                    disabled={remote}
                    className={inputClass}
                  />
                </TextField>

                <TextField
                  name="country"
                  isRequired={!remote}
                  isDisabled={remote}
                >
                  <Label className="text-xs font-medium text-white/70">
                    Country
                  </Label>

                  <Input
                    name="country"
                    placeholder="United States"
                    disabled={remote}
                    className={inputClass}
                  />
                </TextField>
              </div>

              {/* Deadline */}
              <TextField name="deadline" isRequired>
                <Label className="flex items-center gap-2 text-xs font-medium text-white/70">
                  <FaCalendarAlt className="text-white/40" />
                  Application Deadline
                </Label>

                <Input type="date" name="deadline" className={inputClass} />
              </TextField>

              {/* Salary */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <FaMoneyBillWave className="text-white/40" />

                  <span className="text-xs font-medium text-white/70">
                    Salary Range
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <TextField name="minSalary">
                    <Label className="text-xs text-white/40">Min Salary</Label>

                    <Input
                      type="number"
                      name="minSalary"
                      placeholder="2500"
                      className={inputClass}
                    />
                  </TextField>

                  <TextField name="maxSalary">
                    <Label className="text-xs text-white/40">Max Salary</Label>

                    <Input
                      type="number"
                      name="maxSalary"
                      placeholder="4000"
                      className={inputClass}
                    />
                  </TextField>

                  <Select name="currency" defaultValue="USD">
                    <Label className="text-xs text-white/40">Currency</Label>

                    <Select.Trigger className={selectTriggerClass}>
                      <Select.Value />
                      <Select.Indicator className="text-white/40" />
                    </Select.Trigger>

                    <Select.Popover className="border border-white/10 bg-[#18181b]">
                      <ListBox className="bg-[#18181b]">
                        <ListBox.Item id="USD">
                          <Label className="text-white">USD</Label>
                          <ListBox.ItemIndicator />
                        </ListBox.Item>

                        <ListBox.Item id="EUR">
                          <Label className="text-white">EUR</Label>
                          <ListBox.ItemIndicator />
                        </ListBox.Item>

                        <ListBox.Item id="GBP">
                          <Label className="text-white">GBP</Label>
                          <ListBox.ItemIndicator />
                        </ListBox.Item>

                        <ListBox.Item id="BDT">
                          <Label className="text-white">BDT</Label>
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>
                </div>
              </div>
            </Fieldset.Group>
          </Fieldset>

          {/* =========================
              3. RESPONSIBILITIES
          ========================= */}
          <Fieldset className="rounded-xl border border-white/10 bg-[#131315] p-5 sm:p-6">
            <Fieldset.Legend className="mb-5 text-sm font-semibold text-white">
              <span className="mr-2 text-[#7257ff]">●</span>
              3. Responsibilities & Requirements
            </Fieldset.Legend>

            <Fieldset.Group className="space-y-5">
              {/* Responsibilities */}
              <TextField name="responsibilities" isRequired>
                <Label className="text-xs font-medium text-white/70">
                  Key Responsibilities
                </Label>

                <TextArea
                  name="responsibilities"
                  rows={6}
                  placeholder="Describe the main responsibilities and tasks..."
                  className={textAreaClass}
                />
              </TextField>

              {/* Requirements */}
              <TextField name="requirements" isRequired>
                <Label className="text-xs font-medium text-white/70">
                  Qualifications & Requirements
                </Label>

                <TextArea
                  name="requirements"
                  rows={6}
                  placeholder="List the skills, experience, education and qualifications..."
                  className={textAreaClass}
                />
              </TextField>

              {/* Benefits */}
              <TextField name="benefits">
                <Label className="text-xs font-medium text-white/70">
                  Benefits
                  <span className="ml-2 text-white/25">Optional</span>
                </Label>

                <TextArea
                  name="benefits"
                  rows={5}
                  placeholder="Health insurance, remote work, paid leave..."
                  className={textAreaClass}
                />
              </TextField>
            </Fieldset.Group>
          </Fieldset>

          {/* Bottom Publish */}
          <div className="flex justify-end border-t border-white/10 pt-5">
            <Button
              type="submit"
              className="rounded-xl bg-[#6547f5] px-6 font-medium text-white hover:bg-[#7359f7]"
            >
              Publish Job
            </Button>
          </div>
        </Form>
      </div>
    </main>
  );
}
