import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import blogService from "../services/blogService";
import RelatedPosts from "../components/RelatedPosts";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from "lucide-react";
import SocialIcon from "../components/SocialIcon"
/**
 * Blog Detail Page
 * - Editorial layout (content + sidebar)
 * - Earthy green neumorphism
 * - Related posts slider
 */

export default function BlogDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        setLoading(true);
        const res = await blogService.get(id);
        const data = res?.data || res?.post || res?.blog || res;
        if (mounted) setPost(data);
      } catch (e) {
        if (mounted) setErr("Failed to load article");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading)
    return <div className="text-[#3f4f3f] p-10">Loading article…</div>;
  if (err) return <div className="text-[#3f4f3f] p-10">{err}</div>;
  if (!post)
    return <div className="text-[#3f4f3f] p-10">Article not found</div>;

  return (
    <div className="bg-[#eef2df] min-h-screen py-14">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">

        {/* ================= MAIN CONTENT ================= */}
        <article className="lg:col-span-8 space-y-10">

          {/* ===== HEADER ===== */}
          <div
            className="
              p-8 rounded-3xl
              bg-[#eef2df]
              shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
            "
          >
            <span className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-[#eef2df] text-[#3f4f3f] mb-4 shadow-[3px_3px_6px_rgba(163,175,147,0.55)]">
              {post.category || "General"}
            </span>

            <h1 className="text-4xl font-bold text-[#2f3a2f] mb-4 leading-tight">
              {post.title}
            </h1>

            <div className="text-sm text-[#6b7a5e] flex flex-wrap gap-4">
              <span>By {post.author}</span>
              <span>
                {new Date(
                  post.publishedAt || post.createdAt
                ).toLocaleDateString()}
              </span>
              {post.readingTime && <span>{post.readingTime}</span>}
            </div>
          </div>

          {/* ===== FEATURED IMAGE ===== */}
          {post.featuredImage && (
            <div
              className="
                rounded-3xl overflow-hidden
                shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
              "
            >
              <img
                src={post.featuredImage}
                alt={post.title}
                className="w-full h-[420px] object-cover"
              />
            </div>
          )}

          {/* ===== CONTENT ===== */}
          <div
            className="
              p-8 rounded-3xl prose max-w-none prose-slate
              bg-[#eef2df]
              shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* ===== TAGS ===== */}
          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="
                    px-4 py-1 rounded-full text-sm font-medium
                    bg-[#eef2df] text-[#3f4f3f]
                    shadow-[3px_3px_6px_rgba(163,175,147,0.55)]
                  "
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* ===== AUTHOR BOX ===== */}
          <div
            className="
              p-6 rounded-3xl flex gap-4 items-center
              bg-[#eef2df]
              shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
            "
          >
            <div className="w-14 h-14 rounded-full bg-[#eef2df] flex items-center justify-center font-bold text-[#2f3a2f] shadow-[3px_3px_6px_rgba(163,175,147,0.55)]">
              {post.author?.[0]}
            </div>
            <div>
              <h4 className="font-semibold text-[#2f3a2f]">
                {post.author}
              </h4>
              <p className="text-sm text-[#6b7a5e]">
                Sharing insights on farmland, investment & rural living.
              </p>
            </div>
          </div>

          {/* ===== RELATED POSTS ===== */}
          <RelatedPosts
            currentPostId={post._id}
            tags={post.tags}
          />

        </article>

        {/* ================= SIDEBAR ================= */}
        <aside className="lg:col-span-4 space-y-8">

          {/* ===== SOCIAL NETWORKS ===== */}
          <div
            className="
              p-6 rounded-3xl
              bg-[#eef2df]
              shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
            "
          >
            <h3 className="font-semibold mb-4 text-[#2f3a2f]">
              Social Networks
            </h3>

            <div className="flex gap-4">
              <SocialIcon icon={Facebook} label="Facebook" />
              <SocialIcon icon={Twitter} label="Twitter" />
              <SocialIcon icon={Instagram} label="Instagram" />
              <SocialIcon icon={Linkedin} label="LinkedIn" />
            </div>
          </div>

          {/* ===== TAG CLOUD ===== */}
          {post.tags?.length > 0 && (
            <div
              className="
                p-6 rounded-3xl
                bg-[#eef2df]
                shadow-[6px_6px_14px_rgba(163,175,147,0.6)]
              "
            >
              <h3 className="font-semibold mb-4 text-[#2f3a2f]">
                Tag Cloud
              </h3>

              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className="
                      px-3 py-1 text-xs rounded-full font-medium
                      bg-[#eef2df] text-[#3f4f3f]
                      shadow-[3px_3px_6px_rgba(163,175,147,0.55)]
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

        </aside>
      </div>
    </div>
  );
}
