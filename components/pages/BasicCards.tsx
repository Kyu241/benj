"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "@/components/globals/SectionHeader";
import ProjectModal, { type ProjectDetails } from "./ProjectModal";

type Project = ProjectDetails & {
  summary: string;
  tag: string;
  preview: { src: string; fit: "cover" | "contain"; dark?: boolean };
};

const data: Project[] = [
  {
    title: "Looping",
    summary:
      "An AI-run SMS pipeline that buys cars from consumers — qualifying, valuing, and closing each lead autonomously.",
    tag: "AI · Automation",
    description:
      "The conversational-AI engine behind a Dutch car-buying service. Inbound SMS leads are qualified, valued, and closed by autonomous chat agents — a legacy multi-workflow automation re-architected into a single, high-throughput AI pipeline.",
    image: "/looping.svg",
    preview: { src: "/looping.svg", fit: "contain" },
    url: "https://wijverkopenuwautowel.nl",
    longDescription: `Looping is the AI brain behind a Dutch "we buy your car" service. Instead of a call centre, the entire buying conversation happens over SMS: a customer texts in about selling their car, and autonomous AI agents qualify the vehicle, make a valuation, negotiate, and push the warm lead toward a closed deal — with no human in the loop for the routine path.

The heart of the project is a hybrid deterministic-plus-AI pipeline. Every inbound message first hits a 60-second debounce in Redis, so a customer firing off three quick texts is answered once, coherently, instead of three times. A first model classifies intent and sentiment; a deterministic state machine then decides exactly where the conversation stands in a structured question flow (car details, photos, mileage, price); and a second model writes the actual reply, using tool calls to fetch live vehicle data and pricing. Layered safety checks gate every outbound message before it can ever reach a customer.

Several bot "personas" run on the same engine — a full qualification agent, a fast scrap-value agent, and a closing agent that lands a final offer on warm leads. The system was migrated off a fragile five-workflow legacy automation onto a single monolithic pipeline on Windmill, swapping a polling database queue for Redis debouncing and the deprecated Assistants API for direct Chat Completions. Time-based "nudges" automatically re-engage conversations that go quiet, and each turn reconstructs the full chat history from the database, so inference stays completely stateless and horizontally scalable across thousands of leads.`,
    techStack: ["TypeScript", "Windmill", "OpenAI GPT", "Tool Calling", "PostgreSQL", "Redis", "n8n"],
    highlights: ["AI Automated Pipeline", "n8n → Windmill Migration"],
    features: [
      "Autonomous AI agents that qualify, value, negotiate, and close car-buying leads over SMS",
      "Multiple bot personas on one engine: full qualification, fast scrap-value, and warm-lead closing",
      "60-second Redis debounce so rapid-fire messages are batched into one coherent reply",
      "Two-model design: an intent/sentiment classifier feeds a separate reply-writing model",
      "Deterministic state machine wrapped around the AI for a reliable, structured question flow",
      "Tool calling for live vehicle lookups and real-time valuations",
      "Automated time-based 'nudges' that re-engage stalled conversations",
      "Stateless inference — full conversation history rebuilt from the database each turn",
      "Layered safety gates validate every outbound message before delivery",
      "Re-architected from a five-workflow legacy automation into a single high-throughput pipeline",
    ],
  },
  {
    title: "BeyondStory",
    summary:
      "An AI reading companion that lets readers talk to a novel's characters at its 13 plot twists — spoiler-safe, and in the characters' own voices.",
    tag: "AI · RAG Pipeline",
    description:
      "BeyondStory turns Jan van den Berg's Dutch novel Wanneer je Verschijnt into a conversation. QR codes in the printed book open a portal where readers talk to Thom, Esther and Mathilde at the exact moment they have just read — grounded in the book, true to the author, and never ahead of the story.",
    image: "/beyondstory.svg",
    preview: { src: "/beyondstory.svg", fit: "contain" },
    url: "https://wanneerjeverschijnt.nl",
    longDescription: `BeyondStory (built under the codename BookTalk) is the AI layer of a novel. The idea is to let readers stay with the story after the page ends: at 13 plot-twist moments in the printed book, a QR code invites the reader to talk to a character who was there. Readers sign in with a magic link, choose the moment they have just read and a character, and ask anything — why Thom did what he did, what Esther was really thinking, what is going on between them. The portal launched alongside the book in November 2026 with a live demo at the launch event; the backend and both AI pipelines were built end to end for a Dutch AI agency, alongside teammates who built the React reader portal.

Behind the chat sits a fully automated book pipeline on Windmill. The manuscript is parsed into parts, chapters and numbered sections, then cut into passages that keep their structural anchor (part and § number) and embedded into Weaviate for hybrid semantic and keyword search. A series of LLM passes then takes over: they extract the scenes and label every passage with its scene, analyse the chapters in parallel, build a profile for each character from the text — voice, motivations, relationships, fears, what they know at each point — merge those into one canonical profile, and translate the character, scene and moment data from Dutch to English. Where the book leaves a character's inner life open, the pipeline generates targeted questionnaires for the author; his answers flow back in as per-moment inner states, so each character speaks from where they actually are in the story rather than from a summary of the whole book.

Every reader message runs through a second, real-time pipeline: an n8n API in front, Windmill doing the work. The chosen moment sets a hard spoiler boundary, enforced server-side, so retrieval can never reach past the reader's place in the book. Two hybrid-search passes pull the passages that matter, and the prompt is assembled from the character's persona and voice rules, a rolling summary of the conversation and a per-reader memory, with the key passages and the author's inner state for that moment placed at the end, where the model weighs them most. A safety rule lets the character step out of the story to point a reader in crisis to real help. GPT-5.4 mini answers in a few seconds, and a background pass quietly updates what the character remembers about the reader, with sensitive personal data excluded.

Quality is measured rather than guessed: evaluation runs score the characters' answers for factual accuracy and for fidelity to the author's own notes, and a 41-check end-to-end suite — API calls plus a real browser — verifies the live site. The portal is privacy-first: sign-in is required, every conversation is private to its owner and can be picked up again later, and data collection is kept to what the experience needs.`,
    techStack: ["TypeScript", "Windmill", "n8n", "OpenAI GPT", "Weaviate", "PostgreSQL", "React", "Vercel"],
    highlights: ["AI Automated Pipeline", "Spoiler-Safe RAG"],
    features: [
      "Automated book pipeline on Windmill: manuscript → parts, chapters and § sections → anchored passages → embeddings in Weaviate",
      "LLM passes that extract scenes, label every passage with its scene, and analyse chapters in parallel",
      "Character profiles built from the text and merged into one canonical profile per character",
      "Automatic Dutch-to-English translation of character, scene and moment data",
      "Author in the loop: generated questionnaires fill gaps in the book, and the answers become per-moment inner states",
      "Hard, server-side spoiler boundaries per moment on every retrieval",
      "Two-pass hybrid search, with key passages and the author's inner state placed where the model weighs them most",
      "Per-reader memory and rolling conversation summaries, with sensitive data excluded",
      "Safety rule that steps out of the story to point readers in crisis to real help",
      "Magic-link sign-in, private per-account history, and a 41-check end-to-end test suite",
    ],
  },
  {
    title: "Cadence",
    summary:
      "AI voice agents that call dance-studio leads and book appointments — debugged, fixed and re-released across three live studios.",
    tag: "AI · Voice Agents",
    description:
      "Voice agents that call new leads for three dance studios, answer their questions and book appointments into the studio's CRM. A booking bug that kept coming back was traced to its root cause, fixed, and shipped to every studio with before-and-after test evidence.",
    image: "/cadence.svg",
    preview: { src: "/cadence.svg", fit: "contain" },
    longDescription: `Cadence is an AI agency's voice-agent product for dance studios. Retell phone agents call new leads, answer their questions and book appointments, while n8n runs the booking tools and everything after the call, and GoHighLevel holds the contacts and bookings. Three studios in the US and Canada run it live.

The booking step had a bug that kept coming back: the agent offered 6 PM, the caller asked "do you have seven?", and the agent booked 6 PM anyway. Earlier fixes kept breaking other paths. The work started with a health check and a month of real calls and n8n errors, mined into 41 verified issues ranked by impact, with wrong bookings and lost leads first. The root cause turned out to be two things together: a model step copied the agent's own offered time as the caller's choice, and a shortcut treated "same as the offered slot" as a yes and booked with no confirmation turn.

The fix removed the shortcut, so every booking now needs a read-back and a yes. A code check asks the caller to clarify when the time it heard matches a slot they just turned down, and the booked time is tied to the time that was actually checked. Nothing shipped on trust: mocked playground runs showed wrong bookings drop from 8 of 8 to 0 of 8 in every studio, and three independent review passes plus 36 regression runs signed off before release. The fix went live on all three studios with a rollback that takes about ten seconds per studio, alongside a 68-case regression catalog for future changes and a two-page report of what was fixed and what was still open.`,
    techStack: ["Retell AI", "Conversation Flows", "n8n", "GoHighLevel", "Railway"],
    highlights: ["AI Appointment Setting", "Root-Cause Fix"],
    features: [
      "Retell voice agents that call new leads, answer questions and book appointments",
      "n8n booking tools and post-call processing, with contacts and bookings in GoHighLevel",
      "A month of real calls and n8n errors mined into 41 verified issues, ranked by impact",
      "Root cause of the wrong-time booking bug traced and proven",
      "Every booking now needs a read-back and a clear yes",
      "A code check that asks the caller to clarify instead of booking a slot they turned down",
      "Mocked playground tests: wrong bookings dropped from 8 of 8 to 0 of 8 per studio",
      "68-case regression catalog with caller scripts and pass/fail checks",
      "Released to three live studios with a ten-second rollback per studio",
    ],
  },
  {
    title: "CAI Studio",
    summary:
      "A no-code platform to build AI studios of specialized, collaborating agents.",
    tag: "AI Platform",
    description:
      "A no-code platform where anyone can build their own AI studio — filled with specialized agents that each have their own knowledge, tools, and models, and can work together as a team.",
    image: "/cai-studio.svg",
    preview: { src: "/cai-studio.svg", fit: "contain" },
    url: "https://caistudio.nl",
    longDescription: `CAI Studio is a no-code platform where users build their own AI studio filled with multiple specialized agents.

Each agent can be given its own knowledge base using embeddings and retrieval (RAG), connected to external apps through tool calling and integrations, and powered by different AI models from OpenAI and Anthropic. Agents also have built-in tools like web search, URL scraping, code execution, and image generation.

Agents can work together as a team — one pulling in a colleague when a question falls outside its role. Users can even build their landing page inside the platform without any programming knowledge, then publish so end-users can chat with the assistants directly.`,
    techStack: ["Vue", "Laravel", "OpenAI", "Anthropic", "RAG / Embeddings", "Tool Calling"],
    highlights: ["No-Code AI Studio", "Multi-Agent Teams"],
    features: [
      "Build specialized AI agents with no code",
      "Per-agent knowledge bases via embeddings and retrieval (RAG)",
      "Tool calling and integrations with external apps",
      "Multiple models from OpenAI and Anthropic",
      "Built-in tools: web search, URL scraping, code execution, image generation",
      "Multi-agent teamwork — an agent pulls in a colleague when a question is outside its role",
      "No-code landing page builder",
      "Publish so end-users can chat with the assistants directly",
    ],
  },
  {
    title: "Doon.ph",
    summary: "The Philippines' first fully insured peer-to-peer car-sharing marketplace.",
    tag: "Marketplace",
    description:
      "The Philippines' first fully insured peer-to-peer car-sharing marketplace. Connecting vehicle owners with renters for easy, flexible, and worry-free car rental experiences.",
    image: "/doon-cover.png",
    preview: { src: "/doon-cover.png", fit: "cover" },
    url: "https://doon.ph/",
    longDescription: `DOON is a comprehensive car rental platform that connects car owners (hosts) with renters (guests) in a seamless, secure marketplace. The platform features separate dashboards for hosts and guests, each tailored to their specific needs.

Hosts can list their cars with dynamic fields, with all car makes and models saved in the database. The platform automatically creates contracts programmatically when a car is successfully rented. Hosts have access to a powerful dashboard to manage their listings and rentals.

Guests can browse available cars, view detailed information, and communicate directly with car owners through the platform's built-in chat system. The guest dashboard provides an intuitive interface for finding and booking the perfect vehicle.

To ensure security and prevent scams, both hosts and guests must verify their identity with their real driver's license before accessing the platform. This careful verification process creates a trusted environment for all users.

The platform also includes a Fleet feature, allowing car rental companies to list their vehicles and manage their business operations through the platform.`,
    techStack: ["Next.js", "TypeScript", "Xano", "MySQL", "Firebase", "AWS", "Lambda", "Docker", "EC2"],
    highlights: ["Pioneer Partner", "Proven Revenue"],
    features: [
      "Separate dashboards for hosts and guests",
      "Dynamic car listing with database-driven makes and models",
      "Programmatic contract creation upon successful rental",
      "Built-in chat system for host-guest communication",
      "Pre-rental inspection: capture all car angles before departure with a full checklist",
      "Post-rental inspection: damage verification against the pre-rental state",
      "Early return functionality",
      "Dispute filing system",
      "Trip extension feature",
      "Fleet management for car rental companies",
      "KYC verification with driver's license",
      "Secure and trusted marketplace environment",
    ],
  },
  {
    title: "Brave Connective",
    summary: "Uniting AdSpark, m360 and Inquiro — data, storytelling and customer engagement.",
    tag: "Corporate",
    description:
      "Powers the future of business through data, storytelling, messaging, and customer engagement solutions. Uniting AdSpark, m360, and Inquiro to bring brands closer to their customers.",
    image: "/white_brave.png",
    preview: { src: "/white_brave.png", fit: "contain", dark: true },
    url: "https://www.braveconnective.ph/",
    longDescription: `Brave Connective is a comprehensive business solutions platform that unifies multiple companies (AdSpark, m360, and Inquiro) to deliver integrated data, storytelling, messaging, and customer engagement services. The platform enables brands to connect more effectively with their customers through innovative digital solutions and strategic communication strategies.`,
    techStack: ["Next.js", "TypeScript", "React", "Node.js", "Payload CMS"],
    highlights: ["Multi-Company Integration", "Customer Engagement"],
    features: [
      "Unified platform for multiple companies",
      "Data-driven business solutions",
      "Storytelling and messaging services",
      "Customer engagement tools",
      "Brand-to-customer connectivity",
    ],
  },
  {
    title: "Vieno English",
    summary:
      "An AI-powered English-learning platform connecting Vietnamese students with expert foreign teachers.",
    tag: "AI · EdTech",
    description:
      "An AI-powered English learning platform where Vietnamese students connect with expert foreign teachers for live 1-on-1 and group classes — with booking, payments, and AI woven through every lesson.",
    image: "/vieno-english.jpg",
    preview: { src: "/vieno-english.jpg", fit: "cover" },
    url: "https://vienoenglish.com",
    longDescription: `Vieno English is an AI-powered platform where Vietnamese students connect with expert foreign teachers for personalized 1-on-1 and group English lessons.

Live classes run over the Zoom API, with booking and Stripe-powered payments built in. AI runs throughout: an AI teacher supports learners, quizzes are generated automatically from each discussion, and entire courses can be created with AI.

Automation via n8n stitches the flows together — from scheduling and payments to lesson follow-ups — so the experience stays smooth from the first booking to ongoing practice.`,
    techStack: ["React", "Node.js", "n8n", "Zoom API", "Stripe"],
    highlights: ["AI-Powered Learning", "Live Classes + Booking"],
    features: [
      "Live 1-on-1 and group classes via the Zoom API",
      "AI teacher that supports learners in real time",
      "Auto-generated quizzes based on each discussion",
      "AI-assisted course creation",
      "Booking and scheduling built in",
      "Stripe payment integration",
      "n8n automation across scheduling, payments, and follow-ups",
    ],
  },
  {
    title: "Crafted Catalyst",
    summary: "Multi-tenant AI chatbot platform with voice, subdomain hosting and one-line embedding.",
    tag: "AI Platform",
    description:
      "Multi-tenant AI chatbot platform with subdomain hosting. Create custom chatbots, embed them in any website with a simple script, and interact via voice using ChatGPT and Eleven Labs realistic voice synthesis.",
    image: "/crafted-catalyst.svg",
    preview: { src: "/crafted-catalyst.svg", fit: "contain" },
    url: "https://craftedcatalyst.com/",
    longDescription: `Crafted Catalyst is a revolutionary multi-tenant AI chatbot platform that enables businesses to create, customize, and deploy intelligent chatbots across their digital infrastructure. The platform supports subdomain hosting, allowing each tenant to have their own branded chatbot experience.

The platform combines the power of ChatGPT for intelligent conversations with Eleven Labs' realistic voice synthesis, enabling natural voice interactions. Users can create custom bots tailored to their specific needs, train them with their own data, and embed them seamlessly into any website with just a few lines of code.

The multi-tenant architecture ensures secure isolation between different clients while providing scalable infrastructure. Each chatbot can be customized with unique personalities, knowledge bases, and interaction flows, making it perfect for various use cases from customer support to smart city infrastructure and order-taking kiosks.`,
    techStack: ["React", "Amazon Route 53", "CloudFront", "Amplify", "Firebase", "Eleven Labs", "ChatGPT API"],
    highlights: ["Multi-Tenant Platform", "Voice-Enabled AI"],
    features: [
      "Multi-tenant subdomain hosting architecture",
      "Custom chatbot creation and training",
      "One-line script embedding for any website",
      "Voice interaction with realistic Eleven Labs synthesis",
      "ChatGPT-powered intelligent conversations",
      "Custom bot selection and management",
      "Scalable cloud infrastructure",
      "Secure tenant isolation",
      "Real-time chat and voice capabilities",
    ],
  },
  {
    title: "Aspire",
    summary: "Homes tailored for urban professionals and upwardly mobile families.",
    tag: "Real Estate",
    description:
      "Homes tailored for urban professionals and upwardly mobile families. Featuring themed residential subdivisions, resort-style condos, and high-rise living spaces with future-forward design principles.",
    image: "/aspire.png",
    preview: { src: "/aspire.png", fit: "contain", dark: true },
    url: "https://aspirebyfilinvest.com/",
    longDescription: `Aspire by Filinvest is a premier real estate development platform offering homes designed for urban professionals and upwardly mobile families. The platform showcases themed residential subdivisions, resort-style condominiums, and high-rise living spaces, all built with future-forward design principles and modern amenities.`,
    techStack: ["Next.js", "TypeScript", "React", "Payload CMS"],
    highlights: ["Real Estate Platform", "Modern Design"],
    features: [
      "Themed residential subdivisions",
      "Resort-style condominiums",
      "High-rise living spaces",
      "Future-forward design principles",
      "Urban professional-focused homes",
    ],
  },
  {
    title: "Futura",
    summary: "A smart-value real estate platform with search, virtual tours and management.",
    tag: "Real Estate",
    description:
      "Your family's bright future begins here. A smart-value real estate platform offering homes designed for independence, featuring property search, virtual tours, and comprehensive property management solutions.",
    image: "/futura-cover.jpg",
    preview: { src: "/futura-cover.jpg", fit: "cover" },
    url: "https://futurabyfilinvest.com/",
    longDescription: `Futura by Filinvest is a comprehensive real estate platform designed to help families take their first step towards independence. The platform offers smart-value homes with advanced property search capabilities, virtual tour experiences, and seamless property management tools. Built as a twin project to Aspire, Futura shares similar architecture and tech stack while maintaining its unique identity focused on family-oriented living and smart-value propositions.`,
    techStack: ["Next.js", "TypeScript", "React", "Payload CMS"],
    highlights: ["Real Estate Platform", "Smart-Value Homes"],
    features: [
      "Advanced property search with filters",
      "Virtual tour functionality",
      "Property type and location filtering",
      "Price range search capabilities",
      "Family-oriented home designs",
      "Comprehensive property management",
    ],
  },
  {
    title: "Prestige",
    summary:
      "Filinvest's luxury real-estate brand — refined living across prime Metro Manila locations.",
    tag: "Real Estate",
    description:
      "Prestige by Filinvest — luxury residential properties and premium condominiums in the Philippines' most exclusive locations, presented as multi-generational family legacies.",
    image: "/prestige-filinvest.jpg",
    preview: { src: "/prestige-filinvest.jpg", fit: "cover" },
    url: "https://prestigebyfilinvest.com/",
    longDescription: `Prestige by Filinvest is the developer's luxury residential brand — thoughtfully crafted living spaces across prime Metro Manila locations, positioned as multi-generational family legacies rather than transactional parcels.

The platform showcases a diverse portfolio — condotels (Fora), residential towers (The Signature), and hillside estates (The Peak, Fortune Hill) — spanning San Juan, Quezon City, and Rizal. Manor-like residences, low-density exclusive communities, and refined amenities anchor the brand's premium positioning.

Immersive virtual tours let buyers explore properties remotely, while an Investor's Concierge service offers personalized guidance on upscale investments.`,
    techStack: ["Next.js", "TypeScript", "React", "Payload CMS"],
    highlights: ["Luxury Real Estate", "Premium Portfolio"],
    features: [
      "Manor-like residences with generous, home-sized units",
      "Low-density, exclusive communities with refined amenities",
      "Strategic prime locations across Metro Manila",
      "Immersive virtual tour experiences",
      "Investor's Concierge for personalized investment guidance",
      "Diverse portfolio: condotels, residential towers, and hillside estates",
    ],
  },
];

