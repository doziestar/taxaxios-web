import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@presentation/components/ui/Button";
import { FileText, Menu, X } from "lucide-react";

export function LandingHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-background-divider">
      <div className="container mx-auto safe-area">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-widget bg-primary text-primary-foreground">
              <FileText className="h-6 w-6" />
            </div>
            <span className="text-title-h6 font-semibold text-text-primary">
              TaxAxios
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Desktop Navigation */}
            <div className="hidden sm:flex items-center gap-2 sm:gap-4">
              <Link to="/calculator">
                <Button variant="ghost" size="sm">
                  Calculator
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="ghost" size="sm">
                  Pricing
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/login">
                <Button size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="sm:hidden p-2 rounded-widget hover:bg-background-panel transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-text-primary" />
              ) : (
                <Menu className="h-6 w-6 text-text-primary" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="sm:hidden border-t border-background-divider bg-background-panel">
            <div className="container mx-auto safe-area py-4 space-y-2">
              <Link
                to="/calculator"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2 rounded-widget hover:bg-background-card text-paragraph-m text-text-primary transition-colors"
              >
                Calculator
              </Link>
              <Link
                to="/pricing"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2 rounded-widget hover:bg-background-card text-paragraph-m text-text-primary transition-colors"
              >
                Pricing
              </Link>
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2 rounded-widget hover:bg-background-card text-paragraph-m text-text-primary transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2 rounded-widget hover:bg-background-card text-paragraph-m text-text-primary transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

