import { EventScene } from '@/components/three-scenes/event-scene';
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users } from 'lucide-react';

const events = [
  {
    title: "Swiggy Food Festival",
    date: "August 15-20, 2024",
    location: "Online Event",
    description: "Join us for a week-long celebration of food with exclusive deals from top restaurants.",
    sceneType: 'food',
    icon: <Calendar className="h-4 w-4" />
  },
  {
    title: "Instamart Mega Sale",
    date: "September 1-5, 2024",
    location: "In-app Event",
    description: "Stock up on groceries and essentials with massive discounts during our biggest sale of the year.",
    sceneType: 'grocery',
    icon: <Calendar className="h-4 w-4" />
  },
  {
    title: "Dineout Restaurant Week",
    date: "October 10-17, 2024",
    location: "Participating Cities",
    description: "Experience prix-fixe menus at top-tier restaurants. A culinary celebration you won't want to miss.",
    sceneType: 'food',
    icon: <Calendar className="h-4 w-4" />
  },
  {
    title: "Swiggy Community Meetup",
    date: "November 12, 2024",
    location: "Bangalore",
    description: "Connect with fellow foodies, share your Swiggy stories, and get a sneak peek at upcoming features.",
    sceneType: 'grocery',
    icon: <Users className="h-4 w-4" />
  }
];

export function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Events</div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Join Us at Our Next Event</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay updated on our latest events, from food festivals and exclusive sales to community meetups and culinary workshops.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 mt-12">
          {events.map(event => (
            <Card key={event.title} className="overflow-hidden rounded-xl shadow-lg group">
              <CardContent className="p-0">
                <div className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105">
                  <EventScene sceneType={event.sceneType} />
                </div>
                <div className="p-6">
                  <CardTitle className="font-headline mb-2">{event.title}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">{event.icon} {event.date}</div>
                    <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {event.location}</div>
                  </div>
                  <CardDescription>{event.description}</CardDescription>
                  <Button variant="outline" className="mt-4 border-primary text-primary-foreground hover:bg-primary/10">Learn More</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
