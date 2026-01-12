'use client';

import { useState } from 'react';
import { ChatWindow } from './ChatWindow';
import { Button } from '@/components/ui/Button';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}

      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="fixed bottom-6 right-6 rounded-full shadow-2xl gap-2 z-40 hover:scale-105 transition-transform"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">{t('chat.button')}</span>
        </Button>
      )}
    </>
  );
}
