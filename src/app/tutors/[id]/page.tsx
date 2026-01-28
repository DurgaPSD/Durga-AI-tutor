import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { tutors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/header';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Star, MessageCircle, CalendarPlus, ChevronLeft } from 'lucide-react';
import { BookingDialog } from '@/components/booking-dialog';
import { MessageDialog } from '@/components/message-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find(t => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  const tutorImage = PlaceHolderImages.find(img => img.id === tutor.avatarId);
  const avatarUrl = tutorImage?.imageUrl || `https://picsum.photos/seed/${tutor.id}/400/400`;
  const imageHint = tutorImage?.imageHint || 'person portrait';

  return (
    <>
      <Header />
      <main className="container mx-auto py-8 px-4 md:px-6">
        <div className="mb-6">
            <Link href="/#tutors" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Tutors
            </Link>
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12">
          <aside className="md:col-span-1 lg:col-span-1 md:sticky md:top-24 h-fit">
            <Card className="overflow-hidden">
              <CardHeader className="p-0">
                <div className="aspect-square relative">
                  <Image
                    src={avatarUrl}
                    alt={`Profile of ${tutor.name}`}
                    fill
                    className="object-cover"
                    data-ai-hint={imageHint}
                    priority
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <h1 className="text-2xl font-bold font-headline">{tutor.name}</h1>
                <p className="text-muted-foreground mt-1">{tutor.headline}</p>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <span className="text-lg font-bold">{tutor.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({tutor.reviewCount} reviews)</span>
                </div>
                <div className="font-bold text-2xl text-primary mt-4">
                  ${tutor.hourlyRate}<span className="text-base font-normal text-muted-foreground">/hr</span>
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  <BookingDialog tutorName={tutor.name}>
                    <CalendarPlus />
                    Book a Session
                  </BookingDialog>
                  <MessageDialog tutorName={tutor.name}>
                    <MessageCircle />
                    Send a Message
                  </MessageDialog>
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="md:col-span-2 lg:col-span-3 space-y-8">
            <section id="about">
              <h2 className="text-2xl font-bold font-headline mb-4">About Me</h2>
              <p className="text-foreground/80 leading-relaxed">{tutor.bio}</p>
            </section>
            
            <Separator />
            
            <section id="subjects">
              <h2 className="text-2xl font-bold font-headline mb-4">Subjects</h2>
              <div className="flex flex-wrap gap-3">
                {tutor.subjects.map(subject => (
                  <Badge key={subject} variant="outline" className="text-base py-1 px-4 bg-accent/20 border-accent">{subject}</Badge>
                ))}
              </div>
            </section>
            
            <Separator />

            <section id="reviews">
              <h2 className="text-2xl font-bold font-headline mb-4">Student Reviews</h2>
              <div className="space-y-6">
                {tutor.reviews.map(review => {
                  const studentImage = PlaceHolderImages.find(img => img.id === review.studentAvatarId);
                  const studentAvatarUrl = studentImage?.imageUrl || `https://picsum.photos/seed/${review.id}/100/100`;
                  const studentImageHint = studentImage?.imageHint || 'person avatar';

                  return (
                    <Card key={review.id} className="bg-card/50">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <Avatar>
                            <AvatarImage src={studentAvatarUrl} alt={review.studentName} data-ai-hint={studentImageHint} />
                            <AvatarFallback>{review.studentName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold">{review.studentName}</h3>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground/30'}`} />
                                ))}
                              </div>
                            </div>
                            <p className="text-muted-foreground mt-2 text-sm">{review.comment}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
