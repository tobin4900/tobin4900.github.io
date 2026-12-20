import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demos } from "@/lib/demos";
import { PgLanding, ClinicLanding, CoachingLanding, GymLanding, HomestayLanding, PhotographerLanding, RealEstateLanding, SalonLanding } from "@/components/landing/MoreLandings";
import { DentalLanding } from "@/components/landing/DentalLanding";
import { InteriorLanding } from "@/components/landing/InteriorLanding";
import { RepairLanding } from "@/components/landing/RepairLanding";
import { RestaurantLanding } from "@/components/landing/RestaurantLanding";
import { ShopLanding } from "@/components/landing/ShopLanding";
import { WorkshopLanding } from "@/components/landing/WorkshopLanding";

const pages: Record<string, React.ComponentType> = {
  "smilecare-dental": DentalLanding,
  "spice-route-restaurant": RestaurantLanding,
  "quickfix-mobile-repair": RepairLanding,
  "urban-nest-interiors": InteriorLanding,
  "metro-auto-workshop": WorkshopLanding,
  "fresh-basket-store": ShopLanding,
  "aura-salon-spa": SalonLanding,
  "ironcore-fitness-gym": GymLanding,
  "brightpath-coaching": CoachingLanding,
  "coastline-homestay": HomestayLanding,
  "lightframe-photography": PhotographerLanding,
  "keystone-realty": RealEstateLanding,
  "carewell-family-clinic": ClinicLanding,
  "nest-pg-hostel": PgLanding,
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = demos.find((x) => x.slug === slug);
  // Sample pages describe fictional businesses, so keep them out of search results.
  return d ? { title: `${d.name} (sample website)`, description: d.line, robots: { index: false, follow: false } } : {};
}

export default async function DemoPage({ params }: Props) {
  const Page = pages[(await params).slug];
  if (!Page) notFound();
  return <Page />;
}
