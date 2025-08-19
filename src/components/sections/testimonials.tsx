import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Marketing Manager",
    testimonial: "Swiggy Instamart is a lifesaver! I can get my groceries delivered in 10 minutes, which is just incredible. It saves me so much time.",
    avatar: "https://placehold.co/40x40.png",
    hint: "woman smiling"
  },
  {
    name: "Rohan Kumar",
    role: "Software Engineer",
    testimonial: "I use Swiggy Food almost every day. The variety of restaurants is amazing, and the delivery is always fast and reliable. The 3D tracking is a cool feature!",
    avatar: "https://placehold.co/40x40.png",
    hint: "man portrait"
  },
  {
    name: "Anjali Mehta",
    role: "Graphic Designer",
    testimonial: "Swiggy Dineout has completely changed how I explore restaurants. The deals are fantastic, and booking a table is so easy. Highly recommend it!",
    avatar: "https://placehold.co/40x40.png",
    hint: "woman professional"
  },
  {
    name: "Vikram Singh",
    role: "Startup Founder",
    testimonial: "Swiggy Genie is my go-to for sending documents across the city. It's fast, reliable, and I can track the delivery in real-time. An absolute essential for my business.",
    avatar: "https://placehold.co/40x40.png",
    hint: "man business"
  },
  {
    name: "Sunita Rao",
    role: "Homemaker",
    testimonial: "The Swiggy One membership is worth every penny. Free deliveries and extra discounts have saved my family a significant amount of money. It's a no-brainer!",
    avatar: "https://placehold.co/40x40.png",
    hint: "woman happy"
  },
  {
    name: "David Chen",
    role: "University Student",
    testimonial: "As a student, late-night study sessions are common. Swiggy is always there for me with a huge variety of options, even at 2 AM. The best study buddy!",
    avatar: "https://placehold.co/40x40.png",
    hint: "student happy"
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Testimonials</div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">What Our Customers Say</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Millions of happy customers rely on Swiggy for their daily needs. Here's what some of them have to say.
          </p>
        </div>
        <div className="mt-12">
          <Carousel opts={{ align: "start", loop: true }} className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col">
                      <CardContent className="flex flex-col justify-between p-6 flex-grow">
                        <blockquote className="text-lg font-semibold leading-snug">
                          “{item.testimonial}”
                        </blockquote>
                        <div className="flex items-center gap-4 mt-6 pt-6 border-t">
                          <Avatar>
                            <AvatarImage src={item.avatar} data-ai-hint={item.hint} />
                            <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold font-headline">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.role}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex"/>
            <CarouselNext className="hidden sm:flex"/>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
