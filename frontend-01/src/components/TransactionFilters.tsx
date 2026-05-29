interface TransactionFiltersProps {
  searchTerm: string;
  onSearchTermChange: (searchTerm: string) => void;
}

export function TransactionFilters({
  searchTerm,
  onSearchTermChange,
}: TransactionFiltersProps) {
  return (
    <section className="filters" aria-label="Transaction filters">
      <label>
        Search transactions
        <input
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="Merchant or category"
        />
      </label>
    </section>
  );
}
