"use client";

/**
 * COURSE CATALOG — the entry point into the learning flow (brief Section 2).
 *
 * Four real courses from the content file. Nothing here is invented: module
 * counts, runtimes and question totals are all derived from the data.
 */

import Link from "next/link";
import { motion } from "motion/react";
import { CourseShell } from "@/components/course/CourseShell";
import { PersistenceNotice } from "@/components/course/PersistenceNotice";
import { Badge } from "@/components/ui/Badge";
import { ArrowRightIcon, ChecklistIcon, ClockIcon } from "@/components/ui/Icon";
import { TickProgress } from "@/components/ui/TickProgress";
import {
  courses,
  durationsAreUnverified,
  getCourseQuestionCount,
  getCourseRuntimeSeconds,
  getCourseStructure,
} from "@/lib/content";
import { formatMinutes } from "@/lib/format";
import { useLearnerProgress } from "@/lib/progress-provider";
import { getCourseProgress } from "@/lib/progress-selectors";
import { GamifiedBar } from "@/components/dashboard/GamifiedBar";

export function CourseCatalog() {
  const { state, status } = useLearnerProgress();
  const loading = status === "loading";
  const estimated = durationsAreUnverified();

  const totalModules = courses.reduce(
    (total, course) => total + (getCourseStructure(course.id)?.modules.length ?? 0),
    0,
  );
  const totalMinutes = courses.reduce(
    (total, course) => total + Math.round(getCourseRuntimeSeconds(course.id) / 60),
    0,
  );

  return (
    <CourseShell chrome="full">
      <GamifiedBar />
      <PersistenceNotice />

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary-strong via-primary to-[#0d3330] p-8 sm:p-10 text-white shadow-raised">
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -left-12 -bottom-12 h-64 w-64 rounded-full bg-primary-tint/10 blur-3xl" />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent-tint backdrop-blur-md border border-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Clinical Education Platform
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Dialysis care, taught one measured step at a time.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-surface/80 sm:text-base">
            Watch interactive lessons, master clinical scenarios through knowledge checks, and build true procedural confidence.
          </p>

          {/* Platform stats */}
          <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-md">
            <div className="rounded-xl bg-white/10 p-3 backdrop-blur-md border border-white/10">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-surface/70">Courses</dt>
              <dd className="numeric mt-0.5 text-2xl font-bold text-white">{courses.length}</dd>
            </div>
            <div className="rounded-xl bg-white/10 p-3 backdrop-blur-md border border-white/10">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-surface/70">Lessons</dt>
              <dd className="numeric mt-0.5 text-2xl font-bold text-white">{totalModules}</dd>
            </div>
            <div className="rounded-xl bg-white/10 p-3 backdrop-blur-md border border-white/10">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-surface/70">Runtime</dt>
              <dd className="numeric mt-0.5 text-2xl font-bold text-white">~{totalMinutes}m</dd>
            </div>
          </div>
        </div>
      </section>

      {/* Course grid */}
      <section className="pt-10">
        <h2 className="text-2xl font-bold text-ink">Your Learning Dashboard</h2>
        <p className="mt-1 text-sm text-muted">Continue where you left off, or start a new course.</p>
        <div className="mb-5" />

        <motion.ul 
          className="grid gap-5 md:grid-cols-2"
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          animate="show"
        >
          {courses.map((course, courseIndex) => {
            const structure = getCourseStructure(course.id);
            if (!structure) return null;

            const progress = getCourseProgress(state, course.id);
            const runtime = getCourseRuntimeSeconds(course.id);
            const questionCount = getCourseQuestionCount(course.id);
            const ghostCount = Math.max(
              0,
              progress.nominalModules - progress.availableModules,
            );
            const started = !loading && progress.completedModules > 0;
            const percentDone = loading ? 0 : progress.percentComplete;

            return (
              <motion.li 
                key={course.id} 
                className="min-w-0"
                variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } } }}
              >
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-white p-1 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-raised">
                  {/* Internal container */}
                  <div className="flex h-full flex-col rounded-xl bg-gradient-to-b from-white to-slate-50/50 p-5">
                    {/* Course number stripe */}
                    <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                      <span className="numeric flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                        0{courseIndex + 1}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Course {courseIndex + 1}
                      </span>
                      {structure.isContentIncomplete ? (
                        <Badge tone="outline" className="ml-auto shrink-0 border-amber-200 bg-amber-50 text-amber-800">
                          <span className="numeric">
                            {structure.modules.length}/
                            {structure.nominalModuleCount}
                          </span>
                          <span className="ml-1 text-muted">available</span>
                        </Badge>
                      ) : null}
                    </div>

                    {/* Body */}
                    <div className="mt-4 flex flex-1 flex-col">
                      <h3 className="text-xl font-bold leading-snug text-ink group-hover:text-primary transition-colors">
                        <Link
                          href={`/courses/${course.id}`}
                          className="after:absolute after:inset-0 after:rounded-2xl"
                        >
                          {course.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                        {course.description}
                      </p>

                      {/* Metadata row */}
                      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1">
                          <ClockIcon className="h-3.5 w-3.5 text-slate-700" />
                          <span className="numeric">
                            {estimated ? "~" : ""}
                            {formatMinutes(runtime)}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1">
                          <ChecklistIcon className="h-3.5 w-3.5 text-slate-700" />
                          <span>
                            <span className="numeric">{questionCount}</span>{" "}
                            questions
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1">
                          <span className="numeric">{structure.modules.length}</span>{" "}
                          {structure.modules.length === 1 ? "lesson" : "lessons"}
                        </span>
                      </div>
                    </div>

                    {/* Progress footer */}
                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <TickProgress
                          className="flex-1"
                          label={`${course.title} progress`}
                          value={loading ? 0 : progress.completedModules}
                          max={progress.availableModules}
                          ghostCount={ghostCount}
                          size="sm"
                          valueText={
                            loading
                              ? "Loading progress"
                              : `${progress.completedModules} of ${progress.availableModules} lessons complete`
                          }
                        />
                        <span className="numeric shrink-0 text-xs font-bold text-slate-700">
                          {loading ? "—" : `${percentDone}%`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-primary-strong">
                          {started ? "Continue Learning" : "Start Course"}
                          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                        <span className="h-2 w-2 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>

        {estimated ? (
          <p className="mt-8 max-w-2xl border-t border-border pt-5 text-xs leading-relaxed text-muted">
            Lesson durations marked with{" "}
            <span className="numeric text-ink">~</span> are estimated from each
            lesson&apos;s transcript and have not been verified against the source
            video. Run{" "}
            <code className="numeric rounded-[4px] bg-sunken px-1 py-0.5 text-[0.7rem] text-ink">
              npm run fetch:durations
            </code>{" "}
            with a YouTube API key to replace them with exact times.
          </p>
        ) : null}
      </section>
    </CourseShell>
  );
}

