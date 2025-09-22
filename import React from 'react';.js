import React from 'react';
import { Button } from '@/components/ui/button';
import { Mic, Brain, Zap, Shield, Sparkles, MessageSquare } from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';
import VoiceDemo from '@/components/VoiceDemo';
import aiHeroImage from '@/assets/ai-hero-image.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                <span className="gradient-text">Hyperion</span>
                <br />
                <span className="text-foreground">AI Voice Assistant</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Meet Hyperion, the future of voice interaction. Experience advanced AI with 
                natural conversations, instant responses, and intelligent understanding.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                <Mic className="w-6 h-6" />
                Try It Now
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="mt-16 max-w-3xl mx-auto">
            <img 
              src={aiHeroImage} 
              alt="Hyperion AI Voice Assistant Technology" 
              className="w-full h-auto rounded-2xl shadow-elegant"
            />
          </div>
        </div>
      </section>

      {/* Voice Demo Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Experience the Power
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Try Hyperion right here, right now. No setup required.
            </p>
          </div>
          
          <VoiceDemo />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Why Choose Hyperion?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technology meets intuitive design for the ultimate voice experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Brain className="w-8 h-8" />}
              title="Advanced AI"
              description="Powered by state-of-the-art language models for natural, context-aware conversations."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Lightning Fast"
              description="Ultra-low latency responses ensure smooth, real-time voice interactions."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Privacy First"
              description="Your conversations are secure with end-to-end encryption and data protection."
            />
            <FeatureCard
              icon={<Sparkles className="w-8 h-8" />}
              title="Adaptive Learning"
              description="Learns from your preferences to provide increasingly personalized assistance."
            />
            <FeatureCard
              icon={<MessageSquare className="w-8 h-8" />}
              title="Multi-Modal"
              description="Seamlessly switch between voice and text for the most convenient interaction."
            />
            <FeatureCard
              icon={<Mic className="w-8 h-8" />}
              title="Natural Speech"
              description="Advanced voice synthesis creates human-like, expressive responses."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to Transform Your Voice Experience?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of users already experiencing the future of AI voice technology.
            </p>
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              Get Started Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
