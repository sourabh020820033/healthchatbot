import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Shield, Activity, Info } from 'lucide-react';
import type { Disease } from '@/data/diseases';

interface DiseaseCardProps {
  disease: Disease;
  onClick: () => void;
}

export const DiseaseCard = ({ disease, onClick }: DiseaseCardProps) => {
  const severityColors = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <Card 
      className="cursor-pointer transition-all hover:shadow-medium hover:-translate-y-1"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{disease.name}</CardTitle>
            <CardDescription className="text-sm">{disease.category}</CardDescription>
          </div>
          <div className="flex flex-col gap-2">
            <Badge className={severityColors[disease.severity]}>
              {disease.severity}
            </Badge>
            {disease.contagious && (
              <Badge variant="outline" className="text-xs">
                Contagious
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {disease.description}
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <AlertCircle className="w-4 h-4 text-destructive" />
            <span>{disease.symptoms.length} symptoms</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="w-4 h-4 text-primary" />
            <span>{disease.treatment.length} treatments</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-4 h-4 text-accent" />
            <span>{disease.prevention.length} prevention tips</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Info className="w-4 h-4 text-secondary" />
            <span>{disease.causes.length} known causes</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
