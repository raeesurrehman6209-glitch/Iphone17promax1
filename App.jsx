import { motion } from 'framer-motion'
import {
  Cpu,
  Camera,
  BatteryCharging,
  Sparkles,
  ShieldCheck,
  Globe,
  Smartphone,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import GlassCard from './components/GlassCard'
import SectionHeading from './components/SectionHeading'

const features = [
  {
    title: '200MP Ultra Fusion Camera',
    description: 'Capture cinematic detail with advanced adaptive sensors and ProMotion stabilization.',
    icon: Camera,
  },
  {
    title: 'A19 Pro Neural Engine',
    description: 'Up to 40% faster CPU and 60% faster graphics with energy-efficient thermal control.',
    icon: Cpu,
  },
  {
    title: 'Titanium Spaceframe',
    description: 'Aerospace-grade finish with a satin matte surface and premium glass shield.',
    icon: Smartphone,
  },
  {
    title: 'All-day Battery with Fast Charge',
    description: 'High-density battery with 45W fast charging and intelligent power redistribution.',
    icon: BatteryCharging,
  },
]

const specs = [
  ['Display', '6.9" Super Retina XDR Pro'],
  ['Chip', 'A19 Pro + Neural Accelerator'],
  ['Camera', '200MP OIS + 48MP Ultra Wide'],
  ['Battery', '5500mAh with 45W Fast Charge'],
  ['Materials', 'Titanium + Ceramic Shield'],
  ['Storage', '256GB / 512GB / 1TB'],
]

const variants = [
  { name: 'Matte Black', tone: 'Champagne Night' },
  { name: 'Platinum White', tone: 'Frosted Pearl' },
  { name: 'Deep Blue', tone: 'Midnight Aurora' },
  { name: 'Gold Alloy', tone: 'Luxe Dawn' },
]

const faqs = [
  {
    question: 'When is pre-order available?',
    answer: 'Pre-orders begin worldwide on June 5 with delivery the following week.',
  },
  {
    question: 'What makes the A19 Pro unique?',
    answer: 'The A19 Pro features a 6nm architecture with a dedicated AI matrix for real-time cinematic processing.',
  },
  {
    question: 'How durable is the titanium body?',
    answer: 'The titanium frame is engineered for aerospace strength with IP68 water resistance.',
  },
]

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <section id="hero" className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">iPhone 17 Pro Max</span>
            <h1>Beyond premium. Beyond imagination.</h1>
            <p>
              Discover the future of cinematic mobile technology with titanium luxury,
              intelligent AI, and a performance engine built for immersive experiences.
            </p>
            <div className="hero-actions">
              <a href="#specs" className="button button-primary">
                Explore Specs
              </a>
              <a href="#gallery" className="button button-ghost">
                Watch preview
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-screen" />
            <div className="hero-glow hero-glow-blue" />
            <div className="hero-glow hero-glow-purple" />
            <div className="hero-floating-card">
              <div className="hero-card-copy">
                <span>Dynamic 200MP Cinema Camera</span>
                <strong>Stabilized Pro Recording</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block section-rich">
          <SectionHeading
            title="Power. Precision. Presence."
            subtitle="Every detail is engineered for immersive performance and premium design."
            badge="Premium flagship"
          />

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <GlassCard key={feature.title} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </GlassCard>
              )
            })}
          </div>
        </section>

        <section id="camera" className="section-block section-alternate">
          <SectionHeading
            title="Camera system built for cinema."
            subtitle="Advanced sensors, adaptive optics and an unprecedented imaging pipeline."
            badge="Studio class"
          />
          <div className="section-split">
            <GlassCard className="wide-card">
              <div className="section-stat">
                <strong>200MP</strong>
                <span>Ultra Fusion Sensor</span>
              </div>
              <p>
                Capture vivid cinematic detail in any light with improved low-light clarity,
                HDR motion and 8K Pro video recording.
              </p>
            </GlassCard>
            <div className="camera-details">
              <div className="mini-card">
                <strong>48MP</strong>
                <span>Ultra Wide</span>
              </div>
              <div className="mini-card">
                <strong>12MP</strong>
                <span>Portrait Depth</span>
              </div>
              <div className="mini-card">
                <strong>5x</strong>
                <span>Optical Zoom</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block section-rich">
          <SectionHeading
            title="Display technology that feels weightless."
            subtitle="Super Retina XDR Pro with seamless HDR, adaptive refresh and cinematic color orchestration."
            badge="Visual excellence"
          />
          <div className="display-grid">
            <GlassCard>
              <h3>120Hz ProMotion</h3>
              <p>Fluid motion, instant response and adaptive frame rates for better efficiency.</p>
            </GlassCard>
            <GlassCard>
              <h3>3000 nit peak brightness</h3>
              <p>Brilliant highlights, deep contrast and unmatched clarity outdoors.</p>
            </GlassCard>
            <GlassCard>
              <h3>TrueTone HDR</h3>
              <p>Color calibrated for cinema-grade reproduction on every scene.</p>
            </GlassCard>
          </div>
        </section>

        <section id="chip" className="section-block section-alternate">
          <SectionHeading
            title="A19 Pro. The new standard in mobile intelligence."
            subtitle="Unrivaled compute, neural power and sustained performance without compromise."
            badge="Chipset"
          />
          <div className="section-stat-grid">
            <GlassCard className="stat-card">
              <span>40%</span>
              <p>Faster multi-core performance</p>
            </GlassCard>
            <GlassCard className="stat-card">
              <span>60%</span>
              <p>GPU acceleration for cinematic gaming</p>
            </GlassCard>
            <GlassCard className="stat-card">
              <span>5x</span>
              <p>Neural compute power for real-time AI features</p>
            </GlassCard>
          </div>
          <div className="chip-copy">
            <p>
              The A19 Pro pairs a 10-core performance cluster with a cutting-edge neural
              accelerator, delivering intelligent photo processing, advanced AR and secure
              cinematic workflows.
            </p>
          </div>
        </section>

        <section className="section-block section-rich">
          <SectionHeading
            title="AI that amplifies every moment."
            subtitle="Intelligent interaction, pro creative workflows and adaptive system learning."
            badge="Artificial intelligence"
          />
          <div className="feature-grid small-grid">
            <GlassCard>
              <Sparkles size={20} />
              <h3>Smart Photo Remaster</h3>
              <p>Enhance every shot instantly with adaptive tone, texture and depth mapping.</p>
            </GlassCard>
            <GlassCard>
              <ShieldCheck size={20} />
              <h3>Privacy Guardian</h3>
              <p>On-device AI protects your data while delivering richer experiences.</p>
            </GlassCard>
            <GlassCard>
              <Globe size={20} />
              <h3>Spatial Assist</h3>
              <p>Context-aware suggestions, live translation and advanced scene understanding.</p>
            </GlassCard>
          </div>
        </section>

        <section className="section-block section-alternate" id="gallery">
          <SectionHeading
            title="Titanium body made for modern luxury."
            subtitle="Elegant silhouette, refined finish and a premium feel that lasts."
            badge="Materials"
          />
          <div className="design-grid">
            <div className="design-visual" />
            <div className="design-copy">
              <GlassCard className="design-card">
                <h3>Titanium frame</h3>
                <p>Precision-milled from aerospace-grade titanium for strength and subtle luster.</p>
              </GlassCard>
              <GlassCard className="design-card">
                <h3>Glass shield</h3>
                <p>Advanced ceramic glass with scratch-resistant polish and satin edges.</p>
              </GlassCard>
              <GlassCard className="design-card">
                <h3>Floating UI</h3>
                <p>Intuitive gestures and refined haptics create a seamless luxury experience.</p>
              </GlassCard>
            </div>
          </div>
        </section>

        <section className="section-block section-rich">
          <SectionHeading
            title="Performance tailored for gaming."
            subtitle="Maximum frame rates, cooler thermals and immersive visuals that stay smooth."
            badge="Gaming"
          />
          <div className="gaming-panel">
            <div>
              <h3>Console-grade experience</h3>
              <p>
                With optimized graphics pipelines, ray-tracing readiness and responsive haptics,
                gameplay is cinematic and precise.
              </p>
            </div>
            <div className="gaming-stats">
              <div>
                <strong>120 fps</strong>
                <span>Adaptive refresh support</span>
              </div>
              <div>
                <strong>10 ms</strong>
                <span>Touch latency</span>
              </div>
              <div>
                <strong>Zero lag</strong>
                <span>Dynamic thermal management</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block section-alternate">
          <SectionHeading
            title="Battery and charging built for long journeys."
            subtitle="Sustained power, intelligent preservation and rapid recharge when you need it."
            badge="Battery"
          />
          <div className="battery-grid">
            <GlassCard>
              <strong>5500mAh</strong>
              <p>High-density cell architecture for all-day power.</p>
            </GlassCard>
            <GlassCard>
              <strong>45W</strong>
              <p>Fast charge delivers 60% in 30 minutes.</p>
            </GlassCard>
            <GlassCard>
              <strong>AI power</strong>
              <p>Adaptive battery learning extends every cycle.</p>
            </GlassCard>
          </div>
        </section>

        <section className="section-block section-rich">
          <SectionHeading
            title="Storage and signature finishes."
            subtitle="Choose the capacity and color that reflect your premium taste."
            badge="Variants"
          />
          <div className="variant-grid">
            {variants.map((variant) => (
              <GlassCard key={variant.name} className="variant-card">
                <div className="variant-color" />
                <h3>{variant.name}</h3>
                <p>{variant.tone}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="section-block section-alternate interactive-section">
          <SectionHeading
            title="Interactive feature showcase."
            subtitle="Experience cinematic gestures, dynamic status surfaces and responsive control."
            badge="Immersive UI"
          />
          <div className="interactive-card">
            <div className="interactive-copy">
              <h3>Floating interface</h3>
              <p>
                Context-aware layers, quick controls and subtle motion create a premium
                interface that feels alive and intuitive.
              </p>
              <button className="button button-primary">See it in motion</button>
            </div>
            <div className="interactive-visual">
              <div className="spark-circle" />
              <div className="spark-line" />
            </div>
          </div>
        </section>

        <section id="specs" className="section-block section-rich specs-section">
          <SectionHeading
            title="Premium specifications."
            subtitle="Every engineering choice elevates the premium mobile experience."
            badge="Specifications"
          />
          <div className="specs-grid">
            {specs.map(([label, value]) => (
              <GlassCard key={label} className="spec-card">
                <span>{label}</span>
                <strong>{value}</strong>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="section-block section-alternate compare-section">
          <SectionHeading
            title="Compare against the flagship class."
            subtitle="A new benchmark in materials, performance, camera and battery."
            badge="Comparison"
          />
          <div className="compare-grid">
            <GlassCard>
              <span>iPhone 17 Pro Max</span>
              <strong>+35%</strong>
              <p>More performance headroom than the prior generation.</p>
            </GlassCard>
            <GlassCard>
              <span>Competitor X</span>
              <strong>+12%</strong>
              <p>Faster charging and richer display than competing flagships.</p>
            </GlassCard>
            <GlassCard>
              <span>Premium grade</span>
              <strong>100%</strong>
              <p>Luxury design, cinematic camera and intelligent AI together.</p>
            </GlassCard>
          </div>
        </section>

        <section id="faq" className="section-block section-rich faq-section">
          <SectionHeading
            title="Frequently asked questions."
            subtitle="Answers for buying, shipping, and what makes iPhone 17 Pro Max extraordinary."
            badge="FAQ"
          />
          <div className="faq-grid">
            {faqs.map((item) => (
              <GlassCard key={item.question} className="faq-card">
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
