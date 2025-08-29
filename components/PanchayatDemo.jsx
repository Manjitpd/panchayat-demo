import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Phone,
  Mail,
  MapPin,
  Users,
  Newspaper,
  Image as ImageIcon,
  Globe,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
} from "lucide-react";

// ------------------------------------------------------------
// Gram Panchayat Suryapur — Single-Page Demo Prototype
// Tech stack: React + Tailwind + Framer Motion + Lucide Icons
// Notes for reviewers:
// 1) This mirrors the reference layout: hero → about → gallery → news → members → contact → footer.
// 2) Content is stored in a single JS object (dataModel) for quick edits.
// 3) A toggle lets you switch to a (mock) remote source to simulate CMS/WordPress API consumption.
// 4) All sections are responsive, accessible, and keyboard-friendly.
// 5) "Automation" examples: data-source abstraction, RSS-ready function stub, and shareable social links.
// ------------------------------------------------------------

// Local demo content (edit freely)
const dataModelLocal = {
  panchayatName: "Gram Panchayat Suryapur",
  tagline: "Seva • Vikas • Vishwas",
  about: {
    intro:
      "Suryapur Gram Panchayat is a community-first local body focused on clean water, education access, and e-governance. We believe in transparent workflows, timely service delivery, and inclusive growth.",
    bullets: [
      "100% digital grievance tracking",
      "Anganwadi & primary school support",
      "Monthly cleanliness drives",
      "Skill-building for youth & women",
    ],
    stats: [
      { label: "Households", value: "1,240" },
      { label: "Population", value: "5,680" },
      { label: "Water Points", value: "48" },
      { label: "Wards", value: "7" },
    ],
  },
  gallery: [
    {
      src: "/images/Chaupal.jpg",
      alt: "Community meeting at choupal",
    },
    {
      src: "/images/mrng-assembly.jpg",
      alt: "School children morning assembly",
    },
    {
      src: "/images/hand-pump.jpg",
      alt: "Handpump maintenance drive",
    },
    {
      src: "/images/Health-Camp.jpg",
      alt: "Health camp at community center",
    },
  ],
  news: [
    {
      id: 1,
      title: "Har Ghar Nal: Phase II pipeline testing completed",
      date: "2025-08-20",
      summary:
        "Pressure testing successful across Wards 3–5. Household connections to start next week.",
      link: "#",
    },
    {
      id: 2,
      title: "Special Gram Sabha on Digital Grievances (Sept 1)",
      date: "2025-08-28",
      summary:
        "Live demo of online grievance portal and RTI updates. All residents invited.",
      link: "#",
    },
  ],
  members: [
    { name: "Sunita Devi", role: "Sarpanch", phone: "+91 98765 00001" },
    { name: "Ramesh Kumar", role: "Up-Sarpanch", phone: "+91 98765 00002" },
    { name: "Farhan Ali", role: "Ward Member – 1", phone: "+91 98765 00003" },
    { name: "Meena Kumari", role: "Ward Member – 2", phone: "+91 98765 00004" },
    { name: "Lakshmi Narayan", role: "Ward Member – 3", phone: "+91 98765 00005" },
    { name: "Sanjay Patel", role: "Secretary", phone: "+91 98765 00006" },
  ],
  contact: {
    address:
      "Panchayat Bhawan, Main Road, Suryapur, Dist. Abhinav, PIN 700001",
    phone: "+91 98765 43210",
    email: "contact@suryapurpanchayat.in",
    mapLink: "https://maps.app.goo.gl/",
  },
  social: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
    youtube: "#",
    website: "#",
    whatsapp: "https://wa.me/919876543210",
  },
};

// Example remote loader (simulate WordPress REST / headless CMS)
async function fetchRemoteData() {
  // In production, replace URL with your WordPress endpoint or Google Sheet JSON.
  // return fetch("https://your-wp-site.com/wp-json/panchayat/data").then(r => r.json());
  // For this demo, we return a lightly tweaked object so reviewers can see the switch in action.
  await new Promise((r) => setTimeout(r, 600));
  return {
    ...dataModelLocal,
    panchayatName: "Gram Panchayat Suryapur (Remote)",
    news: [
      { id: 101, title: "Remote: Plantation Drive", date: "2025-08-18", summary: "200 saplings planted near school.", link: "#" },
      { id: 102, title: "Remote: Skill Workshop", date: "2025-08-25", summary: "Basics of computer and UPI payments.", link: "#" },
    ],
  };
}

// RSS-ready stub — call with a valid feed URL to auto-generate news posts
async function fetchRSS(url) {
  // Example: Use a serverless function to parse RSS and return JSON
  // const res = await fetch(`/api/rss?url=${encodeURIComponent(url)}`);
  // return res.json();
  return [];
}

const Section = ({ id, title, icon, children }) => (
  <section id={id} className="py-14 md:py-20" aria-labelledby={`${id}-title`}>
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex items-center gap-3 mb-8">
        {icon}
        <h2 id={`${id}-title`} className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
      </div>
      {children}
    </div>
  </section>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-white/60 border border-black/10 shadow-sm">
    {children}
  </span>
);

