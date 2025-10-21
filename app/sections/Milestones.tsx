'use client';

import { CheckCircle, Calendar } from 'lucide-react';
import { Section } from '../components/Section';
import { Card } from '../components/Card';
import { pitchDeckData } from '../lib/data';

export function Milestones() {
  return (
    <Section id="milestones">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-6">
          <Calendar className="w-12 h-12 text-primary-600" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
          Our Journey
        </h2>
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          From inception to market leadership
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 transform md:-translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-8">
            {pitchDeckData.milestones.map((milestone, index) => (
              <Card
                key={index}
                delay={index * 0.1}
                className={`relative hover:scale-105 transition-transform ${
                  index % 2 === 0 ? 'md:ml-auto md:mr-0' : 'md:mr-auto md:ml-0'
                } md:w-[calc(50%-2rem)] ml-16`}
              >
                {/* Timeline dot */}
                <div className="absolute -left-[4.5rem] md:-left-[1.5rem] top-1/2 transform -translate-y-1/2 md:left-auto md:right-auto">
                  <div className={`w-4 h-4 rounded-full bg-primary-600 border-4 border-white shadow-lg ${
                    index % 2 === 0 ? 'md:-left-[2.5rem]' : 'md:-right-[2.5rem]'
                  } absolute`} />
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-lg">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-bold text-primary-600 mb-2">{milestone.year}</p>
                    <p className="text-gray-800 font-medium">{milestone.achievement}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
