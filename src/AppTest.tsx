import { useState, useEffect } from "react";
import { SearchBar } from "./components/SearchBar";
import { GifGrid } from "./components/GifGrid";
import { PopularCategories } from "./components/PopularCategories";
import { Sparkles, TrendingUp, Github } from "lucide-react";

interface Gif {
  id: string;
  title: string;
  url: string;
  preview: string;
  width: number;
  height: number;
}

// Mock data que simula la respuesta de la API de Giphy
const mockTrendingGifs: Gif[] = [
  {
    id: "1",
    title: "Excited Cat Dancing",
    url: "https://media.giphy.com/media/excited-cat.gif",
    preview: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop",
    width: 480,
    height: 480
  },
  {
    id: "2",
    title: "Happy Dog Jumping",
    url: "https://media.giphy.com/media/happy-dog.gif",
    preview: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=600&fit=crop",
    width: 480,
    height: 640
  },
  {
    id: "3",
    title: "Funny Reaction Face",
    url: "https://media.giphy.com/media/funny-face.gif",
    preview: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    width: 480,
    height: 480
  },
  {
    id: "4",
    title: "Mind Blown Animation",
    url: "https://media.giphy.com/media/mind-blown.gif",
    preview: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop",
    width: 480,
    height: 600
  },
  {
    id: "5",
    title: "Celebration Dance",
    url: "https://media.giphy.com/media/celebration.gif",
    preview: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop",
    width: 480,
    height: 480
  },
  {
    id: "6",
    title: "Cute Baby Laughing",
    url: "https://media.giphy.com/media/baby-laugh.gif",
    preview: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop",
    width: 480,
    height: 600
  },
  {
    id: "7",
    title: "Amazing Nature View",
    url: "https://media.giphy.com/media/nature.gif",
    preview: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
    width: 480,
    height: 640
  },
  {
    id: "8",
    title: "Cool Skateboard Trick",
    url: "https://media.giphy.com/media/skateboard.gif",
    preview: "https://images.unsplash.com/photo-1564982752979-3f7bc974d29a?w=400&h=400&fit=crop",
    width: 480,
    height: 480
  },
  {
    id: "9",
    title: "Delicious Food Cooking",
    url: "https://media.giphy.com/media/cooking.gif",
    preview: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=500&fit=crop",
    width: 480,
    height: 600
  },
  {
    id: "10",
    title: "Space Galaxy Animation",
    url: "https://media.giphy.com/media/space.gif",
    preview: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=600&fit=crop",
    width: 480,
    height: 640
  },
  {
    id: "11",
    title: "Ocean Wave Motion",
    url: "https://media.giphy.com/media/ocean.gif",
    preview: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=500&fit=crop",
    width: 480,
    height: 600
  },
  {
    id: "12",
    title: "City Lights at Night",
    url: "https://media.giphy.com/media/city-lights.gif",
    preview: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=600&fit=crop",
    width: 480,
    height: 640
  },
  {
    id: "13",
    title: "Colorful Fireworks",
    url: "https://media.giphy.com/media/fireworks.gif",
    preview: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop",
    width: 480,
    height: 480
  },
  {
    id: "14",
    title: "Mountain Sunrise",
    url: "https://media.giphy.com/media/sunrise.gif",
    preview: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=500&fit=crop",
    width: 480,
    height: 600
  },
  {
    id: "15",
    title: "Art Paint Mixing",
    url: "https://media.giphy.com/media/paint.gif",
    preview: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=400&fit=crop",
    width: 480,
    height: 480
  }
];

