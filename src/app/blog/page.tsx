import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Blog | Ashirvadh Nature Resort",
  description: "Read our latest articles about Wayanad, luxury resorts, and nature stays at Ashirvadh Nature Resort.",
  alternates: { canonical: "/blog/" }
};

const blogPosts = [
  {
    title: "Best Resorts in Wayanad for Family Christmas Holidays",
    description: "Celebrate Christmas at Ashirvadh Nature Resort in Krishnagiri, Wayanad with family pool villas, festive dining, indoor games, and Edakkal Caves visits.",
    image: "/BLOG/best-resorts-in-wayanad-for-family-christmas-holidays.jpg",
    link: "/blog/best-resorts-in-wayanad-for-family-christmas-holidays",
    date: "Dec 12, 2026"
  },
  {
    title: "Wayanad Resorts with Private Pool: Discover a Luxurious Escape at Ashirvadh Nature Resort",
    description: "Discover Wayanad resorts with private pool at Ashirvadh Nature Resort. Enjoy luxury villas, scenic views and memorable family holidays.",
    image: "/BLOG/wayanad-resorts-with-private-pool.jpg",
    link: "/blog/wayanad-resorts-with-private-pool",
    date: "Dec 02, 2026"
  },
  {
    title: "Resorts in Krishnagiri, Wayanad: Experience Nature, Luxury and Relaxation",
    description: "Discover one of the best resorts in Krishnagiri, Wayanad. Enjoy luxury villas, private pools, scenic views and peaceful nature stays at Ashirvadh Resorts.",
    image: "/blog/resorts-in-krishnagiri.jpg",
    link: "/blog/resorts-in-krishnagiri-wayanad",
    date: "Nov 06, 2026"
  },
  {
    title: "Resorts in Wayanad: Experience Luxury, Nature and Peaceful Stays",
    description: "Wayanad is one of Kerala's most beautiful destinations, known for its green landscapes, wildlife, waterfalls, and refreshing climate.",
    image: "/BLOG/BLOG 01 IMAGE.jpeg",
    link: "/blog/luxury-resorts-in-wayanad",
    date: "Sep 25, 2026"
  },
  {
    title: "Best Resorts in Wayanad for Family: A Perfect Family Getaway",
    description: "Planning a family vacation to Wayanad means looking for more than just a place to stay. Families need a resort that offers comfort, safety, and engaging experiences.",
    image: "/08.jpg",
    link: "/blog/best-resorts-in-wayanad-for-family",
    date: "Sep 25, 2026"
  },
  {
    title: "Wedding Venues in Wayanad: Celebrate Your Special Day at Ashirvadh Nature Resort",
    description: "Explore wedding venues in Wayanad at Ashirvadh Nature Resort. Plan intimate celebrations surrounded by greenery, scenic views and luxury stays.",
    image: "/Sunset garden wedding setup.png",
    link: "/blog/wedding-venues-in-wayanad",
    date: "Oct 12, 2026"
  }
];

export default function BlogIndexPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#f8f9fa] text-black">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <h1 className="text-4xl md:text-5xl font-serif mb-12 text-center text-black">
          Our Blog
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Link href={post.link} key={index} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="text-sm text-primary font-medium mb-3">{post.date}</p>
                <h2 className="text-xl font-serif text-black mb-4 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 line-clamp-3 mb-6 text-sm">
                  {post.description}
                </p>
                <div className="mt-auto">
                  <span className="inline-flex items-center text-primary font-medium text-sm group-hover:underline">
                    Read Article
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
