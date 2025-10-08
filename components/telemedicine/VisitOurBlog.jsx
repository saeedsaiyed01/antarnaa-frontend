import Link from "next/link";
import { blogContent as posts } from "@/constants/blogContent";
import React from "react";
import { links } from "@/constants/links";

const VisitOurBlog = () => {
  return (
    <>
      <section className="pt-10 md:pt-16 pb-16 " id="blog">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8">
          <div className="md:w-2/5 flex flex-col justify-center">
            <h2 className="heading text-center md:text-left font-semibold mb-4 text-green">
              Discover our blog
            </h2>
            <p className="text-lg mb-6 md:text-left text-center">
              Sharing ancient health wisdom, practical tips,{" "}
              <br className="hidden md:flex" /> and natural remedies to help you
              achieve <br className="hidden md:flex" /> balance and well-being.
            </p>
            <Link
              href={links.blog}
              className="rounded-full text-center md:text-left py-2 text-green text-lg underline underline-offset-2 hover:underline-offset-5 transition-all duration-300"
            >
              Visit our blog
            </Link>
          </div>
          <div className="md:w-3/5 space-y-6">
            {posts.map((post, index) => (
              <React.Fragment key={index}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex flex-col md:flex-row items-center gap-8"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full md:w-full md:h-32 object-cover rounded-md"
                  />
                  <div>
                    <h3 className="text-xl text-center md:text-left font-semibold text-green">
                      {post.title}
                    </h3>
                    <p className="text-md text-center md:text-left text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
                {posts.length - 1 !== index && (
                  <hr className="border-t border-gray-300 my-4" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default VisitOurBlog;
