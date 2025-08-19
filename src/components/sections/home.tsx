import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { ThreeScene } from '@/components/three-scene';

export function HomeSection() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <ThreeScene className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="relative z-10 flex h-full items-center justify-center text-center">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tighter text-foreground">
              Welcome to the SwiggyVerse
            </h1>
            <p className="max-w-[700px] text-foreground/80 md:text-xl">
              Experience unparalleled convenience with a touch of magic. Your city's best, delivered in minutes by our fleet of moving characters.
            </p>
            <div>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg">
                Order Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
