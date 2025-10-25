import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  step?: string;
}

const FeatureCard = ({ icon: Icon, title, description, step }: FeatureCardProps) => {
  return (
    <Card className="shadow-card hover:shadow-glow transition-smooth border-border/50">
      <CardHeader>
        <div className="flex items-center gap-4">
          {step && (
            <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0">
              {step}
            </div>
          )}
          <div className="bg-primary p-3 rounded-xl">
            <Icon className="h-6 w-6 text-primary-foreground" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
