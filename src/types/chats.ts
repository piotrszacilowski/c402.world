export type ChatHistoryItem = {
  id: string;
  content: {
    text: string;
    source: string;
  };
  createdAt: Date;
  roomId: string;
};

/**
 * Dto object passed between React Components
 */
export type Message = {
  role: string;
  content: string;
  analysis: undefined | AnalysisObject;
  flowOfThoughts: MessageResponse[];
  yieldAnalysis?: YieldAnalysisResponse;
};

/**
 * Response from Api (Legacy format)
 */
export type MessageResponse = {
  user: string;
  text: string | AnalysisObject;
  action: string;
};

/**
 * New API Response format for yield analysis
 */
export type YieldAnalysisResponse = {
  question: string;
  function_called: string;
  parameters_used: Record<string, unknown>;
  analysis: string;
  raw_data_summary: string;
  top_pools: PoolData[];
};

export type PoolData = {
  protocol: string;
  pool: string;
  chain: string;
  apy: number;
  tvl: number;
  symbol: string;
};

export function isAnalysisObject(text: string | AnalysisObject): text is AnalysisObject {
  return (text as AnalysisObject).analysis !== undefined;
}

export type AnalysisObject = {
  analysis: {
    final_assessment: string;
    key_points: string;
    kol_sentiment_analysis: string;
    market_metrics_analysis: string;
    source_documents:SourceDocumentItem[];
    trading_recommendation:{
      extracted:{
        action: string;
        reason: string;
        risk_level: string;
      }
      text: string;
    }
  };
  chain: string;
}

type SourceDocumentItem = {
  content: string;
  source: string;
  type: string;
}
