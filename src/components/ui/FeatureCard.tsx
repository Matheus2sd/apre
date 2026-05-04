import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

type FeatureCardProps = {
  title: string;
  text: string;
  icon: LucideIcon;
  dark?: boolean;
};

export function FeatureCard({ title, text, icon: Icon, dark = false }: FeatureCardProps) {
  return (
    <Card dark={dark} className="group h-full">
      <div className={dark ? "text-white" : "text-simple-blue"}>
        <div className={dark ? "mb-6 inline-flex rounded-lg bg-white/10 p-3 transition duration-300 group-hover:scale-105 group-hover:bg-simple-blue" : "mb-6 inline-flex rounded-lg bg-simple-blue-soft p-3 transition duration-300 group-hover:scale-105 group-hover:bg-simple-blue group-hover:text-white"}>
          <Icon size={24} strokeWidth={1.8} />
        </div>
      </div>
      <h3 className={dark ? "text-lg font-semibold text-white" : "text-lg font-semibold text-simple-charcoal"}>
        {title}
      </h3>
      <p className={dark ? "mt-3 text-[15px] leading-7 text-white/64" : "mt-3 text-[15px] leading-7 text-simple-muted"}>
        {text}
      </p>
    </Card>
  );
}
