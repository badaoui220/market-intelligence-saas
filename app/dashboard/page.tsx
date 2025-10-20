"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  ArrowRight,
  BarChart3,
  Activity,
  Sparkles,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const [revenueData] = useState([
    { month: "Jan", revenue: 45000, target: 40000 },
    { month: "Feb", revenue: 52000, target: 45000 },
    { month: "Mar", revenue: 61000, target: 50000 },
    { month: "Apr", revenue: 72000, target: 60000 },
    { month: "May", revenue: 85000, target: 70000 },
    { month: "Jun", revenue: 98000, target: 85000 },
  ]);

  const [insights] = useState([
    {
      title: "Emerging Market Opportunity",
      description:
        "AI-powered SaaS tools market growing at 45% YoY. High potential for expansion.",
      category: "Market Trend",
      impact: "high",
    },
    {
      title: "Competitor Price Change",
      description:
        "CompetitorX increased pricing by 20%. Opportunity to capture price-sensitive customers.",
      category: "Competition",
      impact: "medium",
    },
    {
      title: "Customer Segment Analysis",
      description:
        "Enterprise segment showing 3x higher LTV than SMB. Consider focused targeting.",
      category: "Customer Insights",
      impact: "high",
    },
  ]);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome Back! 👋</h1>
        <p className="text-muted-foreground">
          Here's what's happening with your market intelligence
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: <DollarSign className="h-6 w-6 text-blue-600" />,
            badge: (
              <span className="flex items-center text-sm text-green-600 font-semibold">
                <TrendingUp className="h-4 w-4 mr-1" />
                +23.5%
              </span>
            ),
            label: "Projected Revenue",
            value: "$1.2M",
            accent: "bg-blue-100",
          },
          {
            icon: <Target className="h-6 w-6 text-purple-600" />,
            badge: (
              <span className="flex items-center text-sm text-green-600 font-semibold">
                <TrendingUp className="h-4 w-4 mr-1" />
                +12.3%
              </span>
            ),
            label: "Market Opportunities",
            value: "24",
            accent: "bg-purple-100",
          },
          {
            icon: <Users className="h-6 w-6 text-green-600" />,
            badge: (
              <span className="flex items-center text-sm text-red-600 font-semibold">
                <TrendingDown className="h-4 w-4 mr-1" />
                -5.2%
              </span>
            ),
            label: "Competitors Monitored",
            value: "12",
            accent: "bg-green-100",
          },
          {
            icon: <Activity className="h-6 w-6 text-orange-600" />,
            badge: (
              <span className="flex items-center text-sm text-green-600 font-semibold">
                <TrendingUp className="h-4 w-4 mr-1" />
                +8.7%
              </span>
            ),
            label: "Market Growth Rate",
            value: "45%",
            accent: "bg-orange-100",
          },
        ].map((card, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
          >
            <Card className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 ${card.accent} rounded-lg`}>
                    {card.icon}
                  </div>
                  {card.badge}
                </div>
                <p className="text-gray-600 text-sm mb-1">{card.label}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                <p className="text-gray-500 text-xs mt-2">
                  {card.label === "Projected Revenue"
                    ? "Based on current trends"
                    : card.label === "Competitors Monitored"
                    ? "2 new this month"
                    : card.label === "Market Growth Rate"
                    ? "Year over year"
                    : ""}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Card className="bg-white">
            <CardHeader className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gray-900">
                  Revenue Projection
                </CardTitle>
                <p className="text-sm text-gray-600">vs Target</p>
              </div>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Market Share */}
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Card className="bg-white">
            <CardHeader className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gray-900">Market Position</CardTitle>
                <p className="text-sm text-gray-600">
                  Top competitors comparison
                </p>
              </div>
              <Target className="h-5 w-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={[
                    { name: "You", share: 15 },
                    { name: "Competitor A", share: 28 },
                    { name: "Competitor B", share: 22 },
                    { name: "Competitor C", share: 18 },
                    { name: "Others", share: 17 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="share" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* AI Insights */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-6 text-white">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="h-6 w-6" />
            <h3 className="text-xl font-semibold">AI-Powered Insights</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {insights.map((insight, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded">
                    {insight.category}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      insight.impact === "high"
                        ? "bg-yellow-500/50"
                        : "bg-blue-500/50"
                    }`}
                  >
                    {insight.impact} impact
                  </span>
                </div>
                <h4 className="font-semibold mb-2">{insight.title}</h4>
                <p className="text-sm text-white/80">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Card className="bg-white border border-slate-200 hover:border-blue-500 transition-colors group">
            <CardContent className="p-6">
              <TrendingUp className="h-8 w-8 text-blue-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                New Market Research
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Analyze new market opportunities and trends with AI
              </p>
              <Button
                asChild
                variant="link"
                className="p-0 h-auto text-blue-600"
              >
                <Link
                  href="/dashboard/research"
                  className="flex items-center group-hover:translate-x-1 transition-transform"
                >
                  <span>Start Research</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Card className="bg-white border border-slate-200 hover:border-purple-500 transition-colors group">
            <CardContent className="p-6">
              <Target className="h-8 w-8 text-purple-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Track Competitor
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Monitor competitor strategies and pricing changes
              </p>
              <Button
                asChild
                variant="link"
                className="p-0 h-auto text-purple-600"
              >
                <Link
                  href="/dashboard/competitors"
                  className="flex items-center group-hover:translate-x-1 transition-transform"
                >
                  <span>Add Competitor</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Card className="bg-white border border-slate-200 hover:border-green-500 transition-colors group">
            <CardContent className="p-6">
              <Sparkles className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Upgrade Plan
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Unlock unlimited reports and advanced features
              </p>
              <Button
                asChild
                variant="link"
                className="p-0 h-auto text-green-600"
              >
                <Link
                  href="/dashboard/billing"
                  className="flex items-center group-hover:translate-x-1 transition-transform"
                >
                  <span>View Plans</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
