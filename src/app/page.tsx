import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { HeroHeader } from '@/components/hero-header'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function LandingPage() {
  return (
    <>
      <HeroHeader />
      <main className="overflow-hidden">
        <section className="bg-background pt-20 pb-16 md:pt-32 md:pb-24">
          <div className="relative z-10 mx-auto max-w-5xl px-6">
            <div className="relative text-center max-w-3xl mx-auto">
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Save smarter.{' '}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Organize better.
                </span>
              </h1>

              <p className="text-muted-foreground mt-6 text-lg text-balance leading-relaxed max-w-2xl mx-auto">
                Smart Bookmark is your all-in-one engine for managing your web links effortlessly. Sync across devices in real-time.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-500 pr-4 pl-6 h-12 text-base font-medium shadow-lg shadow-emerald-500/20">
                  <Link href="/login">
                    <span className="text-nowrap mr-2">Get Started</span>
                    <ChevronRight className="size-4 opacity-50" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 px-6 text-base font-medium border-white/10 hover:bg-white/5">
                  <Link href="/login">
                    <span className="text-nowrap">View Demo</span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Reduced container size from max-w-5xl to max-w-4xl and decreased top margin */}
            <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl bg-white/[0.02] border border-white/[0.06] shadow-2xl shadow-emerald-500/10 p-2 sm:p-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black/40 ring-1 ring-white/10">
                <Image
                  src="/hero.png"
                  alt="Smart Bookmark Dashboard"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
