// app/page.tsx - Updated to use JSON
import MordanntTypewriter from '@/components/MordanntTypewriter';
import ConstructionShowcase from '@/components/ConstructionShowcase';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import ProductsShowcase from '@/components/ProductsShowcase';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import content from '@/data/content.json';

export default function Home() {
  const { site, homepage } = content;

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 right-1/4 w-80 h-80 bg-green-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Hero Section with Typewriter */}
      <section className="relative overflow-hidden pt-8">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-teal-900/10"></div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-6xl mx-auto">
            <MordanntTypewriter />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ConstructionShowcase />

      {/* Projects Section */}
      <ProjectsShowcase />

      {/* Products Section */}
      <ProductsShowcase />

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-emerald-900/30 bg-gradient-to-t from-emerald-950/50 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-gradient-eulogia text-2xl font-bold mb-4">
                {site.title.toUpperCase()}
              </div>
              <p className="text-gray-400 text-sm">
                {homepage.hero.slogan}
              </p>
            </div>

            <div>
              <h4 className="text-emerald-300 font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {homepage.footer.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-emerald-300 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-emerald-300 font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span>{site.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                  <a
                    href={`mailto:${site.email}`}
                    className="hover:text-emerald-300"
                  >
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <a
                    href={`tel:${site.phone}`}
                    className="hover:text-emerald-300"
                  >
                    {site.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-emerald-300 font-semibold mb-4">Business Hours</h4>
              <ul className="space-y-1 text-gray-400 text-sm">
                {homepage.footer.businessHours.map((hour, index) => (
                  <li key={index}>{hour}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-emerald-900/30 text-center text-gray-500 text-sm">
            <p>{site.copyright}</p>
            <p className="mt-2 text-xs">{site.footerNote}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}