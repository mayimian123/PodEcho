import { Podcast } from '../types';

type PodcastMetadata = Omit<Podcast, 'fullTranscript'> & {
    sourceUrl?: string;
};

let podcastCache: PodcastMetadata[] | null = null;

const loadPodcastMetadata = async (): Promise<PodcastMetadata[]> => {
    if (podcastCache) return podcastCache;

    const res = await fetch('/data/podcasts.json');
    if (!res.ok) throw new Error('Failed to fetch podcasts');
    podcastCache = await res.json();
    return podcastCache!;
};

export const getPodcasts = async (): Promise<Podcast[]> => {
    const podcasts = await loadPodcastMetadata();
    return podcasts.map((podcast) => ({ ...podcast, fullTranscript: '' }));
};

export const getPodcastById = async (id: string): Promise<Podcast> => {
    const podcasts = await loadPodcastMetadata();
    const podcast = podcasts.find((item) => item.id === id);
    if (!podcast) throw new Error('Podcast not found');

    const transcriptResponse = await fetch(`/data/transcripts/${encodeURIComponent(id)}.txt`);
    if (!transcriptResponse.ok) throw new Error('Failed to fetch transcript');

    return {
        ...podcast,
        fullTranscript: await transcriptResponse.text(),
    };
};
