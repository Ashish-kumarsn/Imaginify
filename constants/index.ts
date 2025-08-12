import { TransformationTypeKey } from "@/types";

// ✅ Type for Plan
export type Plan = {
  name: string;
  price: number;
  icon: string;
  credits: number;
  inclusions: {
    label: string;
    isIncluded: boolean;
  }[];
};

export const navLinks = [
  {
    label: "Home",
    route: "/",
    icon: "/assets/icons/home.svg",
  },
  {
    label: "Image Restore",
    route: "/transformations/add/restore",
    icon: "/assets/icons/image.svg",
  },
  {
    label: "Generative Fill",
    route: "/transformations/add/fill",
    icon: "/assets/icons/stars.svg",
  },
  {
    label: "Object Remove",
    route: "/transformations/add/remove",
    icon: "/assets/icons/scan.svg",
  },
  {
    label: "Object Recolor",
    route: "/transformations/add/recolor",
    icon: "/assets/icons/filter.svg",
  },
  {
    label: "Background Remove",
    route: "/transformations/add/removeBackground",
    icon: "/assets/icons/camera.svg",
  },
  {
    label: "Prompt to Image", // ✅ NEW FEATURE
    route: "/transformations/add/prompt-image",
    icon: "/assets/icons/stars.svg",
  },
  {
    label: "Profile",
    route: "/profile",
    icon: "/assets/icons/profile.svg",
  },
  {
    label: "Buy Credits",
    route: "/credits",
    icon: "/assets/icons/bag.svg",
  },
];

// ✅ Strongly typed plans array
export const plans: Plan[] = [
  {
    name: "Free",
    price: 0,
    icon: "/assets/icons/free.svg",
    credits: 10,
    inclusions: [
      { label: "Basic image processing", isIncluded: true },
      { label: "High-res output", isIncluded: false },
    ],
  },
  {
    name: "Pro",
    price: 20,
    icon: "/assets/icons/pro.svg",
    credits: 200,
    inclusions: [
      { label: "Basic image processing", isIncluded: true },
      { label: "High-res output", isIncluded: true },
    ],
  },
  {
    name: "Premium",
    price: 50,
    icon: "/assets/icons/premium.svg",
    credits: 600,
    inclusions: [
      { label: "Basic image processing", isIncluded: true },
      { label: "High-res output", isIncluded: true },
      { label: "Priority processing", isIncluded: true },
    ],
  },
];

// ✅ Typed transformationTypes using TransformationTypeKey
export const transformationTypes: Record<
  TransformationTypeKey,
  {
    type: TransformationTypeKey;
    title: string;
    subTitle: string;
    config: any;
    icon: string;
  }
> = {
  restore: {
    type: "restore",
    title: "Restore Image",
    subTitle: "Refine images by removing noise and imperfections",
    config: { restore: true },
    icon: "image.svg",
  },
  removeBackground: {
    type: "removeBackground",
    title: "Background Remove",
    subTitle: "Removes the background of the image using AI",
    config: { removeBackground: true },
    icon: "camera.svg",
  },
  fill: {
    type: "fill",
    title: "Generative Fill",
    subTitle: "Enhance an image's dimensions using AI outpainting",
    config: { fillBackground: true },
    icon: "stars.svg",
  },
  remove: {
    type: "remove",
    title: "Object Remove",
    subTitle: "Identify and eliminate objects from images",
    config: {
      remove: { prompt: "", removeShadow: true, multiple: true },
    },
    icon: "scan.svg",
  },
  recolor: {
    type: "recolor",
    title: "Object Recolor",
    subTitle: "Identify and recolor objects from the image",
    config: {
      recolor: { prompt: "", to: "", multiple: true },
    },
    icon: "filter.svg",
  },
  "prompt-image": {
    type: "prompt-image",
    title: "Prompt to Image",
    subTitle:
      "Sorry , we are currently working on this feature (every other model api is paid , we don't have money 🥲)",
    config: {
      promptImage: { prompt: "" },
    },
    icon: "stars.svg",
  },
};

export const aspectRatioOptions = {
  "1:1": {
    aspectRatio: "1:1",
    label: "Square (1:1)",
    width: 1000,
    height: 1000,
  },
  "3:4": {
    aspectRatio: "3:4",
    label: "Standard Portrait (3:4)",
    width: 1000,
    height: 1334,
  },
  "9:16": {
    aspectRatio: "9:16",
    label: "Phone Portrait (9:16)",
    width: 1000,
    height: 1778,
  },
};

export const defaultValues = {
  title: "",
  aspectRatio: "",
  color: "",
  prompt: "",
  publicId: "",
};

export const creditFee = -1;
