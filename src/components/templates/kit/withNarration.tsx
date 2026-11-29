import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { NarrationProvider } from '../../../contexts/NarrationContext';
import { NarrationText } from './NarrationText';

interface Options {
  /** Render the read-along text under the template. Off for templates that already show every line. */
  transcript?: boolean;
  /** Add a Read aloud button to the text panel (for templates without their own play button). */
  control?: boolean;
}

/** Gives an audio template real narration (device voice) plus on-screen text for screen readers. */
export function withNarration(Component: React.ComponentType<TemplateProps>, { transcript = true, control = false }: Options = {}) {
  function Narrated({ story }: TemplateProps) {
    const lines = story.media.transcript.length ? story.media.transcript : story.body;
    return (
      <NarrationProvider lines={lines} seconds={story.media.seconds}>
        <Component story={story} />
        {transcript && <NarrationText control={control} />}
      </NarrationProvider>);

  }
  Narrated.displayName = `withNarration(${Component.displayName ?? Component.name})`;
  return Narrated;
}