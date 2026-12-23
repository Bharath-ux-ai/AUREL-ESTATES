import type { Residence } from "@/types/residence";
import { formatSqFt } from "@/lib/utils";

interface PropertySpecsProps {
  residence: Residence;
}

export function PropertySpecs({ residence }: PropertySpecsProps) {
  const specs = [
    { label: "Bedrooms", value: `${residence.bedrooms} Suites` },
    { label: "Bathrooms", value: `${residence.bathrooms} Bathrooms` },
    { label: "Built-up Area", value: formatSqFt(residence.builtUpAreaSqFt) },
    { label: "Plot Area", value: formatSqFt(residence.plotAreaSqFt) },
    { label: "Property Type", value: residence.propertyType },
    { label: "Location", value: `${residence.precinct}` },
    { label: "Classification", value: residence.availabilityStatus },
  ];

  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-1 border-t border-[#85877E]/30 sm:grid-cols-2 lg:grid-cols-4">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="border-b border-[#85877E]/25 py-5 pr-6 sm:border-r sm:border-[#85877E]/15 sm:px-5 lg:last:border-r-0"
          >
            <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#85877E]">
              {spec.label}
            </dt>
            <dd className="mt-2 font-serif text-2xl text-[#B7A17A]">{spec.value}</dd>
          </div>
        ))}
      </dl>

      <p className="text-xs tracking-[0.06em] text-[#85877E]">
        Demonstration Note: All areas, suite counts, and property specifications are fictional
        demonstration figures created for illustrative purposes.
      </p>
    </div>
  );
}
