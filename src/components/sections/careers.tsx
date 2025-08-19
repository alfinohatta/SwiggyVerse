import { Button } from "@/components/ui/button";
import { CareersScene } from "@/components/three-scenes/careers-scene";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Zap, Users, BrainCircuit } from 'lucide-react';

const perks = [
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Fast-Paced Environment",
    description: "Thrive in a dynamic atmosphere where innovation and speed are celebrated."
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Diverse & Inclusive Culture",
    description: "Be part of a team that values different perspectives and backgrounds."
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "Impactful Work",
    description: "Contribute to projects that directly impact millions of users every day."
  }
]

const featuredRoles = [
  {
    title: "Senior Product Manager, Instamart",
    location: "Bangalore",
    department: "Product"
  },
  {
    title: "Lead Software Engineer, Mobile (iOS)",
    location: "Remote",
    department: "Engineering"
  },
  {
    title: "Data Scientist, Logistics",
    location: "Gurgaon",
    department: "Data Science"
  }
]

export function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6 space-y-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
           <Card className="overflow-hidden rounded-xl shadow-lg h-[400px]">
             <CardContent className="p-0 h-full">
                <CareersScene className="h-full" />
             </CardContent>
           </Card>
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Careers</div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Build the Future of Convenience</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Be a part of a team that's revolutionizing convenience in India. We're looking for passionate, innovative individuals to help us solve complex challenges and create a lasting impact.
            </p>
          </div>
        </div>

        <div>
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Why Join Us?</div>
            <h3 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">An Environment for Growth</h3>
          </div>
          <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {perks.map((perk) => (
              <Card key={perk.title} className="text-center p-6 flex flex-col items-center hover:shadow-xl hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                <CardContent>
                  {perk.icon}
                  <h4 className="font-headline font-semibold text-xl my-4">{perk.title}</h4>
                  <p className="text-muted-foreground">{perk.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <div>
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Featured Roles</div>
            <h3 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Find Your Fit</h3>
          </div>
          <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRoles.map((role) => (
                <Card key={role.title}>
                  <CardContent className="p-6">
                      <CardDescription>{role.department}</CardDescription>
                      <CardTitle className="text-xl font-headline mt-2 mb-4">{role.title}</CardTitle>
                      <p className="text-muted-foreground mb-6">{role.location}</p>
                      <Button variant="outline" className="w-full border-accent text-accent-foreground hover:bg-accent/10">
                          Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                  </CardContent>
                </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold" size="lg">View All Openings</Button>
          </div>
        </div>

      </div>
    </section>
  );
}
