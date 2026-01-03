import React from 'react';
import { ExternalLink, Github, TrendingUp } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const { title, description, image, technologies, metrics, demoUrl, githubUrl } = project;

  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300">
      
      {/* Top part: Image + overlay + title + buttons */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

        {/* Title */}
        <div className="absolute top-4 left-4 z-10">
          <h3 className="px-3 py-1 text-xs font-medium text-white bg-black/40 rounded-full">
            {title}
          </h3>
        </div>

        {/* Demo / GitHub buttons */}
        <div className="absolute bottom-4 right-4 flex items-center gap-3 z-10">
          {demoUrl && (
            <a 
              href={demoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 hover:bg-primary/30 transition-all duration-300 hover:scale-110"
              title="View Demo"
            >
              <ExternalLink className="w-4 h-4 text-white" />
            </a>
          )}
          {githubUrl && (
            <a 
              href={githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 hover:bg-primary/30 transition-all duration-300 hover:scale-110"
              title="View Code"
            >
              <Github className="w-4 h-4 text-white" />
            </a>
          )}
        </div>
      </div>

      {/* Bottom part: Description + technologies + metrics */}
      <div className="p-4 flex flex-col gap-3">
        <p className="text-gray-300 text-sm">{description}</p>

        <div className="flex flex-wrap gap-2">
          {technologies?.map((tech, index) => (
            <span 
              key={index} 
              className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-lg"
            >
              {tech}
            </span>
          ))}
        </div>

        {metrics && (
          <div className="flex items-center gap-1 text-green-400 mt-2">
            <TrendingUp className="w-4 h-4" />
            <p className="text-sm">{metrics}</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default ProjectCard;
