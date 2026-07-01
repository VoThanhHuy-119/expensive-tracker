import { useEffect, useState } from "react";
import { CATEGORIES, type Category, type Expense } from "@/lib/expenses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  initial?: Expense | null;
  onSubmit: (data: Omit<Expense, "id">) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

const todayISO = () => new Date().toISOString().slice(0, 10);

export function ExpenseForm({ initial, onSubmit, onCancel, submitLabel = "Add expense" }: Props) {
  const [amount, setAmount] = useState<string>(initial ? String(initial.amount) : "");
  const [category, setCategory] = useState<Category>(initial?.category ?? "Food");
  const [date, setDate] = useState<string>(initial?.date ?? todayISO());
  const [note, setNote] = useState<string>(initial?.note ?? "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initial) {
      setAmount(String(initial.amount));
      setCategory(initial.category);
      setDate(initial.date);
      setNote(initial.note);
    }
  }, [initial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!Number.isFinite(num) || num <= 0) {
      setError("Enter an amount greater than 0.");
      return;
    }
    if (!date) {
      setError("Pick a date.");
      return;
    }
    setError(null);
    onSubmit({ amount: num, category, date, note: note.trim() });
    if (!initial) {
      setAmount("");
      setNote("");
      setDate(todayISO());
      setCategory("Food");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-2">
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="font-mono"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
          <SelectTrigger id="category">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="date">Date</Label>
        <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="note">Note</Label>
        <Input
          id="note"
          type="text"
          placeholder="e.g. Coffee with Sam"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={80}
        />
      </div>
      {error && (
        <p className="sm:col-span-2 text-sm text-destructive">{error}</p>
      )}
      <div className="sm:col-span-2 flex gap-2 justify-end">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
