import { LineChart } from 'lucide-react';
import { TechnicalPageLayout } from '../../components/TechnicalPageLayout';

export function ThesisStatisticsPage() {
  return (
    <TechnicalPageLayout
      title="Statistical Analysis for PhD Thesis India"
      subtitle="Expert SPSS, MATLAB, R & Python Analysis for Research"
      description="Professional statistical analysis service for PhD thesis and dissertations in India. SPSS, AMOS, MATLAB, R, Python — descriptive & inferential analysis, regression, ANOVA, SEM — with iThenticate reports and zero plagiarism."
      icon={<LineChart className="w-12 h-12 text-white" />}
      primaryKeywords={[
        'statistical analysis for PhD thesis India',
        'thesis statistics help',
        'SPSS analysis for thesis India',
        'MATLAB analysis service',
        'data analysis for PhD India',
        'R analysis for research',
        'thesis data analysis service India',
      ]}
      secondaryKeywords={[
        'regression analysis thesis',
        'ANOVA analysis help India',
        'SEM AMOS analysis',
        'factor analysis service',
        'quantitative analysis PhD',
        'descriptive statistics thesis',
        'inferential statistics help',
        'Python data analysis research',
        'publication quality tables figures',
        'PhD statistics support India',
      ]}
      sections={[
        {
          title: 'Statistical Analysis Services for PhD Thesis',
          content: 'Alpha Research provides complete statistical analysis support for PhD and Masters thesis scholars across India, UAE, UK, USA, and Australia. Our expert statisticians handle data collection, cleaning, coding, and analysis using SPSS, AMOS, MATLAB, R, and Python — delivering publication-quality tables, figures, and written interpretation for your thesis chapters.',
        },
        {
          title: 'Statistical Techniques We Cover',
          content: 'Descriptive statistics, regression analysis (linear, logistic, multiple), ANOVA / MANOVA, factor analysis, SEM (AMOS), correlation, reliability analysis (Cronbach alpha), chi-square tests, t-tests, cluster analysis, and more — across engineering, management, medical, social sciences, and nursing.',
        },
        {
          title: 'Why Choose Alpha Research for Thesis Statistics',
          content: 'Zero plagiarism guarantee, iThenticate AI and similarity index reports included, expert interpretation in plain academic language, and 24/7 WhatsApp support. Our statisticians hold PhD qualifications and have supported hundreds of scholars across India and internationally.',
        },
      ]}
      relatedLinks={{
        title: 'Related Services',
        links: [
          { name: 'SPSS Analysis', url: '/tools/spss' },
          { name: 'MATLAB Analysis', url: '/tools/matlab' },
          { name: 'Full Thesis Writing', url: '/services/thesis-chapters' },
          { name: 'Research Paper Writing', url: '/services/research-paper' },
        ],
      }}
    />
  );
}
