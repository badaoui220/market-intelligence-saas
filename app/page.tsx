"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Brain,
  Target,
  Zap,
  Check,
  ArrowRight,
  BarChart3,
  Users,
  Globe,
  Sparkles,
  Shield,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  const [email, setEmail] = useState("");

  // Helpers to avoid dynamic Tailwind class names
  const colorBg = (c: string) =>
    (({
      blue: "bg-blue-100 dark:bg-blue-500/20",
      purple: "bg-purple-100 dark:bg-purple-500/20",
      emerald: "bg-emerald-100 dark:bg-emerald-500/20",
      orange: "bg-orange-100 dark:bg-orange-500/20",
      indigo: "bg-indigo-100 dark:bg-indigo-500/20",
      teal: "bg-teal-100 dark:bg-teal-500/20",
      gray: "bg-slate-100 dark:bg-white/10",
    } as Record<string, string>)[c] || "bg-slate-100 dark:bg-white/10");

  const colorText = (c: string) =>
    (({
      blue: "text-blue-600 dark:text-blue-400",
      purple: "text-purple-600 dark:text-purple-400",
      emerald: "text-emerald-600 dark:text-emerald-400",
      orange: "text-orange-600 dark:text-orange-400",
      indigo: "text-indigo-600 dark:text-indigo-400",
      teal: "text-teal-600 dark:text-teal-400",
      gray: "text-slate-700 dark:text-gray-300",
    } as Record<string, string>)[c] || "text-slate-700 dark:text-gray-300");

  const handleGetStarted = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/login?email=${encodeURIComponent(email)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-200/20 dark:border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <span className="text-2xl font-bold text-slate-900 dark:text-white">
                MarketPulse AI
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Pricing
              </a>
              <a
                href="#testimonials"
                className="text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Testimonials
              </a>
              <ThemeToggle />
              <Link
                href="/login"
                className="text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                href="/login"
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-36 pb-24 px-4 overflow-hidden">
        {/* Subtle background glow */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full bg-blue-500/10 dark:bg-blue-500/20 blur-3xl opacity-60" />
        <div className="max-w-7xl mx-auto text-center relative">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full mb-8 border border-blue-200/50 dark:border-blue-500/30">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">
                AI-Powered Market Intelligence
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-slate-900 dark:text-white mb-6">
              Turn Market Insights Into
              <span className="text-blue-600 dark:text-blue-400">
                {" "}
                Million-Dollar Decisions
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
          >
            <p className="text-xl text-slate-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
              Validate business ideas, analyze competitors, and uncover revenue
              opportunities with AI-powered market research. Make data-driven
              decisions in minutes, not months.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <form
              onSubmit={handleGetStarted}
              className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-8"
            >
              <div className="flex-1">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="h-12 bg-white/80 dark:bg-white/10 border-slate-200/50 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 backdrop-blur-sm"
                  required
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-12 px-6 rounded-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold transition-colors shadow-lg"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </form>
            <div className="flex items-center justify-center space-x-2 text-slate-500 dark:text-gray-400">
              <span className="text-sm">They trust us</span>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <span className="text-sm">4.9</span>
            </div>
          </motion.div>

          <p className="text-slate-500 dark:text-gray-400 text-sm">
            🎉 7-day free trial • No credit card required • Cancel anytime
          </p>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "50K+", label: "Market Reports Generated" },
              { number: "10K+", label: "Active Users" },
              { number: "95%", label: "Customer Satisfaction" },
              { number: "$2.5M", label: "Revenue Unlocked" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-600 dark:text-gray-400 text-sm">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's slowing you down? */}
      <section id="problems" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 dark:text-white mb-4 tracking-tight">
              What's slowing you down?
            </h2>
            <p className="text-xl text-slate-600 dark:text-gray-300">
              Let's uncover what's really blocking your growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Your to‑do list keeps growing.",
                description:
                  "Tasks pile up and priorities blur. Opportunities get missed.",
              },
              {
                title: "You start your day without a clear plan.",
                description:
                  "Everything feels urgent, nothing gets done. Strategy suffers.",
              },
              {
                title: "You're constantly switching tools.",
                description:
                  "Data here, reminders there — it's all fragmented and slow.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl p-6 shadow-lg">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How we turn chaos into clarity */}
      <section id="clarity" className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 dark:text-white mb-4 tracking-tight">
              How MarketPulse AI turns chaos into clarity
            </h2>
            <p className="text-lg text-slate-600 dark:text-gray-300 mb-8">
              Smart, focused, and human‑centered features designed for market
              intelligence and decision‑making.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {[
                "Market Sizing",
                "Focus Mode",
                "Competitor Tracking",
                "Unified Workspace",
                "Trend Alerts",
              ].map((pill) => (
                <span
                  key={pill}
                  className="px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-gray-200 border border-slate-200/60 dark:border-white/10"
                >
                  {pill}
                </span>
              ))}
            </div>
            <Button
              asChild
              className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <Link href="/login">Start prioritizing now</Link>
            </Button>
          </div>

          <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl p-6 shadow-lg">
            <div className="space-y-4">
              {[
                {
                  title: "Smart Task Prioritization",
                  desc:
                    "Analyze goals and deadlines to surface what matters most right now.",
                },
                {
                  title: "Competitor Signals",
                  desc:
                    "Track pricing, launches, and positioning across your market.",
                },
                {
                  title: "Revenue Projections",
                  desc:
                    "Scenario plans based on live market inputs and assumptions.",
                },
              ].map((row, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 rounded-xl p-4"
                >
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {row.title}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-gray-300">
                      {row.desc}
                    </p>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-gray-400">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Make your workflow effortless */}
      <section id="workflow" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 dark:text-white mb-4 tracking-tight">
              Make your workflow feel effortless
            </h2>
            <p className="text-xl text-slate-600 dark:text-gray-300">
              Seamless, focused, and truly helpful — end‑to‑end.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target className="h-6 w-6" />,
                title: "Instant Clarity",
                desc: "Start with a clear plan, powered by AI insights.",
              },
              {
                icon: <Check className="h-6 w-6" />,
                title: "Smart Prioritization",
                desc: "Always know what to do next to move revenue forward.",
              },
              {
                icon: <BarChart3 className="h-6 w-6" />,
                title: "Live Analytics",
                desc: "See traction, segments, and projections at a glance.",
              },
              {
                icon: <Users className="h-6 w-6" />,
                title: "Team Ready",
                desc: "Collaborate with your team and share insights quickly.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl p-6 text-center shadow-lg">
                  <div className="w-12 h-12 bg-blue-600/10 dark:bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-4 text-blue-700 dark:text-blue-400">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-300">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-24 px-4 relative bg-slate-50/50 dark:bg-slate-900/50"
      >
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl md:text-6xl font-light text-slate-900 dark:text-white mb-6 tracking-tight">
                Everything You Need to
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  {" "}
                  Dominate Your Market
                </span>
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Powerful AI-driven tools that give you an unfair advantage in
                today's competitive landscape
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Brain className="h-8 w-8" />,
                title: "AI Market Analysis",
                description:
                  "Get instant market insights powered by advanced AI. Understand market size, trends, and opportunities in seconds.",
                color: "blue",
              },
              {
                icon: <Target className="h-8 w-8" />,
                title: "Competitor Intelligence",
                description:
                  "Track competitors' strategies, pricing, and positioning. Stay one step ahead with real-time alerts.",
                color: "purple",
              },
              {
                icon: <TrendingUp className="h-8 w-8" />,
                title: "Revenue Projections",
                description:
                  "Get accurate revenue forecasts based on market data, pricing models, and growth trajectories.",
                color: "emerald",
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Customer Persona Builder",
                description:
                  "Create detailed customer profiles with demographics, pain points, and buying behaviors.",
                color: "orange",
              },
              {
                icon: <BarChart3 className="h-8 w-8" />,
                title: "Trend Forecasting",
                description:
                  "Predict market trends before they happen. Make proactive decisions with confidence.",
                color: "indigo",
              },
              {
                icon: <Globe className="h-8 w-8" />,
                title: "Global Market Data",
                description:
                  "Access market data from 150+ countries. Expand internationally with local insights.",
                color: "teal",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="relative group">
                  {/* Glass card with enhanced backdrop */}
                  <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl p-8 hover:bg-white/90 dark:hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl">
                    {/* Icon with solid background */}
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colorBg(
                        feature.color
                      )} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                    >
                      <div className={`${colorText(feature.color)}`}>
                        {feature.icon}
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 dark:text-gray-300 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-gray-200 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="testimonials" className="py-24 px-4 relative">
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl md:text-6xl font-light text-slate-900 dark:text-white mb-6 tracking-tight">
                Trusted by
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  {" "}
                  Forward-Thinking Founders
                </span>
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Join thousands of entrepreneurs who've accelerated their growth
                with AI-powered insights
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "MarketPulse AI helped us identify a $10M market opportunity we were completely missing. ROI in the first month.",
                author: "Sarah Chen",
                role: "CEO, TechFlow",
                revenue: "$500K → $2.1M ARR",
                color: "blue",
              },
              {
                quote:
                  "The competitor analysis saved us 6 months of research. We pivoted our strategy and doubled our conversion rate.",
                author: "Marcus Rodriguez",
                role: "Founder, GrowthLab",
                revenue: "Raised $3M Series A",
                color: "purple",
              },
              {
                quote:
                  "Best investment for our startup. The AI insights are incredibly accurate. It's like having a team of analysts.",
                author: "Emily Watson",
                role: "Co-founder, DataDash",
                revenue: "100+ Enterprise Clients",
                color: "emerald",
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="relative group">
                  {/* Glass testimonial card */}
                  <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl p-8 hover:bg-white/90 dark:hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl h-full">
                    {/* Stars */}
                    <div className="flex text-yellow-400 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-lg">
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-slate-600 dark:text-gray-300 mb-8 italic text-lg leading-relaxed group-hover:text-slate-700 dark:group-hover:text-gray-200 transition-colors">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author info */}
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${colorBg(
                          testimonial.color
                        )}`}
                      >
                        <span
                          className={`font-bold text-lg ${colorText(
                            testimonial.color
                          )}`}
                        >
                          {testimonial.author
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="text-slate-900 dark:text-white font-semibold text-lg">
                          {testimonial.author}
                        </div>
                        <div className="text-slate-600 dark:text-gray-400 text-sm mb-1">
                          {testimonial.role}
                        </div>
                        <div className="text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
                          {testimonial.revenue}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-24 px-4 relative bg-slate-50/50 dark:bg-slate-900/50"
      >
        {/* Background effects */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_100%,#000_70%,transparent_110%)]" />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl md:text-6xl font-light text-slate-900 dark:text-white mb-6 tracking-tight">
                Simple,
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  {" "}
                  Transparent Pricing
                </span>
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Choose the plan that scales with your ambition and grows with
                your success
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$49",
                period: "/month",
                description: "Perfect for solo founders validating ideas",
                features: [
                  "10 market reports/month",
                  "5 competitor analyses",
                  "Basic revenue projections",
                  "Email support",
                  "Core AI insights",
                ],
                cta: "Start Free Trial",
                popular: false,
                color: "gray",
              },
              {
                name: "Growth",
                price: "$149",
                period: "/month",
                description: "For growing teams scaling their business",
                features: [
                  "Unlimited market reports",
                  "Unlimited competitor tracking",
                  "Advanced forecasting models",
                  "Priority support",
                  "Custom integrations",
                  "Team collaboration",
                  "API access",
                ],
                cta: "Start Free Trial",
                popular: true,
                color: "blue",
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                description: "For companies needing dedicated support",
                features: [
                  "Everything in Growth",
                  "Dedicated account manager",
                  "Custom AI models",
                  "White-label options",
                  "SLA guarantee",
                  "Training & onboarding",
                ],
                cta: "Contact Sales",
                popular: false,
                color: "purple",
              },
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="relative group">
                  {/* Glass pricing card */}
                  <div
                    className={`bg-white/80 dark:bg-white/5 backdrop-blur-xl border ${
                      plan.popular
                        ? "border-blue-500/50 dark:border-blue-500/50 ring-2 ring-blue-500/30 dark:ring-blue-500/30"
                        : "border-slate-200/50 dark:border-white/10"
                    } rounded-2xl p-8 relative hover:bg-white/90 dark:hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-xl`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 dark:bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                        Most Popular
                      </div>
                    )}

                    {/* Plan header */}
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">
                        {plan.name}
                      </h3>
                      <div className="flex items-end justify-center mb-3">
                        <span className="text-5xl font-bold text-slate-900 dark:text-white">
                          {plan.price}
                        </span>
                        <span className="text-slate-600 dark:text-gray-400 ml-2 text-lg">
                          {plan.period}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    {/* Features list */}
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start space-x-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mt-0.5">
                            <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <span className="text-slate-600 dark:text-gray-300 leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA button */}
                    <Link
                      href={plan.name === "Enterprise" ? "/contact" : "/login"}
                      className={`block w-full text-center ${
                        plan.popular
                          ? "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white shadow-lg"
                          : "bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/20 text-slate-900 dark:text-white border border-slate-200/50 dark:border-white/20"
                      } px-6 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105`}
                    >
                      {plan.cta}
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="max-w-5xl mx-auto relative">
            {/* Glass CTA card */}
            <div className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-3xl p-12 text-center shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 dark:bg-blue-500 rounded-2xl mb-8 shadow-lg">
                  <Rocket className="h-10 w-10 text-white" />
                </div>

                {/* Headline */}
                <h2 className="text-5xl md:text-6xl font-light text-slate-900 dark:text-white mb-6 tracking-tight">
                  Ready to Build Your
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    {" "}
                    Million-Dollar Business?
                  </span>
                </h2>

                {/* Description */}
                <p className="text-xl text-slate-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                  Join 10,000+ entrepreneurs who are making smarter, faster
                  decisions with AI-powered insights.
                </p>

                {/* CTA Button */}
                <Button
                  asChild
                  className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all duration-300 hover:scale-105"
                  size="lg"
                >
                  <Link href="/login">
                    <span>Start Your Free Trial</span>
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>

                {/* Trust indicators */}
                <p className="text-slate-500 dark:text-gray-400 text-sm mt-6">
                  No credit card required • 7-day free trial • Cancel anytime
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 dark:text-white mb-4 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-slate-600 dark:text-gray-300">
              Find everything you need to know about MarketPulse AI.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "Is MarketPulse AI really free to use?",
              "What's the difference between a Starter and Growth plan?",
              "Can I cancel my subscription anytime?",
              "Does MarketPulse AI work on all devices?",
              "Do you offer refunds?",
            ].map((q, i) => (
              <div
                key={i}
                className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-xl p-5 flex items-center justify-between hover:bg-white/90 dark:hover:bg-white/10 transition-colors shadow-sm"
              >
                <span className="text-slate-900 dark:text-white font-medium">
                  {q}
                </span>
                <span className="text-slate-500 dark:text-gray-400 text-sm">
                  Details
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/20 dark:border-white/10 py-12 px-4 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  MarketPulse AI
                </span>
              </div>
              <p className="text-slate-600 dark:text-gray-400 text-sm">
                AI-powered market intelligence for ambitious entrepreneurs.
              </p>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-semibold mb-4">
                Product
              </h4>
              <ul className="space-y-2 text-slate-600 dark:text-gray-400 text-sm">
                <li>
                  <a
                    href="#features"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    API
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Changelog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-semibold mb-4">
                Company
              </h4>
              <ul className="space-y-2 text-slate-600 dark:text-gray-400 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 dark:text-white font-semibold mb-4">
                Legal
              </h4>
              <ul className="space-y-2 text-slate-600 dark:text-gray-400 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Terms
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200/20 dark:border-white/10 pt-8 text-center text-slate-600 dark:text-gray-400 text-sm">
            <p>
              &copy; 2025 MarketPulse AI. All rights reserved. Built to help you
              reach $1M+ ARR. 🚀
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
