"use client";

import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { createClient } from "@/lib/supabase/client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ChevronLeft } from 'lucide-react';

function LoginContent() {
    const searchParams = useSearchParams();
    const error = searchParams.get("error");
    const [isLoading, setIsLoading] = useState(false);

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        if (error) {
            console.error("Login error:", error.message);
            setIsLoading(false);
        }
    };

    return (
        <section className="flex min-h-screen flex-col px-4">
            <div className="mx-auto w-full max-w-7xl border-b border-white/[0.06] py-4 flex items-center justify-between">
                <Link href="/" aria-label="go home">
                    <Logo />
                </Link>
                <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <Link href="/" className="flex items-center gap-1">
                        <ChevronLeft className="size-4" />
                        Back to Home
                    </Link>
                </Button>
            </div>

            <div className="m-auto w-full max-w-sm">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight">Welcome back</h1>
                    <p className="text-muted-foreground mt-2 text-sm">Sign in to your account to continue</p>
                </div>

                <Card className="mt-6 p-8">
                    {error && (
                        <div className="mb-5 p-4 bg-red-500/[0.06] border border-red-500/10 rounded-xl text-red-300/90 text-sm text-center flex items-center justify-center gap-2">
                            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                            Authentication failed. Please try again.
                        </div>
                    )}

                    <Button
                        onClick={handleGoogleLogin}
                        disabled={isLoading}
                        id="google-login-button"
                        variant="outline"
                        className="w-full h-11 text-sm font-medium"
                    >
                        {isLoading ? (
                            <svg className="animate-spin h-5 w-5 text-muted-foreground" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="size-5"
                                viewBox="0 0 256 262">
                                <path
                                    fill="#4285f4"
                                    d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027" />
                                <path
                                    fill="#34a853"
                                    d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1" />
                                <path
                                    fill="#fbbc05"
                                    d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z" />
                                <path
                                    fill="#eb4335"
                                    d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251" />
                            </svg>
                        )}
                        <span>{isLoading ? "Connecting..." : "Continue with Google"}</span>
                    </Button>

                    <div className="mt-6 pt-5 border-t border-white/[0.04]">
                        <p className="text-muted-foreground text-[11px] text-center leading-relaxed">
                            By continuing, you agree to our Terms of Service and Privacy Policy
                        </p>
                    </div>
                </Card>

                <p className="text-muted-foreground mt-6 text-center text-sm">
                    Don&apos;t have an account?{' '}
                    <button
                        onClick={handleGoogleLogin}
                        className="text-emerald-400 font-medium hover:underline cursor-pointer">
                        Sign up with Google
                    </button>
                </p>
            </div>
        </section>
    )
}

export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-emerald-400/30 border-t-emerald-400" />
                </div>
            }
        >
            <LoginContent />
        </Suspense>
    );
}
