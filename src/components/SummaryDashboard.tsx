import { CATEGORIES, CATEGORY_COLOR, formatCurrency, type Expense } from "@/lib/expenses";

interface Props {
  expenses: Expense[];
}

export function SummaryDashboard({ expenses }: Props) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const byCat = CATEGORIES.map((c) => ({
    category: c,
    total: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
  })).filter((r) => r.total > 0);

  const monthKey = new Date().toISOString().slice(0, 7);
  const thisMonth = expenses
    .filter((e) => e.date.startsWith(monthKey))
    .reduce((s, e) => s + e.amount, 0);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm lg:col-span-1">
        <p className="text-sm/6 opacity-80">Total spending</p>
        <p className="mt-2 font-mono text-4xl font-bold tracking-tight">
          {formatCurrency(total)}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-primary-foreground/20 pt-4 text-sm">
          <div>
            <p className="opacity-80">This month</p>
            <p className="font-mono font-semibold">{formatCurrency(thisMonth)}</p>
          </div>
          <div className="text-right">
            <p className="opacity-80">Entries</p>
            <p className="font-mono font-semibold">{expenses.length}</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
        <div className="flex items-baseline justify-between">
          <h3 className="font-semibold">By category</h3>
          <span className="text-xs text-muted-foreground">{byCat.length} active</span>
        </div>
        {byCat.length === 0 ? (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Category breakdown will appear here.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {byCat
              .sort((a, b) => b.total - a.total)
              .map(({ category, total: t }) => {
                const pct = total > 0 ? (t / total) * 100 : 0;
                return (
                  <li key={category}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: CATEGORY_COLOR[category] }}
                        />
                        <span className="font-medium">{category}</span>
                        <span className="text-muted-foreground">
                          {pct.toFixed(0)}%
                        </span>
                      </span>
                      <span className="font-mono font-semibold">{formatCurrency(t)}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: CATEGORY_COLOR[category],
                        }}
                      />
                    </div>
                  </li>
                );
              })}
          </ul>
        )}
      </div>
    </div>
  );
}
