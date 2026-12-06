'use client';

import { Hero } from '@/components/hero';
import { Story } from '@/components/story';
import { WorkSection } from '@/components/work-section';
import { Skills } from '@/components/skills';
import { Certifications } from '@/components/certifications';
import { Contact } from '@/components/contact';
import { Gateway } from '@/components/gateway';
import { PersonalWorld } from '@/components/personal-world';
import { useWorld } from '@/components/world';

const professionalSkills = ['agentic', 'kore', 'integrations', 'fullstack', 'cloud', 'ways'] as const;

export function HomeSwitch() {
  const { world } = useWorld();

  if (world === 'personal') return <PersonalWorld />;

  if (world === 'professional') {
    return (
      <main>
        <Hero />
        <Story />
        <WorkSection />
        <Skills groupIds={professionalSkills} />
        <Certifications />
        <Contact />
      </main>
    );
  }

  return <Gateway />;
}
