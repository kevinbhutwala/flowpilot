import React from "react";
import {
  Smile,
  Activity,
  Sparkles,
  Dumbbell,
  Building,
  Car,
  Camera,
  GraduationCap,
  Hotel,
  Wrench,
  ShoppingBag,
  Briefcase,
  Layers,
} from "lucide-react";

interface IndustryIconProps {
  name?: string;
  iconName?: string;
  className?: string;
}

export function IndustryIcon({ name, iconName, className = "w-5 h-5" }: IndustryIconProps) {
  const iconKey = iconName || name || "Layers";
  switch (iconKey) {
    case "Smile":
      return <Smile className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Dumbbell":
      return <Dumbbell className={className} />;
    case "Building":
      return <Building className={className} />;
    case "Car":
      return <Car className={className} />;
    case "Camera":
      return <Camera className={className} />;
    case "GraduationCap":
      return <GraduationCap className={className} />;
    case "Hotel":
      return <Hotel className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "ShoppingBag":
      return <ShoppingBag className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    default:
      return <Layers className={className} />;
  }
}
