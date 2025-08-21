import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Globe, Zap, TrendingUp, Target } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="container py-lg">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="display mb-6">
          Automate Your Marketing Site, Track Your SEO, and Beat the Competition
        </h1>
        <p className="text-xl text-muted mb-8 max-w-3xl mx-auto">
          Create professional marketing microsites in minutes, deploy them to Vercel with one click, 
          and track your rankings automatically. Built for marketers who want results, not hassle.
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/create-site">
            <Button size="lg" className="px-8">
              Create Your First Site
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="secondary" size="lg" className="px-8">
              View Pricing
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="display mb-4">Everything You Need to Dominate Search</h2>
          <p className="text-xl text-muted">
            Powerful features designed to get your marketing site live and tracked in minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-primary/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <h3 className="heading mb-2">MDX Microsite Generation</h3>
            <p className="text-muted">
              Generate professional 5-page marketing sites from your content. Homepage, about, features, contact, and blog - all optimized for conversion.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-accent/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Zap className="h-8 w-8 text-accent" />
            </div>
            <h3 className="heading mb-2">One-Click Vercel Deployment</h3>
            <p className="text-muted">
              Deploy your site to Vercel's lightning-fast global CDN with a single click. No configuration needed.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-primary/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <h3 className="heading mb-2">Weekly Rank Tracking</h3>
            <p className="text-muted">
              Automatically track your site's ranking for specific topics and keywords. Get insights delivered weekly.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-accent/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Target className="h-8 w-8 text-accent" />
            </div>
            <h3 className="heading mb-2">Competitor Analysis</h3>
            <p className="text-muted">
              Monitor competitor URLs and track their performance. Stay ahead of the competition with actionable insights.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 rounded-lg p-16 text-center">
        <h2 className="display mb-4">Ready to Dominate Your Market?</h2>
        <p className="text-xl text-muted mb-8">
          Join hundreds of marketers who are already using RankTrackr AI to grow their online presence.
        </p>
        <Link to="/create-site">
          <Button size="lg" className="px-8">
            Start Building Now
          </Button>
        </Link>
      </section>
    </div>
  );
};