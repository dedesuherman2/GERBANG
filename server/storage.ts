import {
  users,
  videos,
  podcasts,
  merchandise,
  playlists,
  type User,
  type UpsertUser,
  type Video,
  type Podcast,
  type Merchandise,
  type Playlist,
  type InsertPlaylist,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Content operations
  getVideos(): Promise<Video[]>;
  getPodcasts(): Promise<Podcast[]>;
  getMerchandise(): Promise<Merchandise[]>;
  getUserPlaylists(userId: string): Promise<Playlist[]>;
  createPlaylist(playlist: InsertPlaylist): Promise<Playlist>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Content operations
  async getVideos(): Promise<Video[]> {
    return await db.select().from(videos);
  }

  async getPodcasts(): Promise<Podcast[]> {
    return await db.select().from(podcasts);
  }

  async getMerchandise(): Promise<Merchandise[]> {
    return await db.select().from(merchandise);
  }

  async getUserPlaylists(userId: string): Promise<Playlist[]> {
    return await db.select().from(playlists).where(eq(playlists.userId, userId));
  }

  async createPlaylist(playlist: InsertPlaylist): Promise<Playlist> {
    const [newPlaylist] = await db
      .insert(playlists)
      .values(playlist)
      .returning();
    return newPlaylist;
  }
}

export const storage = new DatabaseStorage();
