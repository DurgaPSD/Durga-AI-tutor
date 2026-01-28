'use client'; // This needs to be a client component to use hooks

import Link from 'next/link';
import { BookOpen, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';
import { UserAvatar } from '@/components/auth/user-avatar';
import { Skeleton } from '@/components/ui/skeleton';

export function Header() {
  const { user, isUserLoading } = useUser();

  return (
    <header className="px-4 lg:px-6 h-16 flex items-center shadow-sm sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <BookOpen className="h-6 w-6 text-primary" />
        <span className="ml-2 text-xl font-semibold font-headline">TutorConnect</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
        {isUserLoading ? (
          <div className="flex items-center gap-4">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        ) : user ? (
          <>
            <Button variant="ghost" asChild>
              <Link href="/ai-tutor" prefetch={false}>
                <Bot className="mr-2 h-4 w-4" />
                AI Tutor
              </Link>
            </Button>
            <UserAvatar />
          </>
        ) : (
          <>
            <Button variant="ghost" asChild>
              <Link href="/login" prefetch={false}>
                Log In
              </Link>
            </Button>
            <Button asChild>
              <Link href="/signup" prefetch={false}>
                Sign Up
              </Link>
            </Button>
          </>
        )}
      </nav>
    </header>
  );
}
