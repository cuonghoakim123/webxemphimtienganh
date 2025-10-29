// Subtitle Parser Utility
import { SubtitleCue } from '@/types';

// Parse WebVTT subtitle format
export const parseVTT = (vttText: string): SubtitleCue[] => {
  const cues: SubtitleCue[] = [];
  const lines = vttText.split('\n');
  
  let i = 0;
  // Skip WEBVTT header
  while (i < lines.length && !lines[i].includes('-->')) {
    i++;
  }

  while (i < lines.length) {
    const line = lines[i].trim();
    
    // Look for timestamp line
    if (line.includes('-->')) {
      const [startStr, endStr] = line.split('-->').map(s => s.trim());
      const start = parseTimestamp(startStr);
      const end = parseTimestamp(endStr);
      
      // Collect text lines
      i++;
      const textLines: string[] = [];
      while (i < lines.length && lines[i].trim() !== '') {
        textLines.push(lines[i].trim());
        i++;
      }
      
      if (textLines.length > 0) {
        cues.push({
          start,
          end,
          text: textLines.join('\n'),
        });
      }
    }
    i++;
  }
  
  return cues;
};

// Parse SRT subtitle format
export const parseSRT = (srtText: string): SubtitleCue[] => {
  const cues: SubtitleCue[] = [];
  const blocks = srtText.split(/\n\s*\n/);
  
  for (const block of blocks) {
    const lines = block.trim().split('\n');
    if (lines.length < 3) continue;
    
    // Line 0: sequence number
    // Line 1: timestamps
    // Line 2+: text
    const timestampLine = lines[1];
    if (timestampLine.includes('-->')) {
      const [startStr, endStr] = timestampLine.split('-->').map(s => s.trim());
      const start = parseTimestamp(startStr.replace(',', '.'));
      const end = parseTimestamp(endStr.replace(',', '.'));
      
      const text = lines.slice(2).join('\n');
      
      cues.push({ start, end, text });
    }
  }
  
  return cues;
};

// Convert timestamp string to seconds
const parseTimestamp = (timestamp: string): number => {
  const parts = timestamp.split(':');
  if (parts.length === 3) {
    const hours = parseInt(parts[0]);
    const minutes = parseInt(parts[1]);
    const seconds = parseFloat(parts[2]);
    return hours * 3600 + minutes * 60 + seconds;
  } else if (parts.length === 2) {
    const minutes = parseInt(parts[0]);
    const seconds = parseFloat(parts[1]);
    return minutes * 60 + seconds;
  }
  return 0;
};

// Get current subtitle based on time
export const getCurrentSubtitle = (
  cues: SubtitleCue[],
  currentTime: number
): SubtitleCue | null => {
  for (const cue of cues) {
    if (currentTime >= cue.start && currentTime <= cue.end) {
      return cue;
    }
  }
  return null;
};

// Extract words from subtitle text (remove HTML tags, special chars)
export const extractWords = (text: string): string[] => {
  // Remove HTML tags
  const cleanText = text.replace(/<[^>]*>/g, '');
  
  // Extract words (letters, numbers, hyphens, apostrophes)
  const words = cleanText.match(/[a-zA-Z'-]+/g) || [];
  
  return words.filter(word => word.length > 1);
};

// Format time to HH:MM:SS
export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

// Download subtitle file content
export const downloadSubtitle = async (url: string): Promise<string> => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch subtitle');
    return await response.text();
  } catch (error) {
    console.error('Error downloading subtitle:', error);
    throw error;
  }
};
