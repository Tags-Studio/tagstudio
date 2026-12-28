"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { MoonIcon, SunIcon, LanguageIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { useLanguage } from "@/context/LanguageContext"

export default function Header() {
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()

  useEffect(() => setMounted(true), [])

  const logoSrc = theme === "dark" ? "/images/logo-dark.png" : "/images/logo.png"

  const mobileLinks = [
    ["/", t.nav.home],
    ["/services", t.nav.services],
    ["/services/annual-reports-design", language === "en" ? "Annual report design" : "تصميم التقارير السنوية"],
    ["/services/packaging-design", language === "en" ? "Packaging design" : "تصميم التغليف"],
    ["/#portfolio-grid", t.nav.work],
    ["/work", language === "en" ? "Case studies" : "دراسات الحالة"],
    ["/about", t.nav.about],
    ["/tools", t.nav.tools],
    ["/blog", t.nav.blog],
    ["/#contact-form", t.nav.contact],
  ]

  const toggleLanguage = () => {
    setLanguage(language === "ar" ? "en" : "ar")
  }

  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false)
          menuButton.current?.focus()
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("a")) setOpen(false)
      }}
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40 animate-slide-down"
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-[70] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:font-bold focus:text-foreground">
        {language === "en" ? "Skip to main content" : "انتقل إلى المحتوى الرئيسي"}
      </a>
      <nav aria-label={language === "en" ? "Main navigation" : "التنقل الرئيسي"} className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">تاج استوديو - Tag Studio</span>
              <Image
                className="h-8 w-auto"
                src={mounted ? logoSrc : "/images/logo.png"}
                alt="شعار تاج ستوديو"
                width={32}
                height={32}
                priority
              />
          </Link>
        </div>

        <div className="hidden xl:flex gap-x-8 justify-center items-center">
          <Link
            href="/"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            {t.nav.home}
          </Link>

          <div className="relative group">
            <Link
              href="/services"
              className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap flex items-center gap-1"
            >
              {t.nav.services}
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            <div className="absolute start-0 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:visible group-focus-within:opacity-100 transition-all duration-300 z-50 pt-2">
              <div className="bg-background rounded-xl shadow-lg border border-primary/10 overflow-hidden flex flex-col">
                <Link href="/services/visual-identity" className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5">
                  {language === "en" ? "Visual Identity Design" : "تصميم هوية بصرية"}
                </Link>
                <Link href="/services/packaging-design" className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5">
                  {language === "en" ? "Packaging & Box Design" : "تصميم باكنج وتغليف"}
                </Link>
                <Link href="/services/annual-reports-design" className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5">
                  {language === "en" ? "Annual Report Design" : "تصميم التقارير السنوية"}
                </Link>
                <Link href="/services/company-profile-design" className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5">
                  {language === "en" ? "Company Profile Design" : "تصميم بروفايل شركات"}
                </Link>
                <Link href="/services/social-media-design" className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5">
                  {language === "en" ? "Social Media Design" : "تصميمات السوشيال ميديا"}
                </Link>
                <Link href="/services/motion-graphics" className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors">
                  {language === "en" ? "Motion Graphics Video" : "فيديو موشن جرافيك"}
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/#portfolio-grid"
            scroll={true}
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            {t.nav.work}
          </Link>

          <div className="relative group">
            <Link
              href="/work"
              className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap flex items-center gap-1"
            >
              {language === "en" ? "Case Studies" : "دراسات الحالة"}
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            <div className="absolute start-0 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:visible group-focus-within:opacity-100 transition-all duration-300 z-50 pt-2">
              <div className="bg-background rounded-xl shadow-lg border border-primary/10 overflow-hidden flex flex-col">
                <Link
                  href="/work/zaatar-w-simsim-brand-identity"
                  className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5 flex items-center gap-2"
                >
                  <span>🫓</span>
                  <div>
                    <div className="font-semibold text-foreground">{language === "en" ? "Zaatar w Simsim" : "مطعم زعتر وسمسم"}</div>
                    <div className="text-[11px] text-muted-foreground">{language === "en" ? "Identity & Packaging" : "هوية وتغليف مطاعم"}</div>
                  </div>
                </Link>
                <Link
                  href="/work/agricultural-development-association-brand-identity"
                  className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5 flex items-center gap-2"
                >
                  <span>🌾</span>
                  <div>
                    <div className="font-semibold text-foreground">{language === "en" ? "Agricultural Dev. Assoc." : "جمعية التنمية الزراعية"}</div>
                    <div className="text-[11px] text-muted-foreground">{language === "en" ? "Corporate Identity" : "هوية مؤسسية وقوالب تقارير"}</div>
                  </div>
                </Link>
                <Link
                  href="/work/ragy-burger-brand-identity"
                  className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5 flex items-center gap-2"
                >
                  <span>🍔</span>
                  <div>
                    <div className="font-semibold text-foreground">{language === "en" ? "Ragy Burger" : "مطعم راجي برجر"}</div>
                    <div className="text-[11px] text-muted-foreground">{language === "en" ? "Fast Food Branding" : "براندنج وتغليف وجبات"}</div>
                  </div>
                </Link>
                <Link
                  href="/work/saken-corporate-housing-brand-identity"
                  className="px-4 py-3 text-sm hover:bg-primary/5 transition-colors border-b border-primary/5 flex items-center gap-2"
                >
                  <span>🏢</span>
                  <div>
                    <div className="font-semibold text-foreground">{language === "en" ? "Saken Corporate Housing" : "ساكن للإسكان المؤسسي"}</div>
                    <div className="text-[11px] text-muted-foreground">{language === "en" ? "Real Estate Branding" : "هوية عقارية ومؤسسية"}</div>
                  </div>
                </Link>
                <Link
                  href="/work"
                  className="px-4 py-2.5 text-xs text-primary font-bold hover:bg-primary/10 transition-colors bg-primary/5 text-center"
                >
                  {language === "en" ? "View All Case Studies →" : "عرض كل دراسات الحالة ←"}
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/about"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            {t.nav.about}
          </Link>

          <Link
            href="/tools"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            {t.nav.tools}
          </Link>

          <Link
            href="/blog"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            {t.nav.blog}
          </Link>

          <Link
            href="/#contact-form"
            scroll={true}
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            {t.nav.contact}
          </Link>
        </div>

        <div className="flex flex-1 justify-end items-center gap-2">
          {/* Language Switcher Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 rounded-full min-h-11 px-3 py-1.5 text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 transition-all border border-primary/20"
            title={language === "ar" ? "English interface — بعض الصفحات بالعربية" : "Switch to Arabic interface"}
            aria-label={language === "ar" ? "عرض الواجهة بالإنجليزية — بعض الصفحات بالعربية" : "Switch to Arabic interface"}
          >
            <LanguageIcon className="h-4 w-4" />
            <span>{language === "ar" ? "EN" : "عربي"}</span>
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full p-3 min-h-11 min-w-11 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              title={theme === "dark" ? (language === "en" ? "Light mode" : "الوضع الفاتح") : (language === "en" ? "Dark mode" : "الوضع الداكن")}
              aria-label={theme === "dark" ? (language === "en" ? "Switch to light mode" : "التحويل للوضع الفاتح") : (language === "en" ? "Switch to dark mode" : "التحويل للوضع الداكن")}
            >
              {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          )}
          <button
            ref={menuButton}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={language === "en" ? "Menu" : "القائمة"}
            onClick={() => setOpen(!open)}
          >
            {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
        <div id="mobile-navigation" hidden={!open}
          className="absolute inset-x-0 top-full max-h-[65dvh] overflow-y-auto border-b bg-background px-6 py-3 shadow-lg xl:hidden">
          {language === "en" && <p className="px-3 py-2 text-sm text-muted-foreground">English interface; some pages remain in Arabic.</p>}
          {mobileLinks.map(([href, label]) => (
            <Link key={href} href={href} className="block rounded-lg px-3 py-3 font-semibold hover:bg-secondary">
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
