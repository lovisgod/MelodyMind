import { 
  type User, 
  type InsertUser,
  type Playlist,
  type InsertPlaylist,
  type Track,
  type InsertTrack,
  type PlaylistTrack,
  type InsertPlaylistTrack,
  type UserPreferences,
  type InsertUserPreferences
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Playlist methods
  getPlaylists(): Promise<Playlist[]>;
  getPlaylist(id: string): Promise<Playlist | undefined>;
  createPlaylist(playlist: InsertPlaylist): Promise<Playlist>;
  updatePlaylist(id: string, updates: Partial<InsertPlaylist>): Promise<Playlist>;
  deletePlaylist(id: string): Promise<void>;

  // Track methods
  getTracks(): Promise<Track[]>;
  getTrack(id: string): Promise<Track | undefined>;
  getTrackByYoutubeId(youtubeId: string): Promise<Track | undefined>;
  createTrack(track: InsertTrack): Promise<Track>;
  updateTrack(id: string, updates: Partial<InsertTrack>): Promise<Track>;
  deleteTrack(id: string): Promise<void>;

  // Playlist-Track relationship methods
  getPlaylistTracks(playlistId: string): Promise<(PlaylistTrack & { track: Track })[]>;
  addTrackToPlaylist(playlistTrack: InsertPlaylistTrack): Promise<PlaylistTrack>;
  removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void>;
  updateTrackPosition(playlistId: string, trackId: string, position: number): Promise<void>;

  // User preferences methods
  getUserPreferences(userId?: string): Promise<UserPreferences | undefined>;
  updateUserPreferences(preferences: InsertUserPreferences): Promise<UserPreferences>;

  // Search methods
  searchTracks(query: string): Promise<Track[]>;
  searchPlaylists(query: string): Promise<Playlist[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private playlists: Map<string, Playlist>;
  private tracks: Map<string, Track>;
  private playlistTracks: Map<string, PlaylistTrack>;
  private userPreferences: Map<string, UserPreferences>;

  constructor() {
    this.users = new Map();
    this.playlists = new Map();
    this.tracks = new Map();
    this.playlistTracks = new Map();
    this.userPreferences = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Playlist methods
  async getPlaylists(): Promise<Playlist[]> {
    return Array.from(this.playlists.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getPlaylist(id: string): Promise<Playlist | undefined> {
    return this.playlists.get(id);
  }

  async createPlaylist(insertPlaylist: InsertPlaylist): Promise<Playlist> {
    const id = randomUUID();
    const playlist: Playlist = {
      id,
      name: insertPlaylist.name,
      description: insertPlaylist.description ?? null,
      aiGenerated: insertPlaylist.aiGenerated ?? false,
      isLiked: insertPlaylist.isLiked ?? false,
      isDownloaded: insertPlaylist.isDownloaded ?? false,
      thumbnail: insertPlaylist.thumbnail ?? null,
      aiQuery: insertPlaylist.aiQuery ?? null,
      createdAt: new Date(),
      lastPlayed: null
    };
    this.playlists.set(id, playlist);
    return playlist;
  }

  async updatePlaylist(id: string, updates: Partial<InsertPlaylist>): Promise<Playlist> {
    const playlist = this.playlists.get(id);
    if (!playlist) {
      throw new Error(`Playlist with id ${id} not found`);
    }
    const updatedPlaylist = { ...playlist, ...updates };
    this.playlists.set(id, updatedPlaylist);
    return updatedPlaylist;
  }

  async deletePlaylist(id: string): Promise<void> {
    this.playlists.delete(id);
    // Remove all playlist-track relationships
    Array.from(this.playlistTracks.entries()).forEach(([key, pt]) => {
      if (pt.playlistId === id) {
        this.playlistTracks.delete(key);
      }
    });
  }

  // Track methods
  async getTracks(): Promise<Track[]> {
    return Array.from(this.tracks.values()).sort((a, b) => 
      new Date(b.addedAt!).getTime() - new Date(a.addedAt!).getTime()
    );
  }

  async getTrack(id: string): Promise<Track | undefined> {
    return this.tracks.get(id);
  }

  async getTrackByYoutubeId(youtubeId: string): Promise<Track | undefined> {
    return Array.from(this.tracks.values()).find(track => track.youtubeId === youtubeId);
  }

  async createTrack(insertTrack: InsertTrack): Promise<Track> {
    const id = randomUUID();
    const track: Track = {
      id,
      title: insertTrack.title,
      artist: insertTrack.artist,
      album: insertTrack.album ?? null,
      duration: insertTrack.duration,
      url: insertTrack.url,
      thumbnail: insertTrack.thumbnail ?? null,
      youtubeId: insertTrack.youtubeId,
      isLiked: insertTrack.isLiked ?? false,
      isDownloaded: insertTrack.isDownloaded ?? false,
      addedAt: new Date()
    };
    this.tracks.set(id, track);
    return track;
  }

  async updateTrack(id: string, updates: Partial<InsertTrack>): Promise<Track> {
    const track = this.tracks.get(id);
    if (!track) {
      throw new Error(`Track with id ${id} not found`);
    }
    const updatedTrack = { ...track, ...updates };
    this.tracks.set(id, updatedTrack);
    return updatedTrack;
  }

  async deleteTrack(id: string): Promise<void> {
    this.tracks.delete(id);
    // Remove all playlist-track relationships
    Array.from(this.playlistTracks.entries()).forEach(([key, pt]) => {
      if (pt.trackId === id) {
        this.playlistTracks.delete(key);
      }
    });
  }

  // Playlist-Track relationship methods
  async getPlaylistTracks(playlistId: string): Promise<(PlaylistTrack & { track: Track })[]> {
    const relationships = Array.from(this.playlistTracks.values())
      .filter(pt => pt.playlistId === playlistId)
      .sort((a, b) => a.position - b.position);

    return relationships.map(pt => {
      const track = this.tracks.get(pt.trackId);
      if (!track) {
        throw new Error(`Track with id ${pt.trackId} not found`);
      }
      return { ...pt, track };
    });
  }

  async addTrackToPlaylist(insertPlaylistTrack: InsertPlaylistTrack): Promise<PlaylistTrack> {
    const id = randomUUID();
    const playlistTrack: PlaylistTrack = {
      ...insertPlaylistTrack,
      id,
      addedAt: new Date()
    };
    this.playlistTracks.set(id, playlistTrack);
    return playlistTrack;
  }

  async removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void> {
    Array.from(this.playlistTracks.entries()).forEach(([key, pt]) => {
      if (pt.playlistId === playlistId && pt.trackId === trackId) {
        this.playlistTracks.delete(key);
      }
    });
  }

  async updateTrackPosition(playlistId: string, trackId: string, position: number): Promise<void> {
    Array.from(this.playlistTracks.entries()).forEach(([key, pt]) => {
      if (pt.playlistId === playlistId && pt.trackId === trackId) {
        pt.position = position;
        this.playlistTracks.set(key, pt);
      }
    });
  }

  // User preferences methods
  async getUserPreferences(userId?: string): Promise<UserPreferences | undefined> {
    // For simplicity, return first preferences or undefined
    return Array.from(this.userPreferences.values())[0];
  }

  async updateUserPreferences(insertPreferences: InsertUserPreferences): Promise<UserPreferences> {
    const id = randomUUID();
    const preferences: UserPreferences = {
      id,
      favoriteGenres: insertPreferences.favoriteGenres ?? null,
      favoriteArtists: insertPreferences.favoriteArtists ?? null,
      recentQueries: insertPreferences.recentQueries ?? null,
      aiPersonality: insertPreferences.aiPersonality ?? "friendly",
      preferredLanguage: insertPreferences.preferredLanguage ?? "en",
      updatedAt: new Date()
    };
    this.userPreferences.set(id, preferences);
    return preferences;
  }

  // Search methods
  async searchTracks(query: string): Promise<Track[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.tracks.values()).filter(track => 
      track.title.toLowerCase().includes(lowerQuery) ||
      track.artist.toLowerCase().includes(lowerQuery) ||
      track.album?.toLowerCase().includes(lowerQuery)
    );
  }

  async searchPlaylists(query: string): Promise<Playlist[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.playlists.values()).filter(playlist => 
      playlist.name.toLowerCase().includes(lowerQuery) ||
      playlist.description?.toLowerCase().includes(lowerQuery)
    );
  }
}

export const storage = new MemStorage();
