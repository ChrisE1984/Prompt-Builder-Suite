interface SelectAllButtonProps {
  allSelected: boolean;
  groupLabel: string;
  onClick: () => void;
}

export function SelectAllButton({ allSelected, groupLabel, onClick }: SelectAllButtonProps) {
  const action = allSelected ? "Deselect all" : "Select all";

  return (
    <button
      type="button"
      aria-label={`${action} ${groupLabel}`}
      aria-pressed={allSelected}
      onClick={onClick}
      className="shrink-0 rounded-sm text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {action}
    </button>
  );
}
