import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Star, MapPin, Phone, MessageCircle, Clock, CheckCircle, ExternalLink } from "lucide-react";

export default function ProviderDetailPage() {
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

      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="/providers" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Providers
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Provider Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Busia Builders</h1>
                  <div className="flex items-center mb-2">
                    <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full mr-3">
                      Verified
                    </span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="ml-1 text-gray-600">4.8 (24 reviews)</span>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>Matayos, Burumba Ward</span>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </button>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </button>
                </div>
              </div>
              
              <p className="text-gray-700 text-lg leading-relaxed">
                Experienced builders specializing in residential and commercial construction across Busia County. 
                We provide quality masonry, carpentry, and general construction services with over 10 years of experience.
              </p>
            </div>

            {/* Services */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Services Offered</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors">
                    <h3 className="font-semibold text-gray-900 mb-2">Masonry Service</h3>
                    <p className="text-gray-600 text-sm mb-3">Professional masonry work for residential and commercial projects.</p>
                    <div className="flex justify-between items-center">
                      <span className="text-green-700 font-semibold">From KES 2,500</span>
                      <span className="text-gray-500 text-sm">per day</span>
                    </div>
                    <div className="flex items-center mt-2">
                      <Clock className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">Available Mon-Fri</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">2 days ago</span>
                    </div>
                    <p className="text-gray-700 mb-2">
                      Excellent work! The team was professional and completed the project on time. 
                      Highly recommended for any construction work.
                    </p>
                    <p className="text-sm text-gray-500">- John M.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 text-gray-400 mr-3" />
                  <span className="text-gray-700">0712 345 678</span>
                </div>
                <div className="flex items-center">
                  <MessageCircle className="w-4 h-4 text-gray-400 mr-3" />
                  <span className="text-gray-700">WhatsApp Available</span>
                </div>
                <div className="flex items-center">
                  <ExternalLink className="w-4 h-4 text-gray-400 mr-3" />
                  <a href="#" className="text-blue-600 hover:underline">Facebook Page</a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Hours</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="text-gray-900">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday</span>
                  <span className="text-gray-900">9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="text-gray-900">Closed</span>
                </div>
              </div>
            </div>

            {/* Verification Badges */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Phone Verified</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Business License</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700">Insurance Coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
