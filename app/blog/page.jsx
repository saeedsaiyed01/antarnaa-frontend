import Link from "next/link";
import { FaRegCalendarAlt } from "react-icons/fa";
import { blogContent as posts } from "@/constants/blogContent";

const Page = () => {
  return (
    <>
      {/* Hero Banner with decorative background */}
      <section className="md:py-20 pb-20 pt-32 bg-gradient-to-r from-green-100 via-green-50 to-white relative overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-green-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30"></div>
        <div className="absolute bottom-[-50px] left-[-50px] w-40 h-40 bg-green-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30"></div>
        <div className="container mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-semibold text-green text-center drop-shadow-xl">
            Explore Our Blog
          </h1>
          <p className="mt-2 text-center text-lg md:text-xl text-gray-700">
            Insights & stories for holistic well-being
          </p>
        </div>
      </section>

      {/* Blog posts grid */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post, index) => (
              <Link key={index} href={`/blog/${post.slug}`}>
                <div className="group rounded-xl overflow-hidden shadow-xl cursor-pointer transform transition hover:-translate-y-1 hover:shadow-2xl relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-56 object-cover transform transition duration-300 group-hover:scale-105"
                  />
                  <div className="p-6 bg-white">
                    <h3 className="text-2xl font-semibold mb-3 text-green group-hover:text-primary transition">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-gray-500 text-sm">
                      <FaRegCalendarAlt className="mr-2" />
                      <span>{post.date}</span>
                    </div>
                    <button className="absolute bottom-4 right-4 bg-green text-white py-1 px-3 rounded-full text-xs opacity-0 cursor-pointer group-hover:opacity-100 transition">
                      Read More
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Page;
