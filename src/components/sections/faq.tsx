import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Swiggy?",
    answer: "Swiggy is India's largest and most convenient online food ordering and delivery platform. Founded in 2014, Swiggy is based in Bangalore and operates in over 500 cities across India, offering a wide range of services beyond just food delivery."
  },
  {
    question: "How does Swiggy Instamart work?",
    answer: "Swiggy Instamart is our quick commerce service that delivers groceries, fresh produce, and household essentials to your doorstep in minutes. Simply browse through thousands of products, add them to your cart, and a delivery partner will have them with you in no time."
  },
  {
    question: "What is Swiggy One?",
    answer: "Swiggy One is our all-encompassing subscription program that offers exclusive benefits like unlimited free deliveries on food and grocery orders, extra discounts at restaurants, and special offers on our Dineout and Genie services. It's the ultimate key to convenience and savings."
  },
  {
    question: "Can I schedule an order in advance?",
    answer: "Yes! Swiggy allows you to schedule food orders for a later time or date. This feature is perfect for planning meals for parties, meetings, or just to ensure your food arrives exactly when you want it."
  },
  {
    question: "What is Swiggy Dineout?",
    answer: "Swiggy Dineout helps you discover the best restaurants in your city and book tables with ease. You can also enjoy great discounts and deals on your dining bills, making every meal out a special occasion."
  },
  {
    question: "How can I partner with Swiggy as a restaurant?",
    answer: "We welcome new restaurant partners! By joining Swiggy, you can reach a wider customer base and grow your business. Please visit the Swiggy for Partners website to find more information and sign up."
  }
];

export function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground font-semibold">FAQ</div>
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Frequently Asked Questions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-headline text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
