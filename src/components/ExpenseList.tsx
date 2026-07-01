import { CATEGORY_COLOR, formatCurrency, type Expense } from "@/lib/expenses";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

interface Props {
  expenses: Expense[];
  onEdit: (e: Expense) => void;
  onDelete: (id: string) => void;
}

export function ExpenseList({ expenses, onEdit, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border py-16 text-center">
        <p className="text-muted-foreground">No expenses yet. Add your first one above.</p>
      </div>
    );
  }

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      {/* Desktop table */}
      <table className="hidden w-full text-sm md:table">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr className="text-left">
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Note</th>
            <th className="px-4 py-3 font-medium text-right">Amount</th>
            <th className="px-4 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((e) => (
            <tr key={e.id} className="border-t border-border hover:bg-muted/30">
              <td className="px-4 py-3 whitespace-nowrap text-foreground">
                {new Date(e.date).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </td>
              <td className="px-4 py-3">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{
                    backgroundColor: `color-mix(in oklab, ${CATEGORY_COLOR[e.category]} 15%, transparent)`,
                    color: CATEGORY_COLOR[e.category],
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLOR[e.category] }}
                  />
                  {e.category}
                </span>
              </td>
              <td className="px-4 py-3 text-muted-foreground max-w-xs truncate">
                {e.note || <span className="italic opacity-60">—</span>}
              </td>
              <td className="px-4 py-3 text-right font-mono font-semibold">
                {formatCurrency(e.amount)}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <Button size="icon" variant="ghost" onClick={() => onEdit(e)} aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDelete(e.id)}
                    aria-label="Delete"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="divide-y divide-border md:hidden">
        {sorted.map((e) => (
          <li key={e.id} className="p-4 flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium"
                  style={{
                    backgroundColor: `color-mix(in oklab, ${CATEGORY_COLOR[e.category]} 15%, transparent)`,
                    color: CATEGORY_COLOR[e.category],
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLOR[e.category] }}
                  />
                  {e.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(e.date).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              {e.note && (
                <p className="mt-1.5 truncate text-sm text-foreground">{e.note}</p>
              )}
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="font-mono font-semibold">{formatCurrency(e.amount)}</span>
              <div className="flex gap-1">
                <Button size="icon" variant="ghost" onClick={() => onEdit(e)} aria-label="Edit">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => onDelete(e.id)}
                  aria-label="Delete"
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
