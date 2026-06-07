export interface PlayerStats {
  age: number;
  heightCm: number;
  position: "Attack" | "Midfield" | "Defender" | "Goalkeeper";
  subPosition: string;
  foot: "right" | "left" | "both";
  highestMv: number;
  totalApps: number;
  totalGoals: number;
  totalAssists: number;
  avgMins: number;
  yellowCards: number;
  redCards: number;
  seasons: number;
}

export interface PlayerAttributes {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physicality: number;
}

export interface PredictionResult {
  success: boolean;
  model_name: string;
  metrics: {
    r2: number;
    mae_eur: number;
  };
  prediction: {
    valueM: number;
    valueEur: number;
    categoryBadge: string;
    rating: number;
    attributes: PlayerAttributes;
    pros: string[];
    cons: string[];
    scoutCommentary: string;
    scoutingReport: string;
  };
}
