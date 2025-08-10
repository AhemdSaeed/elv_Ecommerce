'use client'; 
import Image from 'next/image';
import React from 'react';
type SignUpPromptProps = {
  onSignUpClick: () => void; 
};

const SignUpPrompt = ({ onSignUpClick }: SignUpPromptProps) => {
  return (
     <div 
      className={`w-1/2   text-white p-12 relative overflow-hidden flex flex-col justify-center items-center rounded-r-xl`}
      
    >
    <div>
      {/*  */}
    
      <Image
        src="/images/backgroundImgLogin.png"
        alt="Background"
        fill 
        className='blur'
        style={{ objectFit: "cover", objectPosition: "center" }}
        priority  
      />
   
    
      {/*  */}
    </div>
      <h2 className="text-3xl font-display font-bold mb-4 z-10 text-center">Hello, Friend!</h2>
      <p className="mb-8 z-10 text-center">Enter your personal details and start your journey with us.</p>
      
      <button
        onClick={onSignUpClick}
        className="w-full max-w-xs bg-[#4d97c5] border-2 border-white text-white font-semibold py-3 px-6 rounded-2xl hover:bg-[#C0D6E4] hover:text-white cursor-pointer transition duration-300 z-10"
      >
        Sign Up
      </button>
    </div>
  );
};

export default SignUpPrompt;