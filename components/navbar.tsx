"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { HomeIcon, ListIcon, PlusCircleIcon, WalletIcon } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: "/", label: "Tableau de bord", icon: HomeIcon },
    { href: "/transactions", label: "Transactions", icon: ListIcon },
    { href: "/nouvelle", label: "Nouvelle", icon: PlusCircleIcon },
  ]

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <WalletIcon className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">Mon Bilan</span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {links.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.href

              return (
                <Button key={link.href} asChild variant={isActive ? "default" : "ghost"}>
                  <Link href={link.href}>
                    <Icon className="mr-2 h-4 w-4" />
                    {link.label}
                  </Link>
                </Button>
              )
            })}
          </div>

          <ThemeToggle />
        </div>

        <div className="md:hidden flex items-center gap-2 pb-3 overflow-x-auto">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href

            return (
              <Button key={link.href} asChild variant={isActive ? "default" : "ghost"} size="sm">
                <Link href={link.href}>
                  <Icon className="mr-2 h-4 w-4" />
                  {link.label}
                </Link>
              </Button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
