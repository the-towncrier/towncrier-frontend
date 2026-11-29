import { StoryRequest } from '../types/story';

export const popularRequests: StoryRequest[] = [
{ id: 'r1', text: 'What was Lagos actually like in the 1960s?', votes: 1284, status: 'Researching', type: 'Place' },
{ id: 'r2', text: 'The story of Fela and the Kalakuta Republic', votes: 1102, status: 'Requested', type: 'Person' },
{ id: 'r3', text: 'How did the Benin Bronzes leave Benin City?', votes: 947, status: 'In production', type: 'Event' },
{ id: 'r4', text: 'The first Nigerian team at the Olympics', votes: 612, status: 'Requested', type: 'Event' },
{ id: 'r5', text: 'Who were the Brazilian returnees of Lagos?', votes: 538, status: 'Researching', type: 'Culture' },
{ id: 'r6', text: 'The history of the Kano city walls', votes: 401, status: 'Requested', type: 'Place' }];


export const requestPrompts = [
"I've always wanted to know what Lagos was like in the 1960s.",
"Tell the story of the women involved in the Aba Women's War.",
'How did Nollywood become so big?',
"What was FESTAC '77 actually like?"];


export const requestTypes = ['Event', 'Person', 'Place', 'Culture'];

export const REQUEST_MIN_FEE = 5000;

export const requestFeePresets = [5000, 10000, 25000, 50000];

export const feeCovers = ['First archive search', 'Source & fact check', 'A researcher’s feasibility note'];