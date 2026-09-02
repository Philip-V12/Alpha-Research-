import { FileText } from 'lucide-react';
import { TechnicalPageLayout } from '../../components/TechnicalPageLayout';

export function ThesisEditingPage() {
  return (
    <TechnicalPageLayout
      title="Thesis Editing & Proofreading Service India"
      subtitle="Professional Academic Language Editing for PhD & Masters"
      description="Expert thesis editing and proofreading service in India — grammar, language, structure, referencing, and formatting for PhD and Masters theses. Zero plagiarism, iThenticate certified, APA/MLA/IEEE formatting included."
      icon={<FileText className="w-12 h-12 text-white" />}
      primaryKeywords={[
        'thesis editing service India',
        'PhD thesis proofreading India',
        'academic editing service India',
        'dissertation editing proofreading',
        'thesis language editing India',
        'academic proofreading service',
      ]}
      secondaryKeywords={[
        'grammar correction thesis',
        'thesis formatting service',
        'APA MLA IEEE referencing',
        'plagiarism removal service',
        'zero AI content editing',
        'academic English editing India',
        'research paper editing service',
        'manuscript editing service',
        'iThenticate similarity report',
      ]}
      sections={[
        {
          title: 'Thesis Editing & Proofreading Services',
          content: 'Alpha Research provides comprehensive thesis editing and proofreading for PhD and Masters scholars across India, UAE, UK, and USA. We cover language and grammar correction, academic style improvement, structure and flow enhancement, reference and citation formatting (APA, MLA, IEEE, Harvard), and consistency checks — all with iThenticate plagiarism and AI detection reports.',
        },
        {
          title: 'What Our Editing Covers',
          content: 'Sentence-level grammar and syntax, paragraph coherence and flow, argument structure and logical consistency, subject-verb agreement, passive/active voice, academic tone, chapter-to-chapter consistency, bibliography and in-text citation formatting, plagiarism checking, and zero AI detection verification.',
        },
      ]}
      relatedLinks={{
        title: 'Related Services',
        links: [
          { name: 'Full Thesis Writing', url: '/services/thesis-chapters' },
          { name: 'LaTeX Formatting', url: '/formats/latex' },
          { name: 'APA & MLA Formats', url: '/formats/apa-mla' },
          { name: 'Journal Publication', url: '/services/journal-publication' },
        ],
      }}
    />
  );
}
