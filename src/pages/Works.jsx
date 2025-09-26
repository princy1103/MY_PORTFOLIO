import React from 'react';
const Works = () => {
  const projects = [
    {
      id: 1,
      title: "Dynamic",
      category: "WEB DESIGNING",
      image: "bg-gradient-to-br from-green-100 to-green-200",
      mockup: "phone"
    },
    {
      id: 2,
      title: "Seven Studio",
      category: "MOBILE DESIGNING",
      image: "bg-gradient-to-br from-gray-100 to-gray-200",
      mockup: "document"
    },
    {
      id: 3,
      title: "Raven Studio",
      category: "BRANDING",
      image: "bg-gradient-to-br from-orange-100 to-red-200",
      mockup: "magazine"
    },
    {
      id: 4,
      title: "Diesel H1",
      category: "PHOTOGRAPHY",
      image: "bg-gradient-to-br from-orange-100 to-red-200",
      mockup: "magazine"
    },
    {
      id: 5,
      title: "Submarine",
      category: "MOBILE DESIGNING",
      image: "bg-gradient-to-br from-green-100 to-yellow-100",
      mockup: "box"
    },
    {
      id: 6,
      title: "Hydra Merc",
      category: "WEB DESIGNING",
      image: "bg-gradient-to-br from-blue-100 to-gray-100",
      mockup: "pouches"
    }
  ];

  const renderMockup = (type) => {
    switch (type) {
      case 'phone':
        return (
          <div className="w-16 h-24 bg-black rounded-lg mx-auto flex items-center justify-center">
            <div className="w-12 h-16 bg-green-200 rounded flex items-center justify-center">
              <div className="w-8 h-10 bg-green-300 rounded"></div>
            </div>
          </div>
        );
      case 'document':
        return (
          <div className="w-20 h-24 bg-white border border-gray-200 rounded mx-auto flex flex-col p-2">
            <div className="text-xs font-bold mb-1">CASTRO CAPI</div>
            <div className="text-xs text-gray-600 space-y-1">
              <div>444, 859, 1766</div>
              <div>contacto@CASTROCAPITAL.COM</div>
              <div>Av. Sierra Leona 360</div>
              <div>San Luis SLP</div>
            </div>
          </div>
        );
      case 'magazine':
        return (
          <div className="w-16 h-20 bg-white border border-gray-200 rounded mx-auto flex flex-col">
            <div className="h-4 bg-gradient-to-r from-red-400 via-orange-400 to-purple-400 rounded-t"></div>
            <div className="flex-1 bg-gradient-to-b from-orange-300 via-yellow-300 to-red-400 flex items-center justify-center">
              <div className="text-xs font-bold text-white">ROMANS</div>
            </div>
          </div>
        );
      case 'box':
        return (
          <div className="w-20 h-16 bg-white border border-gray-200 rounded mx-auto flex flex-col p-2">
            <div className="text-xs font-bold mb-1">HA KU</div>
            <div className="text-xs text-gray-600">organic essential oil 338/10</div>
          </div>
        );
      case 'pouches':
        return (
          <div className="flex space-x-2 mx-auto">
            <div className="w-8 h-6 bg-blue-500 rounded flex items-center justify-center">
              <div className="text-xs text-white text-center">Believe, Achieve, Succeed, Repeat</div>
            </div>
            <div className="w-8 h-6 bg-black rounded"></div>
          </div>
        );
      default:
        return <div className="w-16 h-16 bg-gray-200 rounded mx-auto"></div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          <span className="text-blue-500">*</span>ALL PROJECTS<span className="text-blue-500">*</span>
        </h1>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden relative">
            {/* Project Image */}
            <div className={`h-48 ${project.image} flex items-center justify-center p-4`}>
              {renderMockup(project.mockup)}
            </div>
            
            {/* Project Info */}
            <div className="p-6">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                {project.category}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                {project.title}
              </h3>
            </div>
            
            {/* Action Icon */}
            <div className="absolute bottom-4 right-4 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Works;
