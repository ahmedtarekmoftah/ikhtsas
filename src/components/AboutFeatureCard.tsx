import Image from "next/image";
import { Award, Eye, Handshake, Target, Users } from "lucide-react";

const features = [
  { icon: Award, title: "Experience", text: "16+ Years in the market" },
  { icon: Users, title: "Quality", text: "International standards" },
  { icon: Handshake, title: "Trust", text: "Hundreds of satisfied clients" },
];

export default function AboutFeatureCard() {
  return (
    <div className="relative w-full">
      {/* Sweeping curved top edge */}
      <div aria-hidden="true" className="relative h-[90px] w-full overflow-visible sm:h-[120px] lg:h-[170px]">
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="block h-full w-full drop-shadow-[0_-10px_22px_rgba(26,2,8,0.2)]"
        >
          <path
            d="M0,180 L0,92 C0,28 48,2 150,10 C280,20 390,0 560,18 C740,38 860,118 1045,142 C1200,162 1335,166 1440,168 L1440,180 Z"
            fill="#FAF8F6"
          />
        </svg>
      </div>

      <div className="bg-[#FAF8F6] px-5 pb-10 pt-2 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14 lg:pt-0">
        <div className="mx-auto max-w-[1400px]">
          {/* Top 3 Features */}
          <div className="grid grid-cols-1 divide-y divide-[#D9B8C0] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 py-6 first:pt-0 last:pb-0 sm:px-8 sm:py-2 sm:first:pl-0 sm:last:pr-0"
                >
                  <Icon
                    className="mt-0.5 h-9 w-9 shrink-0 text-[#6B0F24]"
                    strokeWidth={1.8}
                  />
                  <div>
                    <h3 className="text-[22px] font-bold tracking-[-0.01em] text-[#1e1e1e]">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#555555]">
                      {feature.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <hr className="mt-8 border-0 border-t border-[#E6DDE0]" />

          {/* Bottom Row: Image + Mission + Vision */}
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[320px_minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-10">
            {/* Left Image */}
            <div className="relative h-[210px] overflow-hidden rounded-[20px] shadow-[0_8px_20px_rgba(0,0,0,0.12)] sm:h-[240px] lg:h-[190px]">
              <Image
                src="/about-heros.webp"
                alt="Modern windows and doors"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 320px, 100vw"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-[linear-gradient(125deg,#6d0d22_48%,transparent_50%)] opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-[linear-gradient(235deg,#59233B_48%,transparent_50%)] opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/15"
              />
            </div>

            {/* Mission */}
            <div>
              <div className="flex items-center gap-3">
                <Target className="h-8 w-8 text-[#59233B]" strokeWidth={1.9} />
                <h3 className="text-[24px] font-bold tracking-[-0.01em] text-[#59233B]">
                  Our Mission
                </h3>
              </div>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#222222]">
                To deliver durable, elegant, and energy-efficient solutions that
                enhance modern living in Qatar.
              </p>
            </div>

            {/* Vertical divider */}
            <div className="hidden h-full min-h-[120px] w-px bg-[#D9B8C0] lg:block" />

            {/* Vision */}
            <div className="border-t border-[#D9B8C0] pt-7 lg:border-t-0 lg:pt-0">
              <div className="flex items-center gap-3">
                <Eye className="h-8 w-8 text-[#59233B]" strokeWidth={1.9} />
                <h3 className="text-[24px] font-bold tracking-[-0.01em] text-[#59233B]">
                  Our Vision
                </h3>
              </div>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#222222]">
                To be the most{" "}
                <strong className="font-semibold text-[#1a1a1a]">trusted</strong>{" "}
                and preferred partner for windows and doors solutions in the
                region.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
