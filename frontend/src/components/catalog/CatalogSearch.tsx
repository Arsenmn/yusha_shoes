import { Search } from "lucide-react";

type CatalogSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

function CatalogSearch({ value, onChange }: CatalogSearchProps) {
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#171410]">
        Search
      </h3>
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a99672]" />
        <input
          className="w-full border border-[rgba(143,110,22,0.12)] bg-[#fbf6ea] py-3 pl-10 pr-4 text-sm text-[#171410] outline-none placeholder:text-[#a99672] transition-colors duration-200 focus:border-[rgba(143,110,22,0.24)]"
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search the catalogue"
          type="search"
          value={value}
        />
      </label>
    </section>
  );
}

export default CatalogSearch;
