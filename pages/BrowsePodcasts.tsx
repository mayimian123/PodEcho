import React, { useEffect, useMemo, useState } from 'react';
import { NavBar } from '../components/NavBar';
import { getPodcasts } from '../services/podcastService';
import { Podcast } from '../types';
import { Play, Clock, Calendar, Search, Library, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BrowsePodcasts: React.FC = () => {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selectedHost, setSelectedHost] = useState('All');

  useEffect(() => {
    getPodcasts()
      .then((items) => {
        setPodcasts(items);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError('The podcast library could not be loaded. Check that the local backend is running on port 3000.');
      })
      .finally(() => setLoading(false));
  }, []);

  const hosts = useMemo(() => {
    return ['All', ...Array.from(new Set(podcasts.map((podcast) => podcast.host).filter(Boolean)))];
  }, [podcasts]);

  const filteredPodcasts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return podcasts.filter((podcast) => {
      const matchesHost = selectedHost === 'All' || podcast.host === selectedHost;
      const searchableText = `${podcast.title} ${podcast.description} ${podcast.host}`.toLowerCase();
      return matchesHost && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [podcasts, query, selectedHost]);

  if (loading) {
    return (
      <div className="min-h-screen bg-parchment pt-16 flex items-center justify-center">
        <div className="text-center">
          <Library className="w-10 h-10 mx-auto mb-4 text-toffee-brown animate-pulse" />
          <p className="text-deep-space-blue font-serif">Loading the learning library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment pt-16">
      <NavBar />

      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-10">
        <div className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-deep-space-blue mb-4">Podcast Memory Library</h1>
              <p className="max-w-2xl text-slate-grey leading-relaxed">
                A small, curated demo set for turning long-form podcast listening into highlights, deep reflection, and exportable learning reports.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white border border-platinum rounded-lg px-4 py-3">
                <div className="font-serif text-2xl font-bold text-deep-space-blue">{podcasts.length}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-grey">Episodes</div>
              </div>
              <div className="bg-white border border-platinum rounded-lg px-4 py-3">
                <div className="font-serif text-2xl font-bold text-deep-space-blue">{hosts.length - 1}</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-grey">Shows</div>
              </div>
              <div className="bg-white border border-platinum rounded-lg px-4 py-3">
                <div className="font-serif text-2xl font-bold text-deep-space-blue">AI</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-grey">Reflect</div>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="mb-8 bg-white border border-platinum rounded-lg p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <label className="relative flex-1 min-w-[240px] lg:flex-none lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-grey" size={18} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, show, or topic"
                className="w-full rounded-lg border border-platinum bg-white py-3 pl-10 pr-4 text-sm text-deep-space-blue outline-none focus:border-toffee-brown focus:ring-2 focus:ring-toffee-brown/20"
              />
            </label>
            <div className="host-filter-scroll flex gap-2 overflow-x-auto pb-1 pr-4">
              {hosts.map((host) => (
                <button
                  key={host}
                  onClick={() => setSelectedHost(host)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    selectedHost === host
                      ? 'border-toffee-brown bg-toffee-brown text-white'
                      : 'border-platinum bg-white text-slate-grey hover:border-toffee-brown/40 hover:text-deep-space-blue'
                  }`}
                >
                  {host}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredPodcasts.length === 0 ? (
          <div className="bg-white border border-platinum rounded-lg px-6 py-16 text-center">
            <Library className="w-10 h-10 mx-auto mb-4 text-platinum" />
            <h2 className="font-serif text-2xl font-bold text-deep-space-blue mb-2">No matching episodes</h2>
            <p className="text-slate-grey">Try a different keyword or show filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {filteredPodcasts.map((podcast) => (
            <Link key={podcast.id} to={`/podcast/${podcast.id}`} className="group block">
              <div className="bg-white border border-platinum rounded-lg p-5 flex flex-col md:flex-row gap-5 hover:border-toffee-brown/40 hover:shadow-md transition-all">
                <div className="shrink-0">
                  <img
                    src={podcast.imageUrl}
                    alt={podcast.title}
                    className="w-full md:w-28 md:h-28 object-cover rounded-lg group-hover:opacity-90 transition-opacity"
                  />
                </div>
                <div className="flex flex-col justify-center flex-1">
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-toffee-brown">{podcast.host}</div>
                  <h3 className="text-xl font-bold text-deep-space-blue mb-2 group-hover:text-toffee-brown transition-colors leading-snug">
                    {podcast.title}
                  </h3>
                  <p className="text-slate-grey mb-4 line-clamp-2">
                    {podcast.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-slate-grey uppercase tracking-wider font-medium">
                    <div className="flex items-center gap-1">
                      <Clock size={14} /> {podcast.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} /> {podcast.date}
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex items-center pr-4">
                  <div className="w-10 h-10 rounded-full border border-toffee-brown flex items-center justify-center text-toffee-brown group-hover:bg-toffee-brown group-hover:text-white transition-all">
                    <Play size={18} fill="currentColor" />
                  </div>
                </div>
              </div>
            </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
