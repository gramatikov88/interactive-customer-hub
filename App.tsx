import React, { useState, useEffect } from 'react';
import type { Page, Service, Testimonial, TeamMember, Resource } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WebDevIcon, CloudIcon, SeoIcon, ChevronRightIcon } from './components/IconComponents';


// MOCK DATA
const servicesData: Service[] = [
  { icon: <WebDevIcon />, title: "Modular Web Design", description: "Flexible, scalable websites built with reusable components for easy updates and A/B testing." },
  { icon: <CloudIcon />, title: "Cloud Integration", description: "Seamlessly connect your website to CRMs, marketing tools, and analytics platforms." },
  { icon: <SeoIcon />, title: "SEO-First Architecture", description: "Optimized from the ground up to rank higher in search engines and attract organic traffic." },
];

const testimonialsData: Testimonial[] = [
  { quote: "Their focus on our user journey completely changed how we see our website. It's now our best lead generation tool.", author: "Jane Doe", company: "Tech Solutions Inc.", avatarUrl: "https://picsum.photos/id/1011/100/100" },
  { quote: "The modular design is a game-changer. We launched a new service and had it live on the site in hours, not weeks.", author: "John Smith", company: "Innovate Corp.", avatarUrl: "https://picsum.photos/id/1012/100/100" },
  { quote: "Finally, a partner who understands that a website should work for the business, not the other way around.", author: "Emily White", company: "Market Movers", avatarUrl: "https://picsum.photos/id/1013/100/100" },
];

const teamData: TeamMember[] = [
    { name: "Alex Johnson", role: "Lead UX Strategist", imageUrl: "https://picsum.photos/id/237/400/400" },
    { name: "Maria Garcia", role: "Head of Development", imageUrl: "https://picsum.photos/id/238/400/400" },
    { name: "David Chen", role: "Creative Director", imageUrl: "https://picsum.photos/id/239/400/400" },
    { name: "Sarah Lee", role: "SEO & Content Specialist", imageUrl: "https://picsum.photos/id/240/400/400" },
];

const resourcesData: Resource[] = [
    { title: "5 Ways a User-Centric Site Boosts Conversion", category: "UX Design", excerpt: "Discover how focusing on the user journey can dramatically improve your site's performance.", imageUrl: "https://picsum.photos/seed/resource1/600/400" },
    { title: "The Power of Modular Design in 2024", category: "Web Development", excerpt: "Learn why flexible, component-based architecture is the future of web development.", imageUrl: "https://picsum.photos/seed/resource2/600/400" },
    { title: "From Brochure to Hub: A Content Strategy Guide", category: "Content Marketing", excerpt: "Actionable steps to turn your static website into a content powerhouse that attracts and engages.", imageUrl: "https://picsum.photos/seed/resource3/600/400" },
];

// REUSABLE UI COMPONENTS (Defined outside App to prevent re-creation on render)

const CTAButton: React.FC<{ children: React.ReactNode, className?: string } & React.ComponentPropsWithoutRef<'button'>> = ({ children, className = '', ...props }) => (
    <button {...props} className={`bg-accent text-background font-bold py-3 px-8 rounded-full hover:bg-pink-500 transition-all duration-300 transform hover:scale-105 inline-flex items-center hover:shadow-lg hover:shadow-pink-500/50 ${className}`}>
        {children}
    </button>
);

const Section: React.FC<{ children: React.ReactNode, className?: string, id: string }> = ({ children, className = '', id }) => (
    <section id={id} className={`py-12 md:py-20 ${className}`}>
        <div className="container mx-auto px-6">{children}</div>
    </section>
);

const SectionTitle: React.FC<{ subtitle: string, title: string }> = ({ subtitle, title }) => (
    <div className="text-center mb-12 animate-fade-in-up">
        <h3 className="text-primary text-lg font-semibold uppercase">{subtitle}</h3>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">{title}</h2>
    </div>
);


