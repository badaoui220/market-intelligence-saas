"use client";

import { useState } from "react";
import {
  Check,
  CreditCard,
  ArrowRight,
  Zap,
  Shield,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function BillingPage() {
  const { toast } = useToast();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
    "monthly"
  );
  const [currentPlan] = useState("starter");

  const plans = [
    {
      id: "starter",
      name: "Starter",
      description: "Perfect for solo founders validating ideas",
      monthlyPrice: 49,
      annualPrice: 470,
      features: [
        "10 market reports/month",
        "5 competitor analyses",
        "Basic revenue projections",
        "Email support",
        "Core AI insights",
        "Export to PDF",
      ],
      popular: false,
    },
    {
      id: "growth",
      name: "Growth",
      description: "For growing teams scaling their business",
      monthlyPrice: 149,
      annualPrice: 1430,
      features: [
        "Unlimited market reports",
        "Unlimited competitor tracking",
        "Advanced forecasting models",
        "Priority support",
        "Custom integrations",
        "Team collaboration",
        "API access",
        "White-label reports",
      ],
      popular: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "For companies needing dedicated support",
      monthlyPrice: null,
      annualPrice: null,
      features: [
        "Everything in Growth",
        "Dedicated account manager",
        "Custom AI models",
        "White-label platform",
        "SLA guarantee",
        "Training & onboarding",
        "Custom integrations",
        "Phone support",
      ],
      popular: false,
    },
  ];

  const handleUpgrade = (planId: string) => {
    // Integrate with Stripe
    toast({
      title: "Redirecting to checkout...",
      description: `Upgrading to ${planId} plan. You'll be redirected to Stripe.`,
    });
    // In production: window.location.href = checkoutUrl
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Billing & Subscription
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your subscription and billing information
        </p>
      </motion.div>

      {/* Current Plan Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-blue-500 to-purple-500 border-0">
          <CardContent className="p-8 text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full mb-4">
                  <Zap className="h-4 w-4" />
                  <span className="text-sm font-semibold">Current Plan</span>
                </div>
                <h2 className="text-3xl font-bold mb-2">Starter Plan</h2>
                <p className="text-white/80 mb-4">
                  Free trial active • 7 days remaining
                </p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-bold">$49</span>
                  <span className="text-white/80">/month after trial</span>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white/20 rounded-lg px-4 py-2 mb-2">
                  <p className="text-xs text-white/80">Usage this month</p>
                  <p className="text-2xl font-bold">3/10</p>
                  <p className="text-xs text-white/80">reports</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Billing Cycle Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-center space-x-4">
          <Button
            variant={billingCycle === "monthly" ? "default" : "outline"}
            onClick={() => setBillingCycle("monthly")}
          >
            Monthly
          </Button>
          <Button
            variant={billingCycle === "annual" ? "default" : "outline"}
            onClick={() => setBillingCycle("annual")}
            className="relative"
          >
            Annual
            <Badge className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5">
              Save 20%
            </Badge>
          </Button>
        </div>
      </motion.div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, i) => {
          const price =
            billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;
          const isCurrent = plan.id === currentPlan;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card
                className={`relative ${
                  plan.popular
                    ? "border-blue-500 ring-4 ring-blue-100 dark:ring-blue-900/20"
                    : "border-slate-200 dark:border-slate-700"
                } dark:bg-slate-800`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white">
                    Most Popular
                  </Badge>
                )}

                {isCurrent && (
                  <Badge className="absolute -top-4 right-4 bg-green-500 text-white">
                    Current Plan
                  </Badge>
                )}

                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {plan.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </CardDescription>
                  <div className="flex items-baseline justify-center mb-2">
                    {price ? (
                      <>
                        <span className="text-5xl font-bold text-gray-900 dark:text-gray-100">
                          ${price}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400 ml-2">
                          /{billingCycle === "monthly" ? "mo" : "yr"}
                        </span>
                      </>
                    ) : (
                      <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">
                        Custom
                      </span>
                    )}
                  </div>
                  {billingCycle === "annual" && price && (
                    <p className="text-sm text-green-600 dark:text-green-400 font-semibold">
                      Save ${(plan.monthlyPrice! * 12 - price).toFixed(0)}/year
                    </p>
                  )}
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start space-x-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={isCurrent}
                    className={`w-full ${
                      isCurrent
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-700 dark:text-gray-400"
                        : plan.popular
                        ? "bg-blue-500 hover:bg-blue-600 text-white"
                        : "bg-gray-900 hover:bg-gray-800 text-white dark:bg-gray-700 dark:hover:bg-gray-600"
                    }`}
                  >
                    <span>
                      {isCurrent
                        ? "Current Plan"
                        : plan.id === "enterprise"
                        ? "Contact Sales"
                        : "Upgrade Now"}
                    </span>
                    {!isCurrent && <ArrowRight className="h-5 w-5 ml-2" />}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Payment Method */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">
              Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    •••• •••• •••• 4242
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Expires 12/25
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Update
              </Button>
            </div>
            <Button variant="outline" className="w-full">
              + Add Payment Method
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Billing History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card className="dark:bg-slate-800 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">
              Billing History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  date: "Oct 1, 2025",
                  amount: "$149.00",
                  status: "Paid",
                  plan: "Growth Plan",
                },
                {
                  date: "Sep 1, 2025",
                  amount: "$149.00",
                  status: "Paid",
                  plan: "Growth Plan",
                },
                {
                  date: "Aug 1, 2025",
                  amount: "$49.00",
                  status: "Paid",
                  plan: "Starter Plan",
                },
              ].map((invoice, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <div className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">
                          {invoice.plan}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {invoice.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {invoice.amount}
                      </span>
                      <Badge className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300">
                        {invoice.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Download
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="bg-gray-50 dark:bg-slate-800 dark:border-slate-700">
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 text-blue-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Secure Payments
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Powered by Stripe. Your payment info is encrypted and secure.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="bg-gray-50 dark:bg-slate-800 dark:border-slate-700">
              <CardContent className="p-6 text-center">
                <Clock className="h-12 w-12 text-green-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Cancel Anytime
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  No long-term contracts. Cancel your subscription with one
                  click.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="bg-gray-50 dark:bg-slate-800 dark:border-slate-700">
              <CardContent className="p-6 text-center">
                <Zap className="h-12 w-12 text-purple-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Instant Upgrade
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Upgrade or downgrade your plan instantly. Changes take effect
                  immediately.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
