import React from 'react';
import profileImage from '../assets/me.jpg';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* SELF-SUMMARY Section */}
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-12 text-center">
          <span className="text-blue-500">*</span>SELF-SUMMARY<span className="text-blue-500">*</span>
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Image Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="w-full h-80 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center overflow-hidden relative">
              <img 
                src={profileImage} 
                alt="David Henderson" 
                className="w-full h-full object-cover rounded-2xl"
                style={{ 
                  objectPosition: 'center top',
                  minHeight: '100%',
                  minWidth: '100%'
                }}
                onError={(e) => {
                  // Fallback to mock avatar if image not found
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* Fallback mock avatar */}
              <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center relative overflow-hidden hidden">
                {/* User avatar with hat */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {/* Hat */}
                  <div className="w-16 h-10 bg-gray-800 rounded-t-full absolute -top-3"></div>
                  {/* Head */}
                  <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center mt-3">
                    <div className="w-12 h-12 bg-gray-500 rounded-full flex flex-col items-center justify-center">
                      {/* Eyes */}
                      <div className="flex space-x-2 mb-2">
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                      </div>
                      {/* Smile */}
                      <div className="w-4 h-1 border-b-2 border-gray-600 rounded-full"></div>
                    </div>
                  </div>
                  {/* Shoulders */}
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-4 bg-gray-400 rounded-t-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Text Card */}
          <div className="bg-white rounded-2xl p-8 shadow-sm relative">
            {/* Star decoration */}
            <div className="absolute top-6 left-6 w-6 h-6 text-gray-300">
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            
            <div className="mt-4">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">David Henderson</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                I am a San Francisco-based product designer with a focus on web design, illustration, 
                and visual development. I have a diverse range of experience having worked across 
                various fields and industries.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* EXPERIENCE and EDUCATION Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* EXPERIENCE Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">EXPERIENCE</h2>
          
          <div className="space-y-6">
            {/* Experience 1 */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="text-sm text-gray-500 mb-1">2007 - 2017</div>
              <h3 className="text-lg font-bold text-blue-600 mb-1">Framer Designer & Developer</h3>
              <p className="text-gray-600">Bluebase Designs</p>
            </div>
            
            {/* Experience 2 */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="text-sm text-gray-500 mb-1">2017 - 2023</div>
              <h3 className="text-lg font-bold text-blue-600 mb-1">Front-End Developer</h3>
              <p className="text-gray-600">Larsen & Toubro</p>
            </div>
          </div>
        </div>

        {/* EDUCATION Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">EDUCATION</h2>
          
          <div className="space-y-6">
            {/* Education 1 */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="text-sm text-gray-500 mb-1">2004 - 2007</div>
              <h3 className="text-lg font-bold text-blue-600 mb-1">Bachelor Degree in Psychology</h3>
              <p className="text-gray-600">University of California</p>
            </div>
            
            {/* Education 2 */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="text-sm text-gray-500 mb-1">2007 - 2009</div>
              <h3 className="text-lg font-bold text-blue-600 mb-1">Master Degree in Designing</h3>
              <p className="text-gray-600">University of Texas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
