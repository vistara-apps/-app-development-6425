import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { InputWithLabel } from '../components/ui/InputWithLabel';
import { RankTrendChart } from '../components/ui/RankTrendChart';
import { Plus, Target, Globe, TrendingUp } from 'lucide-react';

export const TrackingPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTrack, setNewTrack] = useState({
    url: '',
    type: 'topic',
    keywords: '',
  });

  // Mock tracking data
  const trackedUrls = [
    {
      id: '1',
      url: 'my-awesome-startup.vercel.app',
      type: 'topic',
      keywords: 'startup marketing tools',
      currentRank: 25,
      lastWeekRank: 28,
      trend: 'up',
    },
    {
      id: '2',
      url: 'competitor-site.com',
      type: 'competitor',
      keywords: 'marketing automation',
      currentRank: 15,
      lastWeekRank: 12,
      trend: 'down',
    },
  ];

  const rankData = [
    { date: '2024-01-01', rank: 45 },
    { date: '2024-01-08', rank: 38 },
    { date: '2024-01-15', rank: 32 },
    { date: '2024-01-22', rank: 28 },
    { date: '2024-01-29', rank: 25 },
  ];

  const handleAddTracking = () => {
    // In production, this would save to Supabase
    console.log('Adding tracking for:', newTrack);
    setShowAddForm(false);
    setNewTrack({ url: '', type: 'topic', keywords: '' });
  };

  return (
    <div className="container py-lg">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="display mb-2">Rank Tracking</h1>
          <p className="text-muted">Monitor your site's performance and competitor rankings</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Tracking</span>
        </Button>
      </div>

      {/* Add New Tracking Form */}
      {showAddForm && (
        <div className="bg-surface rounded-lg border shadow-card p-6 mb-8">
          <h2 className="heading mb-4">Add New Tracking</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <InputWithLabel
              label="URL to Track"
              placeholder="example.com or competitor-site.com"
              value={newTrack.url}
              onChange={(e) => setNewTrack({ ...newTrack, url: e.target.value })}
            />
            
            <div>
              <label className="text-sm font-medium text-text block mb-2">
                Tracking Type
              </label>
              <select
                className="flex h-10 w-full rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                value={newTrack.type}
                onChange={(e) => setNewTrack({ ...newTrack, type: e.target.value })}
              >
                <option value="topic">My Site - Topic Tracking</option>
                <option value="competitor">Competitor URL</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <InputWithLabel
                label="Keywords/Topics"
                placeholder="marketing automation, SEO tools, etc."
                value={newTrack.keywords}
                onChange={(e) => setNewTrack({ ...newTrack, keywords: e.target.value })}
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <Button variant="secondary" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddTracking}>
              Start Tracking
            </Button>
          </div>
        </div>
      )}

      {/* Tracked URLs */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {trackedUrls.map((track) => (
          <div key={track.id} className="bg-surface rounded-lg border shadow-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                {track.type === 'topic' ? (
                  <Globe className="h-5 w-5 text-primary" />
                ) : (
                  <Target className="h-5 w-5 text-accent" />
                )}
                <span className="text-sm font-medium text-muted">
                  {track.type === 'topic' ? 'My Site' : 'Competitor'}
                </span>
              </div>
              <div className={`flex items-center space-x-1 text-sm ${
                track.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendingUp className={`h-4 w-4 ${track.trend === 'down' ? 'rotate-180' : ''}`} />
                <span>{Math.abs(track.currentRank - track.lastWeekRank)}</span>
              </div>
            </div>
            
            <h3 className="font-semibold mb-2 truncate">{track.url}</h3>
            <p className="text-sm text-muted mb-4">{track.keywords}</p>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted">Current Rank</p>
                <p className="text-2xl font-bold">#{track.currentRank}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted">Last Week</p>
                <p className="text-lg">#{track.lastWeekRank}</p>
              </div>
            </div>
          </div>
        ))}
        
        {trackedUrls.length === 0 && (
          <div className="lg:col-span-3 bg-surface rounded-lg border border-dashed border-gray-300 p-8 text-center">
            <Target className="h-12 w-12 text-muted mx-auto mb-4" />
            <h3 className="heading mb-2">No tracking setup yet</h3>
            <p className="text-muted mb-4">Add your first URL to start tracking rankings automatically.</p>
            <Button onClick={() => setShowAddForm(true)}>
              Add Your First Track
            </Button>
          </div>
        )}
      </div>

      {/* Rank Chart */}
      {trackedUrls.length > 0 && (
        <RankTrendChart 
          data={rankData} 
          title="Ranking Performance Over Time"
        />
      )}
    </div>
  );
};