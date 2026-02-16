"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Bookmark } from "@/types/bookmark";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, ExternalLink, Trash2 } from "lucide-react";

interface BookmarkCardProps {
    bookmark: Bookmark;
    onDelete?: (id: string) => void;
}

export default function BookmarkCard({ bookmark, onDelete }: BookmarkCardProps) {
    const [deleting, setDeleting] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleDelete = async () => {
        setDeleting(true);
        // Optimistic: remove from UI immediately
        onDelete?.(bookmark.id);

        const supabase = createClient();
        const { error } = await supabase
            .from("bookmarks")
            .delete()
            .eq("id", bookmark.id);

        if (error) {
            console.error("Delete error:", error.message);
            setDeleting(false);
            setShowConfirm(false);
        }
    };

    const getDomain = (url: string) => {
        try {
            return new URL(url).hostname.replace("www.", "");
        } catch {
            return url;
        }
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return "Just now";
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;

        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
        });
    };

    const faviconUrl = `https://www.google.com/s2/favicons?domain=${getDomain(bookmark.url)}&sz=32`;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: deleting ? 0.4 : 1, y: 0, scale: deleting ? 0.98 : 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="group relative"
            id={`bookmark-${bookmark.id}`}
        >
            <Card className="relative hover:bg-accent/50 hover:border-emerald-500/20 p-4 sm:p-5 transition-all duration-300 cursor-default">
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/[0.02] to-teal-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        {/* Favicon */}
                        <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center shrink-0 mt-0.5">
                            <img
                                src={faviconUrl}
                                alt=""
                                className="w-5 h-5 rounded-sm"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = "none";
                                    const parent = target.parentElement;
                                    if (parent) {
                                        parent.innerHTML = `<svg class="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>`;
                                    }
                                }}
                            />
                        </div>

                        {/* Content */}
                        <div className="min-w-0 flex-1">
                            <a
                                href={bookmark.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[15px] font-medium text-foreground hover:text-emerald-400 transition-colors duration-200 block truncate leading-snug"
                                title={bookmark.title}
                            >
                                {bookmark.title}
                            </a>
                            <div className="flex items-center gap-2 mt-1.5">
                                <a
                                    href={bookmark.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground text-[13px] hover:text-foreground/70 transition-colors truncate"
                                    title={bookmark.url}
                                >
                                    {getDomain(bookmark.url)}
                                </a>
                                <span className="w-1 h-1 rounded-full bg-muted-foreground/30 shrink-0" />
                                <span className="text-muted-foreground/70 text-[13px] whitespace-nowrap">
                                    {formatDate(bookmark.created_at)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                        <AnimatePresence mode="wait">
                            {showConfirm ? (
                                <motion.div
                                    key="confirm"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex items-center gap-1.5"
                                >
                                    <Button
                                        onClick={handleDelete}
                                        disabled={deleting}
                                        size="sm"
                                        variant="destructive"
                                        className="h-7 text-xs"
                                    >
                                        {deleting ? "..." : "Delete"}
                                    </Button>
                                    <Button
                                        onClick={() => setShowConfirm(false)}
                                        size="sm"
                                        variant="ghost"
                                        className="h-7 text-xs"
                                    >
                                        Cancel
                                    </Button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="actions"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-1"
                                >
                                    <Button
                                        onClick={() => {
                                            navigator.clipboard.writeText(bookmark.url);
                                        }}
                                        size="icon"
                                        variant="ghost"
                                        className="h-8 w-8 text-muted-foreground hover:text-emerald-400 hover:bg-emerald-500/10 opacity-0 group-hover:opacity-100 focus:opacity-100"
                                        title="Copy URL"
                                    >
                                        <Copy className="h-3.5 w-3.5" />
                                    </Button>
                                    <Button
                                        asChild
                                        size="icon"
                                        variant="ghost"
                                        className="h-8 w-8 text-muted-foreground hover:text-emerald-400 hover:bg-emerald-500/10 opacity-0 group-hover:opacity-100 focus:opacity-100"
                                        title="Open link"
                                    >
                                        <a
                                            href={bookmark.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                        </a>
                                    </Button>
                                    <Button
                                        onClick={() => setShowConfirm(true)}
                                        disabled={deleting}
                                        id={`delete-bookmark-${bookmark.id}`}
                                        size="icon"
                                        variant="ghost"
                                        className="h-8 w-8 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 focus:opacity-100"
                                        title="Delete bookmark"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
}
