import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition, fadeInUp, staggerContainer } from "@/components/PageTransition";
import bannerImg from "@/assets/know-your-roots-banner.jpg";
import logoImg from "@/assets/know-your-roots-logo.webp";

const SKOOL_URL = "https://www.skool.com/know-your-roots-academy-5828/about";

const goldButton =
  "border-transparent bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8 py-4 text-base h-auto";

const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true },
  variants: staggerContainer,
};

function SkoolButton({ label }: { label: string }) {
  return (
    <Button asChild size="lg" className={goldButton}>
      <a href={SKOOL_URL} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Button>
  );
}

export default function KnowYourRoots() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Know Your Roots: African Traditions Academy | HerRelaunch LLC";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <PageTransition>
      <div className="flex flex-col min-h-screen">

        {/* Hero */}
        <section className="bg-primary text-primary-foreground lg:py-20">
          <div className="lg:container lg:mx-auto lg:px-12 grid lg:grid-cols-12 lg:gap-12 items-center">
            <img
              src={bannerImg}
              alt="Know Your Roots: African Traditions Academy, a HerRelaunch LLC initiative"
              width={1376}
              height={768}
              className="w-full h-auto lg:col-span-7 lg:order-2 lg:rounded-xl"
            />
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="px-6 md:px-12 py-12 lg:p-0 lg:col-span-5"
            >
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-serif leading-[1.1] mb-5 tracking-tight">
                Know Your Roots: African Traditions Academy
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg font-serif italic text-secondary mb-5">
                Understand Your Heritage. Appreciate Your Identity. Preserve Your Legacy.
              </motion.p>
              <motion.p variants={fadeInUp} className="font-semibold mb-4">
                An International School of African Heritage, Knowledge and Continuing Education.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-primary-foreground/80 leading-relaxed mb-8">
                Explore Africa's histories, traditions, religions, cultures and knowledge through accessible, structured online learning. Whether you are discovering your heritage, preparing for college, expanding your knowledge or learning out of curiosity, there is a place for you here.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <SkoolButton label="Explore Courses on Skool" />
                <a
                  href="#featured-course"
                  className="inline-flex items-center gap-2 py-2 font-semibold underline-offset-4 hover:underline"
                >
                  Explore the Academy
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section className="py-20 md:py-28 bg-background">
          <motion.div
            {...reveal}
            className="container mx-auto px-6 md:px-12 max-w-5xl grid md:grid-cols-[240px_1fr] gap-10 md:gap-16 items-center"
          >
            <motion.img
              variants={fadeInUp}
              src={logoImg}
              alt="Know Your Roots emblem"
              width={560}
              height={560}
              className="w-44 md:w-60 h-auto"
            />
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-5">About the Academy</h2>
              <p className="text-lg text-foreground/75 leading-relaxed mb-4">
                Know Your Roots: African Traditions Academy is an independent online educational initiative operated by HerRelaunch LLC. The Academy creates accessible learning opportunities for people interested in African heritage, history, religion, philosophy, culture and indigenous knowledge.
              </p>
              <p className="text-lg text-foreground/75 leading-relaxed">
                Our approach combines thoughtful, university-inspired instruction with a welcoming learning environment. Serious learning, without unnecessary academic pressure.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* Featured course */}
        <section id="featured-course" className="py-20 md:py-28 bg-accent/50 scroll-mt-[84px] md:scroll-mt-[100px]">
          <motion.div {...reveal} className="container mx-auto px-6 md:px-12 max-w-5xl">
            <motion.div variants={fadeInUp} className="border-t-4 border-secondary bg-background p-8 md:p-14 shadow-sm">
              <p className="font-semibold text-foreground/70 mb-3">Featured course</p>
              <h2 className="text-3xl md:text-5xl font-serif text-foreground leading-tight mb-4">
                African Traditional Religion and Worldviews
              </h2>
              <p className="text-lg font-semibold text-primary mb-6">6-week online, instructor-led course</p>
              <p className="text-lg text-foreground/75 leading-relaxed mb-4 max-w-3xl">
                Explore African cosmology, spirituality, religious traditions, ancestors, divinities, worship, rituals, ethics and the place of African Traditional Religion in the contemporary world.
              </p>
              <p className="text-lg text-foreground/75 leading-relaxed mb-9 max-w-3xl">
                One 90-minute live class each week, supported by readings and independent learning.
              </p>
              <SkoolButton label="View Course & Enrol" />
            </motion.div>
          </motion.div>
        </section>

        {/* Learners and format */}
        <section className="py-20 md:py-28 bg-background">
          <motion.div
            {...reveal}
            className="container mx-auto px-6 md:px-12 max-w-5xl grid md:grid-cols-2 gap-12 md:gap-16"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-4">Who can learn with us?</h2>
              <p className="text-foreground/75 leading-relaxed">
                Our programmes welcome heritage and lifelong learners, high school students, college students and graduates, professionals, educators and anyone curious to learn more about Africa and its peoples. No prior specialist knowledge is required unless a particular course states otherwise.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-4">How learning works</h2>
              <p className="text-foreground/75 leading-relaxed">
                Courses are delivered online through Skool, which serves as the Academy's learning and community platform. Students use Skool to access course information, register, make payment, receive learning materials, participate in the student community and follow course activities.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* Closing */}
        <section className="py-20 md:py-24 bg-primary text-primary-foreground text-center">
          <motion.div {...reveal} className="container mx-auto px-6 md:px-12 max-w-3xl">
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif leading-tight mb-9">
              Know Your Roots. Deepen Your Knowledge. Preserve Your Legacy.
            </motion.h2>
            <motion.div variants={fadeInUp}>
              <SkoolButton label="Explore Courses on Skool" />
            </motion.div>
            <motion.p variants={fadeInUp} className="text-sm text-primary-foreground/75 mt-14">
              Know Your Roots: African Traditions Academy is an educational brand operated by HerRelaunch LLC.
            </motion.p>
          </motion.div>
        </section>

      </div>
    </PageTransition>
  );
}
