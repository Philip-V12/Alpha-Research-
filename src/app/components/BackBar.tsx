import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft } from 'lucide-react';

/**
 * A slim "Back" bar shown below the header on every page except the home page.
 * Uses browser history to return to the previous page; if there's no history
 * (e.g. the visitor landed here directly), it falls back to the home page.
 */
export function BackBar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (pathname === '/') return null;

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="border-b border-gray-100 bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-teal-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>
    </div>
  );
}
