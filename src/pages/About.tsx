import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">About BookHaven</h1>
          
          <div className="prose max-w-none mb-12">
            <p className="text-lg text-muted-foreground mb-6">
              Welcome to BookHaven, your trusted independent online bookshop. Since our establishment, 
              we've been dedicated to connecting readers with the books they love, from the latest 
              bestsellers to rare and collectible editions.
            </p>
            
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground mb-6">
              We believe in the power of books to educate, inspire, and entertain. Our mission is to 
              provide book lovers with access to an extensive collection of titles, exceptional customer 
              service, and the joy of discovering your next favorite read.
            </p>
            
            <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Wide Selection</h3>
                  <p className="text-sm text-muted-foreground">
                    Thousands of books across all genres, including new releases, classics, and rare finds
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Free Shipping</h3>
                  <p className="text-sm text-muted-foreground">
                    Enjoy free delivery throughout Ireland on all orders
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Expert Curation</h3>
                  <p className="text-sm text-muted-foreground">
                    Hand-picked selections and recommendations from our team of book lovers
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Competitive Prices</h3>
                  <p className="text-sm text-muted-foreground">
                    Great value with regular special offers and thousands of books under €5
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-sm text-muted-foreground">123 Book Street, Dublin, Ireland</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-sm text-muted-foreground">+353 1 234 5678</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-sm text-muted-foreground">info@bookhaven.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Hours</p>
                    <p className="text-sm text-muted-foreground">Mon-Sat: 9am-6pm</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Have Questions?</h3>
                <p className="text-muted-foreground mb-4">
                  Our friendly team is here to help. Contact us about orders, recommendations, 
                  or anything book-related!
                </p>
                <p className="text-sm text-muted-foreground">
                  We typically respond within 24 hours during business days.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
