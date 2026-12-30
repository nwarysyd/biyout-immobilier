'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { sampleProjects } from '@/lib/data/projects';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Calendar, Building2, ArrowRight, ArrowLeft } from 'lucide-react';

export default function NewDevelopmentsPage() {
  const { locale, setCurrentPage } = useAppStore();
  const t = translations[locale];

  const statusConfig = {
    'in-progress': { label: t.newProjects.inProgress, color: 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300' },
    'planned': { label: t.newProjects.planned, color: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300' },
    'completed': { label: t.newProjects.completed, color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300' },
  };

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2">
            <Building2 className="h-5 w-5" />
            <span className="text-sm font-medium">{t.nav.newProjects}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t.newProjects.title}</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">{t.newProjects.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sampleProjects.map((project) => {
            const status = statusConfig[project.status];
            const name = locale === 'ar' ? project.nameAr : project.nameFr;
            const desc = locale === 'ar' ? project.descriptionAr : project.descriptionFr;
            const developer = locale === 'ar' ? project.developerAr : project.developerFr;
            const location = `${locale === 'ar' ? project.cityAr : project.cityFr}, ${locale === 'ar' ? project.wilayaAr : project.wilayaFr}`;

            return (
              <Card key={project.id} className="overflow-hidden hover:shadow-md transition-shadow">
                {/* Image placeholder */}
                <div className="aspect-[16/7] bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20 flex items-center justify-center">
                  <Building2 className="h-16 w-16 text-emerald-200 dark:text-emerald-800" />
                </div>
                <CardContent className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold">{name}</h3>
                    <Badge className={`shrink-0 text-xs ${status.color}`}>
                      {status.label}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span>{developer}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span>{project.deliveryDate}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{desc}</p>

                  {/* Unit types */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.unitTypes.map((unit) => (
                      <Badge key={unit} variant="secondary" className="text-xs">
                        {unit}
                      </Badge>
                    ))}
                  </div>

                  {/* Price range */}
                  <div className="pt-2 border-t border-border">
                    <p className="text-sm font-semibold text-primary">{project.priceRange}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
