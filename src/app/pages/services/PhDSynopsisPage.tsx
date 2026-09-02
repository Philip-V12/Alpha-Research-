import { BookOpen } from 'lucide-react';
import { TechnicalPageLayout } from '../../components/TechnicalPageLayout';

export function PhDSynopsisPage() {
  return (
    <TechnicalPageLayout
      title="PhD Synopsis Writing Service India"
      subtitle="Research Proposal & Synopsis Preparation for PhD Scholars"
      description="Expert PhD synopsis writing service in India — topic selection, research gap analysis, literature review, objectives, methodology design, and expected outcomes. Up to 2,500 words. iThenticate certified, zero plagiarism."
      icon={<BookOpen className="w-12 h-12 text-white" />}
      primaryKeywords={[
        'PhD synopsis writing service India',
        'PhD research proposal writing',
        'synopsis writing help India',
        'thesis synopsis writing service',
        'PhD proposal writing India',
        'research synopsis writing',
      ]}
      secondaryKeywords={[
        'research gap analysis',
        'research objectives writing',
        'methodology design PhD',
        'literature review for synopsis',
        'PhD topic selection help',
        'university synopsis approval',
        'synopsis writing for engineering PhD',
        'management PhD synopsis India',
        'medical PhD synopsis writing',
      ]}
      sections={[
        {
          title: 'PhD Synopsis Writing Service',
          content: 'Alpha Research offers expert PhD synopsis writing for scholars across all Indian universities and international institutions. Our service covers topic selection, research gap identification, comprehensive literature review, research questions, objectives, methodology design, and expected outcomes — delivered within 2,500 words with iThenticate plagiarism and AI detection reports.',
        },
        {
          title: 'Why Your Synopsis Matters',
          content: 'A well-crafted PhD synopsis is your gateway to doctoral registration. It must convincingly demonstrate research novelty, methodological soundness, and academic contribution. Our IIM & IIT alumni-led team has guided hundreds of scholars to successful synopsis approvals across engineering, management, medical, social sciences, and humanities.',
        },
      ]}
      relatedLinks={{
        title: 'Related Services',
        links: [
          { name: 'Full Thesis Writing', url: '/services/thesis-chapters' },
          { name: 'Research Methodology', url: '/services/research-methodology' },
          { name: 'Research Paper Writing', url: '/services/research-paper' },
          { name: 'Statistical Analysis', url: '/services/thesis-statistics' },
        ],
      }}
    />
  );
}
