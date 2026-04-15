'use client';

import { Marquee } from '@/components/ui/Marquee';

const TECH_STACK = [
  'SAP BTP',
  'Integration Suite',
  'CAP',
  'Kyma',
  'Cloud Foundry',
  'SAP AI Core',
  'SAPUI5',
  'Fiori Elements',
  'Event Mesh',
  'OData APIs',
  'S/4HANA',
  'SuccessFactors',
  'BTP Workzone',
  'ABAP',
  'SAP Build',
  'GenAI',
];

export function TechMarqueeSection() {
  return (
    <section className="py-10 border-y border-border overflow-hidden" aria-hidden>
      <Marquee items={TECH_STACK} speed={40} />
    </section>
  );
}
