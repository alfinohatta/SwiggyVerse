import { AboutScene } from '@/components/three-scenes/about-scene';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, Zap, Heart, Clock, Award, Star } from 'lucide-react';

const milestones = [
  {
    year: "2014",
    event: "Swiggy is founded in Bangalore, India.",
    icon: <Clock className="h-6 w-6 text-primary" />
  },
  {
    year: "2018",
    event: "Achieved unicorn status, valued at over $1 billion.",
    icon: <Award className="h-6 w-6 text-primary" />
  },
  {
    year: "2021",
    event: "Launched Swiggy Instamart for quick grocery delivery.",
    icon: <Zap className="h-6 w-6 text-primary" />
  },
  {
    year: "2024",
    event: "Celebrating a decade of unparalleled convenience.",
    icon: <Star className="h-6 w-6 text-primary" />
  }
]

const values = [
    {
      title: "Customer First",
      description: "We are obsessed with our customers and work tirelessly to earn their trust and delight them.",
      icon: <Heart className="h-10 w-10 mb-4 text-primary" />
    },
    {
      title: "Ownership",
      description: "We are all owners and always act on behalf of the entire company, not just our own team.",
      icon: <Briefcase className="h-10 w-10 mb-4 text-primary" />
    },
    {
      title: "Bias for Action",
      description: "Speed matters in business. We value calculated risk-taking and delivering results quickly.",
      icon: <Zap className="h-10 w-10 mb-4 text-primary" />
    }
]

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6 space-y-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">About Us</div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Elevating Quality of Life</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Founded in 2014, Swiggy is India’s pioneering on-demand convenience platform. Our mission is to elevate the quality of life for the urban consumer by offering unparalleled convenience. With an extensive footprint in food delivery, quick commerce, and more, we are committed to innovation and a superior customer experience.
            </p>
          </div>
          <Card className="overflow-hidden rounded-xl shadow-lg h-[400px]">
            <CardContent className="p-0 h-full">
               <AboutScene className="h-full" />
            </CardContent>
          </Card>
        </div>

        <div>
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Our Journey</div>
              <h3 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">A Decade of Delivery</h3>
          </div>
          <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
              {milestones.map((milestone, index) => (
                  <div key={index} className="relative mb-12">
                      <div className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                          <div className="w-1/2">
                              <div className={`${index % 2 === 0 ? 'pl-8' : 'pr-8 text-right'}`}>
                                  <div className="p-4 rounded-lg bg-card shadow-md">
                                      <h4 className="font-headline font-bold text-xl mb-1">{milestone.year}</h4>
                                      <p className="text-muted-foreground">{milestone.event}</p>
                                  </div>
                              </div>
                          </div>
                          <div className="w-1/2 flex justify-center">
                              <div className="absolute top-1/2 -translate-y-1/2 bg-secondary p-3 rounded-full border-2 border-primary z-10">
                                  {milestone.icon}
                              </div>
                          </div>
                      </div>
                  </div>
              ))}
          </div>
        </div>

        <div>
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Our Values</div>
                <h3 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">What Drives Us</h3>
            </div>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value) => (
                <Card key={value.title} className="text-center p-6 flex flex-col items-center hover:shadow-xl hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent>
                    {value.icon}
                    <h4 className="font-headline font-semibold text-xl mb-2">{value.title}</h4>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
}