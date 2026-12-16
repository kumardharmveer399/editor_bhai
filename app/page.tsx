'use client'

import {

  useCallback,

  useEffect,

  useState,

  type ReactNode, useMemo

} from 'react'

import {

  AnimatePresence,

  motion,

  useReducedMotion,

  useScroll,

  useTransform,

} from 'motion/react'

import {

  ArrowDownRight,

  ArrowUpRight,

  Menu,

  Play,

  X,
  HandHeart

} from 'lucide-react'



import {
  CalendarDays,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Clock3,
  ExternalLink,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa";

import { SiGooglecalendar } from "react-icons/si";

import ScrollReveal from './ScrollReveal'
import './scroll-reveal.css'
import EnquiryBot from '@/components/EnquiryBot'



const ASSET_ROOT = '/images';

const asset = (folder: string, filename: string) =>
  `${ASSET_ROOT}/${folder}/${filename}`;

export const images = {
  // HERO
  hero: asset('modeling', 'm1.JPG'),
  heroVideo: asset('reels', 'v1.mp4'),

  // ABOUT / INTRO
  intro: asset('candid', 'c1.JPG'),
  story: asset('bridal', 'b2.JPG'),
  storyOne: asset('modeling', 'M1.JPG'),
  storyTwo: asset('bridal', 'b1.JPG'),
  storyThree: asset('ringceremony', 'rg3.JPG'),

  // PORTFOLIO
  s1: asset('bridal', 'b5.JPG'),
  s2: asset('ringceremony', 'rg2.JPG'),
  s3: asset('bridal', 'b4.jpg'),
  s4: asset('bridal', 'b3.jpg'),

  // PORTRAITS
  // Verify whether ringceremony.JPG is actually at this location.
  portrait: `${ASSET_ROOT}/ringceremony.JPG`,

  // SERVICES
  servicePre: asset('modeling', 'm3.JPG'),
  serviceRing: asset('ringceremony', 'rg4.JPG'),
  serviceBengali: asset('bridal', 'b6.JPG'),

  // TESTIMONIALS
  testimonial: asset('ringceremony', 'rg5.JPG'),

  // DETAILS
  hands: asset('modeling', 'hand.jpg'),

  // BIRTHDAY GALLERY
  p1: asset('birthday', 'b5.JPG'),
  p2: asset('birthday', 'b6.JPG'),
  p3: asset('birthday', 'b7.JPG'),
  p4: asset('birthday', 'b4.JPG'),
  p5: asset('birthday', 'b3.JPG'),
  p6: asset('birthday', 'b1.JPG'),
  p7: asset('birthday', 'b2.JPG'),
} as const;


// const images = {

//   hero: '/images/modeling/m1.JPG',

//   heroVideo: '/images/reels/v1.mp4',

//   intro: '/images/candid/c1.JPG',

//   story: '/images/bridal/b2.JPG',

//   storyOne: '/images/modeling/M1.JPG',

//   storyTwo: '/images/bridal/b1.JPG',

//   storyThree: '/images/ringceremony/rg3.JPG',

//   s1: '/images/bridal/b5.JPG',

//   s2: '/images/ringceremony/rg2.JPG',

//   s3: '/images/bridal/b4.jpg',

//   s4: '/images/bridal/b3.jpg',

//   portrait: '/images/ringceremony.JPG',

//   servicePre: '/images/modeling/m3.JPG',

//   serviceRing: '/images/ringceremony/rg4.JPG',

//   serviceBengali: '/images/bridal/b6.JPG',

//   testimonial: '/images/ringceremony/rg5.JPG',

//   hands: '/images/modeling/hand.jpg',

//   p1: '/images/birthday/b5.JPG',

//   p2: '/images/birthday/b6.JPG',

//   p3: '/images/birthday/b7.JPG',

//   p4: '/images/birthday/b4.JPG',

//   p5: '/images/birthday/b3.JPG',

//   p6: '/images/birthday/b1.JPG',

//   p7: '/images/birthday/b2.JPG',

// };

const navigation = [

  { label: 'Stories', href: '#stories' },

  { label: 'About', href: '#about' },

  { label: 'Services', href: '#services' },

  { label: 'Journal', href: '#journal' },

  { label: 'Contact', href: '#contact' },

]

const portfolio = [
  {
    title: 'The Mehta Wedding',
    place: 'Udaipur · Rajasthan',
    type: 'Wedding Photography',
    image: images.s1,
    tall: true,
  },
  {
    title: 'A Quiet Kind of Forever',
    place: 'Goa · India',
    type: 'Wedding Film',
    image: images.s2,
    tall: false,
  },
  {
    title: 'In the Golden Hour',
    place: 'Jaipur · Rajasthan',
    type: 'Couple Portraits',
    image: images.s4,
    tall: true,
  },
  {
    title: 'A Celebration of Two',
    place: 'Kolkata · West Bengal',
    type: 'Wedding Story',
    image: images.s3,
    tall: true,
  },
]

const quotePhotos = [
  {
    title: 'A moment before forever',
    place: 'The quiet moments',
    type: 'Candid',
    image: images.p1,
  },
  {
    title: 'Every detail matters',
    place: 'The little things',
    type: 'Details',
    image: images.p2,
  },
  {
    title: 'Wrapped in tradition',
    place: 'The bridal story',
    type: 'Bridal',
    image: images.p3,
  },
  {
    title: 'A little more magic',
    place: 'The in-between',
    type: 'Portrait',
    image: images.p5,
  },
  {
    title: 'Held in a memory',
    place: 'Forever remembered',
    type: 'Emotion',
    image: images.p4,
  },
  // todo pre wedding,Modeling,
]

const services = [
  {
    number: '01',
    title: 'Wedding Photography',
    category: 'THE WEDDING DAY',
    description:
      'Honest, thoughtful photographs that preserve the people, emotions, and fleeting moments that make your day yours.',
    image: images.serviceBengali,
  },
  {
    number: '02',
    title: 'Wedding Films',
    category: 'MOTION & MEMORY',
    description:
      'Cinematic films shaped by real voices, meaningful details, and the feeling of being there all over again.',
    image: images.story,
  },
  {
    number: '03',
    title: 'Pre-Wedding Stories',
    category: 'YOUR STORY, YOUR WAY',
    description:
      'A relaxed, personal session that captures your chemistry without turning your story into a performance.',
    image: images.servicePre,
  },
  {
    number: '04',
    title: 'Intimate Celebrations',
    category: 'THE LITTLE GATHERINGS',
    description:
      'From engagement ceremonies to close-knit family celebrations, we preserve the moments that matter.',
    image: images.serviceRing,
  },
]

const serviceCards = [

  {

    title: 'Pre Wedding',

    description:

      'A little adventure before forever. Your chemistry, your story, your way.',

    image: images.servicePre,

  },

  {

    title: 'Ring Ceremony',

    description:

      'The promises, the happy tears, and the beginning of something beautiful.',

    image: images.serviceRing,

  },

  {

    title: 'Traditional Weddings',

    description:

      'Every ritual, every emotion, every detail preserved with care.',

    image: images.serviceBengali,

  },

]

const testimonials = [

  {

    name: 'Vikram & Priya',

    location: 'Kolkata',

    quote:

      'Every photograph brought us back to the exact feeling of that day. The team captured things we did not even realise were happening.',

    image: images.testimonial,

  },

  {

    name: 'Rhea & Arjun',

    location: 'Jaipur',

    quote:

      'Nothing felt forced. Every frame was warm, honest, and completely us. We will treasure these memories forever.',

    image: images.intro,

  },

]


function SectionLabel({ children }: { children: ReactNode }) {

  return (

    <p className="section-label">

      <span />

      {children}

    </p>

  )

}

const reveal = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
  },
}

