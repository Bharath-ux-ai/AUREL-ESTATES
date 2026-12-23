import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Residence } from "@/types/residence";
import { formatSqFt } from "@/lib/utils";

interface ResidenceComparisonProps {
  residences: Residence[];
}

export function ResidenceComparison({ residences }: ResidenceComparisonProps) {
  return (
    <div className="border border-[#85877E]/25 bg-[#20221D]/45 p-5 sm:p-10">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B7A17A]">
            Portfolio Comparison
          </span>
          <h2 className="mt-2 font-serif text-3xl text-[#F2F0E9] sm:text-4xl">
            Architectural Scale Matrix
          </h2>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#85877E]">
          Fictional Demo Specifications
        </p>
      </div>

      {/* Responsive Mobile Comparison Cards */}
      <div className="space-y-4 md:hidden">
        {residences.map((item) => (
          <div
            key={item.slug}
            className="border border-[#85877E]/25 bg-[#151713] p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Link
                  href={`/residences/${item.slug}`}
                  className="font-serif text-2xl text-[#FFFFFF] hover:text-[#B7A17A]"
                >
                  {item.name}
                </Link>
                <p className="mt-0.5 text-xs text-[#85877E]">{item.propertyType}</p>
              </div>
              <Link
                href={`/residences/${item.slug}`}
                className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-[#B7A17A]"
              >
                Inspect →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#85877E]/20 pt-4 text-xs">
              <div>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-[#85877E]">
                  Suites
                </span>
                <span className="mt-1 block font-serif text-lg text-[#B7A17A]">
                  {item.bedrooms} BR
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-[#85877E]">
                  Built-up
                </span>
                <span className="mt-1 block font-serif text-lg text-[#F2F0E9]">
                  {formatSqFt(item.builtUpAreaSqFt)}
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-[0.18em] text-[#85877E]">
                  Plot
                </span>
                <span className="mt-1 block font-serif text-lg text-[#F2F0E9]">
                  {formatSqFt(item.plotAreaSqFt)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tablet / Desktop Matrix Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#85877E]/30 text-[10px] uppercase tracking-[0.22em] text-[#B7A17A]">
              <th className="py-4 pr-6 font-medium">Residence Concept</th>
              <th className="py-4 pr-6 font-medium">Typology</th>
              <th className="py-4 pr-6 font-medium">Suites</th>
              <th className="py-4 pr-6 font-medium">Built-up</th>
              <th className="py-4 pr-6 font-medium">Plot Scale</th>
              <th className="py-4 text-right font-medium">Dossier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#85877E]/20 text-sm font-light">
            {residences.map((item) => (
              <tr key={item.slug} className="transition-colors hover:bg-[#151713]/50">
                <td className="py-5 pr-6">
                  <Link
                    href={`/residences/${item.slug}`}
                    className="font-serif text-2xl text-[#FFFFFF] transition-colors hover:text-[#B7A17A]"
                  >
                    {item.name}
                  </Link>
                  <span className="mt-0.5 block text-xs text-[#85877E]">{item.precinct}</span>
                </td>
                <td className="py-5 pr-6 text-[#F2F0E9]/82">{item.propertyType}</td>
                <td className="py-5 pr-6 font-serif text-xl text-[#B7A17A]">
                  {item.bedrooms} BR / {item.bathrooms} BA
                </td>
                <td className="py-5 pr-6 text-[#F2F0E9]">{formatSqFt(item.builtUpAreaSqFt)}</td>
                <td className="py-5 pr-6 text-[#F2F0E9]/82">{formatSqFt(item.plotAreaSqFt)}</td>
                <td className="py-5 text-right">
                  <Link
                    href={`/residences/${item.slug}`}
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B7A17A] hover:text-[#FFFFFF]"
                  >
                    <span>Inspect</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
