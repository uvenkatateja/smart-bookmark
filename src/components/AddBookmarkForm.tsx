"use client";

import { useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { Bookmark } from "@/types/bookmark";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Plus, AlertCircle, CheckCircle2 } from "lucide-react";

interface AddBookmarkFormProps {
    onBookmarkAdded: (bookmark: Bookmark) => void;
}

export default function AddBookmarkForm({ onBookmarkAdded }: AddBookmarkFormProps) {
    const [url, setUrl] = useState("");
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const titleInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        if (!url.trim() || !title.trim()) {
            setError("Please fill in both title and URL.");
            return;
        }

        // URL validation
        try {
            new URL(url);
        } catch {
            setError("Please enter a valid URL (e.g., https://example.com).");
            return;
        }

        setLoading(true);

        const supabase = createClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            setError("You must be logged in to add bookmarks.");
            setLoading(false);
            return;
        }

        const { data, error: insertError } = await supabase
            .from("bookmarks")
            .insert({
                user_id: user.id,
                url: url.trim(),
                title: title.trim(),
            })
            .select()
            .single();

        if (insertError) {
            setError(insertError.message);
        } else if (data) {
            // Immediately add the bookmark to the list (optimistic update)
            onBookmarkAdded(data as Bookmark);
            setUrl("");
            setTitle("");
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
            titleInputRef.current?.focus();
        }

        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} id="add-bookmark-form">
            <div className="flex flex-col sm:flex-row gap-3">
                <Input
                    ref={titleInputRef}
                    type="text"
                    id="bookmark-title-input"
                    placeholder="Bookmark title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="flex-1"
                    autoComplete="off"
                />
                <Input
                    type="text"
                    id="bookmark-url-input"
                    placeholder="https://example.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="flex-[2]"
                    autoComplete="off"
                />
                <Button
                    type="submit"
                    id="add-bookmark-button"
                    disabled={loading}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white whitespace-nowrap"
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Plus className="mr-2 h-4 w-4" />
                            Save
                        </>
                    )}
                </Button>
            </div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 px-4 py-3 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm flex items-center gap-2"
                    >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {error}
                    </motion.div>
                )}
                {success && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm flex items-center gap-2"
                    >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        Bookmark saved successfully
                    </motion.div>
                )}
            </AnimatePresence>
        </form>
    );
}
