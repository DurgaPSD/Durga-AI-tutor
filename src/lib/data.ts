export type Review = {
  id: string;
  studentName: string;
  studentAvatarId: string;
  rating: number;
  comment: string;
};

export type Tutor = {
  id: string;
  name: string;
  headline: string;
  subjects: string[];
  bio: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  avatarId: string;
  reviews: Review[];
};

export const tutors: Tutor[] = [
  {
    id: "1",
    name: "Jane Doe",
    headline: "Experienced Math & Science Tutor",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    bio: "With over 10 years of teaching experience, I specialize in making complex math and science concepts easy to understand. I hold a Master's degree in Physics and am passionate about helping students build confidence and achieve their academic goals. My teaching style is patient, encouraging, and tailored to each student's unique learning needs.",
    rating: 4.9,
    reviewCount: 120,
    hourlyRate: 50,
    avatarId: "tutor-1",
    reviews: [
      { id: "r1-1", studentName: "Alex Johnson", studentAvatarId: "student-1", rating: 5, comment: "Jane is an amazing tutor! She helped me understand calculus like no one else could. Highly recommended!" },
      { id: "r1-2", studentName: "Maria Garcia", studentAvatarId: "student-2", rating: 5, comment: "Her methods are so effective. My physics grades have improved dramatically." },
    ],
  },
  {
    id: "2",
    name: "John Smith",
    headline: "Professional English & History Guide",
    subjects: ["English Literature", "History", "Writing", "SAT Prep"],
    bio: "I am a certified English teacher with a passion for literature and history. I help students improve their writing skills, prepare for standardized tests (like the SAT), and develop a deep appreciation for the humanities. I believe in fostering critical thinking and analytical skills that extend beyond the classroom.",
    rating: 4.8,
    reviewCount: 85,
    hourlyRate: 45,
    avatarId: "tutor-2",
    reviews: [
      { id: "r2-1", studentName: "Chris Lee", studentAvatarId: "student-3", rating: 5, comment: "John's guidance on my college essays was invaluable. He's a fantastic writing coach." },
      { id: "r2-2", studentName: "Olivia Martinez", studentAvatarId: "student-4", rating: 4, comment: "Great at explaining historical contexts. Made history fun!" },
    ],
  },
  {
    id: "3",
    name: "Emily White",
    headline: "Computer Science & Programming Whiz",
    subjects: ["Python", "JavaScript", "Java", "Data Structures", "Algorithms"],
    bio: "As a software developer with a degree in Computer Science, I love sharing my knowledge of programming. I can help with everything from introductory concepts to advanced topics like algorithms and data structures. I focus on hands-on, project-based learning to make coding practical and fun.",
    rating: 5.0,
    reviewCount: 210,
    hourlyRate: 60,
    avatarId: "tutor-3",
    reviews: [
      { id: "r3-1", studentName: "Alex Johnson", studentAvatarId: "student-1", rating: 5, comment: "Emily is the best programming tutor I've ever had. She breaks down complex problems so well." },
      { id: "r3-2", studentName: "Maria Garcia", studentAvatarId: "student-2", rating: 5, comment: "I finally understand recursion thanks to her! She's incredibly patient and knowledgeable." },
    ],
  },
  {
    id: "4",
    name: "Michael Brown",
    headline: "Friendly Language Tutor (Spanish & French)",
    subjects: ["Spanish", "French", "ESL"],
    bio: "Hola! Bonjour! I'm a multilingual language enthusiast dedicated to making learning a new language an immersive and enjoyable experience. I focus on conversational practice, cultural nuances, and building a solid grammatical foundation. Let's start your language journey together!",
    rating: 4.7,
    reviewCount: 75,
    hourlyRate: 40,
    avatarId: "tutor-4",
    reviews: [
      { id: "r4-1", studentName: "Chris Lee", studentAvatarId: "student-3", rating: 5, comment: "Michael made learning Spanish so much fun. I feel much more confident speaking now." },
    ],
  },
  {
    id: "5",
    name: "Sarah Green",
    headline: "Art & Design Mentor",
    subjects: ["Drawing", "Painting", "Digital Art", "Art History"],
    bio: "I am a professional artist and illustrator with a Bachelor of Fine Arts. I offer personalized mentorship for aspiring artists of all levels. Whether you want to master the fundamentals of drawing, explore digital painting, or build a portfolio, I can provide the guidance and feedback you need to grow.",
    rating: 4.9,
    reviewCount: 92,
    hourlyRate: 55,
    avatarId: "tutor-5",
    reviews: [
      { id: "r5-1", studentName: "Olivia Martinez", studentAvatarId: "student-4", rating: 5, comment: "Sarah's feedback has been crucial for my portfolio. She has a great eye for detail and is very encouraging." },
    ],
  },
  {
    id: "6",
    name: "David Black",
    headline: "Economics & Business Studies Expert",
    subjects: ["Economics", "Business Studies", "Finance", "Accounting"],
    bio: "With a background in finance and an MBA, I help students navigate the complexities of economics and business. From microeconomics principles to corporate finance, I provide clear explanations and real-world examples to ensure a thorough understanding of the subject matter.",
    rating: 4.8,
    reviewCount: 115,
    hourlyRate: 65,
    avatarId: "tutor-6",
    reviews: [
        { id: "r6-1", studentName: "Alex Johnson", studentAvatarId: "student-1", rating: 5, comment: "David explains economics in a way that's easy to grasp. My grades went up significantly." },
    ],
  },
];
