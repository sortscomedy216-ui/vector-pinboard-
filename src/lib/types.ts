export interface Pin {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface Board {
  id: string;
  name: string;
  coverImage: string;
  pinCount: number;
}

export interface User {
  name: string;
  avatar: string;
}
