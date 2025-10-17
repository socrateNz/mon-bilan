"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface ChartData {
  period: string
  depots: number
  retraits: number
}

interface TransactionChartProps {
  data: ChartData[]
  period: string
}

export function TransactionChart({ data, period }: TransactionChartProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)

    switch (period) {
      case "day":
        return format(date, "HH:mm", { locale: fr })
      case "week":
      case "month":
        return format(date, "dd MMM", { locale: fr })
      case "year":
        return format(date, "MMM yyyy", { locale: fr })
      default:
        return format(date, "dd/MM", { locale: fr })
    }
  }

  const chartData = data.map((item) => ({
    name: formatDate(item.period),
    Dépôts: Number(item.depots),
    Retraits: Number(item.retraits),
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Évolution des Transactions</CardTitle>
        <CardDescription>Visualisation de vos dépôts et retraits</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            Dépôts: {
              label: "Dépôts",
              color: "hsl(var(--success))",
            },
            Retraits: {
              label: "Retraits",
              color: "hsl(var(--danger))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="Dépôts" fill="var(--color-Dépôts)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Retraits" fill="var(--color-Retraits)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