export default function PanchayatDemo() {
  const [useRemote, setUseRemote] = useState(false);
  const [data, setData] = useState(dataModelLocal);

  useEffect(() => {
    if (!useRemote) return setData(dataModelLocal);
    let mounted = true;
    fetchRemoteData().then((d) => mounted && setData(d));
    return () => { mounted = false; };
  }, [useRemote]);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50 text-gray-900">
      {/* Top Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 border-b border-black/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#home" className="font-extrabold tracking-tight text-lg md:text-xl">{data.panchayatName}</a>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#about" className="hover:underline">About</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#news" className="hover:underline">News</a>
            <a href="#members" className="hover:underline">Members</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-amber-600"
                checked={useRemote}
                onChange={(e) => setUseRemote(e.target.checked)}
                aria-label="Toggle remote data source"
              />
              Remote Data
            </label>
            <a href={data.social.whatsapp} className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-500/30 bg-amber-100 hover:bg-amber-200 transition">
              <Phone className="size-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-amber-300/40 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-orange-300/40 rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
              {data.panchayatName}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-6">{data.tagline}</p>
            <div className="flex flex-wrap gap-2">
              <Pill><CheckCircle2 className="size-4 mr-2" /> Clean Governance</Pill>
              <Pill><CheckCircle2 className="size-4 mr-2" /> Digital Services</Pill>
              <Pill><CheckCircle2 className="size-4 mr-2" /> Community First</Pill>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-black/10 shadow-md bg-white">
              <img
                src="/images/panchayat.png"
                alt="Panchayat Bhawan Suryapur"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About the Panchayat" icon={<Globe className="size-6" />}> 
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <p className="text-gray-700 leading-relaxed mb-6">{data.about.intro}</p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {data.about.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="size-5 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {data.about.stats.map((s, i) => (
              <div key={i} className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
                <div className="text-2xl font-extrabold">{s.value}</div>
                <div className="text-sm text-gray-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Gallery */}
      <Section id="gallery" title="Photo Gallery" icon={<ImageIcon className="size-6" />}> 
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-4">
          {data.gallery.map((g, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm"
            >
              <img src={g.src} alt={g.alt} className="w-full h-48 object-cover" />
              <figcaption className="p-3 text-sm text-gray-600">{g.alt}</figcaption>
            </motion.figure>
          ))}
        </div>
      </Section>

      {/* News */}
      <Section id="news" title="News & Updates" icon={<Newspaper className="size-6" />}> 
        <div className="grid md:grid-cols-2 gap-6">
          {data.news.map((n) => (
            <article key={n.id} className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Calendar className="size-4" />
                <time dateTime={n.date}>{new Date(n.date).toLocaleDateString()}</time>
              </div>
              <h3 className="text-lg font-bold mb-2">{n.title}</h3>
              <p className="text-gray-700 mb-4">{n.summary}</p>
              <a href={n.link} className="inline-flex items-center gap-1 text-amber-700 hover:underline">
                Read more <ArrowUpRight className="size-4" />
              </a>
            </article>
          ))}
        </div>
      </Section>

      {/* Members */}
      <Section id="members" title="Panchayat Members" icon={<Users className="size-6" />}> 
        <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white shadow-sm">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-amber-50/70">
                <th className="px-4 py-3 text-sm font-semibold">Name</th>
                <th className="px-4 py-3 text-sm font-semibold">Role</th>
                <th className="px-4 py-3 text-sm font-semibold">Phone</th>
              </tr>
            </thead>
            <tbody>
              {data.members.map((m, i) => (
                <tr key={i} className="border-t border-black/5">
                  <td className="px-4 py-3">{m.name}</td>
                  <td className="px-4 py-3">{m.role}</td>
                  <td className="px-4 py-3">
                    <a className="hover:underline" href={`tel:${m.phone.replace(/\s/g, "")}`}>{m.phone}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact" icon={<Phone className="size-6" />}> 
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3"><MapPin className="size-5" /><span>{data.contact.address}</span></div>
            <div className="flex items-center gap-2 mb-3"><Phone className="size-5" /><a className="hover:underline" href={`tel:${data.contact.phone.replace(/\s/g, "")}`}>{data.contact.phone}</a></div>
            <div className="flex items-center gap-2 mb-6"><Mail className="size-5" /><a className="hover:underline" href={`mailto:${data.contact.email}`}>{data.contact.email}</a></div>
            <a href={data.contact.mapLink} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-amber-500/30 bg-amber-100 hover:bg-amber-200">
              Open in Maps <ArrowUpRight className="size-4" />
            </a>
          </div>
          <form className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm grid gap-3" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium mb-1">Your Name</label>
              <input className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="Mobile number" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea className="w-full border rounded-xl px-3 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-amber-400" placeholder="How can we help?" />
            </div>
            <button className="justify-self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 text-white hover:bg-amber-700">
              Send Enquiry <ArrowUpRight className="size-4" />
            </button>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-black/10 py-10 bg-white/70">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div>
            <div className="font-extrabold text-lg">{data.panchayatName}</div>
            <div className="text-sm text-gray-600">© {year} • All Rights Reserved</div>
          </div>
          <div className="flex items-center gap-3">
            <a href={data.social.facebook} aria-label="Facebook" className="p-2 rounded-full border hover:bg-amber-50"><Facebook className="size-5" /></a>
            <a href={data.social.instagram} aria-label="Instagram" className="p-2 rounded-full border hover:bg-amber-50"><Instagram className="size-5" /></a>
            <a href={data.social.twitter} aria-label="Twitter" className="p-2 rounded-full border hover:bg-amber-50"><Twitter className="size-5" /></a>
            <a href={data.social.youtube} aria-label="YouTube" className="p-2 rounded-full border hover:bg-amber-50"><Youtube className="size-5" /></a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={data.social.whatsapp}
        className="fixed bottom-5 right-5 inline-flex items-center gap-2 px-4 py-2 rounded-full shadow-lg bg-green-500 text-white hover:bg-green-600"
        aria-label="Chat on WhatsApp"
      >
        <Phone className="size-4" /> Chat
      </a>
    </div>
  );
}
