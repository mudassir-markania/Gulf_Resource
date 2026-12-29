import { AddToCartButton } from './AddToCartButton';
import { SafeImage } from './SafeImage';

interface ProductGridCardProps {
  name: string;
  image: string;
  category: string;
  subCategory?: string;
}

export function ProductGridCard({
  name,
  image,
  category,
  subCategory,
}: ProductGridCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface transition-all hover:border-primary/40 hover:shadow-md">
      <div className="flex h-48 w-full items-center justify-center border-b border-outline-variant bg-white p-4 overflow-hidden">
        <SafeImage
          src={image}
          alt={name}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          fallbackLabel={name}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {subCategory && (
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-secondary-blue">
              {subCategory}
            </p>
          )}
          <h3 className="font-title text-[16px] font-semibold leading-snug text-on-surface">
            {name}
          </h3>
        </div>
        <div className="mt-4 pt-3 border-t border-outline-variant/60">
          <AddToCartButton
            name={name}
            category={category}
            image={image}
            subCategory={subCategory}
          />
        </div>
      </div>
    </article>
  );
}
