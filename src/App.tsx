import { Newspaper, Menu, X, Bookmark, Share2, Clock, ChevronRight, ChevronLeft, Play, Pause, Flame, Star } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [slideProgress, setSlideProgress] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [bookmarkedArticles, setBookmarkedArticles] = useState(new Set());
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscriptionSuccess, setSubscriptionSuccess] = useState(false);

  const categories = ['All', 'Politics', 'Business', 'Technology', 'Sports', 'Entertainment', 'Health'];

  // Breaking news headlines for the ticker
  const breakingHeadlines = [
    "Breaking: Major Global Summit Concludes with Landmark Agreements",
    "Tech Innovation: The Future of Artificial Intelligence is Here",
    "Economic Outlook: Markets Respond to New Policy Announcements",
    "Championship Finals: A Historic Victory for the Underdogs",
    "Global Climate Summit Reaches Historic Agreement on Carbon Neutrality"
  ];

  // For You page - personalized articles
  const forYouArticles = [
    {
      id: 1,
      title: "Your Daily Briefing: Top Stories Curated Just for You",
      excerpt: "Stay informed with the most important news tailored to your interests, delivered every morning.",
      category: "Politics",
      time: "Just now",
      image: "https://picsum.photos/seed/politics/800/400",
      author: "Sarah Johnson",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "AI Revolution: How Machine Learning is Changing Everything",
      excerpt: "From healthcare to finance, discover how artificial intelligence is transforming industries worldwide.",
      category: "Technology",
      time: "2 hours ago",
      image: "https://picsum.photos/seed/technology/800/400",
      author: "Michael Chen",
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "Market Watch: Stocks Rally on Positive Economic Data",
      excerpt: "Investors cheer as latest reports show stronger-than-expected growth in key sectors.",
      category: "Business",
      time: "4 hours ago",
      image: "https://picsum.photos/seed/business/800/400",
      author: "Emma Rodriguez",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Champions League: Epic Comeback Stuns Football World",
      excerpt: "In one of the greatest matches ever played, underdogs achieve the impossible against all odds.",
      category: "Sports",
      time: "6 hours ago",
      image: "https://picsum.photos/seed/football/800/400",
      author: "James Wilson",
      readTime: "4 min read"
    }
  ];
  
  const featuredArticles = [
    {
      id: 1,
      title: "Breaking: Major Global Summit Concludes with Landmark Agreements",
      excerpt: "World leaders reach historic consensus on climate action, trade, and security—setting a new direction for international cooperation.",
      category: "Politics",
      time: "Just now",
      image: "https://picsum.photos/seed/summit/1200/600"
    },
    {
      id: 2,
      title: "Tech Innovation: The Future of Artificial Intelligence is Here",
      excerpt: "Revolutionary AI systems are transforming industries, from healthcare to transportation, promising a smarter, more connected world.",
      category: "Technology",
      time: "1 hour ago",
      image: "https://picsum.photos/seed/ai/1200/600"
    },
    {
      id: 3,
      title: "Economic Outlook: Markets Respond to New Policy Announcements",
      excerpt: "Investors react positively as economic indicators show strong growth, signaling a robust recovery ahead.",
      category: "Business",
      time: "3 hours ago",
      image: "https://picsum.photos/seed/economy/1200/600"
    },
    {
      id: 4,
      title: "Championship Finals: A Historic Victory for the Underdogs",
      excerpt: "In a stunning turn of events, the underdog team secures the championship title in a nail-biting final match that will be remembered for years.",
      category: "Sports",
      time: "5 hours ago",
      image: "https://picsum.photos/seed/sports/1200/600"
    }
  ];

  const newsArticles = [
    {
      id: 1,
      title: "Global Climate Summit Reaches Historic Agreement on Carbon Neutrality",
      excerpt: "World leaders unite in unprecedented commitment to achieve carbon neutrality by 2050, marking a pivotal moment in the fight against climate change. This landmark deal represents years of negotiations and sets binding targets for emissions reduction across participating nations.",
      category: "Politics",
      time: "2 hours ago",
      image: "https://picsum.photos/seed/climate/800/400",
      isTrending: true,
      views: 15420
    },
    {
      id: 2,
      title: "Tech Giant Unveils Revolutionary AI Assistant with Human-Level Conversation",
      excerpt: "The new AI system promises to transform how we interact with technology, offering unprecedented natural language understanding and contextual awareness. Industry experts predict this will reshape customer service, education, and creative industries.",
      category: "Technology",
      time: "4 hours ago",
      image: "https://picsum.photos/seed/aitech/800/400",
      isTrending: true,
      views: 23890
    },
    {
      id: 3,
      title: "Stock Markets Rally as Fed Signals Potential Rate Cuts",
      excerpt: "Wall Street surges following Federal Reserve's dovish comments, with investors optimistic about economic recovery prospects. Major indices posted their strongest gains this quarter as inflation concerns ease.",
      category: "Business",
      time: "6 hours ago",
      image: "https://picsum.photos/seed/stocks/800/400",
      isTrending: true,
      views: 18750
    },
    {
      id: 4,
      title: "Championship Finals Set After Thrilling Semi-Final Matches",
      excerpt: "Fans gear up for epic showdown as two powerhouse teams advance to the championship after nail-biting semi-final victories. The matches drew record viewership numbers and showcased incredible athletic talent.",
      category: "Sports",
      time: "8 hours ago",
      image: "https://picsum.photos/seed/championship/800/400",
      views: 12340
    },
    {
      id: 5,
      title: "Breakthrough Medical Study Reveals New Treatment for Chronic Diseases",
      excerpt: "Revolutionary healthcare research offers hope for millions suffering from long-term conditions, with clinical trials showing remarkable success rates. The treatment could be available to patients within the next 18 months.",
      category: "Health",
      time: "1 hour ago",
      image: "https://picsum.photos/seed/health/800/400",
      isTrending: true,
      views: 31200
    },
    {
      id: 6,
      title: "Major Bank Announces Record Quarterly Profits Amid Economic Growth",
      excerpt: "Financial institutions report strongest performance in decade as consumer spending and investment reach new heights across multiple sectors. Analysts remain cautiously optimistic about sustained growth.",
      category: "Business",
      time: "3 hours ago",
      image: "https://picsum.photos/seed/bank/800/400",
      views: 9870
    },
    {
      id: 7,
      title: "New Mental Health Initiative Launches Nationwide Support Program",
      excerpt: "Comprehensive wellness campaign aims to provide accessible care and reduce stigma around psychological health services for all communities. The program includes free screenings and 24/7 support hotlines.",
      category: "Health",
      time: "5 hours ago",
      image: "https://picsum.photos/seed/mentalhealth/800/400",
      views: 14560
    },
    {
      id: 8,
      title: "Corporate Merger Reshapes Industry Landscape with Multi-Billion Deal",
      excerpt: "Two major companies join forces in strategic acquisition that promises to create new market opportunities and drive innovation forward. The deal is expected to close by the end of the fiscal year.",
      category: "Business",
      time: "7 hours ago",
      image: "https://picsum.photos/seed/merger/800/400",
      views: 8920
    },
    {
      id: 9,
      title: "Award-Winning Film Director Announces New Blockbuster Production",
      excerpt: "Cinema legend reveals ambitious project featuring A-list cast and groundbreaking visual effects set to premiere next summer. Early concept art has already generated significant buzz on social media.",
      category: "Entertainment",
      time: "2 hours ago",
      image: "https://picsum.photos/seed/entertainment/800/400",
      views: 22100
    },
    {
      id: 10,
      title: "Music Festival Breaks Attendance Records with Stellar Lineup Performance",
      excerpt: "Three-day event draws massive crowds as top artists deliver unforgettable performances across multiple stages and genres. Organizers report this was the most successful edition in the festival's history.",
      category: "Entertainment",
      time: "4 hours ago",
      image: "https://picsum.photos/seed/music/800/400",
      views: 16780
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    setSlideProgress(0);
    const progressInterval = setInterval(() => {
      setSlideProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((slide) => (slide + 1) % featuredArticles.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => clearInterval(progressInterval);
  }, [isAutoPlaying, featuredArticles.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % featuredArticles.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, [featuredArticles.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  }, [featuredArticles.length]);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Newspaper className="h-8 w-8 text-red-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Opera News</span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setCurrentPage('home')}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                  currentPage === 'home'
                    ? 'text-red-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Flame className="h-4 w-4" />
                Home
              </button>
              <button
                onClick={() => setCurrentPage('foryou')}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                  currentPage === 'foryou'
                    ? 'text-red-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Star className="h-4 w-4" />
                For You
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setCurrentPage('home');
                  }}
                  className={`text-sm font-medium transition-colors ${
                    activeCategory === category && currentPage === 'home'
                      ? 'text-red-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-4">

              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-100 transition"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
              <button
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
           <div className="md:hidden bg-white border-t">
             <div className="px-2 pt-2 pb-3 space-y-1">
               <button
                 onClick={() => {
                   setCurrentPage('home');
                   setIsMenuOpen(false);
                 }}
                 className={`block w-full text-left px-3 py-2 text-sm font-medium ${
                   currentPage === 'home'
                     ? 'text-red-600 bg-red-50'
                     : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                 }`}
               >
                 Home
               </button>
               <button
                 onClick={() => {
                   setCurrentPage('foryou');
                   setIsMenuOpen(false);
                 }}
                 className={`block w-full text-left px-3 py-2 text-sm font-medium ${
                   currentPage === 'foryou'
                     ? 'text-red-600 bg-red-50'
                     : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                 }`}
               >
                 For You
               </button>
               {categories.map((category) => (
                 <button
                   key={category}
                   onClick={() => {
                     setActiveCategory(category);
                     setCurrentPage('home');
                     setIsMenuOpen(false);
                   }}
                   className={`block w-full text-left px-3 py-2 text-sm font-medium ${
                     activeCategory === category && currentPage === 'home'
                       ? 'text-red-600 bg-red-50'
                       : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                   }`}
                 >
                   {category}
                 </button>
               ))}
             </div>
           </div>
         )}
       </header>

       {/* Headline Section - Breaking News Ticker */}
       <section className="bg-red-600 text-white py-2 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center">
             <span className="bg-white text-red-600 px-3 py-1 text-xs font-bold rounded mr-4 flex-shrink-0">
               BREAKING
             </span>
             <div className="relative flex-1 overflow-hidden">
               <div className="animate-marquee whitespace-nowrap">
                 {breakingHeadlines.map((headline, index) => (
                   <span key={index} className="inline-block mx-8 text-sm font-medium">
                     {headline}
                   </span>
                 ))}
               </div>
             </div>
           </div>
         </div>
       </section>

      {/* Hero Slideshow */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        {featuredArticles.map((article, index) => (
           <div
             key={article.id}
             className={`absolute inset-0 transition-opacity duration-1000 ${
               index === currentSlide ? 'opacity-100' : 'opacity-0'
             }`}
           >
             <img 
               src={article.image} 
               alt={article.title}
               className="w-full h-[500px] object-cover"
               onError={(e) => {
                 e.currentTarget.src = 'https://picsum.photos/seed/fallback/1200/600';
               }}
             />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl">
                  <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full mb-4">
                    {article.category}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                    {article.title}
                  </h1>
                  <p className="text-xl text-gray-200 mb-6 max-w-2xl">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <button className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition">
                      Read Article
                    </button>
                    <span className="flex items-center text-gray-300">
                      <Clock className="h-4 w-4 mr-2" />
                      {article.time}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slideshow Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/30 hover:bg-black/50 rounded-full transition"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/30 hover:bg-black/50 rounded-full transition"
          aria-label="Next slide"
        >
          <ChevronRight className="h-8 w-8" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {featuredArticles.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-red-600 w-8'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="absolute bottom-6 right-6 z-20 p-2 bg-black/30 hover:bg-black/50 rounded-full transition"
          aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isAutoPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>

        {/* Slide Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-black/20 z-20">
          <div 
            className="h-full bg-red-600 transition-all duration-100"
            style={{ width: `${slideProgress}%` }}
          />
        </div>
      </section>

      {/* For You Page */}
      {currentPage === 'foryou' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center mb-8">
            <Star className="h-8 w-8 text-red-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">For You</h2>
          </div>
          <p className="text-gray-600 mb-8">
            Personalized stories curated just for you based on your interests
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {forYouArticles.map((article) => (
              <article key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                     e.currentTarget.src = 'https://picsum.photos/seed/fallback/800/400';
                   }}
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                      {article.category}
                    </span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="h-4 w-4 mr-1" />
                      {article.time}
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span>By {article.author}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <button className="text-red-600 font-medium hover:text-red-700 flex items-center">
                      Read More
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </button>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-red-600">
                        <Bookmark className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {/* Trending Section */}
      {currentPage === 'home' && activeCategory === 'All' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center mb-6">
            <Flame className="h-6 w-6 text-red-500 mr-2" />
            <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsArticles
              .filter(article => article.isTrending)
              .slice(0, 4)
              .map((article) => (
                <div
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                >
                  <div className="relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-32 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://picsum.photos/seed/fallback/400/300';
                      }}
                    />
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {article.views.toLocaleString()} views
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-semibold text-red-600 uppercase">{article.category}</span>
                    <h3 className="text-sm font-bold text-gray-900 mt-1 line-clamp-2 group-hover:text-red-600 transition">
                      {article.title}
                    </h3>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* News Grid - Only show on home page */}
      {currentPage === 'home' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {activeCategory === 'All' ? 'Latest News' : `${activeCategory} News`}
            </h2>
             <span className="text-sm text-gray-500">
               {newsArticles.filter(article => activeCategory === 'All' || article.category === activeCategory).length} articles found
             </span>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {newsArticles
               .filter(article => activeCategory === 'All' || article.category === activeCategory)
               .map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                    onClick={() => setSelectedArticle(article)}
                  >
                    <div className="relative">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                           e.currentTarget.src = 'https://picsum.photos/seed/fallback/800/400';
                         }}
                      />
                      {article.isTrending && (
                        <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
                          <Flame className="h-3 w-3 mr-1" />
                          Trending
                        </span>
                      )}
                      <span className="absolute bottom-3 left-3 px-3 py-1 bg-black/70 text-white text-xs font-semibold rounded">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="h-4 w-4 mr-1" />
                          {article.time}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const newBookmarks = new Set(bookmarkedArticles);
                            if (newBookmarks.has(article.id)) {
                              newBookmarks.delete(article.id);
                            } else {
                              newBookmarks.add(article.id);
                            }
                            setBookmarkedArticles(newBookmarks);
                          }}
                          className={`p-1 rounded-full transition ${bookmarkedArticles.has(article.id) ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                        >
                          <Bookmark className={`h-4 w-4 ${bookmarkedArticles.has(article.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                      <h2 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition">
                        {article.title}
                      </h2>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <button className="text-red-600 font-medium hover:text-red-700 flex items-center text-sm">
                          Read Full Article
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </button>
                        <div className="flex space-x-2">
                          <button className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition">
                            <Share2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
            ))}
          </div>
        </main>
      )}

      {/* Newsletter Section */}
      {isNewsletterOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full relative">
            <button
              onClick={() => {
                setIsNewsletterOpen(false);
                setSubscriptionSuccess(false);
                setEmail('');
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Subscribe to Newsletter</h3>
            {!subscriptionSuccess ? (
              <>
                <p className="text-gray-600 mb-6">Stay updated with the latest news delivered to your inbox.</p>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  if (email) {
                    setSubscriptionSuccess(true);
                  }
                }}>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
                  >
                    Subscribe
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Thank You for Subscribing!</h4>
                <p className="text-gray-600">We'll send you our latest news and updates.</p>
                <button
                  onClick={() => {
                    setIsNewsletterOpen(false);
                    setSubscriptionSuccess(false);
                    setEmail('');
                  }}
                  className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full text-gray-400 hover:text-gray-600 shadow-lg"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-64 md:h-96 object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://picsum.photos/seed/fallback/1200/600';
              }}
            />
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full">
                  {selectedArticle.category}
                </span>
                {selectedArticle.isTrending && (
                  <span className="flex items-center text-red-500 text-sm font-semibold">
                    <Flame className="h-4 w-4 mr-1" />
                    Trending
                  </span>
                )}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {selectedArticle.title}
              </h2>
              <div className="flex items-center text-gray-500 text-sm mb-6">
                <Clock className="h-4 w-4 mr-1" />
                {selectedArticle.time} • {selectedArticle.views?.toLocaleString()} views
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {selectedArticle.excerpt}
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                This comprehensive analysis explores the implications of this development and its potential impact on the industry. Experts suggest that this could mark a turning point in how we approach similar challenges in the future. The full report includes detailed statistics, expert interviews, and case studies that demonstrate the real-world applications of these findings.
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => {
                      const newBookmarks = new Set(bookmarkedArticles);
                      if (newBookmarks.has(selectedArticle.id)) {
                        newBookmarks.delete(selectedArticle.id);
                      } else {
                        newBookmarks.add(selectedArticle.id);
                      }
                      setBookmarkedArticles(newBookmarks);
                    }}
                    className={`flex items-center px-4 py-2 rounded-lg transition ${bookmarkedArticles.has(selectedArticle.id) ? 'text-red-600 bg-red-50' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    <Bookmark className={`h-5 w-5 mr-2 ${bookmarkedArticles.has(selectedArticle.id) ? 'fill-current' : ''}`} />
                    {bookmarkedArticles.has(selectedArticle.id) ? 'Saved' : 'Save Article'}
                  </button>
                  <button className="flex items-center px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                    <Share2 className="h-5 w-5 mr-2" />
                    Share
                  </button>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Newspaper className="h-6 w-6 text-red-400" />
                <span className="ml-2 text-lg font-bold">Opera News</span>
              </div>
              <p className="text-gray-400">
                Your trusted source for breaking news and in-depth analysis.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Politics</a></li>
                <li><a href="#" className="hover:text-white">Business</a></li>
                <li><a href="#" className="hover:text-white">Technology</a></li>
                <li><a href="#" className="hover:text-white">Sports</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
             <div>
               <h3 className="font-semibold mb-4">Connect</h3>
               <ul className="space-y-2 text-gray-400">
                 <li><a href="https://twitter.com/operanews" className="hover:text-white">Twitter</a></li>
                 <li><a href="https://facebook.com/operanews" className="hover:text-white">Facebook</a></li>
                 <li><a href="https://instagram.com/operanews" className="hover:text-white">Instagram</a></li>
                 <li><a href="https://linkedin.com/company/operanews" className="hover:text-white">LinkedIn</a></li>
                 <li><a href="https://youtube.com/@operanews" className="hover:text-white">YouTube</a></li>
                 <li><a href="https://tiktok.com/@operanews" className="hover:text-white">TikTok</a></li>
               </ul>
             </div>
            <div>
              <h3 className="font-semibold mb-4">Newsletter</h3>
              <p className="text-gray-400 mb-4">Get the latest news delivered to your inbox.</p>
              <button
                onClick={() => setIsNewsletterOpen(true)}
                className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Subscribe
              </button>
            </div>
          </div>
           <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
             <p>&copy; 2026 Opera News. All rights reserved.</p>
           </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
