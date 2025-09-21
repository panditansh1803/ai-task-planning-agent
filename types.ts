
export interface Activity {
  time: string;
  description: string;
  details?: string;
}

export interface Day {
  day: number;
  title: string;
  weather: string;
  activities: Activity[];
}

export interface Plan {
  title: string;
  location: string;
  duration: string;
  summary: string;
  dailyPlan: Day[];
}

export interface GroundingChunk {
  web: {
    uri: string;
    title: string;
  };
}

export interface HistoryEntry {
  id: string;
  goal: string;
  plan: Plan;
  sources: GroundingChunk[];
  timestamp: string;
}
