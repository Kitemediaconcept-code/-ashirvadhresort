import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Best Resorts in Wayanad for Family | Christmas at Ashirvadh",
  description:
    "Celebrate Christmas at Ashirvadh Nature Resort, one of the best resorts in Wayanad for family holidays. Enjoy private pool villas, festive meals, and Edakkal Caves.",
  keywords: [
    "Best Resorts in Wayanad for Family",
    "Christmas at Ashirvadh",
    "Wayanad family Christmas holidays",
    "Coffee Land Family Pool Villa",
    "Ashirvadh Nature Resort",
  ],
  alternates: { canonical: "/blog/best-resorts-in-wayanad-for-family-christmas-holidays/" },
};

export default function FamilyChristmasBlogPage() {
  const faqs = [
    {
      q: "Is Ashirvadh Nature Resort suitable for a family Christmas vacation?",
      a: "Yes. Ashirvadh Nature Resort offers a family pool villa, an infinity pool, indoor games and an on-site restaurant, giving families several ways to spend Christmas together in Krishnagiri, Wayanad.",
    },
    {
      q: "Which villa at Ashirvadh has a private pool for families?",
      a: "The Coffee Land Family Pool Villa has a private swimming pool, two king beds and a separate living area. Ask the resort to confirm occupancy and bedding arrangements for your group.",
    },
    {
      q: "Where is Ashirvadh Nature Resort located?",
      a: "Ashirvadh Nature Resort is in Krishnagiri, Wayanad, Kerala. Families who want to include a local sightseeing trip can plan a visit to Edakkal Caves during their stay.",
    },
    {
      q: "Does Ashirvadh offer a Christmas package or special dinner?",
      a: "Contact the resort directly for current Christmas packages, dining arrangements and any activities scheduled for your travel dates. You can also ask which meals are included in your room rate.",
    },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white text-black">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        {/* Navigation Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/blog/"
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Articles
          </Link>
        </div>

        {/* Post Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
          <span className="bg-primary/10 text-primary font-semibold px-3 py-1 rounded-full">
            Family Christmas Holidays
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            Dec 12, 2026
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            4 min read
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-serif mb-8 text-black leading-tight">
          Best Resorts in Wayanad for Family Christmas Holidays
        </h1>

        {/* Hero Image */}
        <div className="relative w-full aspect-video md:aspect-[21/9] mb-10 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
          <Image
            src="/BLOG/best-resorts-in-wayanad-for-family-christmas-holidays.jpg"
            alt="Best Resorts in Wayanad for Family Christmas Holidays - Ashirvadh Nature Resort"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Article Body */}
        <article className="prose prose-lg max-w-none text-gray-700 space-y-6 text-justify">
          <p>
            Christmas morning in Wayanad can begin with coffee overlooking the greenery, a slow breakfast and a family vote on what to do next. At{" "}
            <strong>
              <Link href="/" className="text-primary hover:underline">
                Ashirvadh Nature Resort
              </Link>{" "}
              in{" "}
              <Link href="/blog/resorts-in-krishnagiri-wayanad/" className="text-primary hover:underline">
                Krishnagiri, Wayanad
              </Link>
            </strong>
            , you can spend the holidays in a{" "}
            <Link href="/blog/wayanad-resorts-with-private-pool/" className="text-primary hover:underline font-medium">
              family villa with a private pool
            </Link>
            , share meals at the resort restaurant and set aside a morning to explore Edakkal Caves. If you&apos;re comparing the{" "}
            <strong>
              <Link href="/blog/best-resorts-in-wayanad-for-family/" className="text-primary hover:underline">
                best resorts in Wayanad for family
              </Link>
            </strong>{" "}
            holidays, Ashirvadh gives you room to spend time together and the freedom to plan each day around your family.
          </p>

          <h2 className="text-2xl md:text-3xl font-serif text-primary mt-12 mb-6">
            Wake Up on Christmas Morning in a Family Pool Villa
          </h2>
          <p>
            The{" "}
            <strong>
              <Link href="/rooms/coffee-land-family-pool-villa/" className="text-primary hover:underline">
                Coffee Land Family Pool Villa
              </Link>
            </strong>{" "}
            has two king beds, a separate living area and a private swimming pool. That extra living space makes a difference on Christmas morning. The children can open their presents while the adults have coffee, and everyone has somewhere to gather again after an afternoon swim. If you&apos;re travelling as a smaller family, the{" "}
            <Link href="/rooms/cardamom-suite-rooms/" className="text-primary hover:underline font-medium">
              Cardamom Suite Rooms
            </Link>{" "}
            offer a private sit-out where you can read or enjoy a quiet moment outdoors.
          </p>
          <p>
            Before choosing your room, think about how your family spends its downtime. If pool time and evenings together are part of the plan, explore the{" "}
            <Link href="/rooms/pool-villas/" className="text-primary hover:underline font-medium">
              Coffee Land Family Pool Villa
            </Link>{" "}
            and{" "}
            <Link href="/contact/" className="text-primary hover:underline font-medium">
              ask the resort
            </Link>{" "}
            about occupancy for your group.
          </p>

          <h2 className="text-2xl md:text-3xl font-serif text-primary mt-12 mb-6">
            Spend a Day Together at the Resort
          </h2>
          <p>
            Leave Christmas Day open for the things you rarely get time for at home. Start with breakfast together, take a family photo against the greenery and spend part of the afternoon at the infinity pool. Ashirvadh also has indoor games, so you can let the children pick a game while the rest of the family settles in for a leisurely afternoon. You can preview the spaces ahead of your trip in our{" "}
            <Link href="/gallery/" className="text-primary hover:underline font-medium">
              resort gallery
            </Link>{" "}
            or{" "}
            <Link href="/ashirvad360/" className="text-primary hover:underline font-medium">
              360° virtual tour
            </Link>
            .
          </p>
          <p>
            You can make dinner at the resort restaurant the occasion everyone comes together for. If a campfire sounds like a good way to end the evening, ask the team whether one is available during your stay. A pack of cards or a family gift exchange back at the villa can be just as memorable.
          </p>

          <h2 className="text-2xl md:text-3xl font-serif text-primary mt-12 mb-6">
            Explore Edakkal Caves from Krishnagiri
          </h2>
          <p>
            Spend one morning at Edakkal Caves in Wayanad, where prehistoric engravings include human and animal figures. Older children can look for shapes in the carvings and imagine how people left their stories in stone. The visit involves an uphill walk and a climb, so check holiday opening hours and consider whether the route suits everyone in your group.
          </p>
          <p>
            For a two-night stay, spend your arrival day settling in, keep Christmas Day for family time at the resort and fit in sightseeing on the morning that works best for everyone. That leaves time for lunch, a nap or one last swim without rushing from stop to stop.
          </p>

          <h2 className="text-2xl md:text-3xl font-serif text-primary mt-12 mb-6">
            Book Your Christmas Stay at Ashirvadh Nature Resort
          </h2>
          <p>
            When comparing the{" "}
            <strong>
              <a
                href="https://www.makemytrip.com/hotels/ashirvadh_nature_resort-details-wayanad.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                best resorts in Wayanad for family
              </a>
            </strong>{" "}
            Christmas breaks, look at how much space you&apos;ll have, what you can do together on-site and how easily you can fit in a local outing. At{" "}
            <a
              href="https://www.tripadvisor.co.uk/Hotel_Review-g6033149-d34665421-Reviews-Ashirvadh_Nature_Resort-Meenangadi_Wayanad_District_Kerala.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              Ashirvadh
            </a>
            , you can build the trip around a private pool villa, relaxed meals and a day out in Wayanad. Call{" "}
            <a href="tel:+919048067880" className="text-primary font-medium hover:underline">
              +91 90480 67880
            </a>{" "}
            (or message us on{" "}
            <a
              href="https://wa.me/919048067880"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium hover:underline"
            >
              WhatsApp
            </a>
            ) to check Christmas availability,{" "}
            <Link href="/rooms/" className="text-primary hover:underline font-medium">
              room options
            </Link>{" "}
            and meal plans for your dates, or{" "}
            <a
              href="https://webreservation.innfinitcrs.co.in/DataExchange?theme=ashirvadh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              book your stay online
            </a>
            .
          </p>

          {/* FAQs Section */}
          <div className="mt-14 pt-10 border-t border-gray-200">
            <h2 className="text-2xl md:text-3xl font-serif text-black mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="p-6 bg-gray-50 rounded-xl border border-gray-100"
                >
                  <h3 className="text-lg font-serif font-semibold text-black mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-gray-700 leading-relaxed text-justify">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
