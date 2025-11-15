
import { createContext } from 'react';
import { type AvatarConfig } from '../types';

interface AppContextType {
  avatarConfig: AvatarConfig;
  logout: () => void;
  editAvatar: () => void;
}

export const AppContext = createContext<AppContextType>({
  avatarConfig: {
    shape: 'circle',
    eyes: 'normal',
    mouth: 'smile',
    color: 'bg-blue-400',
  },
  logout: () => {},
  editAvatar: () => {},
});
