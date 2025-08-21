import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { MicrositePreview } from '../components/ui/MicrositePreview';
import { RankTrendChart } from '../components/ui/RankTrendChart';
import { Plus, Globe, TrendingUp } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  // Mock data - in production, this would come from Supabase
  const mockSites = [
    {
      siteId: '1',
      domain: 'my-awesome-startup.vercel.app',
      deploymentUrl: 'https://my-awesome-startup.vercel.app',
      siteContent: {},
    },
    {
      siteId: '2', 
      domain: 'product-launch-site.vercel.app',
      siteContent: {},
    },
  ];

  const mockRankData = [
    { date: '2024-01-01', rank: 45 },
    { date: '2024-01-08', rank: 38 },
    { date: '2024-01-15', rank: 32 },
    { date: '2024-01-22', rank: 28 },
    { date: '2024-01-29', rank: 25 },
  ];

  return (
    <div className="container py-lg">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="display mb-2">Dashboard</h1>
          <p className="text-muted">Manage your sites and track their performance</p>
        </div>
        <Link to="/create-site">
          <Button className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create New Site</span>
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface rounded-lg border shadow-card p-6">
          <div className="flex items-center space-x-3">
            <Globe className="h-8 w-8 text-primary" />
            <div>
              <p className="text-sm text-muted">Active Sites</p>
              <p className="text-2xl font-bold">{mockSites.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg border shadow-card p-6">
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8 text-accent" />
            <div>
              <p className="text-sm text-muted">Avg. Rank Improvement</p>
              <p className="text-2xl font-bold">+20</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface rounded-lg border shadow-card p-6">
          <div className="flex items-center space-x-3">
            <TrendingUp className="h-8 w-8 text-primary" />
            <div>
              <p className="text-sm text-muted">Tracked URLs</p>
              <p className="text-2xl font-bold">5</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Sites Section */}
        <div>
          <h2 className="heading mb-4">Your Sites</h2>
          <div className="space-y-4">
            {mockSites.map((site) => (
              <MicrositePreview key={site.siteId} site={site} />
            ))}
            
            {mockSites.length === 0 && (
              <div className="bg-surface rounded-lg border border-dashed border-gray-300 p-8 text-center">
                <Globe className="h-12 w-12 text-muted mx-auto mb-4" />
                <h3 className="heading mb-2">No sites yet</h3>
                <p className="text-muted mb-4">Create your first marketing microsite to get started.</p>
                <Link to="/create-site">
                  <Button>Create Your First Site</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Rank Tracking Section */}
        <div>
          <h2 className="heading mb-4">Rank Performance</h2>
          <RankTrendChart 
            data={mockRankData} 
            title="Overall Ranking Trend"
          />
        </div>
      </div>
    </div>
  );
};