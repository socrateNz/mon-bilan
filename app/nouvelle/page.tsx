"use client"

import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { TransactionForm } from "@/components/transaction-form"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"
import { Toaster } from "@/components/ui/sonner"

export default function NewTransactionPage() {
  const router = useRouter()

  const handleSuccess = () => {
    setTimeout(() => {
      router.push("/")
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/">
            <ArrowLeftIcon className="mr-2 h-4 w-4" />
            Retour au tableau de bord
          </Link>
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance">Nouvelle Transaction</h1>
            <p className="text-muted-foreground mt-1">Enregistrez un dépôt ou un retrait</p>
          </div>

          <TransactionForm onSuccess={handleSuccess} />
        </div>
      </main>

      <Toaster />
    </div>
  )
}
