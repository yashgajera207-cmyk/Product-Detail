"use client";

interface Props {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({
  search,
  setSearch,
}: Props) {
  return (
    <div className="max-w-xl mx-auto mb-10">
      
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full p-4 rounded-2xl border border-gray-300 outline-none focus:ring-4 focus:ring-blue-300"
      />

    </div>
  );
}