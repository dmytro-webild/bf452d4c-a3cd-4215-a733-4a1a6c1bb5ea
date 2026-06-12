"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",          id: "#home"},
        {
          name: "About",          id: "#about"},
        {
          name: "Academics",          id: "#academics"},
        {
          name: "Admissions",          id: "#admissions"},
        {
          name: "Student Life",          id: "#student-life"},
        {
          name: "Tuition",          id: "#tuition"},
        {
          name: "Ethical Conduct", id: "/orlando-private-school-standards-of-ethical-conduct"
        },
        {
          name: "File",          id: "/file"
        },
        {
          name: "Contact",          id: "#contact-us"},
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png"
      logoAlt="Orlando Private School Logo"
      brandName="Orlando Private School"
      button={{
        text: "Schedule a Tour",        href: "#contact-us"}}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardGallery
      background={{
        variant: "radial-gradient"}}
      title="Home of the Lions where Education is Excellence at Orlando Private School"
      description="At Orlando Private School, we are dedicated to fostering a rich educational environment where every student can excel academically, develop strong character, and discover their full potential. Join a community that values personalized learning and holistic development."
      buttons={[
        {
          text: "Schedule a Tour",          href: "#contact-us"},
        {
          text: "Learn More",          href: "#about"},
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/teacher-with-children-looking-screen-lesson_259150-60331.jpg",          imageAlt: "Happy students collaborating on a project in a modern classroom"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/college-mates-studying-together_23-2149038408.jpg",          imageAlt: "Students engaged in a science experiment with a teacher"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/women-analyzing-creative-projects_482257-121336.jpg",          imageAlt: "Joyful children playing together on a school playground"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-smiley-kids-outdoors_52683-94816.jpg",          imageAlt: "Students reading in a well-lit school library"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-families-retro-style_23-2150440109.jpg",          imageAlt: "Children participating in an outdoor nature education activity"},
        {
          imageSrc: "http://img.b2bpic.net/free-photo/girl-taking-photo-her-friends-group-young-friends-sitting-guardrail-near-road-travel-hiking-adventure-concept_613910-18885.jpg",          imageAlt: "Diverse group of students in a technology class"},
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Why Families Choose Orlando Private School"
      description="Discover the distinctive advantages that make our school the preferred choice for parents seeking exceptional education and holistic development for their children."
      accordionItems={[
        {
          id: "1",          title: "Personalized Attention",          content: "Experience the benefit of small class sizes where every student receives individual support and tailored instruction, ensuring their unique learning needs are met and celebrated. Our dedicated educators are committed to fostering a close-knit learning environment."},
        {
          id: "2",          title: "Strong Academics",          content: "Engage with a rigorous, future-ready curriculum designed to challenge and inspire. We cultivate critical thinking, creativity, and a lifelong love for learning, preparing students for success in higher education and beyond."},
        {
          id: "3",          title: "Integrity & Character",          content: "Beyond academics, we focus on developing strong character, integrity, and leadership qualities. Our values-based approach instills respect, responsibility, and empathy, shaping students into compassionate and ethical leaders."},
      ]}
      imageSrc="http://img.b2bpic.net/free-vector/education-concept-flat-icons-set_23-2147493130.jpg"
      imageAlt="Three icons representing academics, personalized attention, and character development"
      mediaAnimation="slide-up"
      mediaPosition="left"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      imagePosition="right"
      title="A Legacy of Excellence in Education"
      description="Orlando Private School is dedicated to providing an unparalleled educational experience for students from elementary to middle school. Our mission is to inspire academic excellence, foster robust character development, and cultivate a supportive community where every child thrives. We believe in nurturing curious minds and confident leaders."
      bulletPoints={[
        {
          title: "Grades Served",          description: "Offering comprehensive programs from Kindergarten through 8th grade, providing a seamless educational journey."},
        {
          title: "Educational Philosophy",          description: "Our philosophy centers on a balanced approach, combining challenging academics with character-building experiences in a safe, nurturing environment."},
        {
          title: "Community & Support",          description: "We pride ourselves on a strong, engaged community with open communication between faculty, parents, and students, fostering a truly collaborative learning atmosphere. Led by President Dr. Master Jackson & Tashira Glover, and Principle Sabrina Dibernardo."},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/personal-shopper-office-with-client_23-2148929566.jpg"
      imageAlt="Students and teachers interacting positively in a classroom setting"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="academics" data-section="academics">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Comprehensive Programs & Vibrant Student Life"
      description="Our enriched curriculum and diverse extracurricular activities are designed to engage students at every level, fostering both academic prowess and personal growth."
      accordionItems={[
        {
          id: "1",          title: "Core Academics",          content: "We offer a robust curriculum in Mathematics, Language Arts, Science, and Social Studies, tailored to exceed educational standards and prepare students for advanced learning."},
        {
          id: "2",          title: "Arts & Technology",          content: "Students explore creativity through visual and performing arts, and develop critical 21st-century skills in our technology and coding programs."},
        {
          id: "3",          title: "Sports & Extracurriculars",          content: "From competitive sports teams to various clubs and interest groups, our students have ample opportunities to explore passions, develop talents, and build camaraderie."},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/female-scientist-teaching-chemistry-young-girl_23-2148571308.jpg"
      imageAlt="Students engaged in various academic and extracurricular activities"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="admissions" data-section="admissions">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "step-1",          value: "1.",          description: "Schedule a Tour: Discover our vibrant campus and classrooms firsthand. Experience our unique learning environment and see what makes us special."},
        {
          id: "step-2",          value: "2.",          description: "Complete Application & Screening: Submit your child's application and participate in our comprehensive screening process. Our team will assist you with all necessary documentation."},
        {
          id: "step-3",          value: "3.",          description: "Get Ready for the School Year: Upon acceptance, we'll provide all the resources and information needed to prepare your child for a successful and engaging school year ahead."},
      ]}
      title="Admissions Made Simple"
      description="Embark on your journey with Orlando Private School through our straightforward admissions process. We're here to guide your family every step of the way."
      buttons={[
        {
          text: "Start with a Tour",          href: "#contact-us"},
      ]}
    />
  </div>

  <div id="tuition" data-section="tuition">
      <PricingCardOne
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "elementary",          badge: "K-5",          price: "$12,000 / Year",          subtitle: "Early Foundations",          features: [
            "Core Curriculum",            "Enrichment Programs",            "Small Class Sizes",            "Personalized Support"],
        },
        {
          id: "middle-school",          badge: "6-8",          price: "$14,500 / Year",          subtitle: "Advanced Learning",          features: [
            "Rigorous Academics",            "Leadership Opportunities",            "Extracurricular Activities",            "College Preparatory Focus"],
        },
      ]}
      title="Invest in a Future of Opportunity"
      description="Orlando Private School offers affordable private education, representing a significant return on investment in your child's future. Our tuition is structured to provide exceptional value."
      buttons={[
        {
          text: "View Tuition Details",          href: "#"},
        {
          text: "Contact Admissions",          href: "#contact-us"},
      ]}
    />
  </div>

  <div id="student-life" data-section="student-life">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "gallery-1",          name: "Creative Minds",          price: "Art Class",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=1",          imageAlt: "Students painting in an art class"},
        {
          id: "gallery-2",          name: "Future Innovators",          price: "Robotics Club",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=2",          imageAlt: "Children building robots in a robotics club"},
        {
          id: "gallery-3",          name: "On the Field",          price: "Soccer Practice",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=3",          imageAlt: "Students playing soccer on a school field"},
        {
          id: "gallery-4",          name: "Engaged Learners",          price: "Classroom Activity",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=4",          imageAlt: "Happy students participating in a classroom activity"},
        {
          id: "gallery-5",          name: "Musical Talent",          price: "School Band",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=5",          imageAlt: "Students playing instruments in the school band"},
        {
          id: "gallery-6",          name: "Library Exploration",          price: "Reading Time",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=6",          imageAlt: "Children reading books in the school library"},
      ]}
      title="A Glimpse into Campus Life"
      description="Explore the vibrant daily life at Orlando Private School through our photo gallery, showcasing happy students, engaging activities, and our beautiful campus."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",          name: "Sarah J., Parent",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=7",          imageAlt: "Photo of Sarah J., a happy parent"},
        {
          id: "2",          name: "Michael C., Parent",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=8",          imageAlt: "Photo of Michael C., a satisfied parent"},
        {
          id: "3",          name: "Emily R., Guardian",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=9",          imageAlt: "Photo of Emily R., a supportive guardian"},
        {
          id: "4",          name: "David K., Alumnus",          imageAlt: "Photo of David K., a successful alumnus",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=10"},
        {
          id: "5",          name: "Jessica L., Parent",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png?_wi=11",          imageAlt: "Photo of Jessica L., a happy parent"},
      ]}
      cardTitle="Hear From Our Community"
      cardTag="Trusted Voices"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",          title: "What grades do you offer?",          content: "Orlando Private School proudly serves students from Kindergarten through 8th grade, providing a continuous and comprehensive educational experience."},
        {
          id: "2",          title: "Is before and after care available?",          content: "Yes, we offer flexible before and after school care programs to accommodate the needs of our families, ensuring a safe and engaging environment for students beyond regular school hours."},
        {
          id: "3",          title: "What curriculum do you use?",          content: "Our curriculum is designed to be rigorous and forward-thinking, integrating nationally recognized standards with innovative teaching methodologies to foster critical thinking and creativity."},
        {
          id: "4",          title: "How do I apply?",          content: "Our admissions process is simple! Start by scheduling a tour of our campus. After your visit, you can complete the online application and screening. Details are available on our Admissions page."},
        {
          id: "5",          title: "Do you offer extracurricular activities?",          content: "Absolutely! We offer a wide range of extracurricular activities including various sports, arts programs, technology clubs, and academic enrichment groups to suit diverse student interests."},
        {
          id: "6",          title: "How can I schedule a tour?",          content: "You can easily schedule a tour by clicking on the 'Schedule a Tour' button found throughout our website, or by visiting our Contact Us section for direct booking options."},
      ]}
      sideTitle="Common Questions"
      sideDescription="Find quick answers to frequently asked questions about Orlando Private School, covering admissions, programs, and student life."
      faqsAnimation="slide-up"
      textPosition="left"
      showCard={true}
    />
  </div>

  <div id="contact-us" data-section="contact-us">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "rotated-rays-static-grid"}}
      text="Ready to Discover the Orlando Private School Difference?"
      buttons={[
        {
          text: "Schedule a Tour",          href: "#"},
        {
          text: "Apply Today",          href: "#"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Quick Links",          items: [
            {
              label: "Home",              href: "#home"},
            {
              label: "About Us",              href: "#about"},
            {
              label: "Academics",              href: "#academics"},
            {
              label: "Admissions",              href: "#admissions"},
            {
              label: "Tuition",              href: "#tuition"},
            {
              label: "Ethical Conduct", href: "/orlando-private-school-standards-of-ethical-conduct"
            },
            {
              label: "File",              href: "/file"
            },
            {
              label: "Contact",              href: "#contact-us"},
          ],
        },
        {
          title: "Contact Us",          items: [
            {
              label: "4607 Pinehills Orlando Fl 32808",              href: "https://www.google.com/maps/search/4607+Pinehills+Orlando+Fl+32808"},
            {
              label: "info@orlandoprivateschool.com",              href: "mailto:info@orlandoprivateschool.com"},
            {
              label: "(407) 555-1234",              href: "tel:+14075551234"},
            {
              label: "Office Hours: Mon-Fri, 8 AM - 4 PM",              href: "#"},
          ],
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ETSYg6nElnC2XrpoMEFXkGgJGI/uploaded-1781288946254-b2o2qb8m.png"
      logoAlt="Orlando Private School Logo"
      logoText="Orlando Private School"
      copyrightText="© 2024 Orlando Private School. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}