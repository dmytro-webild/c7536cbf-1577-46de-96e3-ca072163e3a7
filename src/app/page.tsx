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
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="large"
        background="noiseDiagonalGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "홈",
          id: "hero",
        },
        {
          name: "소개",
          id: "about",
        },
        {
          name: "메뉴",
          id: "menu",
        },
        {
          name: "연락처",
          id: "contact",
        },
      ]}
      brandName="안팎 Anpark"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="안팎 Anpark"
      description="평화로운 휴식을 위한 공간, 경산 삼성현에 위치한 프리미엄 브런치 카페 '안팎'입니다. 자연 속 힐링을 경험하세요."
      buttons={[
        {
          text: "메뉴 보기",
          href: "#menu",
        },
      ]}
      buttonAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/terrace-restaurand-modern-style-summer_114579-2726.jpg"
      imageAlt="luxury cafe interior garden view"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="안팎을 소개합니다"
      metrics={[
        {
          icon: Leaf,
          label: "힐링 공간",
          value: "1,200평",
        },
        {
          icon: Clock,
          label: "영업 시간",
          value: "09:00-21:00",
        },
        {
          icon: Car,
          label: "주차 가능",
          value: "대형 주차장",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      features={[
        {
          title: "키즈존 & 가족 공간",
          description: "아이들과 함께 편안한 시간을 보낼 수 있는 전용 공간이 마련되어 있습니다.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-futuristic-school-classroom_23-2150892678.jpg",
          imageAlt: "kids zone modern cafe design",
        },
        {
          title: "제주 감성 야외 정원",
          description: "도심을 벗어난 평화로운 야외 산책로와 정원에서 힐링하세요.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-outdoor-cafe-narrow-bystreet-paros-greece_181624-7740.jpg",
          imageAlt: "outdoor cafe garden pavilion",
        },
        {
          title: "넓은 주차장 완비",
          description: "대형 주차장이 마련되어 있어 방문객 누구나 편안하게 이용 가능합니다.",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-girl-casual-style-is-drinking-coffee-summer-terrace-waiting-someone_169016-12138.jpg",
          imageAlt: "spacious cafe parking lot exterior",
        },
      ]}
      title="자연과 문화의 안식처"
      description="갤러리, 야외 정원, 루프탑까지 갖춘 문화 복합 공간입니다."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "에그 베네딕트",
          price: "16,000원",
          imageSrc: "http://img.b2bpic.net/free-photo/cake-with-strawberries-tea-table_140725-693.jpg",
          imageAlt: "eggs benedict gourmet brunch",
        },
        {
          id: "p2",
          name: "수제 라자냐",
          price: "18,000원",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-cabbage-dolma-dark-blue-background_179666-17409.jpg",
          imageAlt: "fresh lasagna food photography",
        },
        {
          id: "p3",
          name: "안팎 시그니처 라떼",
          price: "7,000원",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-holding-coffee-cup_1203-3413.jpg",
          imageAlt: "artisan cafe latte latte art",
        },
        {
          id: "p4",
          name: "브런치 샌드위치",
          price: "15,000원",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-toast-slice-with-cherry-tomatoes-pan_23-2148698636.jpg",
          imageAlt: "gourmet sandwich toasted sourdough",
        },
        {
          id: "p5",
          name: "프렌치 토스트",
          price: "14,000원",
          imageSrc: "http://img.b2bpic.net/free-photo/appetizing-pancakes-decorated-with-berries-flowers_169016-23187.jpg",
          imageAlt: "gourmet french toast dessert",
        },
        {
          id: "p6",
          name: "핸드메이드 에이드",
          price: "7,500원",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-coffee-cup_23-2149647824.jpg",
          imageAlt: "refreshing fruit ade beverage",
        },
      ]}
      title="안팎 시그니처 메뉴"
      description="정성 가득한 프리미엄 브런치와 직접 내린 커피를 즐겨보세요."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "김지영",
          role: "고객",
          company: "안팎 단골",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/two-female-friends-enjoying-cup-coffee-together_58466-16795.jpg",
        },
        {
          id: "t2",
          name: "이민준",
          role: "고객",
          company: "브런치 애호가",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hipster-happy-coffee-business-lifestyle_1303-2345.jpg",
        },
        {
          id: "t3",
          name: "박서연",
          role: "고객",
          company: "가족 방문",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12314.jpg",
        },
        {
          id: "t4",
          name: "최영호",
          role: "고객",
          company: "경산 주민",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-smiling-girl-drinking-coffee-cafe-window_613910-19222.jpg",
        },
        {
          id: "t5",
          name: "정소희",
          role: "고객",
          company: "문화 예술인",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hipsters-sitting-with-laptop-cafe_171337-16593.jpg",
        },
      ]}
      title="방문객들의 소중한 리뷰"
      description="많은 분들이 사랑해주시는 안팎 카페의 솔직한 이야기입니다."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "영업시간은 어떻게 되나요?",
          content: "매일 09:00 - 21:00입니다. (음료 라스트오더 20:00, 브런치 17:00)",
        },
        {
          id: "f2",
          title: "반려동물 동반 가능한가요?",
          content: "죄송합니다. 안팎은 반려동물 출입이 제한되는 공간입니다.",
        },
        {
          id: "f3",
          title: "예약은 어떻게 하나요?",
          content: "일반 방문은 예약 불필요합니다. 대관 및 단체 예약은 전화로 문의주세요.",
        },
      ]}
      sideTitle="자주 묻는 질문"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="문의 사항"
      title="언제든 연락주세요"
      description="문의사항은 0507-1328-5459로 연락주시면 친절히 안내해 드리겠습니다."
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/photorealistic-timber-house-interior-with-wooden-decor-furnishings_23-2151263620.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="안팎 Anpark"
      copyrightText="© 2026 안팎 All rights reserved."
      socialLinks={[
        {
          icon: Instagram,
          href: "https://instagram.com/anpark_cafe",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
