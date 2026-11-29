import React from 'react';
import { AiStoryPerson } from '../../../types/aiStory';
import { portraitOr } from '../../../utils/placeholderImage';

interface PersonAvatarProps {
  person: AiStoryPerson;
  className?: string;
  /** Kept for API compatibility; portraits always render as images now. */
  tone?: string;
}

/** Portrait if the story has one, otherwise the brand portrait placeholder. Never invents a likeness. */
export function PersonAvatar({ person, className = 'h-16 w-16' }: PersonAvatarProps) {
  return <img src={portraitOr(person.image)} alt={person.image ? person.name : ''} className={`shrink-0 rounded-full bg-crierlight object-cover ${className}`} />;
}