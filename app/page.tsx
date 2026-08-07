import Layout from "@/components/layout/Layout";
import Recruitment from "@/components/sections/home1/Recruitment";
import About from "@/components/sections/home3/About";
import Banner from "@/components/sections/home3/Banner";
import Chooseus from "@/components/sections/home3/Chooseus";
import Process from "@/components/sections/home3/Process";
import Service from "@/components/sections/home3/Service";
import Testimonial from "@/components/sections/home3/Testimonial";
import News from "@/components/sections/home3/News";
// import Clients from "@/components/sections/home3/Clients";
import Advice from "@/components/sections/home3/Advice";

export default function Home() {
  return (
    <Layout headerStyle={3} footerStyle={3}>
      <Banner />
      <About />
      <Chooseus />
      <Service />
      <Recruitment />
      <Process />
      {/* <Pricing /> */}
      {/* <Team /> */}
      {/* <Project /> */}
      <Testimonial />
      <News />
      {/* <Clients /> */}
      <Advice />
    </Layout>
  );
}
