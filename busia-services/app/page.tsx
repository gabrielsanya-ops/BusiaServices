"use client";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Star, Phone, MessageCircle, Shield, Clock, Users, X, ExternalLink, Award, TrendingUp, BarChart3, Brain, Database, Code } from "lucide-react";
import { useMemo, useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type ProviderCard = {
  name: string;
  subtitle: string;
  rating: string;
  reviews: string;
  location: string;
  image: string;
  verified: boolean;
  slugs: string[];
  phone?: string;
  phone2?: string;
  email?: string;
  portfolio?: string;
  postalAddress?: string;
  residentialAddress?: string;
  caseStudies?: {
    title: string;
    description: string;
    impact: string;
  }[];
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading…</div>}>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const categories = [
    { name: "Masonry", icon: "🔨", slug: "masonry" },
    { name: "Carpentry", icon: "🪚", slug: "carpentry" },
    { name: "Electrical", icon: "⚡", slug: "electrical" },
    { name: "Plumbing", icon: "🔧", slug: "plumbing" },
    { name: "Catering", icon: "🍽️", slug: "catering" },
    { name: "Transport", icon: "🚚", slug: "transport" },
    { name: "Cleaning", icon: "🧹", slug: "cleaning" },
    { name: "Gardening", icon: "🌱", slug: "gardening" },
    { name: "Welding", icon: "🔥", slug: "welding" },
    { name: "Painting", icon: "🎨", slug: "painting" },
    { name: "Roofing", icon: "🏠", slug: "roofing" },
    { name: "ICT and Repairs", icon: "💻", slug: "ict" },
    { name: "Data Analytics", icon: "📊", slug: "data-analytics" },
  ];

  const router = useRouter();
  const searchParams = useSearchParams();
  const initial = searchParams.get("cat");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initial);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [showCyberneticsPortfolio, setShowCyberneticsPortfolio] = useState(false);
  const [showGroundKingsPortfolio, setShowGroundKingsPortfolio] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const current = searchParams.get("cat");
    if (current !== selectedCategory) {
      setSelectedCategory(current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const setCategory = (slug: string | null) => {
    const params = new URLSearchParams(window.location.search);
    if (!slug) {
      params.delete("cat");
    } else {
      params.set("cat", slug);
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/");
  };

  const providers: ProviderCard[] = [
    {
      name: "EGS Services",
      subtitle: "Data Analytics & Business Intelligence • AI Solutions",
      rating: "5.0",
      reviews: "12",
      location: "Busia",
      image: "/use/BusinessAi.png",
      verified: true,
      slugs: ["data-analytics"],
      phone: "+254715593483",
      email: "gabrielsanya@gmail.com",
      portfolio: "https://www.mygreatlearning.com/eportfolio/gabriel-vincent-sanya2",
      caseStudies: [
        {
          title: "Sales Performance Optimization",
          description: "Implemented advanced analytics to boost revenue by 20% through predictive modeling and customer segmentation strategies.",
          impact: "20% Revenue Increase"
        },
        {
          title: "Predictive Maintenance System",
          description: "Developed machine learning models to predict equipment failures, reducing downtime by 15% in manufacturing operations.",
          impact: "15% Downtime Reduction"
        },
        {
          title: "Customer Segmentation Analysis",
          description: "Created targeted marketing campaigns using clustering algorithms, improving campaign effectiveness by 30%.",
          impact: "30% Campaign Improvement"
        }
      ]
    },
    {
      name: "MODERN CYBERNETICS LTD",
      subtitle: "Leading ICT Solutions & Cybersecurity Provider",
      rating: "5.0",
      reviews: "50",
      location: "Matayos",
      image: "/use/cyberneticslogo.png",
      verified: true,
      slugs: ["ict", "electrical"],
      phone: "+98-996 569 6998",
      phone2: "+98-917 639 9742",
      email: "info@ModernCybernetics.com",
      portfolio: "https://moderncybernetics.com/",
      caseStudies: [
        {
          title: "Government Network Infrastructure",
          description: "Designed and implemented enterprise-grade network infrastructure for Busia County Government, ensuring 99.9% uptime and secure connectivity across all departments.",
          impact: "99.9% Uptime Achieved"
        },
        {
          title: "Enterprise Cybersecurity Solutions",
          description: "Deployed comprehensive cybersecurity frameworks for 30+ local businesses, implementing firewalls, intrusion detection, and data protection systems.",
          impact: "Zero Security Breaches"
        },
        {
          title: "Digital Government Transformation",
          description: "Led digital transformation initiatives for Busia County, implementing e-government services and citizen portals, improving service delivery efficiency.",
          impact: "60% Service Efficiency Gain"
        },
        {
          title: "Cloud Infrastructure Migration",
          description: "Successfully migrated 20+ organizations to Microsoft Azure and AWS cloud platforms, reducing infrastructure costs and improving scalability.",
          impact: "45% Cost Reduction"
        },
        {
          title: "IT Managed Services",
          description: "Provided comprehensive IT managed services including 24/7 monitoring, maintenance, and support for critical business systems across Busia County.",
          impact: "50+ Organizations Served"
        },
        {
          title: "Data Center Solutions",
          description: "Built and maintained state-of-the-art data centers for local institutions, ensuring data security, backup, and disaster recovery capabilities.",
          impact: "100% Data Recovery Rate"
        }
      ]
    },
    {
      name: "Ground Kings",
      subtitle: "Electrical Services",
      rating: "5.0",
      reviews: "8",
      location: "Bumala",
      image: "/GroundKings.jpg",
      verified: true,
      slugs: ["electrical"],
      phone: "0700133210",
      email: "bendrictkeya1@gmail.com",
      portfolio: "ground-kings-portfolio",
      postalAddress: "103 - 50404",
      residentialAddress: "103-50404",
    },
    {
      name: "Sanya transporters",
      subtitle: "Construction Transport • Sand & Materials",
      rating: "4.8",
      reviews: "8",
      location: "Busia",
      image: "/use/modern-truck.png",
      verified: true,
      slugs: ["transport"],
      phone: "+254723111464",
      caseStudies: [
        {
          title: "School Construction Project",
          description: "Delivered 50 truckloads of sand and gravel for Busia Primary School construction, completing delivery ahead of schedule.",
          impact: "On-time Delivery"
        },
        {
          title: "Road Construction Support",
          description: "Provided continuous sand and aggregate supply for Matayos-Busia road construction project over 3 months.",
          impact: "3-Month Project"
        },
        {
          title: "Residential Development",
          description: "Supplied construction materials for 20-unit housing project in Nambale, ensuring consistent material flow.",
          impact: "20 Units Completed"
        }
      ]
    },
    {
      name: "Wekesa Builders",
      subtitle: "Masonry • Carpentry",
      rating: "4.8",
      reviews: "24",
      location: "Butula",
      image: "https://images.pexels.com/photos/5997998/pexels-photo-5997998.jpeg",
      verified: true,
      slugs: ["masonry", "carpentry"],
    },
    {
      name: "Otieno Electricians",
      subtitle: "Electrical",
      rating: "4.9",
      reviews: "18",
      location: "Bunyala",
      image: "https://images.pexels.com/photos/5854192/pexels-photo-5854192.jpeg",
      verified: true,
      slugs: ["electrical"],
    },
    {
      name: "Etyang Plumbing Co.",
      subtitle: "Plumbing",
      rating: "4.7",
      reviews: "31",
      location: "Teso North",
      image: "https://images.pexels.com/photos/6964101/pexels-photo-6964101.jpeg",
      verified: true,
      slugs: ["plumbing"],
    },
    {
      name: "Akinyi Catering",
      subtitle: "Catering",
      rating: "4.9",
      reviews: "42",
      location: "Nambale",
      image: "https://images.pexels.com/photos/4588056/pexels-photo-4588056.jpeg",
      verified: true,
      slugs: ["catering"],
    },
    {
      name: "Nekesa Cleaners",
      subtitle: "Cleaning",
      rating: "4.8",
      reviews: "27",
      location: "Butula",
      image: "https://images.pexels.com/photos/4684388/pexels-photo-4684388.jpeg",
      verified: true,
      slugs: ["cleaning"],
    },
  ];

  const filteredProviders = useMemo(() => {
    if (!selectedCategory) return providers;
    return providers.filter((p) => p.slugs.includes(selectedCategory));
  }, [selectedCategory]);

  const PortfolioModal = () => {
    if (!showPortfolio) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">EGS Services Portfolio</h2>
            <button
              onClick={() => setShowPortfolio(false)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-6">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 mb-8">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                  <BarChart3 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Gabriel Vincent Sanya</h3>
                  <p className="text-blue-100">Senior Data Analytics Consultant</p>
                </div>
              </div>
              <p className="text-lg text-blue-100">
                Transforming businesses through data-driven insights and AI-powered solutions
              </p>
            </div>

            {/* Skills & Expertise */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-4 flex items-center">
                <Brain className="w-5 h-5 mr-2 text-purple-600" />
                Core Expertise
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { skill: "Machine Learning", icon: "🤖", level: "Expert" },
                  { skill: "Data Visualization", icon: "📊", level: "Advanced" },
                  { skill: "Python Programming", icon: "🐍", level: "Expert" },
                  { skill: "SQL Database", icon: "🗄️", level: "Advanced" },
                  { skill: "Statistical Analysis", icon: "📈", level: "Expert" },
                  { skill: "Business Intelligence", icon: "💼", level: "Advanced" },
                  { skill: "Cloud Computing", icon: "☁️", level: "Intermediate" },
                  { skill: "AI/ML Models", icon: "🧠", level: "Expert" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <div className="font-medium text-sm">{item.skill}</div>
                    <div className="text-xs text-gray-600">{item.level}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-green-600" />
                Featured Projects
              </h4>
              <div className="space-y-6">
                {[
                  {
                    title: "E-commerce Sales Optimization",
                    description: "Developed predictive models to optimize inventory management and sales forecasting for a major retail chain.",
                    technologies: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],
                    impact: "35% increase in sales efficiency",
                    image: "📈"
                  },
                  {
                    title: "Customer Churn Prediction",
                    description: "Built machine learning models to predict customer churn and implemented retention strategies.",
                    technologies: ["Python", "XGBoost", "Matplotlib", "Seaborn"],
                    impact: "25% reduction in customer churn",
                    image: "🎯"
                  },
                  {
                    title: "Real-time Analytics Dashboard",
                    description: "Created interactive dashboards for real-time business monitoring and decision making.",
                    technologies: ["Tableau", "Power BI", "SQL", "JavaScript"],
                    impact: "50% faster decision making",
                    image: "📊"
                  },
                  {
                    title: "Supply Chain Optimization",
                    description: "Implemented AI-driven solutions for logistics optimization and cost reduction.",
                    technologies: ["Python", "NumPy", "SciPy", "Plotly"],
                    impact: "20% cost reduction",
                    image: "🚚"
                  }
                ].map((project, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start mb-4">
                      <div className="text-3xl mr-4">{project.image}</div>
                      <div className="flex-1">
                        <h5 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h5>
                        <p className="text-gray-600 mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.technologies.map((tech, techIdx) => (
                            <span key={techIdx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center text-green-600 font-medium">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          {project.impact}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Education */}
            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-600" />
                Certifications & Education
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { cert: "Data Science Professional Certificate", org: "Great Learning", year: "2024" },
                  { cert: "Machine Learning Specialization", org: "Stanford University", year: "2023" },
                  { cert: "Python for Data Science", org: "IBM", year: "2023" },
                  { cert: "Business Analytics", org: "Google", year: "2022" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                    <div className="font-semibold text-gray-900">{item.cert}</div>
                    <div className="text-sm text-gray-600">{item.org}</div>
                    <div className="text-xs text-gray-500">{item.year}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact & CTA */}
            <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-6 text-center">
              <h4 className="text-xl font-semibold mb-2">Ready to Transform Your Business?</h4>
              <p className="mb-4">Let's discuss how data analytics can drive your success</p>
              <div className="flex justify-center space-x-4">
                <a
                  href="tel:+254715593483"
                  className="bg-white text-green-600 px-6 py-2 rounded-lg hover:bg-gray-100 font-semibold flex items-center"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/254715593483"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold flex items-center"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const GroundKingsPortfolioModal = () => {
    if (!showGroundKingsPortfolio) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-gradient-to-r from-green-600 to-blue-600 text-white p-6 flex justify-between items-center rounded-t-lg">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <img src="/GroundKings.jpg" alt="Ground Kings" width={80} height={80} className="rounded-lg" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">GROUND KINGS</h2>
                <p className="text-green-200">Professional Electrical Services</p>
              </div>
            </div>
            <button
              onClick={() => setShowGroundKingsPortfolio(false)}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-8">
            {/* Company Overview */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 mb-8 border-l-4 border-green-600">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="w-6 h-6 mr-3 text-green-600" />
                About Ground Kings
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Ground Kings is a leading electrical services provider in Bumala, specializing in residential and commercial electrical installations, 
                maintenance, and repairs. With years of experience and a commitment to quality, we ensure safe and reliable electrical solutions 
                for our clients across Busia County.
              </p>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white border-2 border-green-200 rounded-xl p-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Contact Details</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-gray-700">0700133210</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-5 h-5 mr-3">✉️</span>
                    <span className="text-gray-700">bendrictkeya1@gmail.com</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-gray-700">Bumala, Busia County</span>
                  </div>
                </div>
              </div>
              <div className="bg-white border-2 border-blue-200 rounded-xl p-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Addresses</h4>
                <div className="space-y-3">
                  <div>
                    <div className="font-medium text-gray-900">Postal Address:</div>
                    <div className="text-gray-700">103 - 50404</div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Residential Address:</div>
                    <div className="text-gray-700">103-50404</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Gallery */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 mr-3 text-purple-600" />
                Our Work Gallery
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="relative h-64 mb-4">
                    <Image src="/ground-kings-1b.png" alt="Electrical Installation Work" fill className="object-cover rounded-lg" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Professional Installation</h4>
                  <p className="text-gray-600">High-quality electrical installations for residential and commercial properties.</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="relative h-64 mb-4">
                    <Image src="/ground-kings-1c.png" alt="Electrical Maintenance Work" fill className="object-cover rounded-lg" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Maintenance & Repairs</h4>
                  <p className="text-gray-600">Reliable maintenance services ensuring optimal electrical system performance.</p>
                </div>
              </div>
            </div>

            {/* Services Offered */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Database className="w-6 h-6 mr-3 text-blue-600" />
                Services We Offer
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <h4 className="font-semibold text-gray-900">Electrical Installation</h4>
                  <p className="text-sm text-gray-600">Complete electrical system installations</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">🔧</div>
                  <h4 className="font-semibold text-gray-900">Maintenance</h4>
                  <p className="text-sm text-gray-600">Regular maintenance and inspections</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">🛠️</div>
                  <h4 className="font-semibold text-gray-900">Repairs</h4>
                  <p className="text-sm text-gray-600">Quick and reliable repair services</p>
                </div>
              </div>
            </div>

            {/* Contact CTA */}
            <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-green-200 mb-6 text-lg">
                Contact Ground Kings for professional electrical services in Bumala and surrounding areas
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="tel:0700133210"
                  className="bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-gray-100 font-semibold flex items-center justify-center transition-colors"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
                <a
                  href="mailto:bendrictkeya1@gmail.com"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center transition-colors"
                >
                  <span className="mr-2">✉️</span>
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CyberneticsPortfolioModal = () => {
    if (!showCyberneticsPortfolio) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-gradient-to-r from-blue-900 to-gray-900 text-white p-6 flex justify-between items-center rounded-t-lg">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">MODERN CYBERNETICS LTD</h2>
                <p className="text-blue-200">Enterprise ICT Solutions & Cybersecurity</p>
              </div>
            </div>
            <button
              onClick={() => setShowCyberneticsPortfolio(false)}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="p-8">
            {/* Company Mission */}
            <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl p-8 mb-8 border-l-4 border-blue-600">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Database className="w-6 h-6 mr-3 text-blue-600" />
                Our Mission
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                MODERN CYBERNETICS LTD is dedicated to delivering cutting-edge ICT solutions and robust cybersecurity frameworks 
                that empower organizations to thrive in the digital age. We specialize in enterprise-grade infrastructure, 
                comprehensive security solutions, and digital transformation initiatives across Busia County and beyond.
              </p>
            </div>

            {/* Company Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-blue-600 text-white p-6 rounded-xl text-center">
                <div className="text-3xl font-bold mb-2">50+</div>
                <div className="text-blue-100">Organizations Served</div>
              </div>
              <div className="bg-green-600 text-white p-6 rounded-xl text-center">
                <div className="text-3xl font-bold mb-2">99.9%</div>
                <div className="text-green-100">System Uptime</div>
              </div>
              <div className="bg-purple-600 text-white p-6 rounded-xl text-center">
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-purple-100">Support Coverage</div>
              </div>
              <div className="bg-orange-600 text-white p-6 rounded-xl text-center">
                <div className="text-3xl font-bold mb-2">5★</div>
                <div className="text-orange-100">Client Rating</div>
              </div>
            </div>

            {/* Service Categories */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Code className="w-6 h-6 mr-3 text-green-600" />
                Our Expertise
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border-2 border-blue-200 rounded-xl p-6 hover:border-blue-400 transition-colors">
                  <div className="text-4xl mb-4">🌐</div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">Network Infrastructure</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Enterprise Network Design</li>
                    <li>• Wireless Solutions</li>
                    <li>• Network Security</li>
                    <li>• Performance Optimization</li>
                  </ul>
                </div>
                <div className="bg-white border-2 border-red-200 rounded-xl p-6 hover:border-red-400 transition-colors">
                  <div className="text-4xl mb-4">🔒</div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">Cybersecurity</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Threat Detection</li>
                    <li>• Data Protection</li>
                    <li>• Security Audits</li>
                    <li>• Compliance Solutions</li>
                  </ul>
                </div>
                <div className="bg-white border-2 border-purple-200 rounded-xl p-6 hover:border-purple-400 transition-colors">
                  <div className="text-4xl mb-4">☁️</div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">Cloud Solutions</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Cloud Migration</li>
                    <li>• Hybrid Cloud</li>
                    <li>• Cloud Security</li>
                    <li>• Cost Optimization</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Success Stories */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 mr-3 text-purple-600" />
                Success Stories
              </h3>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-white border border-blue-200 rounded-xl p-6">
                  <div className="flex items-start">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mr-6">
                      <span className="text-2xl">🏛️</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">Busia County Government Digital Transformation</h4>
                      <p className="text-gray-600 mb-4">
                        Implemented comprehensive ICT infrastructure for Busia County Government, including network systems, 
                        cybersecurity frameworks, and digital service platforms. Achieved 99.9% uptime and enhanced citizen services.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Cisco</span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Fortinet</span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Microsoft</span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">VMware</span>
                      </div>
                      <div className="flex items-center text-green-600 font-semibold">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        99.9% Uptime Achieved
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-white border border-green-200 rounded-xl p-6">
                  <div className="flex items-start">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mr-6">
                      <span className="text-2xl">🏢</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">Enterprise Security Implementation</h4>
                      <p className="text-gray-600 mb-4">
                        Deployed multi-layered cybersecurity solutions for 30+ local businesses, implementing firewalls, 
                        intrusion detection systems, and comprehensive security monitoring. Maintained zero security breaches.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Firewalls</span>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">SIEM</span>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Endpoint Protection</span>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">VPN</span>
                      </div>
                      <div className="flex items-center text-green-600 font-semibold">
                        <Shield className="w-4 h-4 mr-2" />
                        Zero Security Breaches
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-white border border-purple-200 rounded-xl p-6">
                  <div className="flex items-start">
                    <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mr-6">
                      <span className="text-2xl">☁️</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">Cloud Migration Excellence</h4>
                      <p className="text-gray-600 mb-4">
                        Successfully migrated 20+ organizations to Microsoft Azure and AWS cloud platforms, implementing 
                        hybrid cloud solutions and optimizing costs while improving scalability and performance.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Azure</span>
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">AWS</span>
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Docker</span>
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Kubernetes</span>
                      </div>
                      <div className="flex items-center text-green-600 font-semibold">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        45% Cost Reduction
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology Partners */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Database className="w-6 h-6 mr-3 text-gray-600" />
                Technology Partners
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Microsoft", color: "bg-blue-100 text-blue-800" },
                  { name: "Cisco", color: "bg-blue-100 text-blue-800" },
                  { name: "AWS", color: "bg-orange-100 text-orange-800" },
                  { name: "Fortinet", color: "bg-red-100 text-red-800" },
                  { name: "VMware", color: "bg-purple-100 text-purple-800" },
                  { name: "Azure", color: "bg-blue-100 text-blue-800" },
                  { name: "Docker", color: "bg-blue-100 text-blue-800" },
                  { name: "Kubernetes", color: "bg-blue-100 text-blue-800" }
                ].map((partner, idx) => (
                  <div key={idx} className={`p-4 rounded-lg text-center font-semibold ${partner.color}`}>
                    {partner.name}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-blue-900 to-gray-900 text-white rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Secure Your Digital Future?</h3>
              <p className="text-blue-200 mb-6 text-lg">
                Partner with MODERN CYBERNETICS LTD for enterprise-grade ICT solutions and cybersecurity excellence
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="https://moderncybernetics.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-blue-900 px-8 py-3 rounded-lg hover:bg-gray-100 font-semibold flex items-center justify-center transition-colors"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Visit Our Website
                </a>
                <a
                  href="tel:+98-996 569 6998"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center transition-colors"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Primary
                </a>
                <a
                  href="tel:+98-917 639 9742"
                  className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 font-semibold flex items-center justify-center transition-colors"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Secondary
                </a>
                <a
                  href="mailto:info@ModernCybernetics.com"
                  className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center transition-colors"
                >
                  <span className="mr-2">✉️</span>
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <div className="flex items-center space-x-2">
                  <Image src="/groundnut.svg" alt="Groundnut" width={80} height={80} className="drop-shadow" />
                  <span className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-green-700 via-blue-600 to-rose-500 text-transparent bg-clip-text [text-shadow:0_1px_0_rgba(0,0,0,0.1)]">
                    BUSIA <span className="italic">YEFWE</span>
                  </span>
                </div>
              </Link>
              
            </div>
            <nav className="flex items-center space-x-4">
              <Link href="/providers" className="text-gray-700 hover:text-green-700">
                Browse Providers
              </Link>
              <Link href="/auth/signin" className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
                Sign In
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
          <div className="absolute top-32 right-20 w-16 h-16 border border-white rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-white rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Connect with Local Service Providers
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Find skilled professionals across Busia County
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="flex-1 p-4">
                <input
                  type="text"
                  placeholder="Search services, providers, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const q = searchTerm.trim();
                      router.push(q ? `/providers?q=${encodeURIComponent(q)}` : "/providers");
                    }
                  }}
                  className="w-full text-gray-900 placeholder-gray-500 focus:outline-none"
                />
              </div>
              <button
                onClick={() => {
                  const q = searchTerm.trim();
                  router.push(q ? `/providers?q=${encodeURIComponent(q)}` : "/providers");
                }}
                className="bg-yellow-500 hover:bg-yellow-600 px-6 py-4 text-gray-900 font-semibold flex items-center"
              >
                <Search className="w-5 h-5 mr-2" />
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Popular Services
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <button
                key={category.slug}
                onClick={() => setCategory(selectedCategory === category.slug ? null : category.slug)}
                className={`bg-green-50 border rounded-lg p-4 text-center transition-all duration-200 hover:scale-105 hover:shadow-md ${
                  selectedCategory === category.slug ? "border-green-500 bg-green-100" : "border-green-200"
                }`}
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <span className="text-green-800 font-medium text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Providers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Featured Providers{selectedCategory ? ` • ${categories.find(c=>c.slug===selectedCategory)?.name}` : ""}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProviders.map((provider, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-48">
          <Image
                    src={provider.image}
                    alt={`${provider.name} - Professional service provider`}
                    fill
                    className="object-cover"
                  />
                  {provider.verified && (
                    <div className="absolute top-3 right-3">
                      <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                        <Shield className="w-3 h-3 mr-1" />
                        Verified
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    {provider.name}
                  </h4>
                  <p className="text-gray-600 mb-3">{provider.subtitle}</p>
                  <div className="flex items-center mb-3">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="ml-1 text-sm text-gray-600">{provider.rating} ({provider.reviews} reviews)</span>
                    <MapPin className="w-4 h-4 text-gray-400 ml-4" />
                    <span className="ml-1 text-sm text-gray-600">{provider.location}</span>
                  </div>
                  {provider.caseStudies && provider.caseStudies.length > 0 && (
                    <div className="mb-4">
                      <h5 className="text-sm font-semibold text-gray-700 mb-2">Recent Success Stories:</h5>
                      <div className="space-y-2">
                        {provider.caseStudies.slice(0, 2).map((study, idx) => (
                          <div key={idx} className="bg-green-50 p-2 rounded text-xs">
                            <div className="font-medium text-green-800">{study.title}</div>
                            <div className="text-green-600">{study.impact}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex space-x-2">
                    <a
                      href={provider.phone ? `tel:${provider.phone}` : undefined}
                      aria-disabled={!provider.phone}
                      className={`flex-1 text-center py-2 px-4 rounded-lg transition-colors flex items-center justify-center ${
                        provider.phone
                          ? "bg-green-700 text-white hover:bg-green-800"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                      }`}
                      title={`Call ${provider.phone}`}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </a>
                    <a
                      href={provider.phone ? `https://wa.me/${provider.phone.replace(/[^0-9]/g, "")}` : undefined}
                      target={provider.phone ? "_blank" : undefined}
                      rel={provider.phone ? "noopener noreferrer" : undefined}
                      aria-disabled={!provider.phone}
                      className={`flex-1 text-center py-2 px-4 rounded-lg transition-colors flex items-center justify-center ${
                        provider.phone
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                      }`}
                      title={`WhatsApp ${provider.phone}`}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </a>
                  </div>
                  {provider.phone2 && (
                    <div className="mt-2">
                      <a
                        href={`tel:${provider.phone2}`}
                        className="w-full text-center py-2 px-4 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition-colors flex items-center justify-center text-sm"
                        title={`Call Alt ${provider.phone2}`}
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Call Alt
                      </a>
                    </div>
                  )}
                  {provider.email && (
                    <div className="mt-2">
                      <a
                        href={`mailto:${provider.email}`}
                        className="w-full text-center py-2 px-4 rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors flex items-center justify-center text-sm"
                        title={`Email ${provider.email}`}
                      >
                        <span className="mr-2">✉️</span>
                        Email
                      </a>
                    </div>
                  )}
                  {provider.portfolio && (
                    <div className="mt-3">
                      <button
                        onClick={() => {
                          if (provider.name === "MODERN CYBERNETICS LTD") {
                            setShowCyberneticsPortfolio(true);
                          } else if (provider.name === "Ground Kings") {
                            setShowGroundKingsPortfolio(true);
                          } else {
                            setShowPortfolio(true);
                          }
                        }}
                        className="w-full text-center py-2 px-4 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors flex items-center justify-center text-sm"
                      >
                        <span className="mr-2">📊</span>
                        View Portfolio
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/providers" className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 font-semibold transition-colors">
              View All Providers
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-green-700 mb-2">500+</div>
              <div className="text-gray-600">Active Providers</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-700 mb-2">2,500+</div>
              <div className="text-gray-600">Completed Jobs</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-yellow-700 mb-2">4.8</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-purple-700 mb-2">7</div>
              <div className="text-gray-600">SubCounties</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What Our Customers Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Grace Wanjiku",
                location: "Matayos",
                text: "Busia Builders did an excellent job on our house extension. Professional, timely, and affordable.",
                rating: 5,
                image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
              },
              {
                name: "Peter Otieno",
                location: "Bunyala",
                text: "The electrical work was completed perfectly. Highly recommend Victoria Electricians!",
                rating: 5,
                image: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg"
              },
              {
                name: "Mary Akinyi",
                location: "Nambale",
                text: "Sifa Catering made our wedding reception unforgettable. Delicious food and great service.",
                rating: 5,
                image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center mb-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
          <Image
                      src={testimonial.image}
                      alt={`${testimonial.name} - Customer testimonial`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex items-center mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request to List Service */}
      <section className="py-16 bg-green-600 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 border border-white rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-24 h-24 border border-white rounded-full"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-8">
            <Users className="w-16 h-16 mx-auto mb-4 text-green-200" />
            <h3 className="text-3xl font-bold mb-6">
              Are you a service provider?
            </h3>
            <p className="text-xl mb-8 text-green-100">
              Join our marketplace and connect with customers across Busia County
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold">1</span>
              </div>
              <h4 className="font-semibold mb-2">Submit Request</h4>
              <p className="text-green-100 text-sm">Fill out our simple application form</p>
            </div>
            <div className="text-center">
              <div className="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold">2</span>
              </div>
              <h4 className="font-semibold mb-2">Get Verified</h4>
              <p className="text-green-100 text-sm">Our team reviews and verifies your business</p>
            </div>
            <div className="text-center">
              <div className="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold">3</span>
              </div>
              <h4 className="font-semibold mb-2">Start Earning</h4>
              <p className="text-green-100 text-sm">Connect with customers and grow your business</p>
            </div>
          </div>
          
          <button className="bg-white text-green-700 px-8 py-3 rounded-lg hover:bg-gray-100 font-semibold text-lg transition-colors">
            Request to List Your Service
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Busia Services</h4>
              <p className="text-gray-400">
                Connecting residents with local service providers across Busia County.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/providers">Browse Providers</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help">Help Center</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">County Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Busia County Government</a></li>
                <li><a href="#" className="hover:text-white">Business Registration</a></li>
                <li><a href="#" className="hover:text-white">Local News</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Busia Services. Connecting our community.</p>
          </div>
        </div>
      </footer>
      
      {/* Portfolio Modals */}
      <PortfolioModal />
      <CyberneticsPortfolioModal />
      <GroundKingsPortfolioModal />
    </div>
  );
}