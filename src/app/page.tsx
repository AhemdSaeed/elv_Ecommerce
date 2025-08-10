'use client';
import { useState } from 'react';
import SignInForm from './components/auth/SignInForm';
import SignUpModal from './components/auth/SignUpModal';
import SignUpPrompt from './components/auth/SignUpPrompt';
import Image from 'next/image';
export default function OnboardingPage() {
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  return (
    <>
      <div className={`flex items-center justify-center min-h-screen p-4  font-display `}>

        <Image
        src="/images/ContainBackground.png"
        alt="Background"
        fill
        className='-z-10'
        style={{ objectFit: "cover", objectPosition: "center" }}
        priority
      />

        <div className="flex w-full max-w-4xl rounded-2xl shadow-lg overflow-hidden">
          <SignUpPrompt onSignUpClick={() => setIsSignUpModalOpen(true)} />
          <SignInForm />
        </div>
        <SignUpModal isOpen={isSignUpModalOpen} onClose={() => setIsSignUpModalOpen(false)} />
        
      </div>
    </>
  );
}
