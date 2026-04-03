import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const posts = [
  {
    id: 1,
    title: "The Future of Road Construction in Nigeria: Trends to Watch in 2025",
    excerpt: "From smart highways to sustainable materials, Nigeria's road construction sector is undergoing a digital transformation that promises safer, more durable infrastructure.",
    category: "Industry Trends",
    date: "March 15, 2025",
    readTime: "6 min read",
  },
  {
    id: 2,
    title: "How BIM Technology is Revolutionizing Nigerian Construction Projects",
    excerpt: "Building Information Modelling is enabling Nigerian construction firms to reduce waste, improve coordination, and deliver projects faster than ever before.",
    category: "Technology",
    date: "February 28, 2025",
    readTime: "5 min read",
  },
  {
    id: 3,
    title: "Ensuring Safety on Construction Sites: A Guide for Nigerian Contractors",
    excerpt: "With proper safety protocols, training, and equipment, Nigerian construction sites can achieve zero-incident records. Here's how leading firms are doing it.",
    category: "Best Practices",
    date: "February 10, 2025",
    readTime: "7 min read",
  },
  {
    id: 4,
    title: "Infrastructure Development and Nigeria's Economic Growth",
    excerpt: "Investment in roads, bridges, and public buildings is directly linked to GDP growth. We analyze the economic impact of Nigeria's infrastructure push.",
    category: "Insights",
    date: "January 20, 2025",
    readTime: "8 min read",
  },
  {
    id: 5,
    title: "Sustainable Construction Materials: Building Green in Africa",
    excerpt: "From recycled aggregates to eco-friendly concrete, sustainable materials are becoming viable and cost-effective for African construction projects.",
    category: "Sustainability",
    date: "January 5, 2025",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "Cloud-Based Project Management for Construction Firms",
    excerpt: "How modern construction companies are leveraging AWS and cloud infrastructure to manage projects, assets, and teams more efficiently.",
    category: "Technology",
    date: "December 18, 2024",
    readTime: "6 min read",
  },
];

const Blog = () => {
  return (
    <>
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">Blog</span>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">Insights & Engineering Knowledge</h1>
            <p className="text-lg text-primary-foreground/80">Expert perspectives on construction, infrastructure development, and engineering innovation in Nigeria.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-xl bg-card border border-border hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="h-2 bg-accent" />
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-3">{post.category}</span>
                  <h3 className="font-heading font-bold text-lg text-card-foreground mb-3 group-hover:text-accent transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
