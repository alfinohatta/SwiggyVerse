'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Utensils, ShoppingCart, Martini, Bike } from 'lucide-react';
import { ServiceScene } from '@/components/three-scenes/service-scene';

type ServiceTitle = 'Swiggy Food' | 'Swiggy Instamart' | 'Swiggy Dineout' | 'Swiggy Genie';

const services: {
  icon: JSX.Element;
  title: ServiceTitle;
  description: string;
}[] = [
  {
    icon: <Utensils className="w-10 h-10 mb-4 text-primary" />,
    title: 'Swiggy Food',
    description: 'Collaborating with nearly 2 lakh restaurants across 600+ cities to bring your favorite food to your doorstep.',
  },
  {
    icon: <ShoppingCart className="w-10 h-10 mb-4 text-primary" />,
    title: 'Swiggy Instamart',
    description: 'Delivering groceries and essentials across 40+ categories in as little as 10 minutes, available in over 120 cities.',
  },
  {
    icon: <Martini className="w-10 h-10 mb-4 text-primary" />,
    title: 'Swiggy Dineout',
    description: 'Discover and book tables at top restaurants, enjoying great discounts and a seamless dining experience.',
  },
  {
    icon: <Bike className="w-10 h-10 mb-4 text-primary" />,
    title: 'Swiggy Genie',
    description: 'Your personal errand runner. We pick up and drop off anything, from documents to laundry, within your city.',
  },
];

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceTitle | null>(null);

  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Our Services</div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">One App for All Your Needs</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From delicious meals to last-minute groceries and everything in between, Swiggy has you covered. Select a service to see it in action.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {services.map((service) => (
            <div key={service.title} onClick={() => setSelectedService(service.title)}>
              <Card className="h-full cursor-pointer hover:shadow-xl hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader>
                  {service.icon}
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        
        <Dialog open={!!selectedService} onOpenChange={(isOpen) => !isOpen && setSelectedService(null)}>
          <DialogContent className="max-w-md h-[400px] p-0">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle className="font-headline text-2xl">{selectedService}</DialogTitle>
              <DialogDescription>Dynamic and interactive 3D realistic animation showcase.</DialogDescription>
            </DialogHeader>
            {selectedService && <ServiceScene serviceType={selectedService} />}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
