// Marks a private business (operatorType "business") so readers can tell it
// apart from the free public programs that make up most of the directory.
export default function BusinessBadge({ operatorType }: { operatorType?: string | null }) {
  if (operatorType !== "business") return null;
  return (
    <span className="inline-flex items-center rounded-pill border border-ink/20 bg-white px-3 py-1 text-sm font-bold text-ink">
      Business
    </span>
  );
}
