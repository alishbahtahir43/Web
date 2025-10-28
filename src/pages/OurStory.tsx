import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Heart, Users, Award, Globe } from 'lucide-react';

const OurStory: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Our Story"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Our Story</h1>
            <p className="text-xl max-w-2xl">
              Crafting the perfect hoodie experience that combines comfort, style, and quality
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Previous Page</span>
        </button>
        
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">
            Where Comfort Meets Style
          </h2>
          
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            Founded in 2018, HoodieStore began as a small boutique with a big dream: to create 
            the perfect hoodie for everyone. What started as a passion project 
            between friends has grown into a beloved brand that serves customers worldwide.
          </p>

          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            We believe that hoodies are more than just clothing—they're a lifestyle, 
            a comfort companion, and a way to express your personal style. Every hoodie in our collection 
            is carefully curated to ensure it meets our standards for quality, style, and value.
          </p>

          <h3 className="text-2xl font-bold text-slate-800 mb-6">Our Mission</h3>
          
          <p className="text-gray-600 mb-12 text-lg leading-relaxed">
            To provide the ultimate hoodie experience by crafting high-quality, comfortable hoodies 
            that celebrate diversity and personal style. We're committed to sustainable practices 
            and ethical sourcing while delivering exceptional customer experiences.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Passion</h4>
            <p className="text-gray-600">
              We're passionate about hoodies and committed to bringing you the ultimate comfort.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Community</h4>
            <p className="text-gray-600">
              Building a community of hoodie enthusiasts who value comfort and style.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Quality</h4>
            <p className="text-gray-600">
              Every hoodie is carefully crafted to ensure the highest quality and comfort standards.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-purple-600" />
            </div>
            <h4 className="text-lg font-semibold text-slate-800 mb-2">Sustainability</h4>
            <p className="text-gray-600">
              Committed to sustainable practices and ethical sourcing for a better future.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-8">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Sarah Johnson"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h4 className="text-lg font-semibold text-slate-800">Sarah Johnson</h4>
              <p className="text-gray-600">Founder & CEO</p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Michael Chen"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h4 className="text-lg font-semibold text-slate-800">Michael Chen</h4>
              <p className="text-gray-600">Creative Director</p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Emily Rodriguez"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h4 className="text-lg font-semibold text-slate-800">Emily Rodriguez</h4>
              <p className="text-gray-600">Head of Operations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurStory;