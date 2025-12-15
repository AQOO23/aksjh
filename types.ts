export interface User {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  bio?: string;
  followers: number;
  following: number;
  postsCount: number;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: Comment[];
  isLiked: boolean; // Local state for the current user
  isSaved: boolean;
  timestamp: string;
}

export interface NavigationItem {
  name: string;
  icon: React.ComponentType<any>;
  path: string;
}