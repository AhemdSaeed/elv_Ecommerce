'use client';

import React, { useState, useEffect } from 'react';
import { Dancing_Script } from "next/font/google";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "700"],
});

type TypingHeaderProps = {
  messages: string[];
};

const TypingHeader = ({ messages }: TypingHeaderProps) => {
  const [currentText, setCurrentText] = useState(''); // The text currently being displayed
  const [messageIndex, setMessageIndex] = useState(0); // Index of the current message
  const [charIndex, setCharIndex] = useState(0); // Index of the current character in the message
  const [isDeleting, setIsDeleting] = useState(false); // Indicates if we are in the deleting phase

  useEffect(() => {
    const handleTyping = () => {
      const fullText = messages[messageIndex]; // Get the full current message

      if (!isDeleting) {
        if (charIndex < fullText.length) {
          setCurrentText(prev => prev + fullText.charAt(charIndex));
          setCharIndex(prev => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (charIndex > 0) {
          setCurrentText(prev => prev.substring(0, prev.length - 1));
          setCharIndex(prev => prev - 1);
        } else {
          setIsDeleting(false);
          setMessageIndex(prev => (prev + 1) % messages.length);
        }
      }
    };

    const typingSpeed = isDeleting ? 75 : 150;
    const timer = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, messageIndex, messages]);

  return (
    <h1 className={`${dancingScript.className} text-4xl font-bold`}>
      {currentText}
      <span className="inline-block w-1 h-8 bg-white animate-blink ml-1"></span>
    </h1>

  );
};

export default TypingHeader;
