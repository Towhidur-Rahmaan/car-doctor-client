import GlobalEffects from "./../../../../GlobalEffects";
import AboutUs from "../../AboutUs/AboutUs";
import Banner from "../Banner/Banner";
import Services from "../Services/Services";
import Contact from "./Contact/Contact";
import Products from "./Contact/Products/Products";
import CustomerReview from "./CustomerReview/CustomerReview";
import Team from "./Team/Team";
import WhyChooseUs from "./WhyChooseUs/WhyChooseUs";
import SectionReveal from "../../../../SectionReveal";
import IntroLoader from "../../../../IntroLoader";
import FloatingCTA from "../../../../FloatingCTA";

const Divider = () => (
  <div className="w-[90%] md:w-[75%] mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent my-16 md:my-28"></div>
);

const Home = () => {
  return (
    <>
      <IntroLoader />
      <GlobalEffects />
      <FloatingCTA />

      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 overflow-hidden">
        <SectionReveal>
          <Banner />
        </SectionReveal>

        <Divider />

        <SectionReveal>
          <AboutUs />
        </SectionReveal>

        <Divider />

        <SectionReveal>
          <Services />
        </SectionReveal>

        <Divider />

        <SectionReveal>
          <Contact />
        </SectionReveal>

        <Divider />

        <SectionReveal>
          <Products />
        </SectionReveal>

        <Divider />

        <SectionReveal>
          <Team />
        </SectionReveal>

        <Divider />

        <SectionReveal>
          <WhyChooseUs />
        </SectionReveal>

        <Divider />

        <SectionReveal>
          <CustomerReview />
        </SectionReveal>
      </div>
    </>
  );
};

export default Home;
