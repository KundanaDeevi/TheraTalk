
import React from 'react';
import Image from 'next/image';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-brain-circuit"><path d="M12 5a3 3 0 1 0-5.997.125"/><path d="M18.675  વિનાશક.05A3.002 3.002 0 0 0 14.999 7"/><path d="M12 12a3 3 0 1 0-5.997.125"/><path d="M18.675 16.05A3.002 3.002 0 0 0 14.999 19"/><path d="M12 19a3 3 0 1 0-5.997.125"/><path d="M12.999 5.125A3 3 0 1 0 7 8m6.675 8.05a3 3 0 1 0-5.675 3.95M12.999 12.125A3 3 0 1 0 7 15"/><path d="M16 8h.01"/><path d="M19 12h.01"/><path d="M16 16h.01"/><path d="M5 8H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1"/><path d="M12 8h6a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-6"/></svg>
          <h1 className="mt-4 text-3xl font-bold text-primary">TheraTalk</h1>
          <p className="text-muted-foreground">Your AI guide to a brighter future.</p>
        </div>
        {children}
      </div>
    </div>
  );
}
