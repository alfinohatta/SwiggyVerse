import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Handshake, BarChart, Users, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const partners = [
  { name: 'Burger King', logo: 'https://placehold.co/150x80.png', hint: "fast food" },
  { name: 'Subway', logo: 'https://placehold.co/150x80.png', hint: "sandwich shop" },
  { name: 'Wow! Momo', logo: 'https://placehold.co/150x80.png', hint: "asian food" },
  { name: 'Faasos', logo: 'https://placehold.co/150x80.png', hint: "food delivery" },
  { name: 'Behrouz Biryani', logo: 'https://placehold.co/150x80.png', hint: "indian food" },
  { name: 'Pizza Hut', logo: 'https://placehold.co/150x80.png', hint: "pizza restaurant" },
  { name: 'KFC', logo: 'https://placehold.co/150x80.png', hint: "fried chicken" },
  { name: 'McDonalds', logo: 'https://placehold.co/150x80.png', hint: "burger joint" },
];

const benefits = [
    {
        icon: <BarChart className="h-8 w-8 text-primary" />,
        title: "Grow Your Business",
        description: "Increase your reach and sales by tapping into our massive user base."
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: "Wider Customer Base",
        description: "Connect with millions of food lovers across India."
    },
    {
        icon: <Handshake className="h-8 w-8 text-primary" />,
        title: "Seamless Partnership",
        description: "We provide the tools and support you need to succeed."
    }
]

export function PartnersSection() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6 space-y-20">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Our Partners</div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Powering Restaurants Across India</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are proud to partner with nearly 2 lakh restaurants, from local heroes to global chains, helping them thrive in the digital age.
          </p>
        </div>
        
        <div className="mx-auto grid max-w-5xl grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {partners.map(partner => (
              <div key={partner.name} className="flex justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={150}
                  height={80}
                  className="object-contain"
                  data-ai-hint={partner.hint}
                />
              </div>
            ))}
        </div>

        <div>
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Why Partner With Us?</div>
                <h3 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Unlock Your Potential</h3>
            </div>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="text-center p-6 flex flex-col items-center hover:shadow-xl hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent>
                    {benefit.icon}
                    <h4 className="font-headline font-semibold text-xl my-4">{benefit.title}</h4>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
        </div>

        <div className="text-center bg-secondary rounded-lg p-12">
            <h3 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl mb-4">Ready to Join Us?</h3>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg mb-8">
                Become a Swiggy partner and start your growth journey today. It's quick, easy, and opens up a world of opportunities.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                Become a Partner <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
        </div>
      </div>
    </section>
  );
}
