
import React from 'react';

export type Theme = 'System' | 'Dark' | 'Light';
export type LayoutMode = 'Compact' | 'Spacious';
export type ModelMode = 'Flash' | 'Pro' | 'Reasoning' | 'Ollama';
// Added AIProvider type for platform routing
export type AIProvider = 'Gemini' | 'Grok' | 'OpenRouter' | 'DeepSeek' | 'Ollama';

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: number;
  agent?: string;
  status?: 'sending' | 'sent' | 'delivered' | 'read';
  groundingMetadata?: any;
  // Added image property for visual messages
  image?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  preview: string;
  updatedAt: number;
  messages: Message[];
  // Added optional participants and system instructions for sessions
  participants?: string[];
  systemInstruction?: string;
}

export interface AppSettings {
  theme: Theme;
  layoutMode: LayoutMode;
  accentColor: string;
  language: string;
  voice: string;
  creativity: number;
  memoryDepth: number;
  factCheck: boolean;
  roastMode: boolean;
  customInstructions: string;
  // Added optional nested settings used by components
  general?: {
    theme: Theme;
    accentColor: string;
    language: string;
    voice: string;
  };
  brain?: {
    creativity_level: number;
    memory_depth: number;
    fact_check: boolean;
    thinking_power?: string;
  };
  personalization?: {
    custom_instructions: string;
    roast_mode: boolean;
    knowledgeGraph?: KnowledgeGraph;
  };
  developer?: DeveloperSettings;
  data?: {
    save_history: boolean;
  };
  notifications?: any;
  parental?: any;
  memory_config?: any;
}

export enum ViewMode {
  Chat = 'CHAT',
  Settings = 'SETTINGS',
  Hub = 'HUB',
  Marketplace = 'MARKETPLACE',
  // Added missing view modes
  Projects = 'PROJECTS',
  WriteForMe = 'WRITE_FOR_ME',
  GroupChat = 'GROUP_CHAT',
  Auth = 'AUTH',
  JoinPreview = 'JOIN_PREVIEW',
  Search = 'SEARCH',
  Library = 'LIBRARY',
  Workflows = 'WORKFLOWS'
}

// Added author, category, and createdAt to GPT interface
export interface GPT {
  id: string;
  name: string;
  description: string;
  author: string;
  icon: string;
  systemInstruction: string;
  category?: string;
  createdAt?: number;
}

// Added LibraryItem interface
export interface LibraryItem {
  id: string;
  type: 'image' | 'chat' | 'doc';
  content: string;
  title: string;
  date: number;
}

// Added DeveloperSettings interface
export interface DeveloperSettings {
  debug_mode: boolean;
  primary_provider: string;
  openrouter_key?: string;
}

// Added AppDefinition interface for appsService
export interface AppDefinition {
  app_id: string;
  display_name: string;
  logo_icon: string;
  description: string;
  color: string;
  auth_type: 'apiKey' | 'oauth2';
  oauth: {
    client_id: string;
    auth_url: string;
    token_url: string;
    scopes: string[];
  };
  actions: {
    name: string;
    description: string;
    method: string;
    endpoint: string;
    params: {
      name: string;
      type: string;
      required: boolean;
      description: string;
    }[];
  }[];
}

// Added AppConnection interface for appsService
export interface AppConnection {
  user_id: string;
  app_id: string;
  access_token: string;
  refresh_token: string;
  expires_at: number;
  scope: string[];
  updated_at: number;
  connected_email?: string;
}

// Added CanvasState interface for Canvas component
export interface CanvasState {
  isOpen: boolean;
  content: string;
  language: string;
  title?: string;
}

// Added WeaviateSettings interface for weaviateService
export interface WeaviateSettings {
  enabled: boolean;
  endpoint: string;
  admin_key: string;
  viewer_key: string;
  index_name: string;
}

// Added Review interface for AI Tools Hub
export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: number;
}

// Added AITool interface for AI Tools Hub
export interface AITool {
  id: string;
  tool_name: string;
  category: string;
  sub_category: string;
  description: string;
  website: string;
  tool_type: string;
  free_or_paid: string;
  login_required: string;
  difficulty_score: number;
  api_available: string;
  tags: string[];
  thumbnail?: string;
  avg_rating?: number;
  reviews?: Review[];
  sample_preview?: string;
  pricing?: string;
  features?: string[];
  performance?: string;
}

// Added WorkflowNode interface for AI Tools Hub
export interface WorkflowNode {
  toolId: string;
  toolName: string;
  order: number;
  status?: string;
  connectionLabel?: string;
  errorMessage?: string;
}

// Added AgentWorkflow interface for AgentWorkflows component
export interface AgentWorkflow {
  id: string;
  name: string;
  trigger: string;
  status: string;
  steps: WorkflowStep[];
  lastRun?: number;
  description?: string;
}

// Added WorkflowStep interface for AgentWorkflows component
export interface WorkflowStep {
  id: string;
  action: string;
  params: any;
  label?: string;
  status?: string;
}

// Added MemoryFact interface for memoryService
export interface MemoryFact {
  id: string;
  key: string;
  value: string;
  timestamp: number;
  confidence: number;
}

// Added KnowledgeGraph interface for graphService
export interface KnowledgeGraph {
  nodes: { id: string; label: string }[];
  edges: { source: string; target: string; relation: string }[];
}

// Added CommandOption interface for ChatArea component
export interface CommandOption {
  command: string;
  description: string;
  icon: React.ElementType;
}

// Added SidebarItemProps interface
export interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
  active?: boolean;
  isSubItem?: boolean;
  badge?: string;
}

// Added getColorVariants helper function for UI components
export const getColorVariants = (color: string = 'Blue') => {
  switch (color) {
    case 'Green': return { bg: 'bg-green-600', bgHover: 'hover:bg-green-500', text: 'text-green-600', ring: 'focus:ring-green-500', bgLight: 'bg-green-500/10' };
    case 'Purple': return { bg: 'bg-purple-600', bgHover: 'hover:bg-purple-500', text: 'text-purple-600', ring: 'focus:ring-purple-500', bgLight: 'bg-purple-500/10' };
    case 'Orange': return { bg: 'bg-orange-500', bgHover: 'hover:bg-orange-400', text: 'text-orange-500', ring: 'focus:ring-orange-500', bgLight: 'bg-purple-500/10' };
    default: return { bg: 'bg-blue-600', bgHover: 'hover:bg-blue-500', text: 'text-blue-600', ring: 'focus:ring-blue-500', bgLight: 'bg-blue-500/10' };
  }
};
