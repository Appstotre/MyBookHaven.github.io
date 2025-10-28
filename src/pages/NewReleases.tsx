import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookCard } from "@/components/BookCard";
import { getNewReleases } from "@/data/books";

const NewReleases = () => {
  const newBooks = getNewReleases();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">New Releases</h1>
          <p className="text-lg text-muted-foreground">
            Fresh titles added this week
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NewReleases;
