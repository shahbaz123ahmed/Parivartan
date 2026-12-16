import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLotusIcon } from "@/components/ui/BrandEmblem";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <BrandLotusIcon className="w-12 h-10 mx-auto mb-3" />
      <p className="text-xs uppercase tracking-[0.2em] text-[#A57554]">
        Page Not Found
      </p>
      <h1 className="mt-1 font-serif text-4xl font-semibold text-[#240F07]">
        This Weave Could Not Be Found
      </h1>
      <p className="mt-2 text-sm text-[#240F07]/75">
        The saree or page you are looking for may have moved to a new seasonal archive.
      </p>
      <Link
        href="/collections"
        className="mt-6 inline-flex items-center gap-2 px-7 py-2.5 bg-[#500E14] text-[#FFFBF0] text-sm font-medium rounded-sm hover:bg-[#3B090E]"
      >
        Explore Saree Collections
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
