'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { askTutor } from '@/ai/flows/tutor-flow';
import { Book, Loader2 } from 'lucide-react';
import { Header } from '@/components/header';
import { useUser } from '@/firebase';
import { getInitials } from '@/lib/utils';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export default function AiTutorPage() {
  const { user } = useUser();
  const [subject, setSubject] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: 'Which subject do you want to chat with me about?',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    if (!subject) {
      const newSubject = userMessage;
      setSubject(newSubject);
      setMessages([
        ...newMessages,
        {
          role: 'model',
          content: `Great! Let's talk about ${newSubject}. What's your first question?`,
        },
      ]);
      setIsLoading(false);
    } else {
      if (userMessage.toLowerCase().match(/^(stop|end|restart|end chat)$/)) {
        setSubject(null);
        setMessages([
          {
            role: 'model',
            content: 'Which subject do you want to chat with me about?',
          },
        ]);
        setIsLoading(false);
        return;
      }
      
      try {
        const historyForAI = newMessages.filter(m => !(m.role === 'model' && (m.content.startsWith("Great! Let's talk about") || m.content.startsWith("Which subject do you want to chat with me about?"))));

        const response = await askTutor({
          subject,
          history: historyForAI,
        });
        setMessages([...newMessages, { role: 'model', content: response }]);
      } catch (error) {
        console.error(error);
        setMessages([
          ...newMessages,
          { role: 'model', content: 'Sorry, something went wrong. Please try again.' },
        ]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-6 bg-muted/20">
        <Card className="w-full max-w-3xl h-[80vh] flex flex-col shadow-2xl">
          <CardHeader className="border-b">
            <CardTitle className="flex items-center gap-3 font-headline text-xl">
              <Book className="text-primary" />
              AI Tutor {subject && <span className="font-semibold text-primary">{`: ${subject}`}</span>}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden p-0">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-4 ${
                      message.role === 'user' ? 'justify-end' : ''
                    }`}
                  >
                    {message.role === 'model' && (
                      <Avatar className="w-9 h-9 border bg-primary/10">
                         <AvatarFallback className="bg-transparent text-primary"><Book size={20}/></AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={`rounded-xl px-4 py-3 max-w-[85%] shadow-md ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card border'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                    {message.role === 'user' && (
                       <Avatar className="w-9 h-9 border">
                         <AvatarImage src={user?.photoURL || ''} alt={user?.displayName || 'User'} />
                         <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                 {isLoading && (
                   <div className="flex items-start gap-4">
                        <Avatar className="w-9 h-9 border bg-primary/10">
                            <AvatarFallback className="bg-transparent text-primary"><Book size={20}/></AvatarFallback>
                        </Avatar>
                        <div className="rounded-xl px-4 py-3 bg-card border shadow-md flex items-center">
                            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                        </div>
                   </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
            <div className="border-t p-4 bg-background/80">
              <form onSubmit={handleSendMessage} className="flex gap-4 items-center">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={subject ? `Ask about ${subject}...` : "Tell me a subject to get started"}
                  disabled={isLoading}
                  className="py-6 text-base"
                />
                <Button size="lg" type="submit" disabled={isLoading || !inputValue.trim()}>
                  Send
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
