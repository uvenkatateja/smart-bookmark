"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { Bookmark } from "@/types/bookmark";
import BookmarkCard from "./BookmarkCard";
import AddBookmarkForm from "./AddBookmarkForm";
import { RealtimePostgresChangesPayload } from "@supabase/supabase-js";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconBookmarkPlus, IconBookmarks } from "@tabler/icons-react";

interface BookmarkListProps {
    initialBookmarks: Bookmark[];
    userId: string;
}

export default function BookmarkList({
    initialBookmarks,
    userId,
}: BookmarkListProps) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);

    // Callback for optimistic insert from AddBookmarkForm
    const handleBookmarkAdded = useCallback((newBookmark: Bookmark) => {
        setBookmarks((prev) => {
            const exists = prev.some((b) => b.id === newBookmark.id);
            if (exists) return prev;
            return [newBookmark, ...prev];
        });
    }, []);

    // Callback for optimistic delete from BookmarkCard
    const handleBookmarkDeleted = useCallback((id: string) => {
        setBookmarks((prev) => prev.filter((b) => b.id !== id));
    }, []);

    useEffect(() => {
        const supabase = createClient();

        const channel = supabase
            .channel("bookmarks-realtime")
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "bookmarks",
                    filter: `user_id=eq.${userId}`,
                },
                (payload: RealtimePostgresChangesPayload<Bookmark>) => {
                    if (payload.eventType === "INSERT") {
                        setBookmarks((prev) => {
                            const exists = prev.some((b) => b.id === (payload.new as Bookmark).id);
                            if (exists) return prev;
                            return [payload.new as Bookmark, ...prev];
                        });
                    } else if (payload.eventType === "DELETE") {
                        setBookmarks((prev) =>
                            prev.filter((b) => b.id !== (payload.old as Bookmark).id)
                        );
                    } else if (payload.eventType === "UPDATE") {
                        setBookmarks((prev) =>
                            prev.map((b) =>
                                b.id === (payload.new as Bookmark).id ? (payload.new as Bookmark) : b
                            )
                        );
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [userId]);

    return (
        <div className="space-y-6">
            {/* Add Bookmark Section */}
            <Card>
                <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-base">
                        <IconBookmarkPlus className="size-5 text-emerald-500" />
                        Add New Bookmark
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <AddBookmarkForm onBookmarkAdded={handleBookmarkAdded} />
                </CardContent>
            </Card>

            {/* Bookmarks Section */}
            <div id="bookmark-list">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <IconBookmarks className="size-4 text-muted-foreground" />
                            <h2 className="text-muted-foreground text-sm font-medium uppercase tracking-wide">
                                Your Bookmarks
                            </h2>
                        </div>
                        <Badge variant="secondary" className="text-emerald-400 bg-emerald-500/10">
                            {bookmarks.length}
                        </Badge>
                    </div>
                </div>

                {bookmarks.length === 0 ? (
                    <Card>
                        <CardContent className="text-center py-16">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                                <svg className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                </svg>
                            </div>
                            <h3 className="text-foreground text-lg font-medium mb-2">
                                No bookmarks yet
                            </h3>
                            <p className="text-muted-foreground text-sm">
                                Start saving your favorite links. They&apos;ll sync in real-time across all your devices.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {bookmarks.map((bookmark) => (
                            <BookmarkCard key={bookmark.id} bookmark={bookmark} onDelete={handleBookmarkDeleted} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
