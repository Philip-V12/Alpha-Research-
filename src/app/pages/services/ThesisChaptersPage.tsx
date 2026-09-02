import { BookOpen } from 'lucide-react';
import { TechnicalPageLayout } from '../../components/TechnicalPageLayout';

export function ThesisChaptersPage() {
  return (
    <TechnicalPageLayout
      title="Thesis Writing Service India | PhD Thesis Help | Alpha Research"
      subtitle="Complete PhD & Masters Thesis Writing — All Chapters"
      description="Best thesis writing service in India by IIM & IIT alumni. Complete PhD and Masters thesis — all chapters, statistical analysis, zero plagiarism, iThenticate certified. Up to 15,000 words. Serving scholars across India, UAE, UK, USA."
      icon={<BookOpen className="w-12 h-12 text-white" />}
      primaryKeywords={[
        'thesis writing service India',
        'best thesis writing service India',
        'PhD thesis help India',
        'thesis writing experts India',
        'PhD thesis writing service',
        'Masters thesis writing India',
        'full thesis writing service',
        'dissertation writing service India',
      ]}
      secondaryKeywords={[
        'introduction chapter writing',
        'literature review chapter',
        'research methodology chapter',
        'results and analysis chapter',
        'discussion chapter thesis',
        'thesis conclusion writing',
        'zero plagiarism thesis India',
        'zero AI detection thesis',
        'iThenticate report thesis',
        'chapter wise thesis delivery',
        'engineering thesis writing India',
        'management thesis writing India',
        'medical thesis help India',
      ]}
      sections={[
        {
          title: 'Best Thesis Writing Service in India',
          content: 'Alpha Research is one of India\'s most trusted thesis writing services, led by IIM & IIT alumni. We deliver complete PhD and Masters thesis support — from introduction to conclusion — covering all chapters with subject-specific expert writers. Every thesis includes statistical analysis, zero plagiarism guarantee, and iThenticate AI and similarity index certificates.',
        },
        {
          title: 'What Our Thesis Writing Service Covers',
          content: 'Chapter 1 (Introduction & Background), Chapter 2 (Literature Review), Chapter 3 (Research Methodology), Chapter 4 (Data Collection, Analysis & Results), Chapter 5 (Discussion & Findings), Chapter 6 (Conclusion & Recommendations), References & Bibliography — all formatted to your university guidelines (APA, MLA, IEEE, Harvard, or custom).',
        },
        {
          title: 'Domains & Subjects We Cover',
          content: 'Engineering (Mechanical, Civil, Computer Science, Electronics, Electrical, Aerospace), Management (MBA, Finance, HR, Marketing, Operations), Medical (MD, MS, MDS), Pharmacy, Nursing, Social Sciences, Mathematics, Computer Applications, and more — across all major Indian universities and international institutions.',
        },
      ]}
      relatedLinks={{
        title: 'Related Services',
        links: [
          { name: 'PhD Synopsis Writing', url: '/services/phd-synopsis' },
          { name: 'Statistical Analysis', url: '/services/thesis-statistics' },
          { name: 'Thesis Editing', url: '/services/thesis-editing' },
          { name: 'Journal Publication', url: '/services/journal-publication' },
        ],
      }}
    />
  );
}
