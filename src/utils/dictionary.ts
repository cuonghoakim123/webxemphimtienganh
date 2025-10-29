// Dictionary Utility - Fetch word definitions from Free Dictionary API
import axios from 'axios';
import { DictionaryResponse } from '@/types';

const DICTIONARY_API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

export const lookupWord = async (word: string): Promise<DictionaryResponse | null> => {
  try {
    const response = await axios.get(`${DICTIONARY_API_URL}${word.toLowerCase()}`);
    if (response.data && response.data.length > 0) {
      return response.data[0] as DictionaryResponse;
    }
    return null;
  } catch (error) {
    console.error('Error looking up word:', error);
    return null;
  }
};

export const getWordDefinition = (data: DictionaryResponse): string => {
  if (data.meanings && data.meanings.length > 0) {
    const firstMeaning = data.meanings[0];
    if (firstMeaning.definitions && firstMeaning.definitions.length > 0) {
      return firstMeaning.definitions[0].definition;
    }
  }
  return 'No definition found';
};

export const getWordPhonetic = (data: DictionaryResponse): string | undefined => {
  if (data.phonetic) return data.phonetic;
  if (data.phonetics && data.phonetics.length > 0) {
    return data.phonetics[0].text;
  }
  return undefined;
};

export const getWordAudio = (data: DictionaryResponse): string | undefined => {
  if (data.phonetics && data.phonetics.length > 0) {
    for (const phonetic of data.phonetics) {
      if (phonetic.audio) return phonetic.audio;
    }
  }
  return undefined;
};

export const getWordExample = (data: DictionaryResponse): string | undefined => {
  if (data.meanings && data.meanings.length > 0) {
    for (const meaning of data.meanings) {
      if (meaning.definitions && meaning.definitions.length > 0) {
        for (const definition of meaning.definitions) {
          if (definition.example) return definition.example;
        }
      }
    }
  }
  return undefined;
};
