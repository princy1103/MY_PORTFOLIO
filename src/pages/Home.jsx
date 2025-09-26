import React from 'react';
import profileImage from '../assets/me.jpg';

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Grid Layout - 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Card 1 - Profile/Introduction (spans 2 columns) */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative">
          <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
            {/* Profile Image - Clean design with blue background */}
            <div className="relative">
              <div className="w-48 h-48 bg-blue-500 rounded-2xl flex items-center justify-center overflow-hidden relative">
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
                  {/* User avatar silhouette */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Head */}
                    <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center">
                      {/* Face features */}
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
            
            {/* Profile Text */}
            <div className="flex-1">
              <p className="text-sm text-gray-500 uppercase tracking-wide mb-3">A WEB DESIGNER</p>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">David Henderson.</h1>
              <p className="text-gray-600 text-xl">I am a Web Designer based in san francisco.</p>
            </div>
          </div>
          
          {/* Decorative Icon */}
          <div className="absolute bottom-6 right-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 relative">
              <div className="w-2 h-2 bg-blue-500 rounded-full absolute top-1 left-1"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full absolute top-0 left-0"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full absolute top-2 left-0"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full absolute top-0 left-2"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full absolute top-2 left-2"></div>
            </div>
          </div>
        </div>

        {/* Card 2 - Credentials */}
        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative">
          <div className="text-center">
            {/* Signature Graphic */}
            <div className="w-20 h-12 mx-auto mb-4 bg-gray-100 rounded flex items-center justify-center">
              <div className="w-16 h-6 bg-gray-200 rounded"></div>
            </div>
            
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">LATEST WORK AND FEATURED</p>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">LATEST WORK AND FEATURED</p>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-4">LATEST WORK AI</p>
            
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">MORE ABOUT ME</p>
            <h3 className="text-lg font-bold text-gray-900">Credentials</h3>
          </div>
          
          {/* Arrow Icon */}
          <div className="absolute bottom-6 right-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Card 3 - Projects Showcase */}
        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative">
          <div className="text-center">
            {/* Laptop Graphic */}
            <div className="w-24 h-16 mx-auto mb-4 bg-gray-100 rounded flex items-center justify-center">
              <div className="w-20 h-10 bg-gray-200 rounded flex items-center justify-center">
                <span className="text-xs text-gray-500">MEDITATION COURSE</span>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">SHOWCASE</p>
            <h3 className="text-lg font-bold text-gray-900">Projects</h3>
          </div>
          
          {/* Arrow Icon */}
          <div className="absolute bottom-6 right-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Card 4 - Blog */}
        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative">
          <div className="text-center">
            {/* Colorful Logo - G/B design */}
            <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
              <div className="relative">
                <div className="w-6 h-6 bg-yellow-400 rounded absolute -top-1 -left-1"></div>
                <div className="w-6 h-6 bg-blue-500 rounded absolute -top-1 -right-1"></div>
                <div className="w-4 h-4 bg-red-500 rounded-full absolute top-2 left-1"></div>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">BLOG</p>
            <h3 className="text-lg font-bold text-gray-900">GFonts</h3>
          </div>
          
          {/* Arrow Icon */}
          <div className="absolute bottom-6 right-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Card 5 - Services Offering */}
        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative">
          <div className="text-center">
            {/* Icons */}
            <div className="flex justify-center space-x-2 mb-4">
              <div className="w-6 h-6 border border-blue-300 rounded flex items-center justify-center">
                <svg className="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="w-6 h-6 border border-blue-300 rounded-full flex items-center justify-center">
                <span className="text-blue-400 font-bold text-xs">A</span>
              </div>
              <div className="w-6 h-6 border border-blue-300 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              </div>
              <div className="w-6 h-6 border border-blue-300 rounded flex items-center justify-center">
                <span className="text-blue-400 text-xs">{ }</span>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">SPECIALIZATION</p>
            <h3 className="text-lg font-bold text-gray-900">Services Offering</h3>
          </div>
          
          {/* Arrow Icon */}
          <div className="absolute bottom-6 right-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Card 6 - Social Profiles */}
        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative">
          <div className="text-center">
            {/* Social Icons */}
            <div className="flex justify-center space-x-2 mb-4">
              <div className="w-6 h-6 border border-blue-300 rounded flex items-center justify-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              </div>
              <div className="w-6 h-6 border border-blue-300 rounded flex items-center justify-center">
                <svg className="w-3 h-3 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">STAY WITH ME</p>
            <h3 className="text-lg font-bold text-gray-900">Profiles</h3>
          </div>
          
          {/* Arrow Icon */}
          <div className="absolute bottom-6 right-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Card 7 - Years Experience */}
        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center">
          <div className="text-5xl font-bold text-gray-900 mb-2">07</div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">YEARS EXPERIENCE</p>
        </div>

        {/* Card 8 - Clients Worldwide */}
        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow text-center">
          <div className="text-5xl font-bold text-gray-900 mb-2">+125</div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">CLIENTS WORLDWIDE</p>
        </div>

      </div>
    </div>
  );
};

export default Home;
