import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demos } from "@/lib/demos";
import { Salon } from "@/components/landing/bespoke/Salon";
import { Gym } from "@/components/landing/bespoke/Gym";
import { Coaching } from "@/components/landing/bespoke/Coaching";
import { Homestay } from "@/components/landing/bespoke/Homestay";
import { Photographer } from "@/components/landing/bespoke/Photographer";
import { Realty } from "@/components/landing/bespoke/Realty";
import { Clinic } from "@/components/landing/bespoke/Clinic";
import { Pg } from "@/components/landing/bespoke/Pg";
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
  "aura-salon-spa": Salon,
  "ironcore-fitness-gym": Gym,
  "brightpath-coaching": Coaching,
  "coastline-homestay": Homestay,
  "lightframe-photography": Photographer,
  "keystone-realty": Realty,
  "carewell-family-clinic": Clinic,
  "nest-pg-hostel": Pg,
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
