import { reveal } from "../lib/reveal";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Link, Search, X } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";
import type { BlogPost } from "../types";
import SectionHeading from "./SectionHeading";

const topics = {
  git: "Git",
  microservices: "Microservices",
  springboot: "Spring Boot",
  docker: "Docker",
  kubernetes: "Kubernetes",
  ai: "AI",
};

function hasMediumLink(post: BlogPost) {
  return post.mediumUrl?.startsWith("https://medium.com/");
}

function MergeIllustration() {
  return (
    <svg className="merge-illustration" viewBox="0 0 320 160" fill="none" aria-hidden="true">
      <g strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <path pathLength="1" d="M56 108 112 52H208L264 108" stroke="var(--mint)" />
        <path pathLength="1" d="M16 108H304" stroke="currentColor" />
        <g fill="white" stroke="currentColor">
          <rect x="45" y="97" width="22" height="22" rx="4" />
          <rect x="149" y="97" width="22" height="22" rx="4" />
          <rect x="250" y="94" width="28" height="28" rx="5" fill="currentColor" />
        </g>
        <path d="m257 108 5 5 9-10" stroke="white" strokeWidth="3" />
        <g fill="white" stroke="var(--mint)">
          <rect x="101" y="41" width="22" height="22" rx="4" />
          <rect x="197" y="41" width="22" height="22" rx="4" />
        </g>
      </g>
    </svg>
  );
}

export default function Blog() {
  const { blogPosts } = useFirebase();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const categories = [...new Set<BlogPost["category"]>(blogPosts.map(post => post.category))];
  const query = searchQuery.trim().toLowerCase();
  const filteredPosts = blogPosts.filter(post =>
    (activeCategory === "all" || post.category === activeCategory) &&
    [post.title, post.summary, topics[post.category]].some(field => field?.toLowerCase().includes(query))
  ).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("article");
    const linkedPost = blogPosts.find(post => post.id === id);
    if (linkedPost && !hasMediumLink(linkedPost)) setSelectedPost(linkedPost);
  }, [blogPosts]);

  useEffect(() => {
    if (selectedPost) dialog.current?.showModal();
  }, [selectedPost]);

  const handleShare = async () => {
    if (!selectedPost) return;
    const url = new URL(window.location.href);
    url.searchParams.set("article", selectedPost.id);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopyStatus("Link copied");
    } catch {
      setCopyStatus(url.toString());
    }
  };

  const closeArticle = () => {
    setCopyStatus("");
    setSelectedPost(null);
    const url = new URL(window.location.href);
    if (url.searchParams.has("article")) {
      url.searchParams.delete("article");
      window.history.replaceState(null, "", url);
    }
  };

  const feature = blogPosts[0];
  if (blogPosts.length === 1 && hasMediumLink(feature)) {
    return (
      <section id="blog" aria-labelledby="blog-heading" className="portfolio-section">
        <article className="wrap featured-post">
          <div ref={reveal}>
            <p className="kicker">06 / Writing</p>
            <h2 id="blog-heading">{feature.title}</h2>
            <p className="description">{feature.summary}</p>
            <div className="publication">
              <a className="text-link" href={feature.mediumUrl} target="_blank" rel="noopener noreferrer">
                Read on Medium <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <span>{feature.date} · {feature.readTime}</span>
            </div>
          </div>
          {feature.category === "git" && <div ref={reveal} className="merge-art"><MergeIllustration /></div>}
        </article>
      </section>
    );
  }

  return (
    <section id="blog" aria-labelledby="blog-heading" className="portfolio-section">
      <div className="wrap">
        <div ref={reveal} className="section-bar">
          <SectionHeading id="blog" label="06 / Writing" title="Engineering notes" />
          <label className="blog-search">
            <Search size={18} />
            <input type="search" aria-label="Search articles" placeholder="Search articles" value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)} />
          </label>
        </div>
        <div ref={reveal} className="blog-filters" role="group" aria-label="Filter by topic">
          <button aria-pressed={activeCategory === "all"} onClick={() => setActiveCategory("all")}>All posts</button>
          {categories.map(topic => (
            <button key={topic} aria-pressed={activeCategory === topic} onClick={() => setActiveCategory(topic)}>
              {topics[topic]}
            </button>
          ))}
        </div>
        <div className="post-list">
          {filteredPosts.map(post => (
            <article ref={reveal} key={post.id}>
              <div className="post-meta"><span>{post.date}</span><span>{post.readTime}</span></div>
              <div>
                <h3>
                  {hasMediumLink(post) ? (
                    <a href={post.mediumUrl} target="_blank" rel="noopener noreferrer">{post.title}<span className="sr-only"> on Medium</span></a>
                  ) : (
                    <button onClick={() => setSelectedPost(post)}>{post.title}</button>
                  )}
                </h3>
                <p className="description">{post.summary}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </article>
          ))}
          {filteredPosts.length === 0 && (
            <div className="blog-empty" role="status">
              <p>No articles match that search.</p>
              <button className="text-link" onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}>Clear filters</button>
            </div>
          )}
        </div>
        <dialog ref={dialog} aria-labelledby="article-dialog-title" onClose={closeArticle}
          onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
          {selectedPost && (
            <article className="article-body">
              <button className="close-article" onClick={() => dialog.current?.close()} aria-label="Close article"><X size={20} /></button>
              <p className="post-meta">{selectedPost.date} · {selectedPost.readTime}</p>
              <h2 id="article-dialog-title">{selectedPost.title}</h2>
              <div className="whitespace-pre-line">{selectedPost.content}</div>
              <button className="text-link" onClick={handleShare}>
                {copyStatus === "Link copied" ? <Check size={17} /> : <Link size={17} />}
                <span role="status">{copyStatus || "Copy article link"}</span>
              </button>
            </article>
          )}
        </dialog>
      </div>
    </section>
  );
}