const mockSearchResults: { [key: string]: Gif[] } = {
  "cat": [
    {
      id: "search-1",
      title: "Funny Cat Meme",
      url: "https://media.giphy.com/media/cat-meme.gif",
      preview: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop",
      width: 480,
      height: 480
    },
    {
      id: "search-2",
      title: "Sleepy Cat Yawning",
      url: "https://media.giphy.com/media/sleepy-cat.gif",
      preview: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&h=500&fit=crop",
      width: 480,
      height: 600
    }
  ],
  "dog": [
    {
      id: "search-3",
      title: "Playful Puppy Running",
      url: "https://media.giphy.com/media/puppy.gif",
      preview: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop",
      width: 480,
      height: 480
    }
  ],
  "dance": [
    {
      id: "search-4",
      title: "Epic Dance Moves",
      url: "https://media.giphy.com/media/dance.gif",
      preview: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop",
      width: 480,
      height: 600
    }
  ],
  "funny": [
    {
      id: "search-5",
      title: "Hilarious Fail Compilation",
      url: "https://media.giphy.com/media/funny-fail.gif",
      preview: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      width: 480,
      height: 480
    }
  ],
  "reaction": [
    {
      id: "search-6",
      title: "Perfect Reaction GIF",
      url: "https://media.giphy.com/media/reaction.gif",
      preview: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop",
      width: 480,
      height: 600
    }
  ]
};

export default function App() {
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  // Simular carga de GIFs trending al iniciar
  useEffect(() => {
    const loadTrendingGifs = async () => {
      setLoading(true);
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setGifs(mockTrendingGifs);
      setLoading(false);
    };

    loadTrendingGifs();
  }, []);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      // Si no hay término de búsqueda, volver a mostrar trending
      setGifs(mockTrendingGifs);
      setIsSearching(false);
      return;
    }

    setLoading(true);
    setIsSearching(true);
    
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Buscar en los resultados mock
    const searchResults = mockSearchResults[searchTerm.toLowerCase()] || [];
    setGifs(searchResults);
    setLoading(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    if (!value.trim()) {
      setGifs(mockTrendingGifs);
      setIsSearching(false);
    }
  };

  const handleCategorySelect = (category: string) => {
    setSearchTerm(category);
    handleSearch();
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-950 dark:via-purple-950/20 dark:to-blue-950/20" />
        
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-3xl animate-pulse delay-500" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-20 grid-rows-20 w-full h-full">
            {Array.from({ length: 400 }).map((_, i) => (
              <div key={i} className="border border-purple-300 dark:border-purple-700" />
            ))}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-white/20 shadow-lg shadow-purple-500/10">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <h1 className="text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4 relative">
                GifTrending
                <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-spin" />
              </h1>
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-blue-600/20 blur-2xl -z-10 animate-pulse" />
            </div>
            <p className="text-xl text-muted-foreground mb-2">
              Descubre los GIFs más populares del momento ✨
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="w-4 h-4" />
              <span>Más de 10,000 GIFs trending</span>
            </div>
          </div>
          
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            onSearch={handleSearch}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 relative z-10">
        {/* Popular Categories */}
        {!isSearching && (
          <PopularCategories onCategorySelect={handleCategorySelect} />
        )}

        {/* Results section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              {isSearching ? (
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
              )}
              <h2 className="text-3xl bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                {isSearching 
                  ? `Resultados para "${searchTerm}"` 
                  : "🔥 Trending GIFs"
                }
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-4 mb-8">
            <p className="text-muted-foreground">
              {isSearching 
                ? `${gifs.length} GIFs encontrados`
                : "Los GIFs más populares del momento"
            }
            </p>
            {isSearching && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setGifs(mockTrendingGifs);
                  setIsSearching(false);
                }}
                className="text-sm px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-900/50 dark:hover:to-pink-900/50 transition-all duration-200"
              >
                ← Volver a Trending
              </button>
            )}
          </div>
        </div>

        <GifGrid gifs={gifs} loading={loading} />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/20 backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 mt-20 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                GifTrending
              </span>
            </div>
            
            <p className="text-muted-foreground mb-4">
              © 2025 GifTrending. La mejor plataforma de GIFs del mundo ✨
            </p>
            
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <span>Powered by Giphy API</span>
              <span>•</span>
              <span>YOUR_API_KEY_HERE</span>
              <span>•</span>
              <a href="#" className="hover:text-purple-500 transition-colors flex items-center gap-1">
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-xs text-muted-foreground">
                Hecho con ❤️ y mucho ☕ • Diseñado para amantes de los GIFs
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}