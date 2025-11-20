import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="border-t border-background-divider bg-background-panel">
      <div className="container mx-auto safe-area py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-widget bg-primary text-primary-foreground">
                <FileText className="h-6 w-6" />
              </div>
              <span className="text-title-h6 font-semibold text-text-primary">
                TaxAxios
              </span>
            </div>
            <p className="text-paragraph-s text-text-tertiary">
              Modern tax management platform for businesses of all sizes.
            </p>
          </div>
          <div>
            <h4 className="text-label-l text-text-primary mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/features"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/calculator"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  Tax Calculator
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-label-l text-text-primary mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-label-l text-text-primary mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/faq"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  Support
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
                >
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background-divider pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-paragraph-s text-text-tertiary">
            © {new Date().getFullYear()} TaxAxios. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="#"
              className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="#"
              className="text-paragraph-s text-text-tertiary hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

