import { create } from 'zustand';
import { calculateDestination, calculatePredictionCorridor } from '../utils/liveTracking';

export type TrackStatus = 'ACTIVE' | 'LOST' | 'ARCHIVED';

export interface Track {
    id: string;
    lat: number;
    lng: number;
    heading: number;
    speedKmS: number;
    history: [number, number][];
    corridor: [number, number][];
    confidence: number;
    status: TrackStatus;
    lastSeen: string;
}

interface TrackState {
    tracks: Record<string, Track>;
    upsertTrack: (track: Partial<Track> & { id: string }) => void;
    updateTrackPosition: (id: string) => void;
    setTrackConfidence: (id: string, confidence: number) => void;
    setTrackStatus: (id: string, status: TrackStatus) => void;
    updateTracks: () => void;
    processFeedback: (id: string, sawIt: boolean) => void;
}

export const useTrackStore = create<TrackState>((set, get) => ({
    tracks: {
        'UAV-X': {
            id: 'UAV-X',
            lat: 21.01,
            lng: 105.78,
            heading: 45,
            speedKmS: 0.05,
            history: [],
            corridor: [],
            confidence: 100,
            status: 'ACTIVE',
            lastSeen: new Date().toISOString()
        }
    },

    upsertTrack: (trackData) => set((state) => ({
        tracks: {
            ...state.tracks,
            [trackData.id]: {
                ...(state.tracks[trackData.id] || {
                    history: [],
                    corridor: [],
                    confidence: 100,
                    status: 'ACTIVE',
                    lastSeen: new Date().toISOString()
                }),
                ...trackData,
                lastSeen: new Date().toISOString()
            }
        }
    })),

    updateTrackPosition: (id) => set((state) => {
        const track = state.tracks[id];
        if (!track || track.status !== 'ACTIVE') return state;

        const newPos = calculateDestination(track.lat, track.lng, track.speedKmS, track.heading);
        const newHistory = [...track.history, [track.lat, track.lng]].slice(-100);
        const newCorridor = calculatePredictionCorridor(newPos[0], newPos[1], track.heading, 10, 15);

        return {
            tracks: {
                ...state.tracks,
                [id]: {
                    ...track,
                    lat: newPos[0],
                    lng: newPos[1],
                    history: newHistory as [number, number][],
                    corridor: newCorridor as [number, number][],
                    lastSeen: new Date().toISOString()
                }
            }
        };
    }),

    setTrackConfidence: (id, confidence) => set((state) => ({
        tracks: {
            ...state.tracks,
            [id]: state.tracks[id] ? { ...state.tracks[id], confidence: Math.max(0, Math.min(100, confidence)) } : state.tracks[id]
        }
    })),

    setTrackStatus: (id, status) => set((state) => ({
        tracks: {
            ...state.tracks,
            [id]: state.tracks[id] ? { ...state.tracks[id], status } : state.tracks[id]
        }
    })),

    updateTracks: () => {
        const { tracks, updateTrackPosition } = get();
        Object.keys(tracks).forEach(id => {
            if (tracks[id].status === 'ACTIVE') {
                updateTrackPosition(id);
            }
        });
    },

    processFeedback: (id, sawIt) => set((state) => {
        const track = state.tracks[id];
        if (!track) return state;

        let newConfidence = track.confidence;
        if (sawIt) {
            newConfidence = Math.min(100, newConfidence + 5);
        } else {
            newConfidence = Math.max(0, newConfidence - 15); // Hạ mạnh nếu "Không thấy"
        }

        let newStatus = track.status;
        if (newConfidence <= 30) {
            newStatus = 'LOST';
        }
        if (newConfidence <= 5) {
            newStatus = 'ARCHIVED';
        }

        return {
            tracks: {
                ...state.tracks,
                [id]: {
                    ...track,
                    confidence: newConfidence,
                    status: newStatus as TrackStatus
                }
            }
        };
    })
}));
