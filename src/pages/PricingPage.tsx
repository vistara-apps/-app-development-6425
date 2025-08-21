import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Check, Globe, TrendingUp, Zap } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$29',
      description: 'Perfect for getting started',
      features: [
        '1 tracked topic/competitor',
        '5-page microsite generation',
        'One-click Vercel deployment',
        'Weekly rank tracking',
        'Basic analytics dashboard',
        'Email support',
      ],
      popular: false,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$79',
      description: 'Best for growing businesses',
      features: [
        '5 tracked topics/competitors',
        'Unlimited microsite generation',
        'One-click Vercel deployment',
        'Weekly rank tracking',
        'Advanced analytics & insights',
        'Priority email support',
        'Custom domain setup',
        'SEO optimization tips',
      ],
      popular: true,
    },
    {
      id: 'business',
      name: 'Business',
      price: '$199',
      description: 'For serious marketers',
      features: [
        'Unlimited tracked topics/competitors',
        'Unlimited microsite generation',
        'One-click Vercel deployment',
        'Daily rank tracking',
        'Advanced analytics & insights',
        'Priority support + phone',
        'Custom domain setup',
        'White-label options',
        'API access',
        'Team collaboration',
      ],
      popular: false,
    },
  ];

  const handleSubscribe = async (planId: string, price: string) => {
    setSelectedPlan(planId);
    try {
      await createSession(price);
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (paid) {
    return (
      <div className="container py-lg">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
            <Check className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="display mb-4">Welcome to RankTrackr AI! 🎉</h1>
          <p className="text-xl text-muted mb-8">
            Your subscription is now active. Start creating your first marketing microsite and tracking your rankings.
          </p>
          <div className="flex justify-center space-x-4">
            <Button onClick={() => window.location.href = '/create-site'}>
              Create Your First Site
            </Button>
            <Button variant="secondary" onClick={() => window.location.href = '/dashboard'}>
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-lg">
      <div className="text-center mb-16">
        <h1 className="display mb-4">Choose Your Plan</h1>
        <p className="text-xl text-muted">
          Start tracking your SEO success and beating the competition today
        </p>
      </div>

      {/* Features Overview */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="text-center">
          <div className="bg-primary/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Globe className="h-8 w-8 text-primary" />
          </div>
          <h3 className="heading mb-2">Instant Site Creation</h3>
          <p className="text-muted">
            Generate professional marketing microsites with AI in minutes, not hours.
          </p>
        </div>
        
        <div className="text-center">
          <div className="bg-accent/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Zap className="h-8 w-8 text-accent" />
          </div>
          <h3 className="heading mb-2">Lightning Deployment</h3>
          <p className="text-muted">
            Deploy to Vercel's global CDN with one click. No configuration needed.
          </p>
        </div>
        
        <div className="text-center">
          <div className="bg-primary/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <TrendingUp className="h-8 w-8 text-primary" />
          </div>
          <h3 className="heading mb-2">Automated Tracking</h3>
          <p className="text-muted">
            Track your rankings and monitor competitors automatically every week.
          </p>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-surface rounded-lg border shadow-card p-8 ${
              plan.popular ? 'border-primary ring-2 ring-primary/20' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}
            
            <div className="text-center mb-6">
              <h3 className="heading mb-2">{plan.name}</h3>
              <p className="text-muted mb-4">{plan.description}</p>
              <div className="flex items-center justify-center">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted ml-2">/month</span>
              </div>
            </div>
            
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button
              className="w-full"
              variant={plan.popular ? 'primary' : 'secondary'}
              onClick={() => handleSubscribe(plan.id, plan.price)}
              disabled={selectedPlan === plan.id}
            >
              {selectedPlan === plan.id ? 'Processing...' : `Subscribe to ${plan.name}`}
            </Button>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-20 max-w-3xl mx-auto">
        <h2 className="display text-center mb-12">Frequently Asked Questions</h2>
        
        <div className="space-y-8">
          <div>
            <h3 className="heading mb-2">Can I change my plan later?</h3>
            <p className="text-muted">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle.
            </p>
          </div>
          
          <div>
            <h3 className="heading mb-2">Do you offer refunds?</h3>
            <p className="text-muted">
              We offer a 14-day money-back guarantee. If you're not satisfied, we'll refund your purchase.
            </p>
          </div>
          
          <div>
            <h3 className="heading mb-2">How accurate is the rank tracking?</h3>
            <p className="text-muted">
              Our tracking uses advanced algorithms to monitor search rankings across multiple data centers for accuracy.
            </p>
          </div>
          
          <div>
            <h3 className="heading mb-2">Can I deploy to platforms other than Vercel?</h3>
            <p className="text-muted">
              Currently we support Vercel deployment. Support for other platforms like Netlify is coming soon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};