export type FeedbackMessage = {
  id: string;
  name: string;
  text: string;
  time: string;
  replied?: boolean;
};

export const DEFAULT_FEEDBACK: FeedbackMessage[] = [];
