export type AvatarShape = 'circle' | 'squircle' | 'bean' | 'diamond' | 'ghost';
export type AvatarEyes = 'normal' | 'happy' | 'wink' | 'sad' | 'surprised' | 'dizzy';
export type AvatarMouth = 'smile' | 'laugh' | 'neutral' | 'frown' | 'surprised' | 'sad-open';

export interface AvatarConfig {
  shape: AvatarShape;
  eyes: AvatarEyes;
  mouth: AvatarMouth;
  color: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  avatar?: AvatarConfig;
}