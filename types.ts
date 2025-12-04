export enum Category {
  ALL = 'All',
  THREE_D = '3D Generators',
  IMAGE = 'Image Generators',
  VIDEO = 'Video Generators',
  SOUND = 'Sound Generators',
  AI = 'A.I. Assistants'
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: Category;
  url: string;
  imageUrl: string;
  tags: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}