import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="flex min-h-[calc(100svh-137px)] flex-col items-center justify-center text-center text-[#10131f]">
    <h1 className="text-[clamp(88px,min(25vw,21svh),180px)] font-extrabold leading-[0.85] tracking-[-0.05em]">404</h1>
    <p className="mt-[clamp(18px,3svh,30px)] text-[clamp(18px,1.8vw,24px)] font-medium">This page could not be found</p>
    <Link to="/" className="mt-1.5 p-2.5 text-lg font-medium underline underline-offset-[5px]">
      Back to home
    </Link>
  </section>
);

export default NotFound;
