import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center shadow-sm sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <BookOpen className="h-6 w-6 text-primary" />
        <span className="ml-2 text-xl font-semibold font-headline">TutorConnect</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Button variant="ghost" asChild>
          <Link href="#" prefetch={false}>
            Log In
          </Link>
        </Button>
        <Button asChild>
          <Link href="#" prefetch={false}>
            Sign Up
          </Link>
        </Button>
      </nav>
    </header>
  );
}
