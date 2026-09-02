import { FileText } from 'lucide-react';
import { TechnicalPageLayout } from '../../components/TechnicalPageLayout';

export function ResearchPaperPage() {
  return (
    <TechnicalPageLayout
      title="Research Paper Writing Service India | Scopus SCI IEEE | Alpha Research"
      subtitle="Zero Plagiarism, Zero AI Research Papers for Indexed Journals"
      description="Expert research paper writing service in India for Scopus, SCI, IEEE, PubMed, and ABDC indexed journals. Original content, zero plagiarism, zero AI detection, iThenticate certified. Topic selection to submission support."
      icon={<FileText className="w-12 h-12 text-white" />}
      primaryKeywords={[
        'research paper writing service India',
        'journal paper writing India',
        'Scopus paper writing service',
        'SCI paper writing India',
        'IEEE paper writing service',
        'academic paper writing India',
        'scientific paper writing service',
        'research article writing India',
      ]}
      secondaryKeywords={[
        'zero plagiarism research paper India',
        'zero AI research paper writing',
        'iThenticate certified paper',
        'PubMed paper writing service',
        'ABDC journal paper writing',
        'manuscript preparation service',
        'journal paper submission support',
        'research paper topic selection',
        'literature review for research paper',
        'data analysis research paper India',
      ]}
      sections={[
        {
          title: 'Research Paper Writing Service in India',
          content: 'Alpha Research delivers expert research paper writing for PhD scholars, faculty, and postgraduate students across India and internationally. Every paper is 100% original, written by domain experts, zero plagiarism verified, and zero AI detection certified — with iThenticate similarity and AI index reports included. We cover all indexed journals: Scopus, SCI/SCIE, IEEE, PubMed, ABDC, UGC-CARE, and more.',
        },
        {
          title: 'What Our Research Paper Writing Covers',
          content: 'Research topic identification and gap analysis, abstract and keywords, introduction and background, comprehensive literature review, research methodology, data collection and analysis, results and discussion, conclusion and future scope, complete referencing (IEEE, APA, MLA, Harvard, Vancouver), and journal-specific formatting.',
        },
        {
          title: 'Domains We Cover',
          content: 'Engineering (Mechanical, Civil, Computer Science, Electronics, Electrical), Management (Finance, HR, Marketing, Operations, Strategy), Medical Sciences (MD, MS, Dentistry), Pharmacy, Nursing, Social Sciences, Economics, Mathematics, Computer Applications, Biotechnology — and all interdisciplinary research areas.',
        },
      ]}
      relatedLinks={{
        title: 'Related Services',
        links: [
          { name: 'Journal Publication Support', url: '/services/journal-publication' },
          { name: 'Scopus Journals', url: '/journals/scopus' },
          { name: 'SCI Journals', url: '/journals/sci' },
          { name: 'IEEE Journals', url: '/journals/ieee' },
          { name: 'Thesis Writing', url: '/services/thesis-chapters' },
        ],
      }}
    />
  );
}
