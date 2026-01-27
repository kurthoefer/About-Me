import { ArrowDown, Box } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

export default function Hero() {
  return (
    <section className='relative h-dvh w-full flex flex-col justify-center items-center overflow-hidden bg-slate-950 text-white px-6'>
      {/* Background */}
      <div className='absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]'></div>
      <div className='absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_-100px,#3b82f615,transparent)]'></div>

      {/* Main Content */}
      <div className='z-10 max-w-4xl text-center space-y-8'>
        {/* The Badge - Now Dynamic */}
        <StatusBadge />

        {/* Headline */}
        <h1 className='text-5xl md:text-8xl font-bold tracking-tight text-white'>
          Code, Config, <br className='hidden md:block' />
          <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400'>
            & Canvas.
          </span>
        </h1>

        {/* Sub-headline */}
        <p className='text-lg md:text-2xl text-slate-400 leading-relaxed max-w-3xl mx-auto font-light'>
          I am a Software Engineer who prioritizes structure and simplicity. I
          build performant applications where
          <span className='text-slate-100 font-normal'>
            {' '}
            every piece is placed with intention.
          </span>
        </p>

        {/* CTA Buttons */}
        <div className='flex flex-col sm:flex-row gap-4 justify-center pt-8'>
          <a
            href='#projects'
            className='px-8 py-4 rounded-lg bg-slate-100 text-slate-950 font-bold hover:bg-white transition active:scale-95 flex items-center justify-center gap-2'
          >
            <Box size={20} />
            See My Work
          </a>
          <a
            href='#contact'
            className='px-8 py-4 rounded-lg bg-transparent border border-white/10 hover:bg-white/5 transition active:scale-95 text-white font-medium backdrop-blur-sm'
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className='absolute bottom-10 animate-bounce text-slate-500'>
        <ArrowDown
          size={24}
          strokeWidth={1.5}
        />
      </div>
    </section>
  );
}
