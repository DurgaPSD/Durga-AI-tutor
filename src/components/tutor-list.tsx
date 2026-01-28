"use client";

import { useState, useMemo } from 'react';
import type { Tutor } from '@/lib/data';
import { TutorCard } from '@/components/tutor-card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

type TutorListProps = {
  tutors: Tutor[];
};

export default function TutorList({ tutors }: TutorListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTutors = useMemo(() => {
    if (!searchTerm) {
      return tutors;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return tutors.filter(tutor =>
      tutor.name.toLowerCase().includes(lowercasedTerm) ||
      tutor.subjects.some(subject => subject.toLowerCase().includes(lowercasedTerm)) ||
      tutor.headline.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm, tutors]);

  return (
    <div className="space-y-8">
      <div className="flex justify-center">
        <div className="relative w-full max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, subject, or keyword..."
            className="w-full pl-10 py-6 text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {filteredTutors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h3 className="text-xl font-medium font-headline">No Tutors Found</h3>
          <p className="text-muted-foreground mt-2">Try adjusting your search terms.</p>
        </div>
      )}
    </div>
  );
}
