import Image from "next/image";
import Button from "@/app/components/ui/button";
import type { PublicProduct } from "@/app/modules/catalog/product/types/public-product.type";

export default function ProductCard({ product }: { product: PublicProduct }) {
  const inStock = product.stock > 0;
  const price = product.price.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <article className="flex h-full min-w-0 flex-col rounded-xl border border-[#dce3ed] bg-white p-1.5">
      <div className="relative aspect-[1.62] w-full overflow-hidden rounded-md bg-slate-100">
        {product.primaryImageUrl ? <Image src={product.primaryImageUrl} alt={product.name} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw" className="object-cover" /> : null}
      </div>
      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-2">
        <p className="m-0 text-[9px] font-medium uppercase leading-[1.3] tracking-[0.02em] text-[#526582]">{product.brandName}{product.brandName && product.categoryName && <span aria-hidden="true"> • </span>}{product.categoryName}</p>
        <h3 className="mb-0 mt-1 min-h-7 text-xs font-semibold leading-[1.35] text-[#111827]">{product.name}</h3>
        <p className={`mt-auto inline-flex items-center gap-1.5 pt-2 text-[9px] font-medium ${inStock ? "text-emerald-700" : "text-slate-500"}`}>
          <span className={`h-[6px] w-[6px] rounded-full ${inStock ? "bg-emerald-500" : "bg-slate-400"}`} />{inStock ? "En stock" : "Agotado"}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="m-0 text-base font-bold text-[#111827]">S/. {price}</p>
          {product.categorySlug && <Button href={`/productos/${product.categorySlug}/${product.slug}`} size="small">Ver detalle</Button>}
        </div>
      </div>
    </article>
  );
}
