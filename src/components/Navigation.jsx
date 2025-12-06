import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
];

const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen
                ? "bg-background/80 backdrop-blur-xl border-b border-border"
                : "bg-transparent"
                }`}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16 md:h-20">

                    <a href="#" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent p-[1px] group-hover:shadow-glow transition-shadow">
                            <div className="w-full h-full rounded-xl bg-background flex items-center justify-center">
                                <span className="font-bold gradient-text">ID</span>
                            </div>
                        </div>
                        <span className="hidden sm:block font-semibold text-foreground">
                            Imad Dumanjić
                        </span>
                    </a>

                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}

                        <Button variant="hero" size="sm" asChild>
                            <a href="#contact">Get in Touch</a>
                        </Button>
                    </div>

                    <button
                        className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl glass-card text-foreground hover:bg-primary/10 transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 right-0 p-4 border-b border-white/10 bg-background/95 backdrop-blur-2xl shadow-2xl animate-fade-in-up origin-top">
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 text-foreground font-medium transition-all active:scale-[0.98]"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                </a>
                            ))}

                            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-2" />

                            <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg shadow-lg shadow-primary/20">
                                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                                    Get in Touch
                                </a>
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navigation;
