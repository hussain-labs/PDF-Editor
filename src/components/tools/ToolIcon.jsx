import {
  FilePenLine,
  Combine,
  Scissors,
  Signature,
  LayoutGrid,
  RotateCw,
  Stamp,
  ImagePlus,
  FileText,
} from "lucide-react";

const ICON_MAP = {
  FilePenLine,
  Combine,
  Scissors,
  Signature,
  LayoutGrid,
  RotateCw,
  Stamp,
  ImagePlus,
};

export default function ToolIcon({ name, className = "h-5 w-5" }) {
  const Icon = ICON_MAP[name] || FileText;
  return <Icon className={className} aria-hidden="true" />;
}

