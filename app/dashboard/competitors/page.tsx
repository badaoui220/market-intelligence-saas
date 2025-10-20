"use client";

import { useState } from "react";
import {
  Target,
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function CompetitorsPage() {
  const [competitors] = useState([
    {
      name: "Competitor A",
      url: "competitora.com",
      pricing: "$99/mo",
      marketShare: "28%",
      strength: "High",
      trend: "up",
      features: 45,
      customers: "10K+",
      lastUpdate: "2 days ago",
      insights:
        "Recently launched new AI features. Price increase expected Q4.",
    },
    {
      name: "Competitor B",
      url: "competitorb.io",
      pricing: "$79/mo",
      marketShare: "22%",
      strength: "Medium",
      trend: "up",
      features: 38,
      customers: "7.5K+",
      lastUpdate: "5 days ago",
      insights: "Strong focus on SMB market. Expanding to enterprise segment.",
    },
    {
      name: "Competitor C",
      url: "competitorc.com",
      pricing: "$129/mo",
      marketShare: "18%",
      strength: "Medium",
      trend: "down",
      features: 52,
      customers: "5K+",
      lastUpdate: "1 week ago",
      insights:
        "Premium positioning but losing market share to cheaper alternatives.",
    },
  ]);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Competitor Intelligence
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and analyze your competitors in real-time
            </p>
          </div>
          <Button className="flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Add Competitor</span>
          </Button>
        </div>
      </motion.div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="dark:bg-slate-800 dark:border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                Tracked Competitors
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {competitors.length}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="dark:bg-slate-800 dark:border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <DollarSign className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <span className="flex items-center text-sm text-green-600 dark:text-green-400 font-semibold">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +12%
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                Avg. Pricing
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                $102
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="dark:bg-slate-800 dark:border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                Total Market Size
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                22.5K
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="dark:bg-slate-800 dark:border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                  <AlertCircle className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">
                New Alerts
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                3
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Competitor Cards */}
      <div className="space-y-4">
        {competitors.map((competitor, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            whileHover={{ scale: 1.01 }}
          >
            <Card className="dark:bg-slate-800 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                      <Target className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                          {competitor.name}
                        </h3>
                        <Badge
                          variant={
                            competitor.strength === "High"
                              ? "destructive"
                              : "secondary"
                          }
                          className={
                            competitor.strength === "High"
                              ? "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300"
                              : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300"
                          }
                        >
                          {competitor.strength} Threat
                        </Badge>
                      </div>
                      <a
                        href={`https://${competitor.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 text-sm"
                      >
                        <span>{competitor.url}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
                        {competitor.insights}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {competitor.trend === "up" ? (
                      <TrendingUp className="h-5 w-5 text-green-500" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Pricing
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {competitor.pricing}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Market Share
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {competitor.marketShare}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Features
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {competitor.features}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Customers
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {competitor.customers}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Last Updated
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                      {competitor.lastUpdate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 mt-4">
                  <Button className="flex-1">View Full Analysis</Button>
                  <Button variant="outline">Compare</Button>
                  <Button variant="outline">Settings</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Add Competitor CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="bg-gradient-to-r from-blue-500 to-purple-500 border-0">
          <CardContent className="p-8 text-white text-center">
            <Target className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Track More Competitors</h3>
            <p className="text-white/80 mb-6">
              Stay ahead of the competition with real-time monitoring and
              AI-powered insights
            </p>
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              Add New Competitor
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
