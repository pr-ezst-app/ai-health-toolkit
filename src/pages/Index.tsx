import { useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/cc0a065e-6ec7-4a29-a8f6-121df3234ea0/files/d4891cfe-97ea-4248-a744-0c79a1cd433e.jpg";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "AI Tools", href: "#tools" },
  { label: "Success Stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const STATS = [
  { value: "12,400+", label: "Patients Helped" },
  { value: "98.2%", label: "Diagnostic Accuracy" },
  { value: "15 min", label: "Average Report Time" },
  { value: "34", label: "Research Publications" },
];

const TOOLS = [
  {
    icon: "Heart",
    name: "ECG Analyzer",
    desc: "Upload an ECG trace and receive an AI-powered interpretation in seconds, flagging arrhythmias and ischemic patterns with clinical confidence.",
    badge: "Real-time",
  },
  {
    icon: "Activity",
    name: "Risk Stratification",
    desc: "Input patient vitals, history and biomarkers. Our model calculates 10-year MACE risk and generates personalised prevention pathways.",
    badge: "Evidence-based",
  },
  {
    icon: "Stethoscope",
    name: "Echo Report Assistant",
    desc: "Structured echocardiography report generation from key measurements — reducing documentation time by up to 80%.",
    badge: "Beta",
  },
  {
    icon: "Brain",
    name: "Literature Search",
    desc: "Ask clinical questions in plain language. The tool retrieves and summarises the latest cardiology evidence from PubMed and ESC guidelines.",
    badge: "New",
  },
];

const STORIES = [
  {
    name: "Margaret T.",
    age: 67,
    condition: "Atrial Fibrillation",
    outcome: "Stroke prevented",
    quote: "The AI flagged my irregular rhythm from a routine upload. Three days later my cardiologist confirmed AF. I never had symptoms — I had no idea.",
    result: "Anticoagulation started; stroke risk reduced by 68%",
    initials: "MT",
    color: "bg-rose-100 text-rose-700",
  },
  {
    name: "David R.",
    age: 54,
    condition: "Hypertrophic Cardiomyopathy",
    outcome: "Early diagnosis",
    quote: "I thought my breathlessness was age-related. The risk tool prompted my GP to refer me within the week. HCM caught before any cardiac event.",
    result: "ICD implanted; returned to full activity",
    initials: "DR",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Priya S.",
    age: 42,
    condition: "Silent Ischemia",
    outcome: "Surgery avoided",
    quote: "The ECG Analyzer detected ST-changes I missed on initial review. We changed her management plan entirely — she avoided a major intervention.",
    result: "Lifestyle + medication protocol; fully managed",
    initials: "PS",
    color: "bg-teal-100 text-teal-700",
  },
];

const FAQS = [
  {
    q: "Is Cardio Study intended for patients or clinicians?",
    a: "Our AI tools are designed for use by qualified healthcare professionals. Patients can explore educational content and success stories, but clinical tools require a verified clinician account.",
  },
  {
    q: "How is patient data protected?",
    a: "All data is processed in compliance with HIPAA and GDPR. Uploads are encrypted in transit and at rest, and we operate a strict no-training-on-patient-data policy.",
  },
  {
    q: "How accurate are the AI interpretations?",
    a: "Our ECG Analyzer has been validated on over 500,000 recordings achieving 98.2% sensitivity for major arrhythmias. All outputs are advisory and must be reviewed by a clinician.",
  },
  {
    q: "Can I integrate Cardio Study into my hospital's EHR?",
    a: "Yes. We offer HL7 FHIR-compatible API integration. Contact our team for a technical scoping call and sandbox access.",
  },
  {
    q: "Is there a free trial?",
    a: "Clinicians can access the Literature Search and Risk Stratification tools free for 30 days. No credit card required.",
  },
];

export default function Index() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <div className="min-h-screen bg-white font-body">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[hsl(215,60%,18%)] flex items-center justify-center">
              <Icon name="Heart" size={16} className="text-white fill-white" />
            </div>
            <span className="font-display font-semibold text-lg text-[hsl(215,60%,18%)]">Cardio Study</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="nav-link text-sm font-medium text-slate-600 hover:text-[hsl(215,60%,18%)] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-[hsl(215,60%,18%)] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[hsl(215,50%,28%)] transition-colors"
          >
            Get Access
          </a>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Icon name={mobileOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-slate-700"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[hsl(215,60%,18%)] text-white text-sm font-medium px-5 py-2.5 rounded-full"
              onClick={() => setMobileOpen(false)}
            >
              Get Access
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="pt-16 hero-bg min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6 animate-fade-up">
              <Icon name="Zap" size={12} />
              AI-Powered Cardiac Intelligence
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-[hsl(215,60%,18%)] leading-tight mb-6 animate-fade-up delay-100">
              Smarter Cardiology,<br />
              <span className="text-[hsl(38,90%,50%)]">Better Outcomes.</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-lg animate-fade-up delay-200">
              Cardio Study combines cutting-edge AI with evidence-based medicine to help clinicians detect, stratify and manage cardiac conditions with confidence.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up delay-300">
              <a
                href="#tools"
                className="inline-flex items-center gap-2 bg-[hsl(215,60%,18%)] text-white font-medium px-7 py-3.5 rounded-full hover:bg-[hsl(215,50%,28%)] transition-colors"
              >
                Explore AI Tools
                <Icon name="ArrowRight" size={16} />
              </a>
              <a
                href="#stories"
                className="inline-flex items-center gap-2 border-2 border-slate-200 text-slate-700 font-medium px-7 py-3.5 rounded-full hover:border-[hsl(215,60%,18%)] transition-colors"
              >
                Patient Stories
              </a>
            </div>
          </div>

          <div className="relative animate-fade-up delay-400">
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl" />
            <img
              src={HERO_IMG}
              alt="Cardiologist reviewing AI cardiac analysis"
              className="relative w-full rounded-2xl shadow-2xl object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-slate-100">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                <Icon name="CheckCircle" size={20} className="text-green-500" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-body">AI Confidence</div>
                <div className="text-sm font-semibold text-slate-800">98.2% Accuracy</div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-slate-100">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <Icon name="Clock" size={20} className="text-blue-500" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-body">Report Ready In</div>
                <div className="text-sm font-semibold text-slate-800">Under 15 min</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stat-card py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-bold text-white mb-1">{s.value}</div>
              <div className="text-blue-200 text-sm font-body">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="section-line mb-4" />
            <h2 className="font-display text-4xl font-bold text-[hsl(215,60%,18%)] mb-6">
              Where Clinical Expertise Meets Artificial Intelligence
            </h2>
            <p className="text-slate-500 leading-relaxed mb-6">
              Founded by a team of interventional cardiologists and ML engineers, Cardio Study was born from a simple observation: most cardiac events are preventable with earlier, more accurate detection.
            </p>
            <p className="text-slate-500 leading-relaxed mb-10">
              Our platform is validated against real-world clinical data from leading cardiac centres across Europe and North America. Every model is continuously audited by our clinical advisory board.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: "Shield", title: "HIPAA & GDPR Compliant", desc: "Enterprise-grade data security" },
                { icon: "Award", title: "Clinically Validated", desc: "Peer-reviewed research backing" },
                { icon: "Users", title: "Multi-disciplinary Team", desc: "Cardiologists + AI researchers" },
                { icon: "Globe", title: "Global Reach", desc: "Used in 28 countries" },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name={item.icon} size={18} className="text-[hsl(215,60%,18%)]" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{item.title}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "Heart", val: "500K+", sub: "ECGs analysed" },
              { icon: "BookOpen", val: "34", sub: "Publications" },
              { icon: "Microscope", val: "8", sub: "Clinical trials" },
              { icon: "Building2", val: "180+", sub: "Partner hospitals" },
            ].map((item) => (
              <div key={item.sub} className="card-hover bg-[hsl(210,30%,97%)] rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-3">
                  <Icon name={item.icon} size={22} className="text-[hsl(215,60%,18%)]" />
                </div>
                <div className="font-display text-3xl font-bold text-[hsl(215,60%,18%)] mb-1">{item.val}</div>
                <div className="text-slate-400 text-sm font-body">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI TOOLS */}
      <section id="tools" className="py-24 bg-[hsl(210,30%,97%)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="section-line mx-auto mb-4" />
            <h2 className="font-display text-4xl font-bold text-[hsl(215,60%,18%)] mb-4">
              AI Clinical Tools
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Purpose-built for cardiology workflows. Each tool is trained on curated clinical datasets and reviewed by practicing cardiologists.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TOOLS.map((tool) => (
              <div key={tool.name} className="card-hover bg-white rounded-2xl p-8 border border-slate-100">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 bg-[hsl(215,60%,18%)] rounded-xl flex items-center justify-center">
                    <Icon name={tool.icon} size={22} className="text-white" />
                  </div>
                  <span className="text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[hsl(215,60%,18%)] mb-3">{tool.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{tool.desc}</p>
                <button className="inline-flex items-center gap-2 text-[hsl(215,60%,18%)] font-medium text-sm hover:gap-3 transition-all">
                  Learn more <Icon name="ArrowRight" size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES */}
      <section id="stories" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="section-line mx-auto mb-4" />
            <h2 className="font-display text-4xl font-bold text-[hsl(215,60%,18%)] mb-4">
              Patient Success Stories
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Real outcomes from real patients. Names used with permission. Clinical details verified by treating physicians.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {STORIES.map((s) => (
              <div key={s.name} className="card-hover bg-white border border-slate-100 rounded-2xl p-8 shadow-sm flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-sm ${s.color}`}>
                    {s.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800">{s.name}</div>
                    <div className="text-xs text-slate-400">{s.condition} · Age {s.age}</div>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs bg-green-50 text-green-700 border border-green-200 font-medium px-2.5 py-1 rounded-full whitespace-nowrap">
                      {s.outcome}
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <Icon name="Quote" size={24} className="text-slate-200 mb-3" />
                  <p className="text-slate-600 text-sm leading-relaxed italic mb-6">"{s.quote}"</p>
                </div>

                <div className="border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2">
                    <Icon name="TrendingUp" size={14} className="text-[hsl(38,90%,50%)]" />
                    <span className="text-xs text-slate-500">{s.result}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-[hsl(215,60%,18%)] rounded-3xl p-12 text-center">
            <h3 className="font-display text-3xl font-bold text-white mb-4">
              Ready to Transform Your Practice?
            </h3>
            <p className="text-blue-200 mb-8 max-w-lg mx-auto">
              Join over 1,200 cardiologists already using Cardio Study to catch what manual review misses.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[hsl(38,90%,50%)] text-[hsl(215,60%,18%)] font-semibold px-8 py-4 rounded-full hover:bg-amber-400 transition-colors"
            >
              Request a Demo
              <Icon name="ArrowRight" size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-[hsl(210,30%,97%)]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="section-line mx-auto mb-4" />
            <h2 className="font-display text-4xl font-bold text-[hsl(215,60%,18%)] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500">Everything you need to know before getting started.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-slate-800 pr-4">{item.q}</span>
                  <Icon
                    name={openFaq === i ? "ChevronUp" : "ChevronDown"}
                    size={18}
                    className="text-slate-400 flex-shrink-0"
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <div className="section-line mb-4" />
            <h2 className="font-display text-4xl font-bold text-[hsl(215,60%,18%)] mb-6">
              Get In Touch
            </h2>
            <p className="text-slate-500 leading-relaxed mb-10">
              Whether you're a clinician exploring our tools, a hospital administrator evaluating integration, or a researcher looking to collaborate — we'd love to hear from you.
            </p>
            <div className="space-y-6">
              {[
                { icon: "Mail", label: "Email", value: "hello@cardiostudy.com" },
                { icon: "Phone", label: "Phone", value: "+1 (800) 427-2369" },
                { icon: "MapPin", label: "Address", value: "225 Heart Lane, Boston MA 02115" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                    <Icon name={c.icon} size={18} className="text-[hsl(215,60%,18%)]" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">{c.label}</div>
                    <div className="text-sm font-medium text-slate-700">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[hsl(210,30%,97%)] rounded-2xl p-8">
            <h3 className="font-display text-xl font-bold text-[hsl(215,60%,18%)] mb-6">Send a Message</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Dr. Jane Smith"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-[hsl(215,60%,18%)] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@hospital.org"
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-[hsl(215,60%,18%)] transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-[hsl(215,60%,18%)] transition-colors resize-none"
                />
              </div>
              <button className="w-full bg-[hsl(215,60%,18%)] text-white font-medium py-3.5 rounded-xl hover:bg-[hsl(215,50%,28%)] transition-colors flex items-center justify-center gap-2">
                Send Message
                <Icon name="Send" size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[hsl(215,60%,18%)] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Icon name="Heart" size={16} className="text-white fill-white" />
            </div>
            <span className="font-display font-semibold text-lg">Cardio Study</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-blue-200 text-sm">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </div>
          <div className="text-blue-300 text-xs">
            © 2026 Cardio Study. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
