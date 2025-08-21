import React from 'react';
import { Globe, ExternalLink } from 'lucide-react';

interface MicrositePreviewProps {
  site: {
    siteId: string;
    domain: string;
    deploymentUrl?: string;
    siteContent: any;
  };
}

export const MicrositePreview: React.FC<MicrositePreviewProps> = ({ site }) => {
  return (
    <div className="bg-surface rounded-lg border shadow-card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Globe className="h-6 w-6 text-primary" />
          <div>
            <h3 className="font-semibold text-text">{site.domain}</h3>
            <p className="text-sm text-muted">Marketing Microsite</p>
          </div>
        </div>
        
        {site.deploymentUrl && (
          <a
            href={site.deploymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-primary hover:text-primary/80 text-sm"
          >
            <ExternalLink className="h-4 w-4" />
            <span>View Live</span>
          </a>
        )}
      </div>
      
      <div className="bg-gray-50 rounded-md p-4 mb-4">
        <div className="text-sm text-muted mb-2">Pages Generated:</div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>• Homepage</div>
          <div>• About</div>
          <div>• Features</div>
          <div>• Contact</div>
          <div>• Blog</div>
        </div>
      </div>
      
      <div className="flex justify-between items-center text-sm text-muted">
        <span>Status: {site.deploymentUrl ? 'Deployed' : 'Draft'}</span>
        <span>Created: {new Date().toLocaleDateString()}</span>
      </div>
    </div>
  );
};