import {
  CircleGauge,
  Droplets,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Store,
  TimerReset,
  Wrench,
} from "lucide-react";

export const product = {
  brand: "ClearTap Labs",
  name: "AquaFlow Snap",
  tagline: "The faucet-tip upgrade for less splash and smoother rinsing.",
  shortDescription:
    "AquaFlow Snap replaces the removable aerator at the end of a compatible kitchen faucet to smooth water flow, reduce splash, and make everyday sink tasks easier to control.",
};

export const navItems = [
  { href: "/product", label: "Product" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/specs", label: "Specs" },
  { href: "/retailers", label: "Retailers" },
  { href: "/contact", label: "Contact" },
];

export const benefits = [
  {
    title: "Less splash at the sink",
    description:
      "The flow face spreads water into a steadier pattern so rinsing dishes, produce, and hands feels more controlled.",
    icon: Droplets,
  },
  {
    title: "Better everyday flow",
    description:
      "A stream-shaping insert helps uneven faucet streams feel smoother without asking customers to replace the whole faucet.",
    icon: CircleGauge,
  },
  {
    title: "Simple install path",
    description:
      "Designed as an aerator-end replacement, the unit installs with a common threaded connection and no plumbing changes.",
    icon: Wrench,
  },
  {
    title: "Retail-ready upgrade",
    description:
      "A small, understandable kitchen accessory that fits near faucet parts, sink tools, and quick kitchen upgrade displays.",
    icon: Store,
  },
];

export const features = [
  {
    title: "Splash-control flow face",
    description:
      "Micro-channel openings organize the stream so water lands with less scattering on plates, pans, and sink walls.",
    icon: Sparkles,
  },
  {
    title: "Threaded aerator replacement",
    description:
      "The product is positioned as a practical replacement for standard removable faucet aerators, not a full faucet system.",
    icon: Wrench,
  },
  {
    title: "Low-maintenance screen",
    description:
      "A removable screen helps catch sediment and can be rinsed during normal sink maintenance.",
    icon: TimerReset,
  },
  {
    title: "Durable wet-area materials",
    description:
      "Stainless, polymer, and silicone material callouts make the product feel credible for daily wet-area use.",
    icon: ShieldCheck,
  },
  {
    title: "Compact shelf footprint",
    description:
      "Compact packaging, clear benefit copy, and simple installation messaging make the product easy to explain in store.",
    icon: PackageCheck,
  },
];

export const steps = [
  {
    step: "01",
    title: "Remove the old aerator",
    description:
      "Unscrew the existing aerator from the faucet tip. If it is tight, use a towel and small wrench to avoid scratching the finish.",
  },
  {
    step: "02",
    title: "Check the thread fit",
    description:
      "Match the gasket and adapter style to the faucet. The fit guide covers common removable kitchen aerator thread directions.",
  },
  {
    step: "03",
    title: "Twist AquaFlow Snap in place",
    description:
      "Hand-tighten the unit until the gasket seats evenly. No sealant, wiring, batteries, or plumbing changes are required.",
  },
  {
    step: "04",
    title: "Run and rinse",
    description:
      "Turn the water on, check for drips at the connection, and rinse the screen for a few seconds before regular use.",
  },
];

export const faqs = [
  {
    question: "Is AquaFlow Snap a full faucet replacement?",
    answer:
      "No. It is presented as a small replacement unit for the aerator at the end of a compatible kitchen faucet.",
  },
  {
    question: "What problem does it solve?",
    answer:
      "It helps organize the water stream so common sink tasks create less splash and feel easier to control.",
  },
  {
    question: "Does it need power or an app?",
    answer:
      "No. It is a mechanical kitchen accessory with no batteries, wiring, Bluetooth, or app setup.",
  },
  {
    question: "Who is it for?",
    answer:
      "Homeowners, renters with compatible faucets, small kitchens, retail hardware customers, contractors, and distributors looking for simple kitchen upgrade products.",
  },
];

export const specs: [string, string][] = [
  ["Product type", "Kitchen faucet aerator replacement unit"],
  ["Model", "AFS-24"],
  ["Primary function", "Smooth stream pattern and reduce splash during sink use"],
  ["Connection", "Threaded faucet-tip connection with gasket and adapter kit"],
  ["Compatibility", "Designed for compatible faucets with removable aerators"],
  ["Included adapters", "Common internal and external thread adapter set"],
  ["Materials", "Brushed stainless face, acetal flow insert, silicone gasket"],
  ["Finish", "Satin steel with soft graphite inner ring"],
  ["Dimensions", "24 mm diameter x 38 mm length"],
  ["Maintenance", "Rinse removable screen when flow slows or sediment appears"],
  ["Power", "None"],
  ["Installation", "Hand-tighten after removing the existing aerator"],
  ["Retail package", "Single unit, gasket set, adapter guide, quick-start card"],
];

export const inquiryTypes = [
  "Product information",
  "Retail availability",
  "Bulk order discussion",
  "Distributor inquiry",
  "Installation question",
  "Other",
] as const;

export const customerTypes = [
  "Homeowner",
  "Retailer",
  "Distributor",
  "Contractor",
  "Other",
] as const;
