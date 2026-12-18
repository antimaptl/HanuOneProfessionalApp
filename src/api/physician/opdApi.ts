import { episodesApi, EpisodeDetail, CreateEpisodePayload, EpisodeVitalsPayload, EpisodeDiagnosisPayload } from './episodesApi';

export * from './episodesApi';

export const opdApi = {
  ...episodesApi,
};

export default opdApi;
