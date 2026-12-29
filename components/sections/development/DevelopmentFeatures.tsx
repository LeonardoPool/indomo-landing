import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import {
  ArchiveBoxIcon,
  BankIcon,
  BuildingsIcon,
  CarIcon,
  GlobeHemisphereIcon,
  HouseIcon,
  ParkIcon,
  PlantLeavesIcon,
  PoolIcon,
  ProjectorScreenChartIcon,
  SecurityTagIcon,
  SignatureIcon,
  SparklesIcon,
  SunHorizonIcon,
  SunIcon,
} from "@/components/icons/IndomoIcons";
import type {
  DevelopmentData,
  DevelopmentFeature,
  DevelopmentFeatureIcon,
} from "@/data/developments";

export interface DevelopmentFeaturesProps {
  identity: DevelopmentData["identity"];
  featuresLayout: DevelopmentData["featuresLayout"];
  features: readonly DevelopmentFeature[];
}

function renderFeatureIcon(icon?: DevelopmentFeatureIcon) {
  switch (icon) {
    case "bank":
      return <BankIcon className="h-12 w-12 text-brand-primary" />;
    case "chart":
      return (
        <ProjectorScreenChartIcon className="h-12 w-12 text-brand-primary" />
      );
    case "plant":
      return <PlantLeavesIcon className="h-12 w-12 text-brand-primary" />;
    case "sun":
      return <SunHorizonIcon className="h-12 w-12 text-brand-primary" />;
    case "house":
      return <HouseIcon className="h-12 w-12 text-brand-primary" />;
    case "car":
      return <CarIcon className="h-12 w-12 text-brand-primary" />;
    case "globe":
      return <GlobeHemisphereIcon className="h-12 w-12 text-brand-primary" />;
    case "security":
      return <SecurityTagIcon className="h-12 w-12 text-brand-primary" />;
    case "park":
      return <ParkIcon className="h-12 w-12 text-brand-primary" />;
    case "sparkles":
      return <SparklesIcon className="h-12 w-12 text-brand-primary" />;
    case "signature":
      return <SignatureIcon className="h-12 w-12 text-brand-primary" />;
    case "sun-full":
      return <SunIcon className="h-12 w-12 text-brand-primary" />;
    case "archive":
      return <ArchiveBoxIcon className="h-12 w-12 text-brand-primary" />;
    case "pool":
      return <PoolIcon className="h-12 w-12 text-brand-primary" />;
    case "buildings":
      return <BuildingsIcon className="h-12 w-12 text-brand-primary" />;
    default:
      return null;
  }
}

function FeatureCard({ feature }: { feature: DevelopmentFeature }) {
  return (
    <Reveal direction="up" className="h-full">
      <article className="flex h-full min-h-[220px] flex-col justify-between gap-10 rounded-xl border border-black/[0.06] bg-surface-white p-7">
        <div>{renderFeatureIcon(feature.icon)}</div>
        <div>
          <h2 className="text-xl font-medium leading-snug text-ink-primary sm:text-[22px]">
            {feature.title}
          </h2>
          <p className="type-body mt-3 text-ink-muted">{feature.description}</p>
        </div>
      </article>
    </Reveal>
  );
}

export function DevelopmentFeatures({
  identity,
  featuresLayout,
  features,
}: DevelopmentFeaturesProps) {
  const isThreePlusTwo = featuresLayout === "three-plus-two";
  const firstRow = isThreePlusTwo ? features.slice(0, 3) : features;
  const secondRow = isThreePlusTwo ? features.slice(3) : [];

  return (
    <section
      aria-label="Identidad y características"
      className="indomo-section bg-surface-white"
    >
      <div className="indomo-container">
        {/* Identidad gráfica del desarrollo */}
        <div className="mb-12 flex flex-col items-start gap-6 lg:mb-14 lg:max-w-3xl">
          <Image
            src={identity.logoUrl}
            alt={identity.logoAlt}
            width={identity.logoWidth}
            height={identity.logoHeight}
            className="h-auto max-h-24 w-auto object-contain"
          />
          <p className="type-body-lg text-ink-muted">{identity.introText}</p>
        </div>

        {/* Grid de características: 3+2 en SOLHÁ, 3+3 en los demás */}
        {isThreePlusTwo ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {firstRow.map((feature) => (
                <FeatureCard key={feature.title} feature={feature} />
              ))}
            </div>
            {secondRow.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {secondRow.map((feature) => (
                  <FeatureCard key={feature.title} feature={feature} />
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {firstRow.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
