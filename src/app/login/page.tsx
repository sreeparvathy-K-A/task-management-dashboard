"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [name, setName] = useState("");

  const handleLogin = () => {
    if (!name.trim()) return;

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userName", name);
    router.push("/dashboard");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#f8f5ed_0%,#eef6fb_45%,#f7fbf8_100%)] dark:bg-[linear-gradient(145deg,#020617_0%,#0b1120_42%,#111827_100%)]" />
      <div className="absolute top-10 left-8 -z-10 h-40 w-40 rounded-full bg-sky-200/35 blur-3xl dark:bg-sky-500/30" />
      <div className="absolute right-10 bottom-10 -z-10 h-56 w-56 rounded-full bg-emerald-200/35 blur-3xl dark:bg-emerald-500/20" />

      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="max-w-xl space-y-5">
          <div className="space-y-4">
            <h1 className="text-4xl leading-tight font-semibold text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-50">
              Plan, track, and complete your work with a clean dashboard.
            </h1>
            <p className="max-w-lg text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
              A simple and responsive task management app.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-300">
            <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1.5 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/70">
              Responsive layout
            </span>
            <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1.5 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/70">
              Fast task updates
            </span>
            <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1.5 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/70">
              Clean interactions
            </span>
          </div>
        </section>

        <Card className="w-full border-white/70 bg-white/85 shadow-xl shadow-slate-300/30 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 dark:shadow-black/40">
          <CardHeader className="space-y-3">
            <div className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium tracking-[0.2em] text-slate-500 uppercase dark:bg-slate-900 dark:text-slate-200">
              Welcome back
            </div>
            <div className="space-y-1">
              <CardTitle className="text-3xl text-slate-900 dark:text-slate-50">Sign in</CardTitle>
              <CardDescription className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                Enter your name to access the dashboard.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <Button className="h-10 w-full gap-2" onClick={handleLogin}>
              Get Started
              <ArrowRight className="size-4" />
            </Button>

            <p className="text-center text-sm text-slate-500 dark:text-slate-400">
              Use your name to personalize your dashboard experience.
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
