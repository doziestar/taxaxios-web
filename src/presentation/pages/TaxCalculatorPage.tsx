import { useState, useMemo } from "react";
import { Card } from "@presentation/components/ui/Card";
import { Input } from "@presentation/components/ui/Input";
import { Button } from "@presentation/components/ui/Button";
import { SEO } from "@shared/components/SEO";
import { LandingHeader } from "@presentation/components/LandingHeader";
import { LandingFooter } from "@presentation/components/LandingFooter";
import {
  Calculator,
  Download,
  TrendingUp,
  Briefcase,
  FileText,
  Receipt,
  Home,
  Building2,
  Shield,
} from "lucide-react";

interface TaxBreakdown {
  type: string;
  amount: number;
  percentage: number;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

const taxTypes = [
  {
    name: "PAYE",
    color: "#0B74FF",
    icon: Briefcase,
    rate: 0.07,
    description: "Pay As You Earn",
  },
  {
    name: "WHT",
    color: "#1F96FF",
    icon: FileText,
    rate: 0.05,
    description: "Withholding Tax",
  },
  {
    name: "VAT",
    color: "#05C3DD",
    icon: Receipt,
    rate: 0.075,
    description: "Value Added Tax",
  },
  {
    name: "NHF",
    color: "#1DE28C",
    icon: Home,
    rate: 0.025,
    description: "National Housing Fund",
  },
  {
    name: "Corporate",
    color: "#F5B623",
    icon: Building2,
    rate: 0.3,
    description: "Corporate Tax",
  },
  {
    name: "Pension",
    color: "#8A919E",
    icon: Shield,
    rate: 0.08,
    description: "Pension Contribution",
  },
] as const;

export function TaxCalculatorPage() {
  const [income, setIncome] = useState<string>("");
  const [selectedTaxTypes, setSelectedTaxTypes] = useState<string[]>([
    "PAYE",
    "NHF",
    "Pension",
  ]);

  const calculations = useMemo(() => {
    const incomeNum = parseFloat(income) || 0;
    if (incomeNum <= 0) return null;

    const breakdown: TaxBreakdown[] = [];
    let totalTax = 0;

    selectedTaxTypes.forEach((typeName) => {
      const taxType = taxTypes.find((t) => t.name === typeName);
      if (taxType) {
        const amount = incomeNum * taxType.rate;
        totalTax += amount;
        breakdown.push({
          type: taxType.name,
          amount,
          percentage: taxType.rate * 100,
          color: taxType.color,
          icon: taxType.icon,
        });
      }
    });

    const netIncome = incomeNum - totalTax;

    return {
      gross: incomeNum,
      breakdown,
      totalTax,
      netIncome,
      taxPercentage: (totalTax / incomeNum) * 100,
    };
  }, [income, selectedTaxTypes]);

  const toggleTaxType = (typeName: string) => {
    setSelectedTaxTypes((prev) =>
      prev.includes(typeName)
        ? prev.filter((t) => t !== typeName)
        : [...prev, typeName]
    );
  };

  const handleExport = () => {
    if (!calculations) return;

    const data = {
      "Gross Income": `₦${calculations.gross.toLocaleString()}`,
      "Total Tax": `₦${calculations.totalTax.toLocaleString()}`,
      "Net Income": `₦${calculations.netIncome.toLocaleString()}`,
      "Tax Percentage": `${calculations.taxPercentage.toFixed(2)}%`,
      Breakdown: calculations.breakdown.map((b) => ({
        Type: b.type,
        Amount: `₦${b.amount.toLocaleString()}`,
        Rate: `${b.percentage}%`,
      })),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tax-calculation-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "TaxAxios Tax Calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Interactive tax calculator for forecasting and what-if scenarios. Calculate PAYE, WHT, VAT, NHF, Corporate Tax, and Pension contributions.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NGN",
    },
  };

  return (
    <>
      <SEO
        title="Tax Calculator - Calculate Your Taxes Instantly"
        description="Use our free tax calculator to estimate your tax obligations. Calculate PAYE, WHT, VAT, NHF, Corporate Tax, and Pension contributions in real-time."
        keywords={[
          "tax calculator",
          "PAYE calculator",
          "tax estimation",
          "tax forecast",
          "income tax calculator",
        ]}
        structuredData={structuredData}
      />
      <div className="min-h-screen bg-background-canvas flex flex-col">
        <LandingHeader />
        <div className="flex-1 py-12">
          <div className="container mx-auto safe-area px-4">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-widget bg-primary/10 text-primary">
                <Calculator className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-title-h2 text-text-primary">Tax Calculator</h1>
            <p className="mt-4 text-paragraph-l text-text-secondary max-w-2xl mx-auto">
              Calculate your tax obligations in real-time. Select tax types and
              see instant breakdowns with detailed calculations.
            </p>
          </div>

          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">
            {/* Input Section */}
            <div className="lg:col-span-2 space-y-6">
              <Card variant="hover" className="card-padding">
                <h2 className="text-title-h5 text-text-primary mb-6">
                  Income Details
                </h2>
                <Input
                  type="number"
                  label="Annual Income (₦)"
                  placeholder="Enter your annual income"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  min="0"
                  step="1000"
                />
                <p className="mt-2 text-paragraph-s text-text-tertiary">
                  Enter your gross annual income to calculate taxes
                </p>
              </Card>

              <Card variant="hover" className="card-padding">
                <h2 className="text-title-h5 text-text-primary mb-6">
                  Select Tax Types
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {taxTypes.map((taxType) => {
                    const Icon = taxType.icon;
                    const isSelected = selectedTaxTypes.includes(taxType.name);
                    return (
                      <button
                        key={taxType.name}
                        onClick={() => toggleTaxType(taxType.name)}
                        className={`flex items-center gap-3 rounded-input border p-4 text-left transition-all ${
                          isSelected
                            ? "border-primary bg-primary/10"
                            : "border-background-divider bg-background-card hover:border-primary/50"
                        }`}
                      >
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-widget"
                          style={{
                            backgroundColor: `${taxType.color}20`,
                            color: taxType.color,
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="text-label-m text-text-primary font-medium">
                            {taxType.name}
                          </div>
                          <div className="text-paragraph-s text-text-tertiary">
                            {taxType.description}
                          </div>
                        </div>
                        {isSelected && (
                          <div className="h-5 w-5 rounded-full bg-primary"></div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              <Card variant="elevated" className="card-padding lg:sticky lg:top-24">
                <h2 className="text-title-h5 text-text-primary mb-6 flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-primary" />
                  Calculation Results
                </h2>

                {calculations ? (
                  <div className="space-y-6">
                    {/* Summary */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-paragraph-m text-text-secondary">
                          Gross Income
                        </span>
                        <span className="text-label-xl text-text-primary font-medium">
                          ₦{calculations.gross.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-paragraph-m text-text-secondary">
                          Total Tax
                        </span>
                        <span className="text-label-xl text-actions-destructive font-medium">
                          ₦{calculations.totalTax.toLocaleString()}
                        </span>
                      </div>
                      <div className="border-t border-background-divider pt-4">
                        <div className="flex justify-between items-center">
                          <span className="text-label-l text-text-primary font-semibold">
                            Net Income
                          </span>
                          <span className="text-label-xl text-actions-positive font-semibold">
                            ₦{calculations.netIncome.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-input bg-background-panel p-3 text-center">
                        <div className="text-subheading-xs text-text-tertiary mb-1">
                          Effective Tax Rate
                        </div>
                        <div className="text-label-xl text-primary font-semibold">
                          {calculations.taxPercentage.toFixed(2)}%
                        </div>
                      </div>
                    </div>

                    {/* Breakdown */}
                    <div>
                      <h3 className="text-label-l text-text-primary mb-4">
                        Tax Breakdown
                      </h3>
                      <div className="space-y-3">
                        {calculations.breakdown.map((item) => {
                          const Icon = item.icon;
                          return (
                            <div
                              key={item.type}
                              className="flex items-center justify-between rounded-input border border-background-divider p-3"
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className="flex h-8 w-8 items-center justify-center rounded-widget"
                                  style={{
                                    backgroundColor: `${item.color}20`,
                                    color: item.color,
                                  }}
                                >
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div>
                                  <div className="text-label-m text-text-primary">
                                    {item.type}
                                  </div>
                                  <div className="text-paragraph-s text-text-tertiary">
                                    {item.percentage}%
                                  </div>
                                </div>
                              </div>
                              <div className="text-label-l text-text-primary font-medium">
                                ₦{item.amount.toLocaleString()}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <Button className="w-full" onClick={handleExport}>
                      <Download className="mr-2 h-5 w-5" />
                      Export Results
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-paragraph-m text-text-tertiary">
                      Enter your income and select tax types to see calculations
                    </p>
                  </div>
                )}
              </Card>
            </div>
          </div>

          {/* Info Section */}
          <Card variant="hover" className="mt-12 card-padding">
            <h2 className="text-title-h5 text-text-primary mb-4">
              About Tax Calculations
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <h3 className="text-label-l text-text-primary mb-2">
                  How it works
                </h3>
                <p className="text-paragraph-s text-text-secondary">
                  Our calculator uses current tax rates to estimate your tax
                  obligations. Select the applicable tax types and enter your
                  income to get instant calculations.
                </p>
              </div>
              <div>
                <h3 className="text-label-l text-text-primary mb-2">
                  Disclaimer
                </h3>
                <p className="text-paragraph-s text-text-secondary">
                  These calculations are estimates only. Actual tax obligations
                  may vary based on specific circumstances, deductions, and
                  current tax laws. Consult a tax professional for accurate
                  advice.
                </p>
              </div>
            </div>
          </Card>
          </div>
        </div>
        <LandingFooter />
      </div>
    </>
  );
}
