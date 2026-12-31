import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogIn, ChevronDown } from "lucide-react";

// The learning platform (DMA Institute) is a separate app on its own domain.
const INSTITUTE_URL = "https://institute.deemarineanalytics.ca";

type NavItem = { name: string; href: string; external?: boolean };
type NavGroup = { name: string; items: NavItem[] };

const navigation: NavGroup[] = [
  { name: "For Port & Fleet Teams", items: [
    { name: "DeeMarine Navigator", href: "/navigator" },
    { name: "DeeMarine Advisory (Consulting)", href: "/services" },
    { name: "Projects", href: "/projects" },
  ] },
  { name: "For Maritime Professionals", items: [
    { name: "DMA Institute (Training)", href: "/institute" },
    { name: "BlueData Hub (Fellowship)", href: "/dma-bluedata-hub" },
    { name: "Practice Analytics", href: "/practice-analytics" },
    { name: "Community", href: "/community" },
  ] },
  { name: "Learner", items: [
    { name: "DMA Institute", href: INSTITUTE_URL, external: true },
    { name: "BlueData Hub", href: "/dma-bluedata-hub" },
  ] },
  { name: "Resources", items: [
    { name: "Maritime Intelligence", href: "/maritime-intelligence" },
    { name: "Blog & Insights", href: "/blog" },
    { name: "About Us", href: "/about" },
    { name: "Awards & Recognition", href: "/awards" },
    { name: "Partnerships", href: "/partnerships" },
    { name: "Contact", href: "/contact" },
  ] },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="container-max flex h-18 md:h-22 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-4 shrink-0">
          <img
            src="/assets/deemarine-logo.png"
            alt="DeeMarine Analytics"
            className="h-14 md:h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-2 ml-6">
          {navigation.map((group) => (
            <DropdownMenu key={group.name}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={`gap-2 whitespace-nowrap ${group.items.some((item) => location.pathname === item.href) ? "text-blue-600 bg-blue-50" : "text-slate-700"}`}>
                  {group.name}<ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                {group.items.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">{item.name}</a>
                    ) : (
                      <Link to={item.href} aria-current={location.pathname === item.href ? "page" : undefined} className={location.pathname === item.href ? "text-blue-600 bg-blue-50" : ""}>{item.name}</Link>
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
        </nav>
        {/* Portal Login Button — BlueData Hub's own fellow portal */}
        <Link to="/portal/login" className="hidden lg:flex items-center gap-2 ml-2 px-4 py-2 text-sm font-semibold rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
          <LogIn className="h-4 w-4" />
          BlueData Hub Login
        </Link>

        {/* Mobile Navigation */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="cursor-pointer">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80 max-w-[calc(100vw-1rem)] overflow-y-auto">
            <SheetTitle className="sr-only">DeeMarine navigation</SheetTitle>
            <div className="flex flex-col gap-1 mt-8">
              <nav aria-label="Mobile navigation">
                <Accordion type="single" collapsible defaultValue={navigation.find((group) => group.items.some((item) => item.href === location.pathname))?.name}>
                  {navigation.map((group) => (
                    <AccordionItem key={group.name} value={group.name}>
                      <AccordionTrigger className="text-base text-slate-700 hover:text-blue-600 hover:no-underline">{group.name}</AccordionTrigger>
                      <AccordionContent>
                        {group.items.map((item) =>
                          item.external ? (
                            <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="block px-4 py-3 text-sm font-medium rounded-md text-slate-700 hover:text-blue-600 hover:bg-slate-50">{item.name}</a>
                          ) : (
                            <Link key={item.href} to={item.href} onClick={() => setOpen(false)} aria-current={location.pathname === item.href ? "page" : undefined} className={`block px-4 py-3 text-sm font-medium rounded-md ${location.pathname === item.href ? "text-blue-600 bg-blue-50" : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"}`}>{item.name}</Link>
                          )
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </nav>
              <Link to="/portal/login" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-3 text-base font-semibold rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 cursor-pointer mt-2">
                <LogIn className="h-4 w-4" />
                BlueData Hub Login
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}