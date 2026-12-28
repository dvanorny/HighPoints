import { useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="page-width py-16 flex flex-col items-center justify-center">
      <MapPin size={64} className="text-pine mb-4" />
      <h2 className="text-3xl font-serif mb-4">Page Not Found</h2>
      <p className="text-muted mb-8 text-center">
        Looks like you've wandered off the map! This destination doesn't exist.
      </p>
      <button
        onClick={() => navigate('/')}
        className="px-6 py-3 bg-pine text-white rounded-md hover:bg-ink transition shadow-md"
      >
        Back to the Map
      </button>
    </div>
  );
};

export default NotFound;