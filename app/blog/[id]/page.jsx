import React from "react";
import { blogContent as posts } from "@/constants/blogContent";
import Link from "next/link";
import { FaRegCalendarAlt } from "react-icons/fa";

const page = ({ params: { id } }) => {
  const selectedBlog = posts.find((post) => post.slug === id);
  if (!selectedBlog) {
    return <div>Blog not found</div>;
  }

  const otherBlogs = posts.filter((post) => post.slug !== id);

  return (
    <>
      <section className="container mx-auto py-16 px-x md:px-12 mt-12 md:mt-0">
        <div className="flex flex-col items-center justify-center md:max-w-[800px] mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Link
              href="/blog"
              className="px-4 py-2 rounded-lg bg-green-700 text-sm text-white"
            >
              Popular Articles
            </Link>
            <p className="text-sm">{selectedBlog.date}</p>
          </div>

          <h2 className="text-2xl md:text-5xl text-center font-semibold mt-2 md:my-4">
            {selectedBlog.title}
          </h2>
          <p className="mt-4 text-lg md:text-xl text-gray-700 text-center">
            {selectedBlog.excerpt}
          </p>

          <img
            src={selectedBlog.image}
            alt={selectedBlog.title}
            className="h-full w-full mt-12 md:mt-8 rounded-4xl"
          />

          {selectedBlog.component}

          <h2 className="text-3xl md:text5xl font-semibold self-start mx-4 mt-8">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 px-4 mt-10">
            {otherBlogs.map((post, index) => (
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

export default page;