const transition = {
  duration: 0.85,
  ease: [0.22, 1, 0.36, 1] as const,
}

const fastTransition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1] as const,
}

function RevealSection({
  children,
  className = '',
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.12,
        margin: '0px 0px -50px 0px',
      }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12,
            delayChildren: 0.04,
          },
        },
      }}
    >
      {children}
    </motion.section>
  )
}


function Preloader({ onDone }: { onDone: () => void }) {

  useEffect(() => {

    const timer = window.setTimeout(onDone, 1500)

    return () => window.clearTimeout(timer)

  }, [onDone])

  return (

    <motion.div

      className="preloader"

      initial={{ opacity: 1 }}

      exit={{ opacity: 0 }}

      transition={{ duration: 0.6 }}

    >

      <div className="preloader-mark">

        Editor<span>+</span>Bhai

      </div>

      <div className="preloader-line">

        <motion.span

          initial={{ scaleX: 0 }}

          animate={{ scaleX: 1 }}

          transition={{ duration: 1.1, ease: 'easeInOut' }}

        />

      </div>

      <p>Crafting timeless memories</p>

    </motion.div>

  )

}



function Nav({
  onMenu,
  menuOpen,
}: {
  onMenu: () => void;
  menuOpen: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  useEffect(() => {
    const collages = document.querySelectorAll(".blog-collage");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "is-visible",
            entry.isIntersecting
          );
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    collages.forEach((collage) => observer.observe(collage));

    return () => observer.disconnect();
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a href="#top" className="wordmark" aria-label="Editor Bhai home">
        <span>E</span>ditor <i>bhai.</i>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <a className="nav-cta" href="#contact">
          Begin your story <ArrowUpRight size={15} />
        </a>

        <button
          className={`menu-button ${scrolled ? "menu-button-scrolled" : ""
            } ${menuOpen ? "menu-button-active" : ""}`}
          onClick={onMenu}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          <span className="menu-glass-shine" aria-hidden="true" />

          <span
            className={`menu-icon-lines ${menuOpen ? "is-open" : ""}`}
            aria-hidden="true"
          >
            <span />
            <span />
          </span>

          <span className="menu-button-label">
            {menuOpen ? "CLOSE" : "MENU"}
          </span>
        </button>
      </div>
    </header>
  );
}


const portfolioReveal = {
  hidden: {
    opacity: 0,
    y: 65,
    scale: 0.94,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
}


export default function Page() {

  const [loaded, setLoaded] = useState(false)

  const [menuOpen, setMenuOpen] = useState(false)

  const [filmOpen, setFilmOpen] = useState(false)

  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll()


  const [emailCopied, setEmailCopied] = useState(false);

  const copyContactEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@editorbhai.com");
      setEmailCopied(true);

      window.setTimeout(() => {
        setEmailCopied(false);
      }, 2000);
    } catch {
      window.location.href = "mailto:hello@editorbhai.com";
    }
  };


  const [googleReviewStart, setGoogleReviewStart] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  const reviewCards = useMemo(() => {
    const sampleReviews = [
      {
        name: "Aarav & Meera",
        location: "Jaipur Wedding",
        quote:
          "Every photograph feels like a little piece of our wedding day. The team captured the emotions so beautifully.",
        image: images.testimonial,
      },
      {
        name: "Riya & Kunal",
        location: "Destination Wedding",
        quote:
          "From the candid moments to the grand celebrations, everything was captured with so much care and creativity.",
        image: images.testimonial,
      },
      {
        name: "Ananya Sharma",
        location: "Kolkata Wedding",
        quote:
          "We absolutely loved the photographs and film. Watching them takes us right back to the happiest day of our lives.",
        image: images.testimonial,
      },
      {
        name: "Priya & Aditya",
        location: "Udaipur Wedding",
        quote:
          "Professional, warm, and incredibly talented. They captured all the little moments we would have otherwise missed.",
        image: images.testimonial,
      },
      {
        name: "Ishita & Rahul",
        location: "Delhi Wedding",
        quote:
          "The photographs tell our story perfectly. Every frame feels natural, emotional, and timeless.",
        image: images.testimonial,
      },
      {
        name: "Sneha & Arjun",
        location: "Goa Wedding",
        quote:
          "From our first conversation to the final film, the entire experience felt personal and wonderful.",
        image: images.testimonial,
      },
      {
        name: "Kavya & Rohan",
        location: "Mumbai Wedding",
        quote:
          "The candid pictures, beautiful colours, and thoughtful storytelling made our memories even more special.",
        image: images.testimonial,
      },
      {
        name: "Neha & Vikram",
        location: "Bengaluru Wedding",
        quote:
          "They captured not just how our wedding looked, but exactly how it felt. We will treasure these memories forever.",
        image: images.testimonial,
      },
    ];

    return Array.from({ length: 8 }, (_, index) => {
      return testimonials[index] ?? sampleReviews[index];
    });
  }, [testimonials]);
  {/* Add these inside your Page component, alongside your existing state */ }
  const [activePortfolio, setActivePortfolio] = useState(0)

  const nextPortfolio = () => {
    setActivePortfolio((current) => (current + 1) % portfolio.length)
  }

  const prevPortfolio = () => {
    setActivePortfolio(
      (current) => (current - 1 + portfolio.length) % portfolio.length
    )
  }


  const heroY = useTransform(

    scrollYProgress,

    [0, 0.3],

    ['0%', reduceMotion ? '0%' : '15%'],

  )

  const finishLoading = useCallback(() => {

    setLoaded(true)

  }, [])

  useEffect(() => {

    if (!menuOpen && !filmOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {

      if (event.key === 'Escape') {

        setMenuOpen(false)

        setFilmOpen(false)

      }

    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {

      document.body.style.overflow = previousOverflow

      window.removeEventListener('keydown', handleKeyDown)

    }

  }, [menuOpen, filmOpen])

  const [envelopeOpen, setEnvelopeOpen] = useState(false)

  useEffect(() => {
    if (reviewsPaused) return;

    const timer = window.setInterval(() => {
      const track = document.querySelector(".eb-reviews-grid");

      if (!track) return;

      const firstCard = track.querySelector(".eb-review-card");
      if (!firstCard) return;

      const cardWidth = firstCard.getBoundingClientRect().width;
      const styles = window.getComputedStyle(track);
      const gap = Number.parseFloat(styles.columnGap) || 0;

      const maxScroll = track.scrollWidth - track.clientWidth;

      if (track.scrollLeft >= maxScroll - 5) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({
          left: cardWidth + gap,
          behavior: "smooth",
        });
      }
    }, 3500);

    return () => window.clearInterval(timer);
  }, [reviewsPaused]);

  return (

    <>

      <AnimatePresence>

        {!loaded && <Preloader onDone={finishLoading} />}

      </AnimatePresence>

      <motion.div

        className="site"

        initial={{ opacity: 0 }}

        animate={{ opacity: loaded ? 1 : 0 }}

        transition={{ duration: 0.7 }}

      >

        <motion.div

          className="scroll-progress"

          style={{ scaleX: scrollYProgress }}

        />


        <Nav
          onMenu={() => setMenuOpen((open) => !open)}
          menuOpen={menuOpen}
        />

        <AnimatePresence>

          {menuOpen && (

            <motion.div

              className="mobile-menu"

              initial={{ clipPath: 'inset(0 0 100% 0)' }}

              animate={{ clipPath: 'inset(0)' }}

              exit={{ clipPath: 'inset(0 0 100% 0)' }}

              transition={

                reduceMotion

                  ? { duration: 0 }

                  : { duration: 0.55, ease: [0.76, 0, 0.24, 1] }

              }

            >

              <button

                className="close-menu"

                onClick={() => setMenuOpen(false)}

                aria-label="Close navigation menu"

                type="button"

              >

                <X size={24} />

              </button>

              <p className="menu-kicker">EDITOR BHAI · WEDDING STORIES</p>

              <div className="mobile-links">

                {navigation.map((item, index) => (

                  <a

                    key={item.label}

                    href={item.href}

                    onClick={() => setMenuOpen(false)}

                  >

                    <span>0{index + 1}</span>

                    {item.label}

                    <ArrowUpRight size={19} />

                  </a>

                ))}

              </div>

              <p className="menu-footer">

                Every love story deserves to be timeless.

              </p>

            </motion.div>

          )}

        </AnimatePresence>

        <main id="top">

          {/* HERO */}

          <section className="hero">

            {/* Background video only — no image or poster */}

            <video

              className="hero-video"

              autoPlay

              muted

              loop

              playsInline

              preload="auto"

              aria-hidden="true"

              onError={(event) => {

                console.error('Hero video error:', event.currentTarget.error)

              }}

            >

              <source src="/images/reels/v1.mp4" type="video/mp4" />

            </video>

            {/* Cinematic overlays */}

            <div className="hero-ambient hero-ambient-one" />

            <div className="hero-ambient hero-ambient-two" />

            <div className="hero-shade" />

            {/* Hero content */}

            <div className="hero-content">

              <motion.p

                className="eyebrow"

                initial="hidden"

                animate={loaded ? 'visible' : 'hidden'}

                variants={reveal}

                transition={{ delay: 0.25, duration: 0.8 }}

              >

                Wedding photography · Cinematography

              </motion.p>

              <motion.h1

                initial="hidden"

                animate={loaded ? 'visible' : 'hidden'}

                variants={reveal}

                transition={{ delay: 0.4, duration: 0.9 }}

              >

                Some moments

                <br />

                <em>become forever</em>

              </motion.h1>

              <motion.p

                className="hero-copy"

                initial="hidden"

                animate={loaded ? 'visible' : 'hidden'}

                variants={reveal}

                transition={{ delay: 0.6, duration: 0.8 }}

              >

                Thoughtfully captured. Beautifully told.

                <br />

                Eternally remembered.

              </motion.p>

              <motion.a

                href="#stories"

                className="line-link light"

                initial="hidden"

                animate={loaded ? 'visible' : 'hidden'}

                variants={reveal}

                transition={{ delay: 0.8, duration: 0.8 }}

              >

                Explore our stories <ArrowDownRight size={18} />

              </motion.a>

            </div>

            {/* Bottom details

            <div className="hero-bottom">

              <span>Scroll to discover</span>

              <div className="scroll-line" />

            </div> */}

            <div className="hero-location">

              Based in India

              <br />

              Available worldwide

            </div>

            <span className="hero-index">EST. IN EVERY MOMENT</span>

          </section>

          {/* JOURNAL */}
          <RevealSection className="blog-section section-pad" id="journal">
            <div className="blog-heading">
              <SectionLabel>From our journal </SectionLabel>

              <h2>
                Stories worth
                <br />
                <em>remembering.</em>
              </h2>

              <p>
                Thoughts on love, light, and the beautiful art of
                remembering.
              </p>
            </div>

            <ScrollReveal direction="scale" duration={1.5}>

              <div className="blog-collage">
                {/* Main card — enters from the left */}
                <motion.a
                  href="#contact"
                  className="blog-card blog-card-main"
                  initial={{ opacity: 0, x: -65, y: 15 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 2.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="blog-image image-wrap">
                    <img
                      src={images.story}
                      alt="Bride and groom sharing a wedding moment"
                      loading="lazy"
                    />

                    <span className="blog-date">
                      14
                      <br />
                      <small>APR</small>
                    </span>
                  </div>


                  {/* Main card copy */}
                  <div className="blog-card-copy">
                    <span>The Wedding Journal · 05 min read</span>

                    <h3>A day that deserves to be remembered</h3>

                    <p>
                      Beyond the grand entrances and beautiful details, it’s
                      the fleeting glances and unplanned moments that make a
                      wedding truly yours.
                    </p>

                    <ArrowUpRight size={19} />
                  </div>

                </motion.a>

                {/* Side card — enters from the right */}
                <motion.div
                  className="blog-card-motion blog-card-motion-side"
                  initial={{ opacity: 0, x: 65, y: 15 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 2.9,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a href="#stories" className="blog-card blog-card-side">

                    <div className="blog-image image-wrap">
                      <img
                        src={images.storyOne}
                        alt="Couple in a romantic outdoor setting"
                        loading="lazy"
                      />

                      <span className="blog-date">
                        28
                        <br />
                        <small>MAR</small>
                      </span>
                    </div>


                    {/* Side card copy */}
                    <div className="blog-card-copy">
                      <span>Behind the Frame</span>

                      <h3>For the moments that unfold slowly</h3>

                      <p>
                        A deep breath before the ceremony. A smile across the room.
                        The beauty of a wedding lies in having the time to feel it all.
                      </p>

                      <ArrowUpRight size={19} />
                    </div>

                  </a>
                </motion.div>


                <motion.a
                  href="#contact"
                  className="blog-card blog-card-third"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 1.2,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="blog-image image-wrap">
                    <img
                      src={images.storyTwo}
                      alt="An intimate wedding celebration"
                      loading="lazy"
                    />
                    <span className="blog-date">
                      06
                      <br />
                      <small>APR</small>
                    </span>
                  </div>


                  {/* Third card copy */}
                  <div className="blog-card-copy">
                    <span>Notes on Love & Legacy</span>

                    <h3>Everything beautiful happens in between</h3>

                    <p>
                      The trembling hands, the familiar voices, the laughter
                      that catches you by surprise. These are the details that
                      turn photographs into heirlooms.
                    </p>

                    <ArrowUpRight size={19} />
                  </div>

                </motion.a>


                {/* Decorative editorial stamp */}
                <div className="blog-stamp">
                  field notes
                  <br />
                  <em>from the road</em>
                </div>
              </div>
            </ScrollReveal>
          </RevealSection>



          {/* PORTFOLIO */}
          <RevealSection className="stories section-pad" id="stories">
            {/* Editorial heading */}
            <motion.div
              className="portfolio-editorial-head"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 35, scale: 0.97 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div>
                <SectionLabel>Selected stories</SectionLabel>

                <h2 className="portfolio-editorial-title">
                  Made of <em>feeling.</em>
                </h2>
              </div>

              <p className="portfolio-editorial-copy">
                Images with a pulse — honest moments, considered light,
                and stories that stay with you.
              </p>
            </motion.div>

            {/* Main portfolio showcase */}
            <motion.div
              className="portfolio-showcase"
              initial={
                reduceMotion
                  ? false
                  : {
                    opacity: 0,
                    scale: 0.9,
                    y: 45,
                  }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{
                duration: reduceMotion ? 0 : 1.5,
                delay: reduceMotion ? 0 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="portfolio-stage">
                {portfolio.map((item, index) => {
                  const total = portfolio.length
                  const offset =
                    (index - activePortfolio + total) % total

                  const position =
                    offset === 0
                      ? 0
                      : offset === 1
                        ? 1
                        : offset === total - 1
                          ? -1
                          : 99

                  const isActive = position === 0
                  const isSide = position === -1 || position === 1

                  return (
                    <motion.article
                      key={item.title}
                      className={`portfolio-slide ${isActive ? 'is-active' : ''
                        } ${isSide ? 'is-side' : ''}`}
                      initial={false}
                      animate={{
                        x:
                          position === 0
                            ? '-50%'
                            : position === -1
                              ? '-137%'
                              : position === 1
                                ? '37%'
                                : '-50%',
                        y: isActive ? 0 : isSide ? 13 : 18,
                        scale: isActive ? 1 : isSide ? 0.84 : 0.76,
                        rotateY:
                          position === -1 ? 12 : position === 1 ? -12 : 0,
                        rotateZ:
                          position === -1 ? -3 : position === 1 ? 3 : 0,
                        opacity: isActive ? 1 : isSide ? 0.48 : 0,
                        zIndex: isActive ? 5 : isSide ? 3 : 0,
                      }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                            duration: 1.5,
                            ease: [0.22, 1, 0.36, 1],
                          }
                      }
                      aria-hidden={!isActive}
                    >
                      <button
                        type="button"
                        className="portfolio-slide-button"
                        onClick={() => {
                          if (position === -1) prevPortfolio()
                          if (position === 1) nextPortfolio()
                        }}
                        disabled={!isSide}
                        tabIndex={isSide ? 0 : -1}
                        aria-label={
                          position === -1
                            ? `Previous story: ${item.title}`
                            : `Next story: ${item.title}`
                        }
                      >
                        <div className="portfolio-cutout">
                          <img
                            src={item.image}
                            alt={
                              isActive
                                ? `${item.title} ${item.type.toLowerCase()} photography`
                                : ''
                            }
                            loading={index < 3 ? 'eager' : 'lazy'}
                            draggable={false}
                          />

                          <div className="portfolio-image-shade" />

                          <span className="portfolio-slide-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="portfolio-slide-category">
                            {item.type}
                          </span>

                          {isActive && (
                            <span
                              className="portfolio-slide-action"
                              aria-hidden="true"
                            >
                              ↗
                            </span>
                          )}
                        </div>
                      </button>
                    </motion.article>
                  )
                })}
              </div>

              {/* Active story caption */}
              <div className="portfolio-caption" aria-live="polite">
                <motion.div
                  key={`caption-${activePortfolio}`}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 15 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 1.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="portfolio-caption-type">
                    {portfolio[activePortfolio]?.type}
                  </span>

                  <h3>{portfolio[activePortfolio]?.title}</h3>
                </motion.div>

                <span className="portfolio-caption-place">
                  {portfolio[activePortfolio]?.place}
                </span>
              </div>

              {/* Pagination and navigation */}
              <div className="portfolio-navigation">
                <div className="portfolio-pagination">
                  {portfolio.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      className={`portfolio-page-dot ${index === activePortfolio ? 'is-current' : ''
                        }`}
                      onClick={() => setActivePortfolio(index)}
                      aria-label={`Show story ${index + 1}: ${item.title}`}
                      aria-current={
                        index === activePortfolio ? 'step' : undefined
                      }
                    >
                      <span />
                    </button>
                  ))}
                </div>

                <div className="portfolio-nav-arrows">
                  <button
                    type="button"
                    className="portfolio-nav-arrow"
                    onClick={prevPortfolio}
                    aria-label="Previous story"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    className="portfolio-nav-arrow"
                    onClick={nextPortfolio}
                    aria-label="Next story"
                  >
                    →
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Bottom CTA line */}
            <motion.div
              className="portfolio-bottom-line"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                duration: reduceMotion ? 0 : 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span>LOVE, LIGHT & EVERYTHING IN BETWEEN</span>

              <a href="#contact">
                Plan your story <ArrowUpRight size={16} />
              </a>
            </motion.div>
          </RevealSection>

          {/* ABOUT */}

          <RevealSection
            className="intro section-pad intro-gallery"
            id="about"
          >
            <div className="intro-gallery-visual">
              <div className="intro-gallery-backdrop" />

              {/* Main photograph */}
              <motion.div
                className="intro-photo intro-photo-main image-wrap album-photo album-photo-main"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 45, rotate: -5, scale: 0.88 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: -2,
                  scale: 1,
                }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img
                  src={images.intro}
                  alt="An intimate wedding moment"
                  loading="lazy"
                />

                <span className="album-photo-index">01 / FOREVER</span>
              </motion.div>

              {/* Secondary photograph */}
              <motion.div
                className="intro-photo intro-photo-secondary image-wrap album-photo album-photo-secondary"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: 55, y: 35, rotate: 8, scale: 0.82 }
                }
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  rotate: 4,
                  scale: 1,
                }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.5,
                  delay: reduceMotion ? 0 : 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img
                  src={images.storyOne}
                  alt="A joyful wedding celebration"
                  loading="lazy"
                />

                <span className="album-photo-index">02 / A MEMORY</span>
              </motion.div>

              {/* Collage caption */}
              <motion.span
                className="intro-photo-caption"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.5,
                  delay: reduceMotion ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                MOMENTS THAT STAY
              </motion.span>

              {/* Interactive wedding envelope */}
              <motion.div
                className={`intro-envelope ${envelopeOpen ? 'is-open' : ''}`}
                initial={
                  reduceMotion ? false : { opacity: 0, y: 30, rotate: -4, scale: 0.9 }
                }
                whileInView={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.5,
                  delay: reduceMotion ? 0 : 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  className="envelope-trigger"
                  aria-expanded={envelopeOpen}
                  aria-controls="envelope-message"
                  aria-label={
                    envelopeOpen
                      ? 'Close wedding invitation'
                      : 'Open wedding invitation'
                  }
                  onClick={() => setEnvelopeOpen((open) => !open)}
                >
                  <span className="envelope-letter">
                    <span className="letter-topline">
                      <span>EB</span>
                      <span>AN INVITATION</span>
                    </span>

                    <span className="envelope-letter-small">
                      A LITTLE NOTE FOR YOU
                    </span>

                    <span className="envelope-letter-title">
                      Your story awaits.
                    </span>

                    <span className="letter-decoration" aria-hidden="true">
                      ✳
                    </span>

                    <span className="envelope-letter-hint">
                      {envelopeOpen ? 'Close invitation' : 'Open with love ↗'}
                    </span>
                  </span>

                  <span className="envelope-shadow" aria-hidden="true" />
                  <span className="envelope-back" aria-hidden="true" />

                  <span className="envelope-body">
                    <span className="envelope-fold envelope-fold-left" />
                    <span className="envelope-fold envelope-fold-right" />
                    <span className="envelope-fold envelope-fold-bottom" />

                    <span className="envelope-flap-wrap">
                      <span className="envelope-flap" />
                    </span>

                    <span className="envelope-seal" aria-hidden="true">
                      <span className="seal-border">
                        E<span>B</span>
                      </span>
                    </span>
                  </span>
                </button>

                {/* Invitation message */}
                <div
                  id="envelope-message"
                  className="envelope-message"
                  aria-hidden={!envelopeOpen}
                  inert={!envelopeOpen}
                >
                  <span className="intro-contact-eyebrow">
                    YOUR STORY STARTS HERE
                  </span>

                  <h3>Planning something beautiful?</h3>

                  <p>
                    Every unforgettable celebration begins with a conversation.
                    Tell us about your day, and let’s create something timeless
                    together.
                  </p>

                  <a href="#contact" className="intro-contact-link">
                    Let’s talk about your wedding
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>

              {/* Decorative dotted flight path */}
              <svg
                className="intro-flight-path"
                viewBox="0 0 240 155"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="flight-dotted-line"
                  d="M 18 18 C 2 34, 21 50, 45 55 C 70 61, 91 75, 78 91 C 65 107, 92 128, 133 125"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeDasharray="2 6"
                />

                <circle
                  cx="133"
                  cy="125"
                  r="8"
                  stroke="currentColor"
                  strokeOpacity=".35"
                />

                <circle cx="133" cy="125" r="3" fill="currentColor" />
              </svg>
            </div>

            {/* About copy */}
            <motion.div
              className="intro-gallery-copy"
              initial={
                reduceMotion ? false : { opacity: 0, y: 35, scale: 0.97 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SectionLabel>Our point of view</SectionLabel>

              <span className="intro-gallery-kicker">
                YOUR MOMENTS, OUR PASSION
              </span>

              <h2>
                Who we <em>are.</em>
              </h2>

              <p>
                We believe every wedding has a story that deserves to be
                remembered beautifully. From the grandest celebration to
                the quietest glance, we capture the honest emotions that
                make your story uniquely yours.
              </p>

              <p className="intro-gallery-note">
                Thoughtfully captured. Beautifully remembered. Forever yours.
              </p>

              <a className="line-link dark" href="#contact">
                Meet the studio <ArrowUpRight size={18} />
              </a>

              {/* Founder profile */}
              <motion.div
                className="intro-founder"
                initial={
                  reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.5,
                  delay: reduceMotion ? 0 : 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="intro-founder-portrait">
                  <img
                    src="/ashish.JPG"
                    alt="Ashish, founder of Editor Bhai"
                    loading="lazy"
                  />

                  <span className="intro-founder-status" />
                </div>

                <div className="intro-founder-details">
                  <span className="intro-founder-label">
                    A NOTE FROM THE FOUNDER
                  </span>

                  <h3>Ashish</h3>

                  <p>
                    Behind every frame is a person who cares about your story.
                    I look forward to helping you preserve yours.
                  </p>
                </div>

                <span className="intro-founder-mark" aria-hidden="true">
                  A.
                </span>
              </motion.div>
            </motion.div>
          </RevealSection>

          {/* QUOTE */}

          <RevealSection
            className="quote-section collage-section section-pad"
            id="quote"
          >            <div className="collage-heading">
              <div>
                <SectionLabel>Selected stories</SectionLabel>
                <h2>
                  Love, in little
                  <br />
                  <em>fragments.</em>
                </h2>
              </div>

              <div className="collage-intro">
                <p>
                  Every celebration leaves behind a thousand little moments.
                  Here are a few we were lucky enough to keep.
                </p>
                <a href="#contact" className="line-link dark">
                  Tell us your story <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            <div className="collage-canvas">

              {quotePhotos.map((item, index) => (
                <motion.a
                  href=""
                  className={`collage-card quote-card collage-card-${index + 1}`}
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 32,
                    rotate: index % 2 === 0 ? -4 : 4,
                    scale: 0.97,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -7,
                    scale: 1.025,
                    transition: {
                      duration: 0.25,
                      delay: 0,
                    },
                  }}
                >
                  <div className="collage-photo">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.type}`}
                      loading="lazy"
                    />

                    <span className="collage-photo-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="collage-open">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  <div className="collage-card-caption">
                    <span>{item.type}</span>
                    <h3>{item.title}</h3>
                    <p>{item.place}</p>
                  </div>
                </motion.a>
              ))}


              <div className="collage-handwritten" aria-hidden="true">
                <span>the beautiful</span>
                <em>in-between</em>
                <svg viewBox="0 0 110 35" fill="none">
                  <path
                    d="M3 8C35 1 62 5 94 21M82 11L95 21L105 8"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="collage-stamp" aria-hidden="true">
                <span>COLLECTED</span>
                <strong>with love</strong>
                <span>NOT JUST CAPTURED</span>
              </div>
            </div>

            <div className="collage-footer">
              <span>Real people. Real feelings. Forever yours.</span>
              <a href="#contact">
                Create something unforgettable <ArrowUpRight size={17} />
              </a>
            </div>
          </RevealSection>

          {/* SERVICE CARDS */}
          <RevealSection
            className="reference-services section-pad"
            id="collections"
          >
            <div className="reference-heading">
              <SectionLabel>Our collections</SectionLabel>

              <h2>
                Capturing every step of your <em>journey.</em>
              </h2>

              <p>
                Thoughtful photography for every chapter of your
                celebration.
              </p>
            </div>

            <div className="service-cards">
              {serviceCards.map((card, index) => (
                <motion.a
                  href="#contact"
                  className="service-card"
                  key={card.title}
                  initial={
                    reduceMotion
                      ? false
                      : {
                        opacity: 0,
                        scale: 0.86,
                        x: index % 2 === 0 ? -45 : 45,
                        y: 35,
                        rotateY: index % 2 === 0 ? -5 : 5,
                      }
                  }
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    y: 0,
                    rotateY: 0,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.15,
                    margin: '0px 0px -30px 0px',
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 1.5,
                    delay: reduceMotion ? 0 : (index % 3) * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="service-card-image image-wrap">
                    <img
                      src={card.image}
                      alt={`${card.title} photography`}
                      loading="lazy"
                    />

                    <span className="service-card-number">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="service-card-copy">
                    <h3>{card.title}</h3>

                    <span className="ornament">✳</span>

                    <p>{card.description}</p>

                    <span className="service-card-link">
                      Enquire now <ArrowUpRight size={16} />
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.a
              href="#contact"
              className="gold-button collection-cta"
              whileHover={
                reduceMotion ? undefined : { y: -3, scale: 1.02 }
              }
              whileTap={
                reduceMotion ? undefined : { scale: 0.98 }
              }
              initial={reduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 1.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span>Explore our collections</span>

              <span className="collection-cta-icon">
                <ArrowUpRight size={17} />
              </span>
            </motion.a>
          </RevealSection>

          {/* VISUAL SHOWCASE */}

          <RevealSection className="showcase showcase-editorial showcase-scrapbook reference-dark section-pad">
            <div className="scrapbook-layout">

              {/* LEFT: WEDDING STORY */}
              <motion.div
                className="scrapbook-copy"
                initial={{ opacity: 0, x: -25, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="scrapbook-eyebrow">
                  <span className="scrapbook-eyebrow-line" />
                  <SectionLabel>Made with intention</SectionLabel>
                  <span className="scrapbook-eyebrow-flower" aria-hidden="true">✳</span>
                </div>

                <div className="scrapbook-heading-wrap">
                  <h2 className="scrapbook-heading">
                    Beyond the frame,
                    <br />
                    into <em>forever.</em>
                  </h2>

                  {/* Decorative hand-drawn flower */}
                  <svg
                    className="scrapbook-heading-flower"
                    viewBox="0 0 80 100"
                    fill="none"
                    aria-hidden="true"
                  >
                    <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
                      <path d="M40 44 C18 36 22 16 39 25 C42 5 60 16 48 34 C68 25 70 47 49 49 C66 64 48 77 40 56 C28 77 10 62 31 48 C9 48 13 28 32 39" />
                      <path d="M40 53 C40 66 38 78 29 91" />
                      <path d="M36 74 C23 68 20 73 20 80 C29 81 34 79 36 74Z" />
                      <path d="M37 83 C48 72 57 76 56 83 C48 88 41 87 37 83Z" />
                      <circle cx="40" cy="44" r="4" />
                    </g>
                  </svg>
                </div>

                <p className="scrapbook-description">
                  The unscripted laughter. The nervous hands. The look that says
                  everything without a word. We preserve the fleeting, imperfect,
                  beautiful moments that make your wedding unmistakably yours.
                </p>

                {/* Wavy divider */}
                <svg
                  className="scrapbook-wave"
                  viewBox="0 0 500 16"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 8 Q10 1 20 8 T40 8 T60 8 T80 8 T100 8 T120 8 T140 8 T160 8 T180 8 T200 8 T220 8 T240 8 T260 8 T280 8 T300 8 T320 8 T340 8 T360 8 T380 8 T400 8 T420 8 T440 8 T460 8 T480 8 T500 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                </svg>

                <div className="scrapbook-moments">
                  {[
                    {
                      number: "01",
                      title: "The traditions",
                      text: "Rituals rooted in generations.",
                      icon: "✺",
                    },
                    {
                      number: "02",
                      title: "The emotions",
                      text: "The tears, the laughter, the real.",
                      icon: "♡",
                    },
                    {
                      number: "03",
                      title: "The in-between",
                      text: "Little moments. Lifelong memories.",
                      icon: "❋",
                    },
                  ].map((item, index) => (
                    <motion.a
                      href="#contact"
                      className="scrapbook-moment"
                      key={item.number}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{
                        duration: 1.2,
                        delay: index * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span className="scrapbook-moment-doodle" aria-hidden="true">
                        {item.icon}
                      </span>

                      <span className="scrapbook-number-seal">
                        {item.number}
                      </span>

                      <span className="scrapbook-moment-text">
                        <strong>{item.title}</strong>
                        <small>{item.text}</small>
                      </span>

                      <ArrowUpRight
                        className="scrapbook-moment-arrow"
                        size={17}
                        strokeWidth={1.4}
                      />
                    </motion.a>
                  ))}
                </div>

                <a href="#portfolio" className="scrapbook-cta">
                  <span>Explore our stories</span>
                  <ArrowUpRight size={17} />
                </a>

                <span className="scrapbook-handwritten">
                  made of memories, kept forever
                </span>
              </motion.div>

              {/* RIGHT: IRREGULAR FILM FRAME + POLAROID */}
              <motion.div
                className="scrapbook-visual"
                initial={{ opacity: 0, y: 35, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Hanging string */}
                <svg
                  className="scrapbook-hanging-string"
                  viewBox="0 0 300 50"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 5 Q70 48 150 14 T298 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Main irregular frame */}
                <div className="scrapbook-film-paper">
                  <div className="scrapbook-tape" aria-hidden="true" />

                  <div className="scrapbook-film">
                    <video
                      className="showcase-film-video"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={images.hands}
                      aria-label="Cinematic wedding film preview"
                    >
                      <source src="/images/reels/v1.mp4" type="video/mp4" />
                    </video>

                    <div className="scrapbook-film-overlay" />

                    <div className="scrapbook-film-meta">
                      <span>EDITOR BHAI</span>
                      <span>EST. IN LOVE</span>
                    </div>

                    {/* <div className="scrapbook-film-center">
                      <span className="scrapbook-play-ring" aria-hidden="true">
                        <span>▶</span>
                      </span>
                      <small>A WEDDING FILM</small>
                    </div> */}

                    <div className="scrapbook-film-title">
                      <span>Some moments</span>
                      <em>become forever.</em>
                    </div>
                  </div>

                  <div className="scrapbook-film-footer">
                    <span>FIG. 01 — THE BEGINNING</span>
                    <span>♡</span>
                  </div>
                </div>

                {/* Floating Polaroid */}
                <motion.div
                  className="scrapbook-polaroid"
                  initial={{ opacity: 0, x: 25, rotate: 9 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 5 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 1.5,
                    delay: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="scrapbook-polaroid-image">
                    <img
                      src={images.hands}
                      alt="Mehndi and wedding jewelry captured in a candid detail"
                      loading="lazy"
                    />
                  </div>

                  <span className="scrapbook-polaroid-caption">
                    the little things ♡
                  </span>
                </motion.div>

                {/* Postage stamp sticker */}
                <div className="scrapbook-stamp" aria-hidden="true">
                  <svg viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="43"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.9"
                      strokeDasharray="2 3"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="35"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M50 25 C36 36 37 46 50 53 C63 46 64 36 50 25Z M50 53 C36 45 28 54 35 64 C43 68 48 62 50 53Z M50 53 C64 45 72 54 65 64 C57 68 52 62 50 53Z M50 53 L50 76"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>LOVE</span>
                  <span>IN EVERY</span>
                  <span>FRAME</span>
                </div>

                {/* Decorative floral sprig */}
                <svg
                  className="scrapbook-floral-sprig"
                  viewBox="0 0 90 160"
                  fill="none"
                  aria-hidden="true"
                >
                  <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                    <path d="M12 150 Q36 105 40 12" />
                    <path d="M29 111 Q5 105 9 88 Q27 88 29 111Z" />
                    <path d="M36 83 Q63 79 61 61 Q43 63 36 83Z" />
                    <path d="M38 57 Q16 50 20 34 Q37 37 38 57Z" />
                    <path d="M40 34 Q57 30 55 16 Q43 18 40 34Z" />
                    <circle cx="40" cy="12" r="5" />
                    <path d="M40 2 L40 22 M30 12 L50 12 M33 5 L47 19 M47 5 L33 19" />
                  </g>
                </svg>
              </motion.div>
            </div>
          </RevealSection>



          {/* TESTIMONIALS */}

          <RevealSection

            className="testimonials reference-light section-pad"

            id="testimonials"

          >

            <div className="testimonial-intro">

              <SectionLabel>Kind words, kept forever</SectionLabel>

              <h2>

                Cheers from

                <br />

                <em>our couples.</em>

              </h2>

              <p>

                The greatest compliment is being trusted with memories

                that will be passed down for generations.

              </p>

              <a className="gold-button" href="#contact">

                Let&apos;s talk

              </a>

            </div>


            <div className="testimonial-visual">
              {/* Main photograph — glides inward from the left */}
              <motion.div
                className="testimonial-photo-main"
                initial={{ opacity: 0, scale: 0.78, x: -65, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={`main-${activeTestimonial}`}
                    src={testimonials[activeTestimonial].image}
                    alt={`Wedding memories of ${testimonials[activeTestimonial].name}`}
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.06 }}
                    transition={{
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </AnimatePresence>
              </motion.div>

              {/* Smaller photograph — glides inward from the right */}
              <motion.div
                className="testimonial-photo-small"
                initial={{ opacity: 0, scale: 0.65, x: 55, y: -25 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.95,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={`small-${activeTestimonial}`}
                    src={
                      testimonials[
                        (activeTestimonial + 1) % testimonials.length
                      ].image
                    }
                    alt="Another wedding moment"
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.06 }}
                    transition={{
                      duration: 1.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </AnimatePresence>
              </motion.div>
            </div>

            <motion.div
              className="testimonial-card"
              initial={{ opacity: 0, y: 24, rotateY: -8, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="testimonial-top">

                <strong>

                  {testimonials[activeTestimonial].name}

                </strong>

                <span aria-label="5 out of 5 stars">★★★★★</span>

              </div>

              <p>

                “{testimonials[activeTestimonial].quote}”

              </p>

              <small>

                {testimonials[activeTestimonial].location}

              </small>

              <div className="testimonial-controls">

                {testimonials.map((testimonial, index) => (

                  <button

                    type="button"

                    key={testimonial.name}

                    className={

                      activeTestimonial === index ? 'active' : ''

                    }

                    onClick={() => setActiveTestimonial(index)}

                    aria-label={`Read testimonial from ${testimonial.name}`}

                    aria-pressed={activeTestimonial === index}

                  >

                    0{index + 1}

                  </button>

                ))}

              </div>

            </motion.div>

          </RevealSection>


          {/* GOOGLE-STYLE CLIENT REVIEWS */}

          <RevealSection className="eb-reviews-section" id="client-reviews">
            <div className="eb-reviews-inner">
              <motion.div
                className="eb-reviews-heading"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <span className="eb-reviews-flower" aria-hidden="true">
                  ✳
                </span>

                <span className="eb-reviews-eyebrow">
                  KIND WORDS, BEAUTIFULLY REMEMBERED
                </span>

                <h2>Cheers from our clients</h2>

                <p>
                  A few heartfelt words from couples who trusted us
                  with their once-in-a-lifetime memories.
                </p>

                <div className="eb-reviews-rating">
                  <span className="eb-reviews-stars" aria-label="Five stars">
                    ★★★★★
                  </span>
                  <span className="eb-reviews-rating-label">
                    LOVE NOTES FROM OUR COUPLES
                  </span>
                </div>
              </motion.div>

              <div
                className="eb-reviews-carousel"
                onMouseEnter={() => setReviewsPaused(true)}
                onMouseLeave={() => setReviewsPaused(false)}
                onFocusCapture={() => setReviewsPaused(true)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setReviewsPaused(false);
                  }
                }}
              >
                <div className="eb-reviews-grid">
                  {reviewCards.map((review, index) => (
                    <motion.article
                      className="eb-review-card"
                      key={`${review.name}-${index}`}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.55,
                        delay: (index % 4) * 0.08,
                      }}
                      whileHover={{
                        y: -6,
                        transition: { duration: 0.25 },
                      }}
                    >
                      <div className="eb-review-card-top">
                        <div className="eb-review-person">
                          <div className="eb-review-avatar">
                            {review.image ? (
                              <img src={review.image} alt="" loading="lazy" />
                            ) : (
                              <span>{review.name.charAt(0)}</span>
                            )}
                          </div>

                          <div className="eb-review-person-info">
                            <strong>{review.name}</strong>
                            <span>{review.location}</span>
                          </div>
                        </div>

                        <span className="eb-review-google" aria-hidden="true">
                          <svg
                            className="eb-review-google-icon"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 48 48"
                            role="img"
                            aria-label="Google"
                          >
                            <path
                              fill="#4285F4"
                              d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
                            />
                            <path
                              fill="#34A853"
                              d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M12.6 27.7a12 12 0 0 1 0-7.4V15H5.8a20 20 0 0 0 0 17.9l6.8-5.2Z"
                            />
                            <path
                              fill="#EA4335"
                              d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.8 15l6.8 5.3c1.6-4.8 6.1-8.4 11.4-8.4Z"
                            />
                          </svg>
                        </span>

                      </div>

                      <div className="eb-review-stars" aria-label="Five stars">
                        ★★★★★
                      </div>

                      <p className="eb-review-quote">
                        “{review.quote}”
                      </p>

                      <div className="eb-review-card-footer">
                        <span className="eb-review-memory">
                          MADE WITH LOVE
                        </span>
                        <span className="eb-review-number">
                          {String(index + 1).padStart(2, "0")} / 08
                        </span>
                      </div>
                    </motion.article>
                  ))}
                </div>

                <div className="eb-reviews-navigation">
                  <span className="eb-reviews-nav-label">
                    {reviewsPaused ? "PAUSED · TAKE YOUR TIME" : "SCROLL THROUGH THE STORIES"}
                  </span>

                  <div className="eb-reviews-nav-buttons">
                    <button
                      type="button"
                      className="eb-reviews-nav-button"
                      onClick={() => {
                        const track = document.querySelector(
                          ".eb-reviews-grid"
                        );
                        track?.scrollBy({ left: -320, behavior: "smooth" });
                      }}
                      aria-label="Scroll to previous reviews"
                    >
                      ←
                    </button>

                    <button
                      type="button"
                      className="eb-reviews-nav-button"
                      onClick={() => {
                        const track = document.querySelector(
                          ".eb-reviews-grid"
                        );
                        track?.scrollBy({ left: 320, behavior: "smooth" });
                      }}
                      aria-label="Scroll to next reviews"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* WEDDING FILM */}
          <RevealSection
            className="film-story-section"
            id="films"
          >
            <div className="film-story-inner">
              <div className="film-story-copy">
                <span className="film-story-eyebrow">
                  BEYOND THE PHOTOGRAPHS · 01
                </span>

                <h2>
                  Some stories
                  <br />
                  deserve to be
                  <br />
                  <em>felt again.</em>
                </h2>

                <p>
                  The quiet glances, the unplanned laughter,
                  the moments between the moments. We turn
                  your wedding day into a film that brings
                  it all back.
                </p>

                <a className="film-story-link" href="#contact">
                  <span>DISCOVER OUR FILMS</span>
                  <span className="film-story-arrow">↗</span>
                </a>

                <span className="film-story-note">
                  REAL MOMENTS. TIMELESS STORIES.
                </span>
              </div>

              <div className="film-story-visual">
                <div className="film-story-frame">
                  <video
                    className="film-story-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={images.hands}
                    aria-label="Cinematic wedding film"
                  >
                    <source
                      src="/images/reels/v2.mp4"
                      type="video/mp4"
                    />
                  </video>

                  <div className="film-story-shade" />

                  <div className="film-story-topline">
                    <span>THE WEDDING FILMS</span>
                    <span>EST. WITH LOVE</span>
                  </div>

                  <div className="film-story-caption">
                    <span>CHAPTER ONE</span>
                    <h3>The spaces<br />between.</h3>
                  </div>

                  <div className="film-story-bottomline">
                    <span>A MEMORY IN MOTION</span>
                    <span>01 — 03</span>
                  </div>
                </div>

                <span className="film-story-side-note">
                  SHOT WITH FEELING · KEPT FOREVER
                </span>
              </div>
            </div>
          </RevealSection>


          {/* CONTACT */}

          {/* CONTACT + FOOTER */}

          <RevealSection className="eb-clean-contact" id="contact">
            <div className="eb-clean-contact-inner">

              {/* Contact introduction */}
              <motion.div
                className="eb-clean-contact-heading"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
              >
                <SectionLabel>LET'S MAKE IT LAST FOREVER</SectionLabel>

                <h2>
                  Your story deserves
                  <br />
                  <em>to be remembered.</em>
                </h2>

                <p>
                  Planning your wedding? We'd love to hear your story
                  and help you preserve the moments that matter most.
                </p>


                <div className="eb-clean-contact-details">

                  <div className="eb-clean-contact-item">
                    <span className="eb-clean-contact-label">
                      <Mail size={14} /> WRITE TO US
                    </span>

                    <a href="mailto:hello@editorbhai.com">
                      hello@editorbhai.com
                    </a>

                    <button
                      type="button"
                      className="eb-clean-copy-button"
                      onClick={copyContactEmail}
                    >
                      {emailCopied ? <Check size={14} /> : <Copy size={14} />}
                      {emailCopied ? "Email copied" : "Copy email"}
                    </button>
                  </div>

                  <div className="eb-clean-contact-item">
                    <span className="eb-clean-contact-label">
                      <CalendarDays size={14} /> BOOK A CONVERSATION
                    </span>

                    <a
                      href="https://calendly.com/YOUR_CALENDLY_USERNAME"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Clock3 size={15} />
                      Schedule a discovery call
                      <ExternalLink size={13} />
                    </a>

                    <span className="eb-clean-contact-muted">
                      Choose a time that works for you.
                    </span>
                  </div>

                  <div className="eb-clean-contact-item">
                    <span className="eb-clean-contact-label">
                      <MapPin size={14} /> OUR LOCATION
                    </span>

                    <p>VIP Chowk Deoghar, India</p>

                    <a
                      href="https://maps.app.goo.gl/CKz7rp73DFLTMutQ7?g_st=awb"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get directions <ArrowUpRight size={14} />
                    </a>

                    <span className="eb-clean-contact-muted">
                      Available for destination weddings.
                    </span>
                  </div>

                  <div className="eb-clean-contact-item">
                    <span className="eb-clean-contact-label">
                      <Phone size={14} /> LET'S CONNECT
                    </span>

                    <a
                      href="https://wa.me/9693295858?text=Hello%20Editor%20Bhai%2C%20I%27d%20like%20to%20discuss%20my%20wedding."
                      target="_blank"
                      rel="noreferrer"
                      className="eb-clean-whatsapp-link"
                    >
                      <FaWhatsapp size={18} />
                      Chat on WhatsApp
                      <ArrowUpRight size={13} />
                    </a>

                    <a href="tel:+91YOURPHONENUMBER">
                      <Phone size={14} />
                      Call our studio
                    </a>
                  </div>

                </div>

              </motion.div>

              {/* Simple contact information */}
              <div className="eb-clean-contact-details">

                <div className="eb-clean-contact-item">
                  <span className="eb-clean-contact-label">WRITE TO US</span>
                  <a href="mailto:hello@editorbhai.com">
                    hello@editorbhai.com
                  </a>
                </div>

                <div className="eb-clean-contact-item">
                  <span className="eb-clean-contact-label">SAY HELLO</span>
                  <a
                    href="https://wa.me/9693295858"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp enquiries ↗
                  </a>
                </div>

                <div className="eb-clean-contact-item">
                  <span className="eb-clean-contact-label">OUR LOCATION</span>
                  <p>VIP Chowk Deoghar, India</p>
                  <span className="eb-clean-contact-muted">
                    Available for destination weddings.
                  </span>
                </div>

                <div className="eb-clean-contact-item">
                  <span className="eb-clean-contact-label">FOLLOW OUR STORIES</span>

                  <div className="eb-clean-socials eb-clean-social-icons">

                    <a
                      href="https://www.instagram.com/editor__bhai._?exln=MTMzNGs0a2VudzRmbA=="
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="eb-social-instagram"
                    >
                      <FaInstagram size={19} />
                    </a>

                    <a
                      href="https://www.facebook.com/YOUR_FACEBOOK_PAGE"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="eb-social-facebook"
                    >
                      <FaFacebook size={19} />
                    </a>

                    <a
                      href="https://youtube.com/@editorbhai-o3w?si=qW-UAV_Fu1UbefW5"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="YouTube"
                      className="eb-social-youtube"
                    >
                      <FaYoutube size={20} />
                    </a>

                    <a
                      href="https://www.pinterest.com/YOUR_PINTEREST_USERNAME/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Pinterest"
                      className="eb-social-pinterest"
                    >
                      <FaPinterestP size={18} />
                    </a>

                    <a
                      href="https://wa.me/9693295858"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="WhatsApp"
                      className="eb-social-whatsapp"
                    >
                      <FaWhatsapp size={19} />
                    </a>

                    <a
                      href="https://calendar.google.com/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Google Calendar"
                      className="eb-social-calendar"
                    >
                      <SiGooglecalendar size={18} />
                    </a>

                  </div>

                </div>

              </div>

              {/* Small closing thought */}
              <div className="eb-clean-contact-note">
                <p>
                  “The day may pass. The memories are yours to keep.”
                </p>
                <span>PHOTOGRAPHS WITH FEELING · FILMS WITH SOUL</span>
              </div>

              {/* Minimal footer */}
              <footer className="eb-clean-footer">
                <a href="#top" className="eb-clean-footer-logo">
                  editor<em>bhai</em>
                </a>

                <span className="eb-clean-footer-copy">
                  © {new Date().getFullYear()} Editor Bhai. All rights reserved.
                </span>

                <a href="#top" className="eb-clean-footer-top">
                  BACK TO TOP ↑
                </a>
              </footer>

            </div>
          </RevealSection>

        </main>

      </motion.div>

      {/* FILM MODAL */}

      <AnimatePresence>

        {filmOpen && (

          <motion.div

            className="film-modal"

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            exit={{ opacity: 0 }}

            transition={{ duration: 0.3 }}

            onClick={(event) => {

              if (event.target === event.currentTarget) {

                setFilmOpen(false)

              }

            }}

          >

            <button

              className="film-modal-close"

              onClick={() => setFilmOpen(false)}

              aria-label="Close wedding film"

              type="button"

            >

              <X size={27} />

            </button>

            <div className="film-modal-content">

              <video

                controls

                autoPlay

                playsInline

                poster={images.storyThree}

              >

                <source src={images.heroVideo} type="video/mp4" />

                Your browser does not support video playback.

              </video>

              <p>Every love story, a film of its own.</p>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
      
      <EnquiryBot />

    </>

  )

}

