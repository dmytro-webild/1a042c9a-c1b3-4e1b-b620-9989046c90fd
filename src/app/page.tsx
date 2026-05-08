"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Windy Hair Salon"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Windy Hair Salon Original"
      description="Providing exceptional hair styling, digital perms, and layered cuts in Austin for over 20 years. Experience professional technique in a friendly environment."
      buttons={[
        {
          text: "Call Now",
          href: "tel:7374002334",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/photo-two-black-ceramical-hair-sinks-standing-beaty-salon_651396-960.jpg"
      imageAlt="Windy Hair Salon Interior"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Austin's Trusted Original Salon"
      description="Windy Hair Salon Original has been serving the Austin community for over two decades. We pride ourselves on expert technique, personalized consultations, and a welcoming studio environment."
      metrics={[
        {
          value: "20+",
          title: "Years Serving Austin",
        },
        {
          value: "4.5",
          title: "Yelp Rating",
        },
        {
          value: "260+",
          title: "5-Star Reviews",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/child-getting-haircut-salon_23-2150462519.jpg"
      imageAlt="Our expert stylists"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Digital Perms",
          description: "Expert wavy and digital perm techniques developed over years of practice.",
          tag: "Specialty",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-drinking-fresh-smoothie-plastic-cup-with-straw_158538-16509.jpg",
        },
        {
          id: "f2",
          title: "Precision Layered Cuts",
          description: "Beautiful, manageable layered cuts that enhance your natural hair texture.",
          tag: "Expertise",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-girl-sitting-hair-salon_23-2147769869.jpg",
        },
        {
          id: "f3",
          title: "Hair Texturing",
          description: "Professional texturing services to give your hair volume, shape, and style.",
          tag: "Professional",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-hair-salon_23-2150668434.jpg",
        },
      ]}
      title="Our Signature Services"
      description="From expert digital perms to precision layered cuts, our stylists provide custom hair solutions tailored to your unique hair type and style preference."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Dedicated Attention",
          items: [
            "Consultation focused",
            "Expert stylists",
            "Custom tailored",
          ],
        },
        {
          id: "m2",
          value: "20+",
          title: "Years Experience",
          items: [
            "Original location",
            "Austin community",
            "Proven technique",
          ],
        },
        {
          id: "m3",
          value: "4.5★",
          title: "Yelp Rated",
          items: [
            "Over 260 reviews",
            "Client favorites",
            "Expert feedback",
          ],
        },
      ]}
      title="Why Clients Choose Windy"
      description="Our dedication to technique and client satisfaction is why we have been a staple in Austin for over 20 years."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Madhu Singh",
          handle: "Local Guide",
          testimonial: "I had a lovely experience for my first ever perm. I got a wavy digital perm & had a consultation a week before.",
          imageSrc: "http://img.b2bpic.net/free-photo/lesbian-couple-wearing-white-their-wedding_23-2150835701.jpg",
        },
        {
          id: "t2",
          name: "Irene Low",
          handle: "Happy Client",
          testimonial: "My second digital perm at Windy Hair Salon! She is an expert and I never regret my decision to trust her with my hair.",
          imageSrc: "http://img.b2bpic.net/free-photo/hairdresser-holding-hair-color-book_107420-12150.jpg",
        },
        {
          id: "t3",
          name: "Jessica Cheung",
          handle: "Local Guide",
          testimonial: "I had a wonderful experience at Windy’s Hair Salon. Min and Windy both worked...",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-cute-blond-teenager-model-without-makeup-summer-hipster-white-dress-clothes-posing-street-background-sunglights-face_158538-12805.jpg",
        },
        {
          id: "t4",
          name: "Sarah J.",
          handle: "Client",
          testimonial: "Excellent service, super friendly environment and will give you great advice!",
          imageSrc: "http://img.b2bpic.net/free-photo/barber-customer-giving-high-five_23-2147737094.jpg",
        },
        {
          id: "t5",
          name: "David K.",
          handle: "Client",
          testimonial: "Staff is friendly, they play good music and their technique is great :)",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-posing-with-photo-tape-red-background-high-quality-photo_114579-60868.jpg",
        },
      ]}
      title="Client Reviews"
      description="Hear what our amazing clients have to say about their experiences at Windy Hair Salon Original."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Where is the original location?",
          content: "We are located at 7301 Burnet Rd, Suite 106, Studio 23, Austin, TX 78757.",
        },
        {
          id: "q2",
          title: "How can I book an appointment?",
          content: "Please call us directly at 737-400-2334 to book your appointment. We are not affiliated with third-party booking sites.",
        },
        {
          id: "q3",
          title: "Are there other locations?",
          content: "No, we have no other affiliated locations. Please confirm you are booking with the original Windy Hair Salon.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions about our location or booking? Find the answers here."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Visit Us"
      title="Ready for your new look?"
      description="Book your appointment today at the original Windy Hair Salon. Call us to ensure you're getting the official service you deserve."
      buttons={[
        {
          text: "Call 737-400-2334",
          href: "tel:7374002334",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "7301 Burnet Rd, Austin, TX",
              href: "#",
            },
            {
              label: "Call: 737-400-2334",
              href: "tel:7374002334",
            },
          ],
        },
        {
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com/windyhairsalon",
            },
            {
              label: "Yelp",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Disclaimer: Design concept, no affiliation",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Windy Hair Salon"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
