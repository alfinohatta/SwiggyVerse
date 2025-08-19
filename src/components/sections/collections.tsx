import { CollectionScene } from '@/components/three-scenes/collection-scene';
import { Card, CardContent } from '@/components/ui/card';

const collections = [
  { title: "Breakfast Bliss", image: "https://placehold.co/400x300.png", hint: "pancakes breakfast", scene: 'breakfast' },
  { title: "Global Kitchens", image: "https://placehold.co/400x300.png", hint: "world cuisine", scene: 'global' },
  { title: "Vegan Ventures", image: "https://placehold.co/400x300.png", hint: "vegan food", scene: 'healthy' },
  { title: "Sweet Tooth", image: "https://placehold.co/400x300.png", hint: "ice cream", scene: 'dessert' },
  { title: "Late Night Cravings", image: "https://placehold.co/400x300.png", hint: "night city food", scene: 'night' },
  { title: "Family Feasts", image: "https://placehold.co/400x300.png", hint: "family dinner", scene: 'family' },
  { title: "Pocket-Friendly Picks", image: "https://placehold.co/400x300.png", hint: "cheap eats", scene: 'budget' },
  { title: "Party Starters", image: "https://placehold.co/400x300.png", hint: "pizza party", scene: 'party' },
];

export function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">Curated Collections</div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Discover Your Next Favorite Meal</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Explore our handpicked collections, tailored for every mood and moment. From global cuisines to pocket-friendly picks, we've got something for everyone.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {collections.map(collection => (
            <Card key={collection.title} className="overflow-hidden group rounded-xl shadow-lg aspect-[4/3]">
              <CardContent className="p-0 h-full">
                <div className="relative h-full">
                  <CollectionScene sceneType={collection.scene} className="absolute inset-0 transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-xl font-bold font-headline text-white">{collection.title}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
