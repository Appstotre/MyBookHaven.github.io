import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { BookOpen, TrendingUp, Percent, Star, Check } from "lucide-react";
import { books, getBooksByCategory } from "@/data/books";

const Home = () => {
  const featuredBooks = getBooksByCategory("Fiction").slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Welcome to BookHaven
                </h1>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    <span>New, Secondhand & Rare Books</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    <span>Free Delivery in Ireland</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    <span>All the Latest Bestsellers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    <span>Thousands of Books Under €5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    <span>Independent Bookshop Online</span>
                  </div>
                </div>
                <Button size="lg" variant="secondary" asChild>
                  <Link to="/shop">Browse Books</Link>
                </Button>
              </div>
              <div className="hidden md:block">
                <img 
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop" 
                  alt="Stack of books"
                  className="rounded-lg shadow-medium"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Promotional Banners */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-6 bg-accent hover:shadow-medium transition-all">
              <BookOpen className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold text-lg mb-2">Featured Collection</h3>
              <p className="text-sm text-muted-foreground mb-4">Discover our curated selection</p>
              <Button variant="outline" size="sm" asChild>
                <Link to="/features">Explore</Link>
              </Button>
            </Card>
            <Card className="p-6 bg-accent hover:shadow-medium transition-all">
              <Star className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold text-lg mb-2">New Arrivals</h3>
              <p className="text-sm text-muted-foreground mb-4">Fresh titles added weekly</p>
              <Button variant="outline" size="sm" asChild>
                <Link to="/new-releases">View All</Link>
              </Button>
            </Card>
            <Card className="p-6 bg-accent hover:shadow-medium transition-all">
              <Percent className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold text-lg mb-2">Special Offers</h3>
              <p className="text-sm text-muted-foreground mb-4">Save on bestselling books</p>
              <Button variant="outline" size="sm" asChild>
                <Link to="/special-offers">See Deals</Link>
              </Button>
            </Card>
          </div>
        </section>

        {/* Latest Fiction */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Latest Fiction</h2>
            <Button variant="outline" asChild>
              <Link to="/shop">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} {...book} />
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
