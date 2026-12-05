"use client";

import { useEffect, useState } from "react";
import Button from "@/app/components/ui/button";
import ProductCard from "@/app/components/store/product-card";
import { listPublicProducts } from "@/app/modules/catalog/product/services/public-product.service";
import type { PublicProduct } from "@/app/modules/catalog/product/types/public-product.type";

const filters = [
  { label: "Todos", category: "" },
  { label: "Laptops", category: "laptops" },
  { label: "Gráficas", category: "tarjetas-de-video" },
  { label: "Monitores", category: "monitores" },
];

type ProductResult = { key: string; products: PublicProduct[]; error: boolean };

export default function RecentProducts() {
  const [category, setCategory] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<ProductResult | null>(null);
  const requestKey = `${category}:${attempt}`;
  const current = result?.key === requestKey ? result : null;

  useEffect(() => {
    let active = true;
    void listPublicProducts({ page: 1, per_page: 8, order: "desc", category_slug: category || undefined })
      .then((response) => { if (active) setResult({ key: requestKey, products: response.data, error: false }); })
      .catch(() => { if (active) setResult({ key: requestKey, products: [], error: true }); });
    return () => { active = false; };
  }, [category, requestKey]);

  return (
    <section id="productos-destacados" className="px-4 pb-8 pt-8 sm:px-6 min-[761px]:px-[clamp(24px,4.1vw,50px)]" aria-labelledby="recent-products-title">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h2 id="recent-products-title" className="m-0 text-xl font-bold leading-tight tracking-[-0.025em] text-[#111827]">Productos recomendados</h2>
          <p className="mb-0 mt-1 text-[10px] text-[#71839d]">Últimos productos agregados al catálogo.</p>
        </div>
        <nav className="flex max-w-full gap-1.5 overflow-x-auto pb-1" aria-label="Filtrar productos recientes">
          {filters.map((filter) => <Button type="button" size="chip" variant={filter.category === category ? "black" : "outline"} key={filter.label} aria-pressed={filter.category === category} onClick={() => setCategory(filter.category)}>{filter.label}</Button>)}
        </nav>
      </div>
      {!current ? <p className="py-6 text-sm text-[#647895]" role="status">Cargando productos...</p> : current.error ? <div className="py-6 text-sm text-red-700" role="alert">No se pudieron cargar los productos. <button type="button" className="cursor-pointer font-semibold underline" onClick={() => setAttempt((value) => value + 1)}>Reintentar</button></div> : current.products.length === 0 ? <p className="py-6 text-sm text-[#647895]">No hay productos disponibles en esta categoría.</p> : <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 md:grid-cols-4">{current.products.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
    </section>
  );
}
