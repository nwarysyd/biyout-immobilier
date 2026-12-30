'use client';

import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n/translations';
import { sampleBlogPosts } from '@/lib/data/blog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, ArrowRight, ArrowLeft, FileText } from 'lucide-react';

export default function BlogPage() {
  const { locale } = useAppStore();
  const t = translations[locale];

  return (
    <div className="section-fade">
      <div className="bg-muted/40 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center gap-2 text-primary mb-2">
            <FileText className="h-5 w-5" />
            <span className="text-sm font-medium">{t.nav.blog}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t.blog.title}</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">{t.blog.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sampleBlogPosts.map((post) => {
            const title = locale === 'ar' ? post.titleAr : post.titleFr;
            const excerpt = locale === 'ar' ? post.excerptAr : post.excerptFr;
            const category = locale === 'ar' ? post.categoryAr : post.categoryFr;

            return (
              <Card key={post.id} className="overflow-hidden hover:shadow-md transition-shadow">
                {/* Image placeholder */}
                <div className="aspect-[16/9] bg-gradient-to-br from-muted to-muted/60 flex items-center justify-center">
                  <FileText className="h-10 w-10 text-muted-foreground/20" />
                </div>
                <CardContent className="p-5 space-y-3">
                  <Badge variant="secondary" className="text-xs">
                    {category}
                  </Badge>
                  <h3 className="text-sm font-semibold leading-snug line-clamp-2">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{excerpt}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime} {locale === 'ar' ? 'دقائق' : 'min'}
                      </span>
                    </div>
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
