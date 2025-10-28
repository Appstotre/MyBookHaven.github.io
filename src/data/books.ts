export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  badge?: string;
  category: string;
  description: string;
  isbn: string;
  publisher: string;
  pages: number;
  language: string;
}

export const books: Book[] = [
  // Fiction
  {
    id: "fic-1",
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 14.99,
    originalPrice: 19.99,
    discount: 25,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    badge: "Bestseller",
    category: "Fiction",
    description: "A dazzling novel about all the choices that go into a life well lived. Between life and death there is a library, and within that library, the shelves go on forever.",
    isbn: "978-0525559474",
    publisher: "Viking Press",
    pages: 304,
    language: "English"
  },
  {
    id: "fic-2",
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    category: "Fiction",
    description: "A mysterious and captivating story about a girl who raised herself in the marshes of North Carolina and became a suspect in a murder case.",
    isbn: "978-0735219090",
    publisher: "G.P. Putnam's Sons",
    pages: 384,
    language: "English"
  },
  {
    id: "fic-3",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: 13.99,
    originalPrice: 17.99,
    discount: 22,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    category: "Fiction",
    description: "A shocking psychological thriller of a woman's act of violence against her husband and the therapist obsessed with uncovering her motive.",
    isbn: "978-1250301697",
    publisher: "Celadon Books",
    pages: 336,
    language: "English"
  },
  
  // Mystery
  {
    id: "mys-1",
    title: "The Thursday Murder Club",
    author: "Richard Osman",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    badge: "New",
    category: "Mystery",
    description: "Four unlikely friends meet weekly to investigate unsolved murders, but soon find themselves in the middle of a live case.",
    isbn: "978-1984880987",
    publisher: "Pamela Dorman Books",
    pages: 368,
    language: "English"
  },
  {
    id: "mys-2",
    title: "Gone Girl",
    author: "Gillian Flynn",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    category: "Mystery",
    description: "A gripping thriller about a marriage gone terribly wrong and the disappearance that follows, with twists you'll never see coming.",
    isbn: "978-0307588371",
    publisher: "Crown Publishing",
    pages: 432,
    language: "English"
  },

  // Romance
  {
    id: "rom-1",
    title: "People We Meet on Vacation",
    author: "Emily Henry",
    price: 14.99,
    originalPrice: 18.99,
    discount: 21,
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop",
    category: "Romance",
    description: "Two best friends. Ten summer trips. One last chance to fall in love. A heartwarming and witty romance about second chances.",
    isbn: "978-1984806758",
    publisher: "Berkley",
    pages: 384,
    language: "English"
  },
  {
    id: "rom-2",
    title: "The Love Hypothesis",
    author: "Ali Hazelwood",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    badge: "Trending",
    category: "Romance",
    description: "A STEM-focused contemporary romance about a fake relationship between a grad student and a professor that becomes all too real.",
    isbn: "978-0593336823",
    publisher: "Berkley",
    pages: 384,
    language: "English"
  },

  // Fantasy
  {
    id: "fan-1",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop",
    category: "Fantasy",
    description: "The riveting first-person narrative of a young man who grows to be the most notorious magician his world has ever seen.",
    isbn: "978-0756404741",
    publisher: "DAW Books",
    pages: 662,
    language: "English"
  },
  {
    id: "fan-2",
    title: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    price: 16.99,
    originalPrice: 20.99,
    discount: 19,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop",
    badge: "Popular",
    category: "Fantasy",
    description: "A thrilling retelling of Beauty and the Beast set in a dangerous faerie world filled with magic, passion, and intrigue.",
    isbn: "978-1619634449",
    publisher: "Bloomsbury",
    pages: 432,
    language: "English"
  },

  // Biography
  {
    id: "bio-1",
    title: "Educated",
    author: "Tara Westover",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=600&fit=crop",
    category: "Biography",
    description: "A memoir about a young woman who leaves her survivalist family and goes on to earn a PhD from Cambridge University.",
    isbn: "978-0399590504",
    publisher: "Random House",
    pages: 352,
    language: "English"
  },
  {
    id: "bio-2",
    title: "Becoming",
    author: "Michelle Obama",
    price: 17.99,
    originalPrice: 22.99,
    discount: 22,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop",
    badge: "Bestseller",
    category: "Biography",
    description: "The intimate memoir of the former First Lady of the United States, chronicling her journey from childhood to the White House.",
    isbn: "978-1524763138",
    publisher: "Crown",
    pages: 448,
    language: "English"
  },

  // Science
  {
    id: "sci-1",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop",
    category: "Science",
    description: "A groundbreaking narrative of humanity's creation and evolution exploring how Homo sapiens came to dominate the world.",
    isbn: "978-0062316097",
    publisher: "Harper",
    pages: 464,
    language: "English"
  },
  {
    id: "sci-2",
    title: "Astrophysics for People in a Hurry",
    author: "Neil deGrasse Tyson",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop",
    category: "Science",
    description: "A pocket-sized guide to the cosmos, offering clear explanations about the nature of space and time.",
    isbn: "978-0393609394",
    publisher: "W. W. Norton & Company",
    pages: 224,
    language: "English"
  },

  // History
  {
    id: "his-1",
    title: "The Splendid and the Vile",
    author: "Erik Larson",
    price: 18.99,
    originalPrice: 23.99,
    discount: 21,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    category: "History",
    description: "A gripping account of Winston Churchill's first year as Prime Minister during the Blitz in World War II.",
    isbn: "978-0385348713",
    publisher: "Crown",
    pages: 608,
    language: "English"
  },
  {
    id: "his-2",
    title: "1491: New Revelations",
    author: "Charles C. Mann",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=600&fit=crop",
    category: "History",
    description: "A groundbreaking study revealing the Americas before Columbus, challenging everything we thought we knew.",
    isbn: "978-1400032051",
    publisher: "Vintage Books",
    pages: 541,
    language: "English"
  },

  // Non-Fiction
  {
    id: "nf-1",
    title: "Atomic Habits",
    author: "James Clear",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop",
    badge: "Bestseller",
    category: "Non-Fiction",
    description: "A proven framework for improving every day through tiny changes in habits. Learn how small changes can transform your life.",
    isbn: "978-0735211292",
    publisher: "Avery",
    pages: 320,
    language: "English"
  },
  {
    id: "nf-2",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    price: 17.99,
    originalPrice: 21.99,
    discount: 18,
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop",
    category: "Non-Fiction",
    description: "The Nobel Prize winner takes us on a tour of the mind and explains the two systems that drive the way we think.",
    isbn: "978-0374533557",
    publisher: "Farrar, Straus and Giroux",
    pages: 499,
    language: "English"
  },

  // Young Adult
  {
    id: "ya-1",
    title: "The Fault in Our Stars",
    author: "John Green",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop",
    category: "Young Adult",
    description: "A heartbreaking and hilarious story about two teenagers who meet at a cancer support group and fall in love.",
    isbn: "978-0525478812",
    publisher: "Dutton Books",
    pages: 336,
    language: "English"
  },
  {
    id: "ya-2",
    title: "Six of Crows",
    author: "Leigh Bardugo",
    price: 14.99,
    originalPrice: 18.99,
    discount: 21,
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&h=600&fit=crop",
    badge: "New",
    category: "Young Adult",
    description: "A masterful heist story set in a richly drawn fantasy world, following six outcasts on an impossible mission.",
    isbn: "978-1627792127",
    publisher: "Henry Holt and Co.",
    pages: 465,
    language: "English"
  },

  // Children's
  {
    id: "chi-1",
    title: "The Gruffalo",
    author: "Julia Donaldson",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=600&fit=crop",
    category: "Children's",
    description: "A classic tale of a mouse who takes a walk through the woods and encounters a terrible Gruffalo.",
    isbn: "978-0142403877",
    publisher: "Puffin Books",
    pages: 32,
    language: "English"
  },
  {
    id: "chi-2",
    title: "Where the Wild Things Are",
    author: "Maurice Sendak",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=600&fit=crop",
    badge: "Classic",
    category: "Children's",
    description: "Max's room transforms into a jungle and he sails away to where the wild things are. A beloved children's classic.",
    isbn: "978-0060254926",
    publisher: "HarperCollins",
    pages: 48,
    language: "English"
  }
];

export const categories = [
  "Fiction",
  "Non-Fiction",
  "Biography",
  "History",
  "Science",
  "Mystery",
  "Romance",
  "Fantasy",
  "Children's",
  "Young Adult"
];

export const getBooksByCategory = (category: string): Book[] => {
  return books.filter(book => book.category === category);
};

export const getFeaturedBooks = (): Book[] => {
  return books.filter(book => book.badge);
};

export const getNewReleases = (): Book[] => {
  return books.filter(book => book.badge === "New").slice(0, 12);
};

export const getSpecialOffers = (): Book[] => {
  return books.filter(book => book.discount);
};
