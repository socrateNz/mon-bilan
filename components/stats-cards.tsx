"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowDownIcon, ArrowUpIcon, WalletIcon } from "lucide-react"

interface StatsCardsProps {
  totalBalance: number
  totalDepots: number
  totalRetraits: number
}

export function StatsCards({ totalBalance, totalDepots, totalRetraits }: StatsCardsProps) {
  const formatCurrency = (amount: number) => {
    return (
      new Intl.NumberFormat("fr-FR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount) + " FCFA"
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Solde Total</CardTitle>
          <WalletIcon className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{formatCurrency(totalBalance)}</div>
          <p className="text-xs text-muted-foreground mt-1">Votre solde actuel</p>
        </CardContent>
      </Card>

      <Card className="border-success/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Dépôts</CardTitle>
          <ArrowUpIcon className="h-4 w-4 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-success">{formatCurrency(totalDepots)}</div>
          <p className="text-xs text-muted-foreground mt-1">Entrées d'argent</p>
        </CardContent>
      </Card>

      <Card className="border-danger/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Retraits</CardTitle>
          <ArrowDownIcon className="h-4 w-4 text-danger" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-danger">{formatCurrency(totalRetraits)}</div>
          <p className="text-xs text-muted-foreground mt-1">Sorties d'argent</p>
        </CardContent>
      </Card>
    </div>
  )
}
