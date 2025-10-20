"use client";

import { useState } from "react";
import {
  Search,
  Sparkles,
  TrendingUp,
  Users,
  DollarSign,
  Globe,
  Target,
  Download,
  Share2,
  Check,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function ResearchPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);

    try {
      const response = await fetch("/api/research/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate research");
      }

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Research error:", error);
      alert("Failed to generate market research. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          AI Market Research
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Get instant market insights powered by advanced AI. Validate your
          ideas in seconds.
        </p>
      </motion.div>

      {/* Search Form */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1 }}
      >
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">
              Research Your Idea
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleResearch} className="space-y-4">
              <div>
                <Label
                  htmlFor="query"
                  className="text-gray-700 dark:text-gray-300"
                >
                  What business idea do you want to research?
                </Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="query"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g., AI-powered customer support platform for e-commerce"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full"
                size="lg"
              >
                <Sparkles className="h-5 w-5 mr-2" />
                {loading ? "Analyzing..." : "Generate Research Report"}
              </Button>
            </form>

            <div className="mt-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Try these examples:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  "SaaS tools for remote teams",
                  "AI writing assistant",
                  "No-code mobile app builder",
                  "E-commerce analytics platform",
                ].map((example, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    onClick={() => setQuery(example)}
                    className="text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-500 dark:hover:border-blue-400"
                  >
                    {example}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Results */}
      {loading && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="dark:bg-slate-800 dark:border-slate-700">
            <CardContent className="p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400 font-semibold mb-2">
                🤖 AI is analyzing market data...
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                Gathering insights from multiple sources
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-600 mt-4">
                This usually takes 5-10 seconds
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {results && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-6">
            {/* Demo Notice (if present) */}
            {results.notice && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
                  <CardContent className="p-4 flex items-start space-x-3">
                    <span className="text-2xl">⚠️</span>
                    <div>
                      <p className="text-yellow-800 dark:text-yellow-200 font-semibold mb-1">
                        Demo Mode
                      </p>
                      <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                        {results.notice}
                      </p>
                      <p className="text-yellow-600 dark:text-yellow-400 text-xs mt-2">
                        Get your free OpenAI API key at{" "}
                        <a
                          href="https://platform.openai.com/api-keys"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          platform.openai.com
                        </a>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Header with Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="dark:bg-slate-800 dark:border-slate-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {results.idea}
                        </h2>
                        {!results.notice && (
                          <Badge
                            variant="secondary"
                            className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300"
                          >
                            AI Generated
                          </Badge>
                        )}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        Generated on {new Date().toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                      <Button size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Export PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Key Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="dark:bg-slate-800 dark:border-slate-700">
                    <CardContent className="p-6">
                      <DollarSign className="h-8 w-8 text-green-500 mb-3" />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Market Size
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {results.marketSize}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="dark:bg-slate-800 dark:border-slate-700">
                    <CardContent className="p-6">
                      <TrendingUp className="h-8 w-8 text-blue-500 mb-3" />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Growth Rate
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {results.growth}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="dark:bg-slate-800 dark:border-slate-700">
                    <CardContent className="p-6">
                      <Target className="h-8 w-8 text-purple-500 mb-3" />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Competition
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {results.competition}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="dark:bg-slate-800 dark:border-slate-700">
                    <CardContent className="p-6">
                      <Globe className="h-8 w-8 text-orange-500 mb-3" />
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Time to Market
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {results.timeToMarket}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>

            {/* Revenue Projection */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="bg-gradient-to-r from-green-500 to-emerald-500 border-0">
                <CardContent className="p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">
                    💰 Estimated Annual Revenue
                  </h3>
                  <p className="text-3xl font-bold mb-2">
                    {results.estimatedRevenue}
                  </p>
                  <p className="text-white/80">
                    Based on market size, competition, and growth trends
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Detailed Sections */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                {/* Key Insights */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="dark:bg-slate-800 dark:border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-gray-900 dark:text-gray-100">
                        🔍 Key Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {results.keyInsights.map(
                          (insight: string, i: number) => (
                            <li key={i} className="flex items-start space-x-3">
                              <Check className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-600 dark:text-gray-400">
                                {insight}
                              </span>
                            </li>
                          )
                        )}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Target Audience */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="dark:bg-slate-800 dark:border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-gray-900 dark:text-gray-100">
                        👥 Target Audience
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start space-x-3">
                        <Users className="h-6 w-6 text-purple-500 flex-shrink-0 mt-1" />
                        <p className="text-gray-600 dark:text-gray-400">
                          {results.targetAudience}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>

            {/* Competitors */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="dark:bg-slate-800 dark:border-slate-700">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-gray-100">
                    🎯 Top Competitors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.competitors.map((comp: any, i: number) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + i * 0.1 }}
                      >
                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-gray-100">
                              {comp.name}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Market Share: {comp.share}
                            </p>
                          </div>
                          <Badge
                            variant={
                              comp.strength === "High"
                                ? "destructive"
                                : "secondary"
                            }
                            className={
                              comp.strength === "High"
                                ? "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300"
                                : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300"
                            }
                          >
                            {comp.strength} Strength
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-gray-100">
                    💡 AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.recommendations.map((rec: string, i: number) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 + i * 0.1 }}
                      >
                        <div className="flex items-start space-x-3 p-3 bg-white dark:bg-slate-800 rounded-lg">
                          <Sparkles className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {rec}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
