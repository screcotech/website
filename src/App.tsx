import { useState, useEffect } from 'react';
import {
  Mail,
  Shield,
  Eye,
  AlertTriangle,
  Lock,
  Search,
  Users,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Globe,
  FileCheck
} from 'lucide-react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'services', 'why-us', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Brand Protection",
      description: "24/7 monitoring and protection of your brand assets across digital channels to prevent unauthorized use and phishing attacks."
    },
    {
      icon: <AlertTriangle className="w-12 h-12" />,
      title: "Phishing Response",
      description: "Rapid incident response to phishing attacks with immediate takedown services and forensic analysis."
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Domain Protection",
      description: "Comprehensive domain monitoring and security to prevent domain hijacking and fraudulent registrations."
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "Threat Intelligence",
      description: "Advanced threat detection using AI-powered systems to identify and neutralize risks before they impact your brand."
    },
    {
      icon: <Lock className="w-12 h-12" />,
      title: "Security Consulting",
      description: "Expert guidance on cybersecurity best practices, compliance, and building resilient brand protection strategies."
    },
    {
      icon: <FileCheck className="w-12 h-12" />,
      title: "Compliance & Audit",
      description: "Regular security audits and compliance assessments to ensure your brand meets industry standards."
    }
  ];

  const stats = [
    { number: "500+", label: "Brands Protected" },
    { number: "10K+", label: "Threats Neutralized" },
    { number: "99.9%", label: "Response Rate" },
    { number: "24/7", label: "Monitoring" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#002855] shadow-lg py-4' : 'bg-[#002855]/95 py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-white" />
              <h1 className="text-2xl font-bold text-white">SRECOTECH</h1>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#home"
                className={`text-white hover:text-blue-300 transition-colors font-medium ${
                  activeSection === 'home' ? 'text-blue-300' : ''
                }`}
              >
                Home
              </a>
              <a
                href="#about"
                className={`text-white hover:text-blue-300 transition-colors font-medium ${
                  activeSection === 'about' ? 'text-blue-300' : ''
                }`}
              >
                About
              </a>
              <a
                href="#services"
                className={`text-white hover:text-blue-300 transition-colors font-medium ${
                  activeSection === 'services' ? 'text-blue-300' : ''
                }`}
              >
                Services
              </a>
              <a
                href="#why-us"
                className={`text-white hover:text-blue-300 transition-colors font-medium ${
                  activeSection === 'why-us' ? 'text-blue-300' : ''
                }`}
              >
                Why Us
              </a>
              <a
                href="#contact"
                className="bg-white text-[#002855] px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                Contact Us
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 40, 85, 0.85), rgba(0, 40, 85, 0.85)), url(https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            Protecting Your Brand
            <br />
            <span className="text-blue-300">From Digital Threats</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Expert brand protection services against phishing, fraud, and cyber threats.
            Safeguard your reputation with 24/7 monitoring and rapid response.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="bg-white text-[#002855] px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center gap-2"
            >
              Our Services <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#002855] transition-all transform hover:scale-105 shadow-lg"
            >
              Get Protected
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#002855] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Cybersecurity Team"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <h3 className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-wider">About SRECOTECH</h3>
              <h2 className="text-4xl md:text-5xl font-bold text-[#002855] mb-6">
                Your Trusted Partner in Brand Security
              </h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                At <strong>SRECOTECH</strong>, we specialize in servicing and protecting brands that have been involved in phishing activity or are at risk of being misused. Our mission is to safeguard businesses and their customers by identifying, mitigating, and preventing online threats.
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Although SRECOTECH is a newly launched platform, our strength lies in our team of expert analysts with extensive hands-on experience in phishing detection, fraud investigation, and brand protection. Our professionals have successfully collaborated with global clients across diverse industries and regions, delivering fast, reliable, and effective takedown solutions. By combining cutting-edge technology with deep industry expertise, we ensure your brand reputation remains secure and your customers are protected from online threats.
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Our experts work around the clock to ensure your brand reputation remains intact and your customers stay safe from fraudulent activities.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#002855] mb-1">Proactive Monitoring</h4>
                    <p className="text-gray-600">Continuous surveillance across all digital channels</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#002855] mb-1">Rapid Response</h4>
                    <p className="text-gray-600">Immediate action when threats are detected</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-[#002855] mb-1">Expert Team</h4>
                    <p className="text-gray-600">Certified cybersecurity professionals at your service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-wider">What We Offer</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-[#002855] mb-4">
              Comprehensive Brand Protection Services
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              From detection to resolution, we provide end-to-end protection for your brand
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-[#002855] mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#002855] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-20 relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 40, 85, 0.9), rgba(0, 40, 85, 0.9)), url(https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Don't Wait Until It's Too Late
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Every minute your brand is vulnerable to phishing and fraud.
            Let us protect what you've built.
          </p>
          <a
            href="#contact"
            className="bg-white text-[#002855] px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg inline-flex items-center gap-2"
          >
            Start Protecting Your Brand <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <section id="why-us" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-wider">Why Choose Us</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-[#002855] mb-4">
              The SRECOTECH Advantage
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Search className="w-8 h-8 text-[#002855]" />
              </div>
              <h3 className="text-xl font-bold text-[#002855] mb-3">Advanced Detection</h3>
              <p className="text-gray-600">
                AI-powered systems that identify threats faster and more accurately than traditional methods
              </p>
            </div>

            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Users className="w-8 h-8 text-[#002855]" />
              </div>
              <h3 className="text-xl font-bold text-[#002855] mb-3">Expert Team</h3>
              <p className="text-gray-600">
                Certified professionals with decades of combined experience in cybersecurity and brand protection
              </p>
            </div>

            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <TrendingUp className="w-8 h-8 text-[#002855]" />
              </div>
              <h3 className="text-xl font-bold text-[#002855] mb-3">Proven Results</h3>
              <p className="text-gray-600">
                Track record of successfully protecting hundreds of brands and neutralizing thousands of threats
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-wider">Get In Touch</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-[#002855] mb-4">
              Ready to Protect Your Brand?
            </h2>
            <p className="text-gray-600 text-lg">
              Contact our team for a free consultation and threat assessment
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-[#002855] p-3 rounded-full">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-600 font-medium">Email Us</div>
                  <a
                    href="mailto:admin@srecotech.com"
                    className="text-lg font-bold text-[#002855] hover:text-blue-600 transition-colors"
                  >
                    admin@srecotech.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-[#002855]">
              <h4 className="font-bold text-[#002855] mb-2">24/7 Emergency Response</h4>
              <p className="text-gray-700">
                If you're experiencing an active phishing attack or brand abuse incident,
                contact us immediately for emergency assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#002855] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-8 h-8" />
                <h3 className="text-2xl font-bold">SRECOTECH</h3>
              </div>
              <p className="text-gray-300">
                Protecting brands from digital threats with advanced monitoring and rapid response services.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">Services</a></li>
                <li><a href="#why-us" className="text-gray-300 hover:text-white transition-colors">Why Us</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-300">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  admin@srecotech.com
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
            <p>&copy; 2025 SRECOTECH. All rights reserved. Protecting brands worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
