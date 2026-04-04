import { cn } from "../../lib/utils";

type CatalogTagFilterProps = {
  options: string[];
  selectedTag: string | null;
  onSelect: (tag: string | null) => void;
};

function CatalogTagFilter({
  options,
  selectedTag,
  onSelect,
}: CatalogTagFilterProps) {
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#171410]">
        Tags
      </h3>
      <div className="flex flex-wrap gap-2">
        {options.map((tag) => (
          <button
            className={cn(
              "inline-flex items-center justify-center border px-3 py-2 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors duration-200",
              selectedTag === tag
                ? "border-[rgba(143,110,22,0.18)] bg-[#f3e6cc] text-[#2b1f18]"
                : "border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] text-[rgba(40,40,37,0.72)] hover:border-[rgba(143,110,22,0.22)] hover:text-[#171410]",
            )}
            key={tag}
            onClick={() => onSelect(selectedTag === tag ? null : tag)}
            type="button"
          >
            {tag}
          </button>
        ))}
      </div>
    </section>
  );
}

export default CatalogTagFilter;
