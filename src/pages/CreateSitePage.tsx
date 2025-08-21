import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { InputWithLabel } from '../components/ui/InputWithLabel';
import { DeploymentStatus } from '../components/ui/DeploymentStatus';
import { Wand2, Globe, FileText } from 'lucide-react';

export const CreateSitePage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    siteTitle: '',
    description: '',
    industry: '',
    features: '',
    aboutContent: '',
  });
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'generating' | 'deploying' | 'success' | 'failed'>('idle');
  const [deploymentUrl, setDeploymentUrl] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateMDXContent = async () => {
    setDeploymentStatus('generating');
    
    // Simulate AI content generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setStep(2);
    setDeploymentStatus('idle');
  };

  const deployToVercel = async () => {
    setDeploymentStatus('deploying');
    
    // Simulate Vercel deployment
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setDeploymentUrl(`https://${formData.siteTitle.toLowerCase().replace(/\s+/g, '-')}.vercel.app`);
    setDeploymentStatus('success');
    setStep(3);
  };

  return (
    <div className="container py-lg max-w-4xl">
      <div className="mb-8">
        <h1 className="display mb-2">Create Marketing Microsite</h1>
        <p className="text-muted">Build a professional 5-page marketing site in minutes</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-4">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
            step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            1
          </div>
          <div className={`w-16 h-1 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
            step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            2
          </div>
          <div className={`w-16 h-1 ${step >= 3 ? 'bg-primary' : 'bg-gray-200'}`} />
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
            step >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            3
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="bg-surface rounded-lg border shadow-card p-8">
          <div className="flex items-center space-x-3 mb-6">
            <FileText className="h-6 w-6 text-primary" />
            <h2 className="heading">Site Information</h2>
          </div>
          
          <div className="space-y-6">
            <InputWithLabel
              label="Site Title"
              placeholder="My Awesome Startup"
              value={formData.siteTitle}
              onChange={(e) => handleInputChange('siteTitle', e.target.value)}
            />
            
            <InputWithLabel
              label="Description"
              placeholder="A brief description of your business or product"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
            />
            
            <InputWithLabel
              label="Industry"
              placeholder="e.g., SaaS, E-commerce, Consulting"
              value={formData.industry}
              onChange={(e) => handleInputChange('industry', e.target.value)}
            />
            
            <div>
              <label className="text-sm font-medium text-text block mb-2">
                Key Features (one per line)
              </label>
              <textarea
                className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm ring-offset-background placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                value={formData.features}
                onChange={(e) => handleInputChange('features', e.target.value)}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-text block mb-2">
                About Content
              </label>
              <textarea
                className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm ring-offset-background placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                placeholder="Tell your story, mission, and what makes you unique..."
                value={formData.aboutContent}
                onChange={(e) => handleInputChange('aboutContent', e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex justify-between mt-8">
            <div></div>
            <Button 
              onClick={generateMDXContent}
              disabled={!formData.siteTitle || deploymentStatus === 'generating'}
              className="flex items-center space-x-2"
            >
              <Wand2 className="h-4 w-4" />
              <span>{deploymentStatus === 'generating' ? 'Generating...' : 'Generate Site'}</span>
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-surface rounded-lg border shadow-card p-8">
          <div className="flex items-center space-x-3 mb-6">
            <Globe className="h-6 w-6 text-primary" />
            <h2 className="heading">Site Preview & Deploy</h2>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Generated Pages:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-md p-4">
                <h4 className="font-medium">🏠 Homepage</h4>
                <p className="text-sm text-muted">Hero section, features overview, CTA</p>
              </div>
              <div className="bg-gray-50 rounded-md p-4">
                <h4 className="font-medium">ℹ️ About</h4>
                <p className="text-sm text-muted">Company story and mission</p>
              </div>
              <div className="bg-gray-50 rounded-md p-4">
                <h4 className="font-medium">⭐ Features</h4>
                <p className="text-sm text-muted">Detailed feature breakdown</p>
              </div>
              <div className="bg-gray-50 rounded-md p-4">
                <h4 className="font-medium">📞 Contact</h4>
                <p className="text-sm text-muted">Contact form and information</p>
              </div>
              <div className="bg-gray-50 rounded-md p-4 md:col-span-2">
                <h4 className="font-medium">📝 Blog</h4>
                <p className="text-sm text-muted">Ready-to-customize blog section</p>
              </div>
            </div>
          </div>
          
          {deploymentStatus !== 'idle' && (
            <div className="mb-6">
              <DeploymentStatus variant={deploymentStatus === 'deploying' ? 'pending' : 'success'} />
            </div>
          )}
          
          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep(1)}>
              Back to Edit
            </Button>
            <Button 
              onClick={deployToVercel}
              disabled={deploymentStatus === 'deploying'}
              className="flex items-center space-x-2"
            >
              <Globe className="h-4 w-4" />
              <span>{deploymentStatus === 'deploying' ? 'Deploying...' : 'Deploy to Vercel'}</span>
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-surface rounded-lg border shadow-card p-8 text-center">
          <div className="mb-6">
            <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Globe className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="heading mb-2">Site Deployed Successfully! 🎉</h2>
            <p className="text-muted">Your marketing microsite is now live and ready to convert visitors.</p>
          </div>
          
          <div className="bg-gray-50 rounded-md p-4 mb-6">
            <p className="text-sm text-muted mb-2">Your site is live at:</p>
            <a 
              href={deploymentUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary font-medium hover:underline"
            >
              {deploymentUrl}
            </a>
          </div>
          
          <div className="flex justify-center space-x-4">
            <a href={deploymentUrl} target="_blank" rel="noopener noreferrer">
              <Button>View Live Site</Button>
            </a>
            <Button variant="secondary" onClick={() => {
              setStep(1);
              setDeploymentStatus('idle');
              setDeploymentUrl('');
              setFormData({
                siteTitle: '',
                description: '',
                industry: '',
                features: '',
                aboutContent: '',
              });
            }}>
              Create Another Site
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};