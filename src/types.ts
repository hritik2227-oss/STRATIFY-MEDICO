export interface PatientData {
  pregnancies: number;
  glucose: number;
  bloodPressure: number;
  skinThickness: number;
  insulin: number;
  bmi: number;
  diabetesPedigree: number;
  age: number;
  patientName?: string;
  patientId?: string;
}

export interface PredictionRecord extends PatientData {
  id: string;
  timestamp: string;
  lrScore: number;
  rfScore: number;
  xgbScore: number;
  mlpScore: number;
  consensusScore: number;
  riskCategory: "Low" | "Moderate" | "High";
  riskFactors: string[];
  recommendations: string[];
}

export interface ModelMetric {
  id: string;
  name: string;
  accuracy: number;
  f1: number;
  precision: number;
  recall: number;
  auc: number;
  status: string;
}

export interface RocPoint {
  fpr: number;
  tpr: number;
}

export interface FeatureImportancePoint {
  feature: string;
  weight: number;
}

export interface ConfusionMatrix {
  tp: number;
  fp: number;
  tn: number;
  fn: number;
}

export interface ModelInfo {
  metrics: ModelMetric[];
  rocCurves: {
    xgb: RocPoint[];
    rf: RocPoint[];
    mlp: RocPoint[];
    lr: RocPoint[];
  };
  featureImportance: {
    xgb: FeatureImportancePoint[];
    rf: FeatureImportancePoint[];
  };
  confusionMatrices: {
    xgb: ConfusionMatrix;
    rf: ConfusionMatrix;
    mlp: ConfusionMatrix;
    lr: ConfusionMatrix;
  };
}

export interface RiskDistribution {
  name: string;
  value: number;
  color: string;
}

export interface ScatterPoint {
  name: string;
  glucose: number;
  bmi: number;
  consensusScore: number;
  risk: string;
}

export interface GlucoseDistributionPoint {
  range: string;
  count: number;
}

export interface AnalyticsData {
  totalCount: number;
  riskDistribution: RiskDistribution[];
  averages: {
    age: number;
    glucose: number;
    bmi: number;
    diabetesPedigree: number;
  };
  scatters: ScatterPoint[];
  glucoseDistribution: GlucoseDistributionPoint[];
}
