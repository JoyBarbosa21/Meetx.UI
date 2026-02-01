export interface ProfileMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatarUrl?: string;
  bio?: string;

  roles: {
    user: boolean;
    host: boolean;
  };

  media: ProfileMedia[];
}