import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { FeaturesBar } from './components/FeaturesBar';
import { CategoryCard } from './components/CategoryCard';
import { ProductCard } from './components/ProductCard';
import { ReviewCard } from './components/ReviewCard';
import { Footer } from './components/Footer';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';

export default function App() {
  const categories = [
    {
      title: 'Chaniya Choli',
      image: 'https://images.unsplash.com/photo-1774437791559-0482c24cc27a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: 250
    },
    {
      title: 'Lehenga Choli',
      image: 'https://images.unsplash.com/photo-1654764746225-e63f5e90facd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBicmlkZSUyMGxlaGVuZ2ElMjB3ZWRkaW5nJTIwZXRobmljJTIwd2VhciUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3ODkyNTA3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: 180
    },
    {
      title: 'Wedding Collection',
      image: 'https://images.unsplash.com/photo-1617633150878-7df1d12a9a57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBicmlkZSUyMGxlaGVuZ2ElMjB3ZWRkaW5nJTIwZXRobmljJTIwd2VhciUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3ODkyNTA3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: 120
    },
    {
      title: 'Festive Wear',
      image: 'https://images.unsplash.com/photo-1632292611299-980426b386a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      itemCount: 200
    }
  ];

  const bestSellers = [
    {
      image: 'https://images.unsplash.com/photo-1742891602910-1b724ac6939c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Royal Maroon Chaniya Choli with Mirror Work',
      price: 4999,
      originalPrice: 9999,
      badge: 'BESTSELLER',
      rating: 4.8
    },
    {
      image: 'https://images.unsplash.com/photo-1774437897985-9a7f1b7867a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Premium Multicolor Garba Chaniya with Gold Embroidery',
      price: 5999,
      originalPrice: 11999,
      badge: 'TRENDING',
      rating: 4.9
    },
    {
      image: 'https://images.unsplash.com/photo-1654764746225-e63f5e90facd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBicmlkZSUyMGxlaGVuZ2ElMjB3ZWRkaW5nJTIwZXRobmljJTIwd2VhciUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3ODkyNTA3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Luxury Bridal Red Lehenga with Heavy Zari Work',
      price: 24999,
      originalPrice: 49999,
      rating: 5.0
    },
    {
      image: 'https://images.unsplash.com/photo-1598899044014-895e928db374?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Yellow Traditional Chaniya Choli with Floral Print',
      price: 3999,
      originalPrice: 7999,
      badge: 'NEW',
      rating: 4.6
    }
  ];

  const newArrivals = [
    {
      image: 'https://images.unsplash.com/photo-1774437778651-b711670f3192?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Designer Blue Chaniya with Traditional Jewelry',
      price: 6999,
      originalPrice: 12999,
      badge: 'NEW',
      rating: 4.7
    },
    {
      image: 'https://images.unsplash.com/photo-1617633150878-7df1d12a9a57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBicmlkZSUyMGxlaGVuZ2ElMjB3ZWRkaW5nJTIwZXRobmljJTIwd2VhciUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3ODkyNTA3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Elegant Red Wedding Lehenga with Sequin Work',
      price: 18999,
      originalPrice: 34999,
      badge: 'NEW',
      rating: 4.9
    },
    {
      image: 'https://images.unsplash.com/photo-1774585975333-cda0d79fc50c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Traditional Pink Chaniya with Beaded Necklace',
      price: 5499,
      originalPrice: 10999,
      badge: 'NEW',
      rating: 4.5
    },
    {
      image: 'https://images.unsplash.com/photo-1610047520958-b42ebcd2f6cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxpbmRpYW4lMjBicmlkZSUyMGxlaGVuZ2ElMjB3ZWRkaW5nJTIwZXRobmljJTIwd2VhciUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3ODkyNTA3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Premium Cream Bridal Lehenga with Floral Design',
      price: 22999,
      originalPrice: 44999,
      badge: 'NEW',
      rating: 5.0
    }
  ];

  const reviews = [
    {
      name: 'Priya Patel',
      rating: 5,
      review: 'Absolutely stunning! The mirror work and embroidery are exquisite. Wore it for Navratri and received so many compliments. The quality is outstanding!',
      image: 'https://images.unsplash.com/photo-1570212773364-e30cd076539e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxpbmRpYW4lMjBicmlkZSUyMGxlaGVuZ2ElMjB3ZWRkaW5nJTIwZXRobmljJTIwd2VhciUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3ODkyNTA3OXww&ixlib=rb-4.1.0&q=80&w=200',
      date: '2 days ago'
    },
    {
      name: 'Riya Shah',
      rating: 5,
      review: 'The lehenga exceeded my expectations! Perfect fit, beautiful colors, and the handwork is incredible. Worth every penny for my wedding.',
      image: 'https://images.unsplash.com/photo-1610173826608-bd1f53a52db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxpbmRpYW4lMjBicmlkZSUyMGxlaGVuZ2ElMjB3ZWRkaW5nJTIwZXRobmljJTIwd2VhciUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc3ODkyNTA3OXww&ixlib=rb-4.1.0&q=80&w=200',
      date: '5 days ago'
    },
    {
      name: 'Sneha Desai',
      rating: 4,
      review: 'Gorgeous traditional design! The fabric quality is premium and the stitching is perfect. Delivery was fast too. Highly recommend!',
      image: 'https://images.unsplash.com/photo-1695922672460-10b5047d94a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=200',
      date: '1 week ago'
    }
  ];

  const instagramImages = [
    'https://images.unsplash.com/photo-1652722464455-ec026ef74703?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGVtYnJvaWRlcnklMjBtaXJyb3IlMjB3b3JrJTIwdGV4dGlsZXxlbnwxfHx8fDE3Nzg5MjUwODB8MA&ixlib=rb-4.1.0&q=80&w=400',
    'https://images.unsplash.com/photo-1571953585082-be28e9606b54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGVtYnJvaWRlcnklMjBtaXJyb3IlMjB3b3JrJTIwdGV4dGlsZXxlbnwxfHx8fDE3Nzg5MjUwODB8MA&ixlib=rb-4.1.0&q=80&w=400',
    'https://images.unsplash.com/photo-1672642919597-aaa50a2d328a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGVtYnJvaWRlcnklMjBtaXJyb3IlMjB3b3JrJTIwdGV4dGlsZXxlbnwxfHx8fDE3Nzg5MjUwODB8MA&ixlib=rb-4.1.0&q=80&w=400',
    'https://images.unsplash.com/photo-1689413182146-14b0a9b972b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGVtYnJvaWRlcnklMjBtaXJyb3IlMjB3b3JrJTIwdGV4dGlsZXxlbnwxfHx8fDE3Nzg5MjUwODB8MA&ixlib=rb-4.1.0&q=80&w=400',
    'https://images.unsplash.com/photo-1672642919593-976728ec5b5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGVtYnJvaWRlcnklMjBtaXJyb3IlMjB3b3JrJTIwdGV4dGlsZXxlbnwxfHx8fDE3Nzg5MjUwODB8MA&ixlib=rb-4.1.0&q=80&w=400',
    'https://images.unsplash.com/photo-1520925887571-b061adac7963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGVtYnJvaWRlcnklMjBtaXJyb3IlMjB3b3JrJTIwdGV4dGlsZXxlbnwxfHx8fDE3Nzg5MjUwODB8MA&ixlib=rb-4.1.0&q=80&w=400'
  ];

  return (
    <div className="min-h-screen bg-[var(--luxury-cream)]">
      <Header />
      <HeroBanner />
      <FeaturesBar />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--luxury-cream)] rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-[var(--luxury-gold)]" />
              <span className="text-sm text-[var(--luxury-maroon)]">Shop by Category</span>
            </div>
            <h2 className="text-4xl text-[var(--luxury-maroon)] mb-4">Explore Our Collections</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover handcrafted traditional wear celebrating Gujarati heritage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CategoryCard {...category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-white to-[var(--luxury-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--luxury-red)]/10 rounded-full mb-4">
                <span className="text-sm text-[var(--luxury-red)]">Top Picks</span>
              </div>
              <h2 className="text-4xl text-[var(--luxury-maroon)]">Bestsellers</h2>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 border-2 border-[var(--luxury-maroon)] text-[var(--luxury-maroon)] rounded-full hover:bg-[var(--luxury-maroon)] hover:text-white transition-all">
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--luxury-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--luxury-gold)]/20 rounded-full mb-4">
                <span className="text-sm text-[var(--luxury-maroon)]">Just Launched</span>
              </div>
              <h2 className="text-4xl text-[var(--luxury-maroon)]">New Arrivals</h2>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-[var(--luxury-maroon)] text-white rounded-full hover:bg-[var(--luxury-red)] transition-all shadow-lg">
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[var(--luxury-maroon)] to-[var(--luxury-red)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl mb-6">Navratri Special Offer</h2>
              <p className="text-xl text-white/90 mb-8">
                Get up to 50% off on our exclusive Garba collection. Limited time offer on premium chaniya choli sets with traditional mirror work and embroidery.
              </p>
              <div className="flex gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl mb-2">02</div>
                  <div className="text-sm text-white/70">Days</div>
                </div>
                <div className="text-4xl">:</div>
                <div className="text-center">
                  <div className="text-4xl mb-2">14</div>
                  <div className="text-sm text-white/70">Hours</div>
                </div>
                <div className="text-4xl">:</div>
                <div className="text-center">
                  <div className="text-4xl mb-2">32</div>
                  <div className="text-sm text-white/70">Minutes</div>
                </div>
              </div>
              <button className="px-8 py-4 bg-[var(--luxury-gold)] text-[var(--luxury-maroon)] rounded-full hover:bg-white transition-all shadow-xl">
                Shop Navratri Collection
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1774437897985-9a7f1b7867a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjB3b21hbiUyMGNoYW5peWElMjBjaG9saSUyMHRyYWRpdGlvbmFsJTIwZ2FyYmElMjBuYXZyYXRyaXxlbnwxfHx8fDE3Nzg5MjUwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Navratri Collection"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--luxury-cream)] rounded-full mb-4">
              <span className="text-sm text-[var(--luxury-maroon)]">Customer Stories</span>
            </div>
            <h2 className="text-4xl text-[var(--luxury-maroon)] mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Trusted by thousands for quality, craftsmanship, and timeless elegance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ReviewCard {...review} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--luxury-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl text-[var(--luxury-maroon)] mb-4">Follow Us on Instagram</h2>
            <p className="text-gray-600">@royalgarba</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
              >
                <img
                  src={image}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[var(--luxury-maroon)]/0 group-hover:bg-[var(--luxury-maroon)]/60 transition-all flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-8 h-8" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}