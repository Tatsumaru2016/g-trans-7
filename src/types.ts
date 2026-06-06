/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationNode {
  id: string;
  name: string;
  position: [number, number, number]; // Vector3 coordinates
  color: string;
  size: number;
}

export interface ConnectionLine {
  id: string;
  from: [number, number, number];
  to: [number, number, number];
  progress: number;
  speed: number;
  color: string;
  language: string;
  text: string;
}

export interface SceneMilestone {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  scaleLabel: string;
  nodesCount: string;
  linkIntegrity: string;
}

export interface LiveLog {
  id: string;
  timestamp: string;
  source: string;
  destination: string;
  originalText: string;
  translatedText: string;
  languageFrom: string;
  languageTo: string;
}
