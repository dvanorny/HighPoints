import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { RelatedState } from '../types';

interface RelatedStatesProps {
  relatedStates: RelatedState[];
}

const RelatedStates = ({ relatedStates }: RelatedStatesProps) => {
  if (!relatedStates.length) return null;

  return (
    <div className="panel">
      <h3 className="text-xl font-semibold tracking-tight mb-4 text-ink">Related Trips</h3>
      <div className="space-y-3">
        {relatedStates.map((state) => (
          <Link
            key={state.code}
            to={`/state/${state.code}`}
            className="flex items-center py-2 rounded-md hover:bg-paper transition group"
          >
            <div className="flex-shrink-0 mr-3">
              <div className="w-16 h-14 rounded-md overflow-hidden">
                <img
                  src={state.thumbnail}
                  alt={state.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            </div>
            <div className="flex-grow">
              <h4 className="font-medium text-ink group-hover:text-pine transition">
                {state.name}
              </h4>
              <p className="text-sm text-muted flex items-center">
                <MapPin size={12} className="mr-1" />
                {state.relation}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedStates;