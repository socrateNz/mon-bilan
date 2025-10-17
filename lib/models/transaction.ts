import mongoose, { Schema, type Document } from "mongoose"

export interface ITransaction extends Document {
  type: "depot" | "retrait"
  amount: number
  description: string
  date: Date
  createdAt: Date
  updatedAt: Date
}

const TransactionSchema = new Schema<ITransaction>(
  {
    type: {
      type: String,
      enum: ["depot", "retrait"],
      required: [true, "Le type de transaction est requis"],
    },
    amount: {
      type: Number,
      required: [true, "Le montant est requis"],
      min: [0, "Le montant doit être positif"],
    },
    description: {
      type: String,
      required: [true, "La description est requise"],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, "La date est requise"],
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
)

// Index for faster queries
TransactionSchema.index({ date: -1 })
TransactionSchema.index({ type: 1 })

export default mongoose.models.Transaction || mongoose.model<ITransaction>("Transaction", TransactionSchema)
