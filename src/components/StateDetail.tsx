import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, MapPin, Calendar } from 'lucide-react';
import { getStateData } from '../data/stateDetails';
import { usStates } from '../data/states';
import { StateDetail as StateDetailType } from '../types';
import PhotoGallery from './PhotoGallery';
import AdventureStory from './AdventureStory';
import RelatedStates from './RelatedStates';

const StateDetail = () => {
  const { stateCode } = useParams<{ stateCode: string }>();
  const [stateData, setStateData] = useState<StateDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!stateCode) {
      setError('No state specified');
      setLoading(false);
      return;
    }

    // Simulate API call to get state data
    const fetchData = async () => {
      setLoading(true);
      try {
        // This would be a real API call in a production app
        const data = await getStateData(stateCode);
        setStateData(data);
        setError(null);
      } catch {
        setError('State not found or no adventures recorded');
        setStateData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [stateCode]);

  if (loading) {
    return (
      <div className="page-width py-16 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-pine"></div>
        <p className="mt-4 text-muted">Loading adventure details...</p>
      </div>
    );
  }

  if (error || !stateData) {
    const state = usStates.find(item => item.code === stateCode?.toUpperCase());
    return (
      <div className="page-width py-16 text-center">
        <section className="panel mx-auto max-w-lg">
          <MapPin size={36} className="mx-auto mb-4 text-pine" aria-hidden />
          <h1 className="mb-3 font-serif text-4xl">{state?.name ?? 'Adventure not found'}</h1>
          <p className="mb-6 text-muted">
            {state ? 'We haven’t recorded a trip to this high point yet.' : 'Check the map for available trips.'}
          </p>
          <Link to="/" className="inline-flex items-center rounded-lg bg-pine px-5 py-3 font-semibold text-white hover:bg-ink">
            <ChevronLeft size={18} className="mr-1" />
            Back to the map
          </Link>
        </section>
      </div>
    );
  }

  document.title = `${stateData.name} Adventure | High Point Adventures`;

  return (
    <div className="page-width py-8">
      {/* Breadcrumb Navigation */}
      <nav className="mb-6 flex items-center text-sm">
        <Link to="/" className="text-pine hover:text-ink transition">Map</Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-muted font-medium">{stateData.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl bg-white border border-line overflow-hidden">
            {/* Hero Section */}
            <div
              className="h-64 sm:h-80 bg-cover bg-center relative"
              style={{ backgroundImage: `url(${stateData.heroImage})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h1 className="text-3xl md:text-4xl font-serif mb-2">
                  {stateData.name}
                </h1>
                <div className="flex items-center text-orange-100">
                  <Calendar size={16} className="mr-1" />
                  <span className="text-sm">{stateData.visitDate}</span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-5 leading-relaxed sm:p-8">
              <AdventureStory story={stateData.story} />

              {stateData.photos.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold tracking-tight mb-4 text-ink">Photo Gallery</h3>
                  <PhotoGallery photos={stateData.photos} />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Hike Details Card */}
          <div className="panel mb-6">
            <h3 className="text-xl font-semibold tracking-tight mb-4 text-ink">Hike Details</h3>
            <div className="space-y-3 text-ink">
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Name:</span>
                <span>{stateData.tallPoint}</span>
              </div>
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Visited:</span>
                <span>{stateData.visitDate}</span>
              </div>
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Weather:</span>
                <span>{stateData.weather}</span>
              </div>
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Elevation Gain:</span>
                <span>{stateData.elevationGain} ft</span>
              </div>
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Distance:</span>
                <span>{stateData.hikeLength} mi</span>
              </div>
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Hike Time:</span>
                <span>{stateData.hikeTime} min</span>
              </div>
            </div>
          </div>

          {/* High Point Details */}
          <div className="panel mb-6">
            <h3 className="text-xl font-semibold tracking-tight mb-4 text-ink">High Point Information</h3>
            <div className="space-y-3 text-ink">
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Elevation:</span>
                <span>{stateData.information.elevation} ft</span>
              </div>
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Elevation Rank:</span>
                <span>{stateData.information.elevationRank} of 50</span>
              </div>
              <div className="flex items-start">
                <span className="text-muted shrink-0 w-32">Location:</span>
                <span>{stateData.information.location}</span>
              </div>
            </div>
          </div>

          {/* Fun Trivia */}
          <div className="panel mb-6">
            <h3 className="text-xl font-semibold tracking-tight mb-4 text-ink">Fun Trivia</h3>
            <div className="space-y-3 text-ink">
              <div className="flex items-start">
                <span>{stateData.funtrivia}</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="panel mb-6">
            <h3 className="text-xl font-semibold tracking-tight mb-4 text-ink">Additional Links</h3>
            <div className="space-y-3 text-ink">
              <div className="flex items-start">
                <ul className="list-disc pl-5">
                  <li>
                    <a
                      href={stateData.links.highpointGuide}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pine underline hover:text-ink transition"
                    >
                      Highpoint Guide
                    </a>
                  </li>
                  <li>
                    <a
                      href={stateData.links.summitPost}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pine underline hover:text-ink transition"
                    >
                      Summit Post
                    </a>
                  </li>
                  <li>
                    <a
                      href={stateData.links.wikipedia}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pine underline hover:text-ink transition"
                    >
                      Wikipedia
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Map location */}
          <div className="panel mb-6">
            <h3 className="text-xl font-semibold tracking-tight mb-4 text-ink">Location</h3>
            <div className="rounded-lg overflow-hidden">
              <img
                src={stateData.mapImage}
                alt={`Map of ${stateData.name}`}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Related States */}
          <RelatedStates
            relatedStates={stateData.relatedStates ?? []}
          />
        </div>
      </div>
    </div>
  );
};

export default StateDetail;
