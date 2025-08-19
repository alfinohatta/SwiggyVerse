import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const tiers = [
  {
    name: "Swiggy One Lite",
    price: "₹99",
    period: "/ 3 months",
    description: "A lighter version for the occasional user.",
    features: [
      "10 free deliveries on food orders over ₹149",
      "10 free deliveries on Instamart orders over ₹199",
      "Up to 20% extra discounts on food",
      "Exclusive offers on Genie"
    ],
    isPopular: false,
  },
  {
    name: "Swiggy One",
    price: "₹149",
    period: "/ 3 months",
    description: "The ultimate convenience package for power users.",
    features: [
      "Unlimited free delivery on orders above ₹149",
      "Up to 30% extra discounts on food",
      "Flat 10% off on Instamart",
      "Extra discounts on Dineout",
      "10% off on Genie delivery fee"
    ],
    isPopular: true,
  }
];

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Swiggy One</div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Unlock a World of Benefits</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Join Swiggy One, the country’s only membership program offering benefits across food, quick commerce, dining out, and more. Choose the plan that's right for you.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'shadow-2xl border-2 border-primary transform hover:scale-105 transition-transform duration-300' : ''}`}>
              {tier.isPopular && (
                <div className="py-2 px-4 bg-accent text-accent-foreground text-sm font-bold text-center rounded-t-lg">Most Popular</div>
              )}
              <CardHeader className="text-center p-6">
                <CardTitle className="text-3xl font-bold font-headline">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-6 px-6">
                <div className="text-center">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
                <ul className="space-y-3 text-sm">
                  {tier.features.map(feature => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" /> 
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6 mt-auto">
                <Button className={`w-full font-bold ${tier.isPopular ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : ''}`} size="lg">Join Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-20 max-w-3xl mx-auto">
          <Card className="bg-secondary/50 border-0">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
              </div>
              <blockquote className="text-xl italic text-foreground/80 mb-6">
                “Swiggy One is a game-changer! The free deliveries and extra discounts save me so much money every month. It's a must-have for any foodie.”
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <Avatar>
                  <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="satisfied customer" />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold font-headline">Amit Patel</p>
                  <p className="text-sm text-muted-foreground">Swiggy One Member since 2022</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}