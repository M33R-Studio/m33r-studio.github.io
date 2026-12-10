import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { HeroProductsLink } from "@/components/hero-products-link";
import { ProductArtwork } from "@/components/product-artwork";
import { SectionNavigation } from "@/components/section-navigation";
import { ScrollAnimations } from "@/components/scroll-animations";
import { siteContent } from "@/content/site";
import { codetapContent } from "@/content/codetap";
import heroDesktop from "../../library/images/hero-desktop.webp";
import heroMobile from "../../library/images/hero-mobile.webp";
import codeTapImage from "../../library/images/CodeTap.png";
import motto from "../../library/svg/motto.svg";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <ScrollAnimations />
      <section id="top" className="hero" aria-labelledby="home-heading" tabIndex={-1}>
        <picture className="hero-picture">
          <source media="(max-width: 700px)" srcSet={heroMobile.src} />
          <Image src={heroDesktop} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="hero-image" />
        </picture>
        <h1 id="home-heading" className="sr-only">M33R Studio</h1>
        <div className="hero-content">
          <Image src={motto} width={429} height={79} alt="Make Beauty. Remove Friction." className="hero-motto" />
          <p className="hero-intro">音楽制作と認証コード入力のためのソフトウェア</p>
          <HeroProductsLink />
        </div>
      </section>

      <SectionNavigation />
      <div className="home-content">
        <section id="products" className="product-overview" aria-labelledby="products-heading" tabIndex={-1}>
          <h2 id="products-heading" className="section-label" data-scroll-reveal>Our Products</h2>
          <div className="product-gallery">
            <a href="#m33ra" className="gallery-card" aria-labelledby="gallery-m33ra" aria-describedby="gallery-m33ra-description" data-scroll-reveal>
              <div className="gallery-artwork"><ProductArtwork /></div>
              <div className="gallery-copy">
                <div>
                  <h3 id="gallery-m33ra" className="gallery-title">M33RA</h3>
                  <p id="gallery-m33ra-description">音楽制作ソフトのプロジェクト</p>
                </div>
                <ChevronDown size={18} aria-hidden="true" />
              </div>
            </a>
            <a href="#codetap" className="gallery-card" aria-labelledby="gallery-codetap" aria-describedby="gallery-codetap-description" data-scroll-reveal data-reveal-order="1">
              <div className="gallery-artwork">
                <Image src={codeTapImage} alt="" className="product-screenshot" sizes="(max-width: 700px) 44vw, (max-width: 1535px) 41vw, 630px" />
              </div>
              <div className="gallery-copy">
                <div>
                  <h3 id="gallery-codetap" className="gallery-title">CodeTap</h3>
                  <p id="gallery-codetap-description">認証コード入力の補助ツール</p>
                </div>
                <ChevronDown size={18} aria-hidden="true" />
              </div>
            </a>
          </div>
        </section>

        <section id="m33ra" className="product-feature" aria-labelledby="m33ra-heading" tabIndex={-1}>
          <div className="feature-visual" data-scroll-reveal>
            <h2 id="m33ra-heading" className="section-label">M33RA</h2>
            <Link href="/products/m33ra" aria-label="M33RA の製品ページ" className="feature-artwork"><ProductArtwork /></Link>
          </div>
          <div className="feature-copy" data-scroll-reveal data-reveal-order="1">
            <p>M33RA は、M33R Studio の音楽制作ソフト（DAW）のプロジェクトです。</p>
            <p>Make Beauty. Remove Friction.<br />美しさをつくり、余計な摩擦を取り除く。この言葉を軸に、プロダクトをかたちにしていきます。</p>
            <p>詳しい製品情報、利用規約、プライバシーポリシーは準備中です。公開状況は製品ページでご確認いただけます。</p>
            <Link href="/products/m33ra" className="text-link">Explore M33RA <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        <section id="codetap" className="product-feature product-feature-reverse" aria-labelledby="codetap-heading" tabIndex={-1}>
          <div className="feature-visual" data-scroll-reveal>
            <h2 id="codetap-heading" className="section-label">CodeTap</h2>
            <Link href="/products/codetap" aria-label="CodeTap の製品ページ" className="feature-artwork">
              <Image src={codeTapImage} alt="CodeTapの認証コード入力補助画面" className="product-screenshot" sizes="(max-width: 700px) 80vw, (max-width: 1535px) 41vw, 620px" />
            </Link>
          </div>
          <div className="feature-copy" data-scroll-reveal data-reveal-order="1">
            <p>{codetapContent.headline}</p>
            <p>{codetapContent.overview[0].replace("Gmail", "Gmail*")}</p>
            <p>入力欄にフォーカスするとコードを検索。表示されたコードを確認してクリックすると、入力欄に入ります。</p>
            <p className="feature-note">*「Gmail」はGoogle LLCの登録商標です。</p>
            <Link href="/products/codetap" className="text-link">Explore CodeTap <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        <section id="about" className="studio-about" aria-labelledby="about-heading" tabIndex={-1}>
          <div className="studio-dots" aria-hidden="true" data-scroll-reveal><span /><span /><span /></div>
          <h2 id="about-heading" className="sr-only">About M33R Studio</h2>
          <p data-scroll-reveal data-reveal-order="1">{siteContent.name}<br />{siteContent.intro}</p>
        </section>

        <section id="faq" className="faq" aria-labelledby="faq-heading" tabIndex={-1}>
          <h2 id="faq-heading" className="sr-only">よくある質問</h2>
          {siteContent.faq.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0} data-scroll-reveal data-reveal-order={index}>
              <summary>{item.question}<ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
      </div>
    </main>
  );
}
