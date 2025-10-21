'use client';

import { Rocket, Server, GitBranch, Layers, RefreshCw } from 'lucide-react';
import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { pitchDeckData } from '../lib/data';

export function Features() {
  const icons = [Rocket, Server, GitBranch, Layers, RefreshCw];

  return (
    <Section id="features">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
          Core Features
        </h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          A fully automated DevOps experience, enabling teams to deploy, monitor, and scale with minimal effort
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pitchDeckData.features.map((feature, index) => {
          const Icon = icons[index];
          return (
            <Card key={index} delay={index * 0.1}>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl mb-4 shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
