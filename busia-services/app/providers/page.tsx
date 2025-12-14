"use client";
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Star, Phone, MessageCircle, Filter, Map, Shield } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function ProvidersPage() {
  type Provider = {
    name: string;
    subtitle: string;
    rating: number;
    reviews: number;
    location: string; // e.g., "Matayos, Burumba"
    image: string;
    verified: boolean;
    slugs: string[]; // categories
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

  const providers: Provider[] = [
    {
      name: "EGS Services",
      subtitle: "Data Analytics & Business Intelligence • AI Solutions",
      rating: 5.0,
      reviews: 12,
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
      rating: 5.0,
      reviews: 50,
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
        }
      ]
    },
    {
      name: "Ground Kings",
      subtitle: "Electrical Services",
      rating: 5.0,
      reviews: 8,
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
      rating: 4.8,
      reviews: 8,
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
      rating: 4.8,
      reviews: 24,
      location: "Butula",
      image: "https://images.pexels.com/photos/5997998/pexels-photo-5997998.jpeg",
      verified: true,
      slugs: ["masonry", "carpentry"],
    },
    {
      name: "Otieno Electricians",
      subtitle: "Electrical",
      rating: 4.9,
      reviews: 18,
      location: "Bunyala",
      image: "https://images.pexels.com/photos/5854192/pexels-photo-5854192.jpeg",
      verified: true,
      slugs: ["electrical"],
    },
    {
      name: "Etyang Plumbing Co.",
      subtitle: "Plumbing",
      rating: 4.7,
      reviews: 31,
      location: "Teso North",
      image: "https://images.pexels.com/photos/6964101/pexels-photo-6964101.jpeg",
      verified: true,
      slugs: ["plumbing"],
    },
    {
      name: "Akinyi Catering",
      subtitle: "Catering",
      rating: 4.9,
      reviews: 42,
      location: "Nambale",
      image: "https://images.pexels.com/photos/4588056/pexels-photo-4588056.jpeg",
      verified: true,
      slugs: ["catering"],
    },
    {
      name: "Nekesa Cleaners",
      subtitle: "Cleaning",
      rating: 4.8,
      reviews: 27,
      location: "Butula",
      image: "https://images.pexels.com/photos/4684388/pexels-photo-4684388.jpeg",
      verified: true,
      slugs: ["cleaning"],
    },
  ];

  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [subCounty, setSubCounty] = useState("");
  const [minRating, setMinRating] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Initialize from URL parameters
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const cat = searchParams.get("cat") || "";
    const sub = searchParams.get("sub") || "";
    const rating = searchParams.get("rating") || "";
    const verified = searchParams.get("verified") === "1";
    setQuery(q);
    setCategory(cat);
    setSubCounty(sub);
    setMinRating(rating);
    setVerifiedOnly(verified);
  }, [searchParams]);

  const pushFiltersToUrl = () => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("cat", category);
    if (subCounty) params.set("sub", subCounty);
    if (minRating) params.set("rating", minRating);
    if (verifiedOnly) params.set("verified", "1");
    const qs = params.toString();
    router.replace(qs ? `/providers?${qs}` : "/providers");
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return providers.filter((p) => {
      const matchesQuery = q
        ? [p.name, p.subtitle, p.location, ...p.slugs]
            .join(" ")
            .toLowerCase()
            .includes(q)
        : true;
      const matchesCategory = category ? p.slugs.includes(category) : true;
      const matchesSub = subCounty ? p.location.toLowerCase().includes(subCounty) : true;
      const matchesRating = minRating ? p.rating >= Number(minRating) : true;
      const matchesVerified = verifiedOnly ? p.verified : true;
      return matchesQuery && matchesCategory && matchesSub && matchesRating && matchesVerified;
    });
  }, [providers, query, category, subCounty, minRating, verifiedOnly]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <Link href="/" className="flex items-center">
              <div className="flex items-center space-x-2">
                <Image src="/groundnut.svg" alt="Groundnut" width={80} height={80} className="drop-shadow" />
                <span className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-green-700 via-blue-600 to-rose-500 text-transparent bg-clip-text [text-shadow:0_1px_0_rgba(0,0,0,0.1)]">
                  BUSIA <span className="italic">YEFWE</span>
                </span>
              </div>
            </Link>
            <nav className="flex items-center space-x-4">
              <Link href="/providers" className="text-green-700 font-semibold">
                Browse Providers
              </Link>
              <Link href="/auth/signin" className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800">
                Sign In
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center mb-4">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Service Providers</h1>
          <p className="text-gray-600">Find skilled professionals across Busia County</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filters
              </h3>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search providers..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 pl-10 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option value="">All Categories</option>
                  <option value="masonry">Masonry</option>
                  <option value="carpentry">Carpentry</option>
                  <option value="electrical">Electrical</option>
                  <option value="plumbing">Plumbing</option>
                  <option value="catering">Catering</option>
                  <option value="transport">Transport</option>
                  <option value="cleaning">Cleaning</option>
                  <option value="gardening">Gardening</option>
                  <option value="welding">Welding</option>
                  <option value="painting">Painting</option>
                  <option value="roofing">Roofing</option>
                  <option value="ict">ICT and Repairs</option>
                  <option value="data-analytics">Data Analytics</option>
                </select>
              </div>

              {/* SubCounty */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">SubCounty</label>
                <select value={subCounty} onChange={(e) => setSubCounty(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option value="">All SubCounties</option>
                  <option value="busia">Busia</option>
                  <option value="matayos">Matayos</option>
                  <option value="bumala">Bumala</option>
                  <option value="butula">Butula</option>
                  <option value="bunyala">Bunyala</option>
                  <option value="teso-north">Teso North</option>
                  <option value="nambale">Nambale</option>
                </select>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                <select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option value="">Any Rating</option>
                  <option value="5.0">5.0 Stars</option>
                  <option value="4.9">4.9+ Stars</option>
                  <option value="4.8">4.8+ Stars</option>
                  <option value="4.7">4.7+ Stars</option>
                  <option value="4.6">4.6+ Stars</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.0">4.0+ Stars</option>
                </select>
              </div>

              {/* Verified Only */}
              <div className="mb-6">
                <label className="flex items-center">
                  <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                  <span className="ml-2 text-sm text-gray-700">Verified Only</span>
                </label>
              </div>

              <button onClick={pushFiltersToUrl} className="w-full bg-green-700 text-white py-2 px-4 rounded-lg hover:bg-green-800">
                Apply Filters
              </button>
            </div>
          </div>

          {/* Providers Grid */}
          <div className="lg:w-3/4">
            {/* View Toggle */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">Showing {filtered.length} providers</p>
              <div className="flex space-x-2">
                <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                  <div className="w-4 h-4 bg-gray-400"></div>
                </button>
                <button className="p-2 bg-green-700 text-white border border-green-700 rounded-lg">
                  <Map className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Providers Grid */}
            <div className="grid grid-cols-1 gap-6">
              {filtered.map((p, idx) => (
                <div key={`${p.name}-${idx}`} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative h-48 bg-gradient-to-br from-green-400 to-blue-400">
                    <Image src={p.image} alt={p.name} fill className="object-cover mix-blend-multiply" />
                    {p.verified && (
                      <div className="absolute top-3 right-3">
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center">
                          <Shield className="w-3 h-3 mr-1" /> Verified
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{p.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-3">{p.subtitle}</p>
                    <div className="flex items-center mb-3">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="ml-1 text-sm text-gray-600">{p.rating.toFixed(1)} ({p.reviews} reviews)</span>
                      <MapPin className="w-4 h-4 text-gray-400 ml-4" />
                      <span className="ml-1 text-sm text-gray-600">{p.location}</span>
                    </div>
                    {(p.postalAddress || p.residentialAddress) && (
                      <div className="mb-3">
                        <div className="text-sm text-gray-600">
                          {p.postalAddress && <div>Postal: {p.postalAddress}</div>}
                          {p.residentialAddress && <div>Residential: {p.residentialAddress}</div>}
                        </div>
                      </div>
                    )}
                    {p.caseStudies && p.caseStudies.length > 0 && (
                      <div className="mb-4">
                        <h5 className="text-sm font-semibold text-gray-700 mb-2">Recent Success Stories:</h5>
                        <div className="space-y-2">
                          {p.caseStudies.slice(0, 2).map((study, studyIdx) => (
                            <div key={studyIdx} className="bg-green-50 p-2 rounded text-xs">
                              <div className="font-medium text-green-800">{study.title}</div>
                              <div className="text-green-600">{study.impact}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {p.phone && (
                        <a
                          href={`tel:${p.phone}`}
                          className="bg-green-700 text-white py-2 px-4 rounded-lg hover:bg-green-800 flex items-center justify-center text-sm"
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Call
                        </a>
                      )}
                      {p.phone && (
                        <a
                          href={`https://wa.me/${p.phone.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center text-sm"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Message
                        </a>
                      )}
                      {p.email && (
                        <a
                          href={`mailto:${p.email}`}
                          className="bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 flex items-center justify-center text-sm"
                        >
                          <span className="mr-2">✉️</span>
                          Email
                        </a>
                      )}
                      {p.portfolio && (
                        <a
                          href={p.portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 flex items-center justify-center text-sm"
                        >
                          <span className="mr-2">📊</span>
                          View Portfolio
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <nav className="flex space-x-2">
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">Previous</button>
                <button className="px-3 py-2 bg-green-700 text-white rounded-lg">1</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">2</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">3</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">Next</button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
