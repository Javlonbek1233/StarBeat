import React, { useState, useEffect } from "react";
import { MessageSquare, Heart, Send, Sparkles, User, AlertCircle, Bot, Share2 } from "lucide-react";
import { CommunityPost, Comment } from "../types";

interface CommunityFeedProps {
  posts: CommunityPost[];
  onAddPost: (newPost: CommunityPost) => void;
}

export default function CommunityFeed({ posts, onAddPost }: CommunityFeedProps) {
  const [inputText, setInputText] = useState("");
  const [activePostIdForComment, setActivePostIdForComment] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [feedPosts, setFeedPosts] = useState<CommunityPost[]>(posts);
  const [autoArtReplier, setAutoArtReplier] = useState<boolean>(true);

  useEffect(() => {
    setFeedPosts(posts);
  }, [posts]);

  // Handle post submit
  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newPost: CommunityPost = {
      id: "p_user_" + Date.now(),
      author: "Net_Runner_Guest",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      role: "fan",
      text: inputText,
      timestamp: "Just now",
      likes: 0,
      hasLiked: false,
      comments: []
    };

    onAddPost(newPost);
    setInputText("");

    // Simulate intelligent bot/artist feedback
    if (autoArtReplier) {
      setTimeout(() => {
        triggerAutoReply(newPost.id, inputText);
      }, 2500);
    }
  };

  // Automated cyber replies responding to what the user wrote!
  const triggerAutoReply = (postId: string, text: string) => {
    const lowercase = text.toLowerCase();
    let replyText = "";
    let responder = "StarBeat MOD_300";
    let responderAvatar = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80";
    let isArtist = false;

    if (lowercase.includes("aria") || lowercase.includes("vocaloid") || lowercase.includes("sing") || lowercase.includes("digital horizon")) {
      responder = "Aria-9";
      responderAvatar = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80";
      replyText = "SPECTRUM SIGNAL ONLINE: Thank you for referencing our vocaloid nodes. Shibuya Dome systems are undergoing sound calibrating. Bring your biometric mind link clear!";
      isArtist = true;
    } else if (lowercase.includes("sentinel") || lowercase.includes("modular") || lowercase.includes("highway") || lowercase.includes("beat")) {
      responder = "Neon Sentinel";
      responderAvatar = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80";
      replyText = "SENTINEL DECK SIGNAL: Glad you feel the analog filter sweeps. We patched physical synth hardware modules back from the 1980s. Stay heavy on the grid.";
      isArtist = true;
    } else if (lowercase.includes("void") || lowercase.includes("walker") || lowercase.includes("space") || lowercase.includes("ambient")) {
      responder = "V01D-W4LKER";
      responderAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80";
      replyText = "ORBIT TRANSMISSION: Galactic drift values aligned. Drifting above zero atmospheric zones triggers the optimal decay harmonic. Thanks for receiving.";
      isArtist = true;
    } else {
      responder = "StarBeat Bot Recommender";
      responderAvatar = "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=80&q=80";
      replyText = "QUANTUM RESPONSE PROTOCOL: Hello Net_Runner! Your sensory packet was successfully routed through the Neo-Gateway. Make sure to query our AI recommender node!";
    }

    const autoComment: Comment = {
      id: "repl_" + Date.now(),
      author: responder,
      avatar: responderAvatar,
      text: replyText,
      timestamp: "Just now",
      isArtist: isArtist
    };

    // Update state to inject the automated reply
    setFeedPosts((prevPosts) =>
      prevPosts.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            artistReplied: isArtist || p.artistReplied,
            comments: [...p.comments, autoComment]
          };
        }
        return p;
      })
    );
  };

  // Submit comment to a thread
  const handleCommentSubmit = (postId: string) => {
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: "comment_" + Date.now(),
      author: "Net_Runner_Guest",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      text: commentText,
      timestamp: "Just now"
    };

    setFeedPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return { ...p, comments: [...p.comments, newComment] };
        }
        return p;
      })
    );

    setCommentText("");
    setActivePostIdForComment(null);
  };

  // Trigger post like
  const handleLike = (postId: string) => {
    setFeedPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const liked = !p.hasLiked;
          return {
            ...p,
            hasLiked: liked,
            likes: liked ? p.likes + 1 : p.likes - 1
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Forum submission input */}
      <div className="rounded-xl border border-white/5 bg-[#08080a] p-5 shadow-lg backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-fuchsia-600" />
        
        <h3 className="font-display text-xs font-black text-white uppercase mb-1 flex items-center gap-1.5 leading-none tracking-wider">
          <MessageSquare className="h-4 w-4 text-cyan-400" />
          Broadcast to Shibuya Net Feed
        </h3>
        <p className="font-sans text-[11px] text-white/50 mb-4">Post sensory logs and connect with local orbital net-runners.</p>

        <form onSubmit={handlePostSubmit} className="space-y-3.5">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Broadcast a grid harmonic description... (e.g., 'Looking for VIP Shibuya Dome tickets' or 'Aria-9 is unmatched')"
            className="w-full h-20 rounded-lg bg-[#050507] border border-white/5 text-xs text-white p-3 focus:border-cyan-400/30 focus:outline-none resize-none placeholder-white/30"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-white/45 font-mono text-[9px] cursor-pointer font-bold uppercase tracking-widest">
                <input
                  type="checkbox"
                  checked={autoArtReplier}
                  onChange={(e) => setAutoArtReplier(e.target.checked)}
                  className="rounded border-white/10 bg-[#050507] accent-cyan-400 h-3.5 w-3.5"
                />
                AUTOPATCH ARTIST TRANSMIT
              </label>
            </div>

            <button
              type="submit"
              className="flex items-center gap-1.5 font-sans text-[10px] font-black uppercase tracking-widest text-[#050507] bg-white hover:bg-white/90 hover:scale-[1.01] px-5 py-2.5 rounded-lg cursor-pointer transition-all active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            >
              <Send className="h-3 w-3" />
              BROADCAST_NODE
            </button>
          </div>
        </form>
      </div>

      {/* Message Stream */}
      <div className="space-y-3.5">
        {feedPosts.map((post) => (
          <div
            key={post.id}
            className="rounded-xl border border-white/5 bg-[#08080a]/60 p-5 shadow backdrop-blur-sm transition-all hover:border-white/10"
          >
            {/* Post Header Row */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
              <div className="flex items-center gap-3">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="h-9 w-9 rounded-full object-cover border border-white/10"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-sans text-xs font-bold text-white">{post.author}</span>
                    <span className={`rounded px-1.5 py-0.5 text-[8px] font-mono border uppercase tracking-widest font-bold ${
                      post.role === "fan"
                        ? "bg-white/5 text-white/45 border-white/5"
                        : "bg-cyan-400/5 text-cyan-400 border-cyan-500/15"
                    }`}>
                      {post.role}
                    </span>
                  </div>
                  <span className="font-mono text-[8px] text-white/35 block mt-0.5 uppercase tracking-widest font-bold">{post.timestamp}</span>
                </div>
              </div>

              {post.artistReplied && (
                <span className="rounded bg-fuchsia-400/5 px-2 py-0.5 font-mono text-[8px] text-fuchsia-400 uppercase tracking-widest border border-fuchsia-400/15 flex items-center gap-1 animate-pulse font-bold">
                  <Bot className="h-2.5 w-2.5" />
                  Artist Connected
                </span>
              )}
            </div>

            {/* Post main text */}
            <p className="font-sans text-xs text-white/80 leading-relaxed whitespace-pre-wrap">{post.text}</p>

            {/* Reactions panel */}
            <div className="flex items-center gap-5 mt-4 border-t border-white/5 pt-3">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-1.5 font-mono text-[10px] transition-colors cursor-pointer ${
                  post.hasLiked ? "text-pink-500 font-bold" : "text-white/45 hover:text-pink-400"
                }`}
              >
                <Heart className={`h-4.5 w-4.5 ${post.hasLiked ? "fill-current" : ""}`} />
                {post.likes} LIKE_NODES
              </button>

              <button
                onClick={() => {
                  if (activePostIdForComment === post.id) {
                    setActivePostIdForComment(null);
                  } else {
                    setActivePostIdForComment(post.id);
                  }
                }}
                className="flex items-center gap-1.5 font-mono text-[10px] text-[#8e8e93] hover:text-cyan-400 cursor-pointer transition-colors"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                {post.comments.length} REPLY_THREADS
              </button>
            </div>

            {/* Inner comments panel */}
            {post.comments.length > 0 && (
              <div className="mt-4 pl-4 border-l border-white/5 space-y-3 pt-1">
                {post.comments.map((comm) => (
                  <div key={comm.id} className="bg-[#050507]/45 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 mb-1.5">
                      <img
                        src={comm.avatar}
                        alt={comm.author}
                        className="h-5.5 w-5.5 rounded-full object-cover border border-white/10"
                      />
                      <span className={`font-sans text-[10px] font-bold ${comm.isArtist ? "text-cyan-400" : "text-white"}`}>
                        {comm.author}
                      </span>
                      {comm.isArtist && (
                        <span className="rounded bg-cyan-400/5 px-1 py-0.2 font-mono text-[6px] text-cyan-400 uppercase tracking-widest border border-cyan-500/15 font-bold">
                          ARTIST BEAM
                        </span>
                      )}
                      <span className="font-mono text-[8px] text-white/30 block ml-auto uppercase tracking-widest font-bold">{comm.timestamp}</span>
                    </div>
                    <p className="font-sans text-[11px] text-white/60 leading-normal">{comm.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Sub Comment form */}
            {activePostIdForComment === post.id && (
              <div className="mt-4 flex gap-2 pt-2 border-t border-white/5">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Feed a comment payload into thread..."
                  className="flex-1 rounded-lg bg-[#050507] border border-white/5 text-xs text-white px-4 py-2 focus:border-cyan-400/30 focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCommentSubmit(post.id);
                  }}
                />
                <button
                  onClick={() => handleCommentSubmit(post.id)}
                  className="rounded-lg bg-white/5 text-white/80 border border-white/10 px-4 py-2 text-xs font-mono font-bold hover:bg-white/10 cursor-pointer transition-colors"
                >
                  PATCH_REPLY
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
