import About from "@/components/About/About";
import Hero from "@/components/Home/Hero/Hero";
import MissionVision from "@/components/Home/MissionVision/MissionVision";
import WhyChooseUs from "@/components/Home/WhyChooseUs/WhyChooseUs";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Edu-Momentum LLP",
  url: "https://www.edumomentum.com",
  logo: "https://www.edumomentum.com/l.png",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61570113656994",
    "https://www.linkedin.com/company/105730702/",
    "https://www.instagram.com/nexcorealliancellp/",
    "https://www.youtube.com/channel/UCYqpIltw48XxkMRLC-HCgag",
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <Hero />
      <About />
      <WhyChooseUs />
      <MissionVision />
    </>
  );
}
