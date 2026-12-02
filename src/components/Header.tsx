"use client";
import Link from "next/link";
import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { profile } from "@/data/dataProfile";

export const navLinks = [
  { name: "Proyectos", href: "/#proyectos" },
  { name: "Stack", href: "/#stack" },
  { name: "Experiencia", href: "/#experiencia" },
  { name: "Contacto", href: "/#contacto" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-primary/85 backdrop-blur supports-[backdrop-filter]:bg-primary/70">
      <nav aria-label="Principal" className="container flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line-strong text-sm text-accent">
            ES
          </span>
          <span>{profile.name}</span>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3.5 py-2.5 text-[15px] text-muted transition-colors hover:text-ink"
            >
              {link.name}
            </Link>
          ))}
          <a href={profile.cv} download={profile.cvFileName} className="btn-secondary ml-2 min-h-11 px-[18px] py-2.5">
            <Download className="h-4 w-4" aria-hidden="true" />
            Descargar CV
          </a>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong lg:hidden"
            aria-label="Abrir menú"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent className="flex flex-col gap-2 border-l border-line bg-primary pt-20 [&>button:last-child]:hidden">
            <SheetTitle className="sr-only">Menú</SheetTitle>
            <SheetClose
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </SheetClose>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 font-display text-2xl font-semibold"
              >
                {link.name}
              </Link>
            ))}
            <a href={profile.cv} download={profile.cvFileName} className="btn-primary mt-6">
              <Download className="h-4 w-4" aria-hidden="true" />
              Descargar CV
            </a>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Header;
