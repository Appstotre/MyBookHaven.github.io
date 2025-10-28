import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  badge?: string;
}

export const BookCard = ({
  id,
  title,
  author,
  price,
  originalPrice,
  discount,
  image,
  badge,
}: BookCardProps) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart({ id, title, author, price, image });
    toast({
      title: "Added to cart",
      description: `${title} has been added to your cart.`,
    });
  };

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 overflow-hidden">
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {discount && (
            <Badge className="absolute top-2 right-2 bg-secondary">
              {discount}% OFF
            </Badge>
          )}
          {badge && (
            <Badge className="absolute top-2 left-2 bg-primary">
              {badge}
            </Badge>
          )}
        </div>
        
        <div className="p-4 flex flex-col gap-3">
          <div className="space-y-1">
            <h3 className="font-semibold line-clamp-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{author}</p>
          </div>
          
          <div className="flex items-center justify-between mt-auto">
            <div>
              {originalPrice && (
                <span className="text-sm line-through text-muted-foreground mr-2">
                  €{originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-lg font-bold text-primary">
                €{price.toFixed(2)}
              </span>
            </div>
            <Button size="sm" variant="outline" onClick={handleAddToCart}>
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
