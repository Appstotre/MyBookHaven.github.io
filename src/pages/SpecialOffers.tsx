import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { Badge } from "@/components/ui/badge";
import { getSpecialOffers } from "@/data/books";

const SpecialOffers = () => {
  const specialBooks = getSpecialOffers();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground p-8 rounded-lg mb-8">
          <Badge className="mb-4 bg-primary">Limited Time</Badge>
          <h1 className="text-4xl font-bold mb-4">Special Offers</h1>
          <p className="text-lg">
            Save up to 50% on selected titles. Don't miss out!
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {specialBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SpecialOffers;