// PAGE COMPONENTS

const HomePage: React.FC<{ setCurrentPage: (page: Page) => void; }> = ({ setCurrentPage }) => (
    <>
        <section className="bg-gradient-to-br from-primary to-accent text-text-primary text-center py-20 md:py-32 overflow-hidden animate-gradient-pan" style={{ backgroundSize: '200% 200%' }}>
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    From Digital Brochure to <span className="text-white">Interactive Hub</span>
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-gray-300 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    Your website is your most powerful tool. We transform it into a customer-centric experience that drives growth, engagement, and results.
                </p>
                <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                    <CTAButton onClick={() => setCurrentPage('Services')}>
                        Discover Our Approach <ChevronRightIcon />
                    </CTAButton>
                </div>
            </div>
        </section>

        <Section id="services-preview" className="bg-background">
            <SectionTitle subtitle="What We Solve" title="Your Customer's Journey, Perfected" />
            <div className="grid md:grid-cols-3 gap-8">
                {servicesData.map((service, index) => (
                    <div key={index} style={{ animationDelay: `${index * 0.1}s` }} className="bg-gray-900 p-8 rounded-lg shadow-md text-center transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:border-accent border-2 border-gray-800 animate-fade-in-up">
                        <div className="inline-block p-4 bg-primary rounded-full mb-4">
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-bold text-text-primary mb-2">{service.title}</h3>
                        <p className="text-gray-400">{service.description}</p>
                    </div>
                ))}
            </div>
        </Section>
        
        <Section id="testimonials" className="">
            <SectionTitle subtitle="Real Results" title="What Our Clients Say" />
            <div className="grid lg:grid-cols-3 gap-8">
                {testimonialsData.map((testimonial, index) => (
                     <div key={index} style={{ animationDelay: `${index * 0.1}s` }} className="bg-gray-900 p-8 rounded-lg shadow-sm transition-shadow duration-300 hover:shadow-lg animate-fade-in-up">
                        <p className="text-gray-300 italic mb-6">"{testimonial.quote}"</p>
                        <div className="flex items-center">
                            <img src={testimonial.avatarUrl} alt={testimonial.author} className="w-12 h-12 rounded-full mr-4" />
                            <div>
                                <p className="font-bold text-text-primary">{testimonial.author}</p>
                                <p className="text-primary text-sm">{testimonial.company}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
        
        <Section id="cta" className="bg-primary text-white">
            <div className="text-center animate-fade-in-up">
                 <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Digital Hub?</h2>
                <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-blue-100">
                    Let's discuss how a customer-centric approach can transform your online presence.
                </p>
                <CTAButton onClick={() => setCurrentPage('Contact')}>
                    Get In Touch <ChevronRightIcon />
                </CTAButton>
            </div>
        </section>
    </>
);

const ServicesPage: React.FC = () => (
    <Section id="services" className="bg-background">
        <SectionTitle subtitle="Our Expertise" title="Building for Your Success" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.concat([
                { icon: <WebDevIcon />, title: "Mobile-First Design", description: "Ensuring a flawless experience on all devices, because most of your users are on mobile." },
                { icon: <CloudIcon />, title: "Performance Optimization", description: "Lightning-fast load times (Core Web Vitals) because a slow site is a lost customer." },
                { icon: <SeoIcon />, title: "Content Strategy", description: "Crafting content that not only informs but also converts visitors into loyal customers." }
            ]).map((service, index) => (
                <div key={index} style={{ animationDelay: `${index * 0.1}s` }} className="bg-gray-900 p-8 rounded-lg shadow-sm flex items-start space-x-4 animate-fade-in-up">
                    <div className="flex-shrink-0">{service.icon}</div>
                    <div>
                        <h3 className="text-xl font-bold text-text-primary mb-2">{service.title}</h3>
                        <p className="text-gray-400">{service.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </Section>
);

const AboutPage: React.FC = () => (
    <>
        <Section id="about-mission" className="bg-background">
            <SectionTitle subtitle="Our Philosophy" title="More Than a Website, It's an Experience" />
            <div className="max-w-4xl mx-auto text-center text-lg text-gray-300 space-y-4 animate-fade-in-up">
                <p>We believe a company's website should be its hardest-working employee. It's not a static billboard; it's a dynamic, intelligent consultant that welcomes every visitor, understands their needs, and guides them to the perfect solution.</p>
                <p>Our mission is to transform your digital presence from a monologue about your company into a dialogue with your customers. We achieve this through a relentless focus on the user journey, flexible modular design, and content that serves a purpose.</p>
            </div>
        </Section>
        <Section id="team">
            <SectionTitle subtitle="Meet the Innovators" title="Our Team" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamData.map((member, index) => (
                    <div key={index} style={{ animationDelay: `${index * 0.1}s` }} className="text-center animate-fade-in-up">
                        <img src={member.imageUrl} alt={member.name} className="w-48 h-48 rounded-full mx-auto mb-4 object-cover shadow-lg transform transition-transform duration-300 hover:scale-105" />
                        <h4 className="text-xl font-bold text-text-primary">{member.name}</h4>
                        <p className="text-primary">{member.role}</p>
                    </div>
                ))}
            </div>
        </Section>
    </>
);

const ResourcesPage: React.FC = () => (
    <Section id="resources">
        <SectionTitle subtitle="Expert Insights" title="Resource Center" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resourcesData.map((resource, index) => (
                <a href="#" key={index} style={{ animationDelay: `${index * 0.1}s` }} className="bg-gray-900 rounded-lg shadow-md overflow-hidden group block transform hover:-translate-y-2 transition-transform duration-300 hover:shadow-xl animate-fade-in-up">
                    <div className="overflow-hidden">
                      <img src={resource.imageUrl} alt={resource.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                        <p className="text-primary text-sm font-semibold mb-2">{resource.category}</p>
                        <h4 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">{resource.title}</h4>
                        <p className="text-gray-400 mb-4">{resource.excerpt}</p>
                        <span className="font-bold text-primary group-hover:text-accent transition-colors">Read More <span aria-hidden="true">&rarr;</span></span>
                    </div>
                </a>
            ))}
        </div>
    </Section>
);

const ContactPage: React.FC = () => (
    <Section id="contact">
        <SectionTitle subtitle="Let's Connect" title="Contact Us" />
        <div className="max-w-2xl mx-auto bg-gray-900 p-8 rounded-lg shadow-lg animate-fade-in-up">
            <form>
                <div className="mb-4">
                    <label htmlFor="name" className="block text-gray-300 font-bold mb-2">Name</label>
                    <input type="text" id="name" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-gray-300 font-bold mb-2">Email</label>
                    <input type="email" id="email" className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="mb-6">
                    <label htmlFor="message" className="block text-gray-300 font-bold mb-2">Message</label>
                    <textarea id="message" rows={5} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
                </div>
                <div className="text-center">
                    <CTAButton>Send Message</CTAButton>
                </div>
            </form>
        </div>
    </Section>
);


function App() {
    const [currentPage, setCurrentPage] = useState<Page>('Home');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentPage]);

    const renderPage = () => {
        switch (currentPage) {
            case 'Home':
                return <HomePage setCurrentPage={setCurrentPage} />;
            case 'Services':
                return <ServicesPage />;
            case 'About':
                return <AboutPage />;
            case 'Resources':
                return <ResourcesPage />;
            case 'Contact':
                return <ContactPage />;
            default:
                return <HomePage setCurrentPage={setCurrentPage} />;
        }
    };

    return (
        <div className="bg-background text-text-primary font-sans">
            <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
            <main>
                <div key={currentPage} className="page-transition">
                    {renderPage()}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default App;