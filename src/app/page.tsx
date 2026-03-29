"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, Calendar, ThumbsUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Anasayfa",
          id: "#home",
        },
        {
          name: "Hizmetler",
          id: "#services",
        },
        {
          name: "Hakkımızda",
          id: "#about",
        },
        {
          name: "İletişim",
          id: "#contact",
        },
      ]}
      brandName="Futbol Akademia"
      button={{
        text: "Hemen Ara",
        href: "tel:+905550000000",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Profesyonel Futbol Eğitimi"
      description="Şehrin en iyi futbol akademisinde deneyimli antrenörler eşliğinde geleceğin yıldızı olun. Ücretsiz deneme dersi için hemen arayın."
      buttons={[
        {
          text: "Hemen Ara",
          href: "tel:+905550000000",
        },
        {
          text: "Ücretsiz Deneme Dersi",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-american-footbal-field_23-2148807633.jpg?_wi=1",
          imageAlt: "Futbol Sahası",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-american-footbal-field_23-2148807633.jpg?_wi=2",
          imageAlt: "Eğitim",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-american-footbal-field_23-2148807633.jpg?_wi=3",
          imageAlt: "Antrenman",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-american-footbal-field_23-2148807633.jpg?_wi=4",
          imageAlt: "Maç",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-american-footbal-field_23-2148807633.jpg?_wi=5",
          imageAlt: "Genç Takım",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-american-footbal-field_23-2148807633.jpg?_wi=6",
          imageAlt: "Futbol Keyfi",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          label: "Eğitim",
          title: "Futbol Okulu",
          items: [
            "Temel teknik beceriler",
            "Yaş grubuna özel programlar",
            "Lisanslı antrenörler",
          ],
        },
        {
          id: "f2",
          label: "Gelişim",
          title: "Bireysel Antrenman",
          items: [
            "Özel analiz raporları",
            "Fiziksel gelişim takibi",
            "Birebir teknik çalışma",
          ],
        },
        {
          id: "f3",
          label: "Kiralama",
          title: "Halı Saha",
          items: [
            "Profesyonel aydınlatma",
            "Modern soyunma odaları",
            "Online rezervasyon",
          ],
        },
      ]}
      title="Hizmetlerimiz"
      description="Her yaş grubuna ve ihtiyaca özel futbol eğitim paketleri."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Ahmet Yılmaz",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-carrying-kid_23-2149235703.jpg?_wi=1",
        },
        {
          id: "t2",
          name: "Ayşe Demir",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-throwing-rugby-ball_23-2148355414.jpg",
        },
        {
          id: "t3",
          name: "Mehmet Can",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-football-team-posing_23-2149044664.jpg",
        },
        {
          id: "t4",
          name: "Canan Kaya",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-man-playing-with-soccer-ball-field_23-2148767614.jpg",
        },
        {
          id: "t5",
          name: "Emre Güneş",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-carrying-kid_23-2149235703.jpg?_wi=2",
        },
      ]}
      cardTitle="Velilerimiz ve Sporcularımız Ne Diyor?"
      cardTag="Güvenilir"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="İletişim"
      title="Hemen Bize Ulaşın"
      description="Sormak istediklerinizi sorun veya ücretsiz deneme dersi için randevu alın."
      buttons={[
        {
          text: "WhatsApp'tan Yaz",
          href: "https://wa.me/905550000000",
        },
        {
          text: "Hemen Ara",
          href: "tel:+905550000000",
        },
      ]}
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Akademimiz Rakamlarla"
      description="Başarı dolu yılların gururunu yaşıyoruz."
      tag="İstatistikler"
      metrics={[
        {
          id: "m1",
          value: "500+",
          title: "Öğrenci",
          description: "Akademimizde eğitim alan genç yetenekler",
          icon: Users,
        },
        {
          id: "m2",
          value: "12",
          title: "Antrenör",
          description: "Deneyimli ve lisanslı profesyonel ekip",
          icon: Award,
        },
        {
          id: "m3",
          value: "15",
          title: "Yıl",
          description: "Sektördeki tecrübemiz",
          icon: Calendar,
        },
        {
          id: "m4",
          value: "98%",
          title: "Memnuniyet",
          description: "Velilerimizden gelen olumlu geri bildirimler",
          icon: ThumbsUp,
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Futbol Akademia"
      columns={[
        {
          title: "Hizmetler",
          items: [
            {
              label: "Futbol Okulu",
              href: "#services",
            },
            {
              label: "Bireysel Antrenman",
              href: "#services",
            },
            {
              label: "Halı Saha",
              href: "#services",
            },
          ],
        },
        {
          title: "İletişim",
          items: [
            {
              label: "+90 555 000 0000",
              href: "tel:+905550000000",
            },
            {
              label: "İstanbul, Türkiye",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
