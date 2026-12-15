interface SelectFilterProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (value: string) => void;
}

export function SelectFilter({ label, options, selected, onSelect }: SelectFilterProps) {
  return (
    <select
      aria-label={label}
      className="rounded-md border border-border bg-card px-3 py-2 text-sm"
      value={selected}
      onChange={(event) => onSelect(event.target.value)}
    >
      <option value="">{label}: todos</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {label}: {option.label}
        </option>
      ))}
    </select>
  );
}
