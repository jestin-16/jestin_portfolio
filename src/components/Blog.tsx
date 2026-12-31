import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Link, Search, X } from "lucide-react";
import { useFirebase } from "../context/FirebaseContext";
import type { BlogPost } from "../types";
import SectionHeading from "./SectionHeading";

const topics = {
  microservices: "Microservices",
  springboot: "Spring Boot",
  docker: "Docker",
  kubernetes: "Kubernetes",
  ai: "AI",
};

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
    if (linkedPost) setSelectedPost(linkedPost);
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

  return (
    <section id="blog" aria-labelledby="blog-heading" className="portfolio-section">
      <div className="wrap">
        <div className="section-bar">
          <SectionHeading id="blog" label="06 / Writing" title="Engineering notes" />
          <label className="blog-search">
            <Search size={18} />
            <input type="search" aria-label="Search articles" placeholder="Search articles" value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)} />
          </label>
        </div>
        <div className="blog-filters" role="group" aria-label="Filter by topic">
          <button aria-pressed={activeCategory === "all"} onClick={() => setActiveCategory("all")}>All posts</button>
          {categories.map(topic => (
            <button key={topic} aria-pressed={activeCategory === topic} onClick={() => setActiveCategory(topic)}>
              {topics[topic]}
            </button>
          ))}
        </div>
        <div className="post-list">
          {filteredPosts.map(post => (
            <article key={post.id}>
              <div className="post-meta"><span>{post.date}</span><span>{post.readTime}</span></div>
              <div>
                <h3><button onClick={() => setSelectedPost(post)}>{post.title}</button></h3>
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
