import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { books, categories } from "@/data/books";
import { useState } from "react";

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const filteredBooks = selectedCategory
    ? books.filter(book => book.category === selectedCategory)
    : books;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <Card className="p-4 sticky top-24">
              <h3 className="font-bold text-lg mb-4">Shop By Category</h3>
              <div className="space-y-2">
                <Button 
                  variant={selectedCategory === null ? "default" : "ghost"}
                  className="w-full justify-start"
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                >
                  All Books
                </Button>
                {categories.map((category) => (
                  <Button 
                    key={category} 
                    variant={selectedCategory === category ? "default" : "ghost"}
                    className="w-full justify-start"
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              
              <div className="mt-8">
                <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    This Week's Bestsellers
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    Limited Editions
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    Popular Pre-orders
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    Gift Vouchers
                  </Button>
                </div>
              </div>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="md:col-span-3">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">
                {selectedCategory ? `${selectedCategory} Books` : "Browse All Books"}
              </h1>
              <p className="text-muted-foreground">
                {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} available
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} {...book} />
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Shop;
