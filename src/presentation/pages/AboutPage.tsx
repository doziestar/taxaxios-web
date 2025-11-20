import { Card } from "@presentation/components/ui/Card";
import { SEO } from "@shared/components/SEO";
import { Target, Users, Award, Heart } from "lucide-react";

export function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To simplify tax management for businesses of all sizes, making compliance effortless and transparent.",
    },
    {
      icon: Users,
      title: "Our Team",
      description:
        "A dedicated team of tax experts, developers, and financial professionals committed to your success.",
    },
    {
      icon: Award,
      title: "Our Commitment",
      description:
        "We're committed to providing the most reliable, secure, and user-friendly tax management platform.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description:
        "Integrity, innovation, and customer-first approach guide everything we do.",
    },
  ];

  return (
    <>
      <SEO
        title="About Us - TaxAxios"
        description="Learn about TaxAxios, our mission, team, and commitment to simplifying tax management for businesses."
        keywords={["about", "company", "mission", "team", "values"]}
      />
      <div className="min-h-screen bg-background-canvas py-12">
        <div className="container mx-auto safe-area">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-title-h2 text-text-primary">About TaxAxios</h1>
            <p className="mt-4 text-paragraph-l text-text-secondary max-w-2xl mx-auto">
              We're on a mission to revolutionize tax management and make
              compliance simple, transparent, and accessible for everyone.
            </p>
          </div>

          {/* Story Section */}
          <Card variant="hover" className="card-padding mb-12">
            <h2 className="text-title-h5 text-text-primary mb-6">Our Story</h2>
            <div className="space-y-4 text-paragraph-m text-text-secondary">
              <p>
                TaxAxios was founded with a simple vision: to eliminate the
                complexity and frustration that businesses face when managing
                taxes and payroll. We recognized that existing solutions were
                either too expensive, too complicated, or didn't address the
                unique needs of modern businesses.
              </p>
              <p>
                Today, TaxAxios serves thousands of businesses, from startups to
                enterprises, helping them streamline their tax operations,
                ensure compliance, and gain valuable insights into their
                financial data.
              </p>
              <p>
                Our platform combines cutting-edge technology with deep tax
                expertise, providing a comprehensive solution that grows with
                your business.
              </p>
            </div>
          </Card>

          {/* Values */}
          <div className="mb-12">
            <h2 className="text-title-h5 text-text-primary mb-8 text-center">
              What We Stand For
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card
                    key={value.title}
                    variant="hover"
                    className="card-padding text-center animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="mb-4 flex justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-widget bg-primary/10 text-primary">
                        <Icon className="h-7 w-7" />
                      </div>
                    </div>
                    <h3 className="text-title-h6 text-text-primary mb-2">
                      {value.title}
                    </h3>
                    <p className="text-paragraph-s text-text-secondary">
                      {value.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <Card variant="elevated" className="card-padding">
            <h2 className="text-title-h5 text-text-primary mb-8 text-center">
              By The Numbers
            </h2>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <div className="text-center">
                <div className="text-title-h2 text-primary mb-2">10K+</div>
                <div className="text-paragraph-m text-text-secondary">
                  Active Users
                </div>
              </div>
              <div className="text-center">
                <div className="text-title-h2 text-primary mb-2">500+</div>
                <div className="text-paragraph-m text-text-secondary">
                  Companies
                </div>
              </div>
              <div className="text-center">
                <div className="text-title-h2 text-primary mb-2">99.9%</div>
                <div className="text-paragraph-m text-text-secondary">
                  Uptime
                </div>
              </div>
              <div className="text-center">
                <div className="text-title-h2 text-primary mb-2">24/7</div>
                <div className="text-paragraph-m text-text-secondary">
                  Support
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