const INITIAL_COUNT = 4;

export default function BasicCards() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? data : data.slice(0, INITIAL_COUNT);
  const remaining = data.length - INITIAL_COUNT;

  const openModal = (p: Project) => {
    setSelected({
      ...p,
      previewDark: p.preview.dark,
      previewFit: p.preview.fit,
    });
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelected(null), 300);
  };

  return (
    <>
      <section
        id="work"
        className="w-full scroll-mt-24 px-6 py-16 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-[1240px]">
          <SectionHeader index="04" title="Selected Work" label="Eleven of many" />

          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {visible.map((project, i) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{
                  duration: 0.7,
                  delay: (i % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative"
              >
                <div
                  className={`relative aspect-[16/11] overflow-hidden rounded-2xl ring-1 ring-inset ring-line ${
                    project.preview.dark ? "bg-ink" : "bg-surface-2"
                  }`}
                >
                  <Image
                    src={project.preview.src}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 46vw"
                    className={
                      project.preview.fit === "cover"
                        ? "object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                        : "object-contain p-12 transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                    }
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-line bg-background/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted backdrop-blur-sm">
                    {project.tag}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="flex items-baseline gap-2.5 text-xl font-medium tracking-tight text-ink transition-transform duration-500 ease-out group-hover:translate-x-1 md:text-2xl">
                      <span className="font-mono text-xs text-faint">
                        0{i + 1}
                      </span>
                      {project.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm text-muted">
                      {project.summary}
                    </p>
                  </div>
                  <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-background">
                    <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </div>

                {/* stretched accessible trigger — keeps the h3 a real heading */}
                <button
                  type="button"
                  aria-label={`View ${project.title} — ${project.tag} project`}
                  aria-haspopup="dialog"
                  onClick={() => openModal(project)}
                  className="absolute inset-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                />
              </motion.article>
            ))}
          </div>

          {remaining > 0 && (
            <div className="mt-12 flex justify-center md:mt-16">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="group inline-flex items-center gap-3 rounded-full border border-line-2 px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-background"
              >
                {expanded ? "Show less" : "More projects"}
                <span className="font-mono text-xs text-faint transition-colors duration-300 group-hover:text-background/70">
                  {expanded ? "−" : `+${remaining}`}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      <ProjectModal
        project={selected}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
}
