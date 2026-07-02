import { brands } from "../data/brands";
import BrandCard from "./BrandCard";

interface BrandGridProps {
  gclidValue?: string;
}

export default function BrandGrid({ gclidValue }: BrandGridProps) {
  return (
    <section id="brands" className="py-12 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          {brands.map((brand, index) => (
            <BrandCard 
              key={brand.id} 
              brand={brand} 
              gclidValue={gclidValue}
              rank={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
