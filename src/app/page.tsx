import { Header } from '@/components/header';
import TutorList from '@/components/tutor-list';
import { tutors } from '@/lib/data';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
                  Find Your Perfect Tutor
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Connect with experienced tutors for any subject. Personalized learning starts here.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="tutors" className="w-full pb-12 md:pb-24 lg:pb-32">
          <div className="container px-4 md:px-6">
            <TutorList tutors={tutors} />
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 TutorConnect. All rights reserved.</p>
      </footer>
    </>
  );
}
