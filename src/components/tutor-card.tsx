import Link from 'next/link';
import Image from 'next/image';
import type { Tutor } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';

type TutorCardProps = {
  tutor: Tutor;
};

export function TutorCard({ tutor }: TutorCardProps) {
  const placeholderImage = PlaceHolderImages.find(img => img.id === tutor.avatarId);
  const avatarUrl = placeholderImage?.imageUrl || 'https://placehold.co/400x400';
  const imageHint = placeholderImage?.imageHint || 'person portrait';

  return (
    <Link href={`/tutors/${tutor.id}`} className="group">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-square relative">
            <Image
              src={avatarUrl}
              alt={`Profile picture of ${tutor.name}`}
              fill
              className="object-cover"
              data-ai-hint={imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="space-y-1">
            <CardTitle className="font-headline text-xl">{tutor.name}</CardTitle>
            <p className="text-muted-foreground text-sm">{tutor.headline}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {tutor.subjects.slice(0, 3).map(subject => (
              <Badge key={subject} variant="secondary">{subject}</Badge>
            ))}
            {tutor.subjects.length > 3 && (
              <Badge variant="secondary">+{tutor.subjects.length - 3} more</Badge>
            )}
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-semibold">{tutor.rating.toFixed(1)}</span>
              <span className="text-muted-foreground">({tutor.reviewCount} reviews)</span>
            </div>
            <div className="font-semibold text-lg text-primary">
              ${tutor.hourlyRate}<span className="text-sm font-normal text-muted-foreground">/hr</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
