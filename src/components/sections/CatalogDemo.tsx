"use client";

import { useState } from "react";
import { BookOpen, PackageSearch } from "lucide-react";

const catalog = [
  { code: "OL-01", name: "Oli mesin 1 L", stock: 8, minimum: 10 },
  { code: "FU-02", name: "Filter udara", stock: 16, minimum: 5 },
  { code: "BS-03", name: "Busi standar", stock: 3, minimum: 8 },
];

export function CatalogDemo() {
  const [lowOnly, setLowOnly] = useState(false);
  const [query, setQuery] = useState("");
  const rows = catalog.filter(item =>
    (!lowOnly || item.stock < item.minimum) &&
    (item.name + " " + item.code).toLowerCase().includes(query.trim().toLowerCase())
  );
  return (
    <div id="contoh" className="rounded-3xl border border-[#b9ccc0] bg-white p-5 text-[#163c2e] shadow-xl sm:p-8">
      <div className="flex items-center gap-3"><BookOpen aria-hidden="true" /><h4 className="text-2xl">Stok toko suku cadang</h4></div>
      <p className="mt-1 text-sm text-[#536d60]">Data contoh</p>
      <div className="my-5 flex flex-wrap gap-2">
        {[false, true].map(low => <button type="button" key={String(low)} aria-pressed={lowOnly === low}
          onClick={() => setLowOnly(low)} className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${lowOnly === low ? "border-[#174f39] bg-[#174f39] text-white" : "border-[#b9ccc0] hover:bg-[#eff5ec]"}`}>
          {low ? "Stok menipis" : "Semua barang"}
        </button>)}
      </div>
      <label className="block text-xs font-bold" htmlFor="catalog-search">Cari nama atau kode barang</label>
      <input id="catalog-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Misalnya oli atau BS-03" className="my-2 w-full rounded-lg border border-[#b9ccc0] bg-[#f7faf6] px-3 py-2 text-sm" />
      <table className="mt-3 w-full text-left text-sm"><thead className="text-[#546b5b]"><tr><th scope="col">Barang</th><th scope="col" className="text-right">Sisa stok</th><th scope="col" className="text-right">Kondisi</th></tr></thead>
        <tbody>{rows.map(item => <tr key={item.code} className="border-b border-[#dbe5db]"><td className="py-2 font-semibold">{item.name}<small className="block font-mono font-normal">{item.code}</small></td><td className="text-right">{item.stock}</td><td className="text-right">{item.stock < item.minimum ? "Menipis" : "Cukup"}</td></tr>)}</tbody>
      </table>
      <p aria-live="polite" className="mt-4 flex items-center gap-2 text-sm"><PackageSearch size={17} aria-hidden="true" />{rows.length ? `${rows.length} barang ${lowOnly ? "dengan stok menipis" : "ditampilkan"}.` : "Tidak ada barang yang cocok."}</p>
    </div>
  );
}
