import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import blogService from "../services/blogService";
import propertyService from "../services/propertyService";
import RelatedPosts from "../components/RelatedPosts";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Search,
  Eye,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Star
} from "lucide-react";
import SocialIcon from "../components/SocialIcon";

export default function BlogDetail() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const [featuredListings, setFeaturedListings] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);

  /* ================= BLOG ================= */
  useEffect(() => {
    let mounted = true;

    async function loadBlog() {
      try {
        setLoading(true);
        const res = await blogService.get(id);
        const data = res?.data || res?.post || res?.blog || res;
        if (mounted) setPost(data);
      } catch {
        if (mounted) setErr("Failed to load article");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadBlog();
    return () => (mounted = false);
  }, [id]);

  /* ================= FEATURED LISTINGS ================= */
  useEffect(() => {
    let mounted = true;

    async function loadFeatured() {
      try {
        setFeaturedLoading(true);
        const res = await propertyService.list({ featured: true, limit: 3 });
        if (mounted) {
          setFeaturedListings(res?.items || res?.data || []);
        }
      } catch {
        console.error("Failed to load featured listings");
      } finally {
        if (mounted) setFeaturedLoading(false);
      }
    }

    loadFeatured();
    return () => (mounted = false);
  }, []);

  if (err)
    return (
      <div className="text-center py-20 text-[#8b3a3a] font-medium">
        {err}
      </div>
    );

  if (!loading && !post)
    return (
      <div className="text-center py-20 text-[#3f4f3f]">
        Article not found
      </div>
    );

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-3xl font-bold text-[#2f3a2f] mb-10">
          Blog Details
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ================= MAIN CONTENT ================= */}
          <article className="lg:col-span-2 space-y-10">

            {/* HEADER */}
            <div className="p-8 rounded-3xl bg-white shadow-[6px_6px_14px_rgba(163,175,147,0.6)]">
              <div className="flex justify-between items-center mb-6">
                <span className="px-4 py-1 rounded-full text-sm text-white bg-[#5a6f4d] shadow-[4px_4px_10px_rgba(90,111,77,0.45)]">
                  {post?.category || "Blog"}
                </span>

                <div className="relative">
                  <input
                    placeholder="Search here"
                    className="
                      px-4 py-2 pr-10 rounded-full
                      bg-white text-[#3f4f3f]
                      shadow-[inset_3px_3px_6px_rgba(163,175,147,0.55)]
                      focus:outline-none
                    "
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7a5e]" />
                </div>
              </div>

              <h2 className="text-4xl font-bold text-[#2f3a2f] mb-6">
                {post?.title}
              </h2>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[#6b7a5e]">
                <img
                  src={post?.authorImage || "https://placeholder.co/40"}
                  alt=""
                  className="w-9 h-9 rounded-full shadow-[3px_3px_8px_rgba(163,175,147,0.55)]"
                />
                <span>{post?.author || "Admin"}</span>
                <span>
                  {new Date(post?.publishedAt || post?.createdAt).toDateString()}
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={14} /> {post?.views || 0}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={14} /> {post?.comments || 0}
                </span>
              </div>
            </div>

            {/* FEATURED IMAGE */}
            {post?.featuredImage && (
              <div className="rounded-3xl overflow-hidden shadow-[6px_6px_14px_rgba(163,175,147,0.6)]">
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full object-cover"
                />
              </div>
            )}

            {/* CONTENT */}
            <div
              className="
                p-8 rounded-3xl bg-white
                shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
                prose prose-lg max-w-none
                prose-headings:text-[#2f3a2f]
                prose-p:text-[#3f4f3f]
              "
            >
              <div dangerouslySetInnerHTML={{ __html: post?.content }} />
            </div>

            {/* SHARE */}
            <div className="p-6 rounded-3xl bg-white shadow-[6px_6px_14px_rgba(163,175,147,0.6)]">
              <h3 className="text-lg font-semibold text-[#2f3a2f] mb-4">
                Share
              </h3>
              <div className="flex gap-4">
                <SocialIcon icon={Facebook} />
                <SocialIcon icon={Twitter} />
                <SocialIcon icon={Linkedin} />
                <SocialIcon icon={Instagram} />
              </div>
            </div>

            {/* PREV / NEXT */}
            {/* <div className="flex justify-between items-center p-6 rounded-3xl bg-white shadow-[6px_6px_14px_rgba(163,175,147,0.6)]">
              <Link className="flex items-center gap-3 text-[#3f4f3f]">
                <div className="p-2 rounded-full bg-white shadow-[3px_3px_8px_rgba(163,175,147,0.55)]">
                  <ChevronLeft />
                </div>
                Previous Post
              </Link>

              <Link className="flex items-center gap-3 text-[#3f4f3f]">
                Next Post
                <div className="p-2 rounded-full bg-white shadow-[3px_3px_8px_rgba(163,175,147,0.55)]">
                  <ChevronRight />
                </div>
              </Link>
            </div> */}

            {/* REVIEWS */}
            {/* <div className="flex justify-between items-center p-6 rounded-3xl bg-white shadow-[6px_6px_14px_rgba(163,175,147,0.6)]">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-[#2f3a2f]">
                  896 Reviews
                </span>
                <div className="flex text-[#5a6f4d]">
                  {[1, 2, 3, 4].map(i => (
                    <Star key={i} className="fill-current" />
                  ))}
                  <Star className="text-[#cfd8cf]" />
                </div>
              </div>

              <button
                className="
                  px-5 py-2 rounded-full
                  bg-[#5a6f4d] text-white font-semibold
                  shadow-[6px_6px_14px_rgba(90,111,77,0.45)]
                "
              >
                Write a Review
              </button>
            </div> */}

            <RelatedPosts currentPostId={id} />
          </article>

          {/* ================= SIDEBAR ================= */}
          <aside className="space-y-8">

            {/* FEATURED LISTINGS */}
            <div className="p-6 rounded-3xl bg-white shadow-[6px_6px_14px_rgba(163,175,147,0.6)]">
              <h3 className="text-lg font-semibold text-[#2f3a2f] mb-4">
                Featured Listings
              </h3>

              <div className="space-y-5">
                {featuredLoading ? (
                  Array(3)
                    .fill(0)
                    .map((_, i) => (
                      <div
                        key={i}
                        className="h-24 rounded-2xl bg-white shadow-[inset_3px_3px_6px_rgba(163,175,147,0.55)]"
                      />
                    ))
                ) : featuredListings.length === 0 ? (
                  <p className="text-sm text-[#6b7a5e]">
                    No featured listings available
                  </p>
                ) : (
                  featuredListings.map(item => (
                    <Link
                      key={item._id}
                      to={`/property/${item._id}`}
                      className="
                        flex gap-4 items-center
                        p-3 rounded-2xl bg-white
                        shadow-[4px_4px_10px_rgba(163,175,147,0.55)]
                        hover:scale-[1.02] transition
                      "
                    >
                      <img
                        src={item.coverImage || item.images[0]?.url || "/Farmland-Ownership.jpg"}
                        alt={item.title}
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-[#2f3a2f] leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#6b7a5e] mt-1">
                          ₹ {item.price?.toLocaleString()}
                        </p>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}
