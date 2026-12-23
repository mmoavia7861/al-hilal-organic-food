"use client"; import Link from "next/link";
import { useCart } from "@/components/cart";
import { ProductCard } from "@/components/ui";
import { Heart } from "lucide-react";
export default function Wishlist() {
  const { wishlist } = useCart();
  return (
    <div className="max-w-7xl mx-auto px-4 pt-10">
      <h1 className="font-serif text-4xl font-bold text-[#14532d] flex items-center gap-3"><Heart className="text-[#b91c1c]" /> Aap ki Wishlist</h1>
      <p className="text-[#52796f] mt-2">Pasandeeda products yahan mehfooz rehte hain — is device par.</p>
      {wishlist.length === 0 ? (
        <div className="text-center pt-14">
          <p className="text-[#52796f]">Wishlist khaali hai. Kisi product par dil (heart) dabayein, wo yahan aa jaye ga.</p>
          <Link href="/shop" className="ah-btn inline-block mt-6 bg-[#a87b12] text-white font-bold px-7 py-3.5 rounded-full">Shop Karein</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-9">
          {wishlist.map((p: any) => <ProductCard key={p.slug} p={p} />)}
        </div>
      )}
    </div>
  );
}
