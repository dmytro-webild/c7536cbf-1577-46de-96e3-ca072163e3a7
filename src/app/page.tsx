"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Car, Clock, Instagram, Leaf } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="medium"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        { name: "홈", id: "hero" },
        { name: "소개", id: "about" },
        { name: "메뉴", id: "menu" },
        { name: "연락처", id: "contact" },
      ]}
      brandName="안팎 Anpark"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="안팎 Anpark"
      description="경산 삼성현의 여유로운 일상을 담은 프리미엄 브런치 카페입니다."
      buttons={[{ text: "메뉴 보기", href: "#menu" }]}
      buttonAnimation="blur-reveal"
      imageSrc="http://img.b2bpic.net/free-photo/terrace-restaurand-modern-style-summer_114579-2726.jpg"
      imageAlt="luxury cafe interior garden view"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="안팎을 소개합니다"
      metrics={[
        { icon: Leaf, label: "자연 공간", value: "1,200평" },
        { icon: Clock, label: "운영 시간", value: "09:00-21:00" },
        { icon: Car, label: "주차 시설", value: "대형 완비" },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="blur-reveal"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        { title: "가족 공간", description: "아이들과 함께하는 편안한 휴식.", imageSrc: "http://img.b2bpic.net/free-photo/abstract-futuristic-school-classroom_23-2150892678.jpg", imageAlt: "kids space" },
        { title: "제주 정원", description: "자연 속 정원을 담은 산책로.", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-outdoor-cafe-narrow-bystreet-paros-greece_181624-7740.jpg", imageAlt: "garden view" },
        { title: "편의 시설", description: "넉넉한 주차 공간 확보.", imageSrc: "http://img.b2bpic.net/free-photo/attractive-girl-casual-style-is-drinking-coffee-summer-terrace-waiting-someone_169016-12138.jpg", imageAlt: "parking space" },
      ]}
      title="자연과 문화의 공간"
      description="갤러리와 자연이 어우러진 휴식처."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="blur-reveal"
      textboxLayout="split"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={false}
      products={[
        { id: "p1", name: "에그 베네딕트", price: "16,000원", imageSrc: "http://img.b2bpic.net/free-photo/cake-with-strawberries-tea-table_140725-693.jpg" },
        { id: "p2", name: "수제 라자냐", price: "18,000원", imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-cabbage-dolma-dark-blue-background_179666-17409.jpg" },
        { id: "p3", name: "시그니처 라떼", price: "7,000원", imageSrc: "http://img.b2bpic.net/free-photo/hand-holding-coffee-cup_1203-3413.jpg" },
      ]}
      title="시그니처 메뉴"
      description="정성이 담긴 브런치와 커피."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="blur-reveal"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      testimonials={[
        { id: "t1", name: "김지영", role: "고객", company: "안팎", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/two-female-friends-enjoying-cup-coffee-together_58466-16795.jpg" },
        { id: "t2", name: "이민준", role: "고객", company: "단골", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/hipster-happy-coffee-business-lifestyle_1303-2345.jpg" },
        { id: "t3", name: "박서연", role: "고객", company: "방문객", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12314.jpg" },
      ]}
      title="고객 후기"
      description="많은 사랑을 받는 공간입니다."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        { id: "f1", title: "영업 시간", content: "매일 09:00 - 21:00" },
        { id: "f2", title: "반려동물", content: "출입이 제한됩니다." },
        { id: "f3", title: "단체 예약", content: "전화 문의 바랍니다." },
      ]}
      sideTitle="FAQ"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{ variant: "plain" }}
      tag="CONTACT"
      title="오시는 길"
      description="경산시 삼성현로에 위치한 안팎."
      mediaAnimation="blur-reveal"
      imageSrc="http://img.b2bpic.net/free-photo/photorealistic-timber-house-interior-with-wooden-decor-furnishings_23-2151263620.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="안팎 Anpark"
      copyrightText="© 2026 안팎"
      socialLinks={[{ icon: Instagram, href: "https://instagram.com/anpark_cafe", ariaLabel: "Instagram" }]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}