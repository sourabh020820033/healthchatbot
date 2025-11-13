import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AlertCircle, Activity, Shield, Info, AlertTriangle } from 'lucide-react';
import type { Disease } from '@/data/diseases';

interface DiseaseDetailsProps {
  disease: Disease | null;
  open: boolean;
  onClose: () => void;
}

export const DiseaseDetails = ({ disease, open, onClose }: DiseaseDetailsProps) => {
  if (!disease) return null;

  const severityColors = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">{disease.name}</DialogTitle>
              <DialogDescription>{disease.category}</DialogDescription>
            </div>
            <div className="flex gap-2">
              <Badge className={severityColors[disease.severity]}>
                {disease.severity}
              </Badge>
              {disease.contagious && (
                <Badge variant="outline">Contagious</Badge>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {disease.description}
            </p>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-destructive">
              <AlertCircle className="w-5 h-5" />
              <h3 className="font-semibold">Symptoms</h3>
            </div>
            <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
              {disease.symptoms.map((symptom, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-destructive mt-1">•</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-semibold">Causes & Risk Factors</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {disease.causes.map((cause, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-orange-600 dark:text-orange-400 mt-1">•</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary">
              <Activity className="w-5 h-5" />
              <h3 className="font-semibold">Treatment Options</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {disease.treatment.map((treatment, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{treatment}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-accent">
              <Shield className="w-5 h-5" />
              <h3 className="font-semibold">Prevention</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {disease.prevention.map((prevention, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>{prevention}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-muted rounded-lg p-4 mt-6">
            <div className="flex items-start gap-2">
              <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                This information is for educational purposes only. Always consult with a qualified healthcare 
                professional for medical advice, diagnosis, and treatment.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
