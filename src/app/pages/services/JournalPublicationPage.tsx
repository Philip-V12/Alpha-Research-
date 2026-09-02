import { Award } from 'lucide-react';
import { TechnicalPageLayout } from '../../components/TechnicalPageLayout';

export function JournalPublicationPage() {
  return (
    <TechnicalPageLayout
      title="Journal Publication Support India | Scopus SCI IEEE PubMed | Alpha Research"
      subtitle="End-to-End Manuscript Preparation & Submission for Indexed Journals"
      description="Expert journal publication support in India — journal selection, manuscript preparation, formatting, submission, and peer review response for Scopus, SCI, IEEE, PubMed, ABDC journals. Zero plagiarism, iThenticate certified."
      icon={<Award className="w-12 h-12 text-white" />}
      primaryKeywords={[
        'journal publication support India',
        'Scopus publication help India',
        'SCI journal publication India',
        'IEEE publication support',
        'how to publish in Scopus from India',
        'research paper publication service',
        'journal paper submission India',
        'academic journal publication help',
      ]}
      secondaryKeywords={[
        'PubMed publication support',
        'ABDC journal publication India',
        'manuscript preparation service India',
        'peer review response writing',
        'journal selection guidance',
        'impact factor journal publication',
        'UGC CARE journal publication',
        'SCI SCIE indexed journal India',
        'journal formatting service',
        'publication until acceptance support',
      ]}
      sections={[
        {
          title: 'Journal Publication Support Service in India',
          content: 'Alpha Research provides end-to-end journal publication support for PhD scholars, faculty, and researchers across India, UAE, UK, USA, and Australia. We guide you from journal selection to final acceptance — covering Scopus, SCI/SCIE, IEEE, PubMed, ABDC, UGC-CARE, and other reputed indexed journals. Every manuscript includes iThenticate plagiarism and AI detection reports.',
        },
        {
          title: 'Our Journal Publication Process',
          content: 'Step 1 — Journal selection based on your research domain and impact factor requirements. Step 2 — Manuscript preparation and structuring to journal guidelines. Step 3 — Language editing and formatting (IEEE, APA, MLA, Vancouver). Step 4 — Submission support and tracking. Step 5 — Peer review response drafting and resubmission until acceptance.',
        },
        {
          title: 'Indexed Journals We Support',
          content: 'Scopus-indexed journals across all disciplines, SCI/SCIE (Web of Science) high-impact journals, IEEE journals and conference proceedings, PubMed/MEDLINE biomedical journals, ABDC-listed business journals, UGC-CARE listed journals (India), and Springer, Elsevier, Wiley, Taylor & Francis publications.',
        },
      ]}
      relatedLinks={{
        title: 'Related Services',
        links: [
          { name: 'Scopus Journals', url: '/journals/scopus' },
          { name: 'SCI Journals', url: '/journals/sci' },
          { name: 'IEEE Journals', url: '/journals/ieee' },
          { name: 'Research Paper Writing', url: '/services/research-paper' },
          { name: 'Thesis Writing', url: '/services/thesis-chapters' },
        ],
      }}
    />
  );
}
