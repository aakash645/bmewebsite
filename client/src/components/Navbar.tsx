import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Building2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    children: [
      { name: "Our Heritage", href: "/about" },
      { name: "President's Message", href: "/president" },
      { name: "Board of Directors", href: "/directors" },
      { name: "Our Team", href: "/team" },
    ],
  },
  {
    name: "Activities",
    children: [
      { name: "Events & Exhibitions", href: "/events" },
      { name: "Annual Conclave", href: "/conclave" },
      { name: "Circulars & Notices", href: "/circulars" },
      { name: "Gallery", href: "/gallery" },
    ],
  },
  { name: "Products", href: "/products" },
  { name: "Knowledge Hub", href: "/knowledge" },
  { name: "Membership", href: "/membership" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-background py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 group transition-transform hover:scale-105"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-copper flex items-center justify-center shadow-lg text-white">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-xl leading-none text-foreground group-hover:text-primary transition-colors">
              BME Ltd.
            </h1>
            <p className="text-[0.65rem] uppercase tracking-wider text-muted-foreground font-semibold">
              Since 1933
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => (
            <div key={link.name}>
              {link.children ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-sm font-semibold flex items-center gap-1 h-9 px-3">
                      {link.name} <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48">
                    {link.children.map((child) => (
                      <DropdownMenuItem key={child.name} asChild>
                        <Link href={child.href} className="w-full cursor-pointer">
                          {child.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button variant="ghost" asChild className={`text-sm font-semibold h-9 px-3 ${location === link.href ? "text-primary bg-primary/5" : ""}`}>
                  <Link href={link.href}>{link.name}</Link>
                </Button>
              )}
            </div>
          ))}
          <Button className="ml-2 bg-gradient-copper text-white h-9 px-4 text-xs">
            Member Login
          </Button>
        </nav>

        {/* Mobile Nav */}
        <div className="lg:hidden flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] flex flex-col pt-16">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <div key={link.name} className="flex flex-col">
                    {link.children ? (
                      <>
                        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-2 py-2 mt-2">
                          {link.name}
                        </div>
                        {link.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className={`text-base font-serif font-medium p-2 rounded-md transition-colors ${
                              location === child.href ? "bg-primary/10 text-primary" : "hover:bg-muted"
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        className={`text-lg font-serif font-medium p-2 rounded-md transition-colors ${
                          location === link.href ? "bg-primary/10 text-primary" : "hover:bg-muted"
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}
                <Button className="mt-6 bg-gradient-copper w-full">
                  Member Login
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
