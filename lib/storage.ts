import { get, set, del, keys, createStore } from 'idb-keyval';

export interface StoredMeme {
  id: string;
  createdAt: number;
  templateId: string;
  stageJson: string;
  imageBlob: Blob;
  thumbnail: string;
}

// Create a custom store for our memes
const memeStore = createStore('factory-cat-memes', 'memes');

export async function saveMeme(meme: StoredMeme): Promise<void> {
  await set(meme.id, meme, memeStore);
}

export async function getMeme(id: string): Promise<StoredMeme | undefined> {
  return get(id, memeStore);
}

export async function deleteMeme(id: string): Promise<void> {
  await del(id, memeStore);
}

export async function getAllMemes(): Promise<StoredMeme[]> {
  const allKeys = await keys(memeStore);
  const memes: StoredMeme[] = [];
  
  for (const key of allKeys) {
    const meme = await get(key, memeStore);
    if (meme) {
      memes.push(meme as StoredMeme);
    }
  }
  
  // Sort by creation date, newest first
  return memes.sort((a, b) => b.createdAt - a.createdAt);
}

export async function clearAllMemes(): Promise<void> {
  const allKeys = await keys(memeStore);
  for (const key of allKeys) {
    await del(key, memeStore);
  }
}

// Helper to convert Blob to DataURL for display
export function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Helper to convert DataURL to Blob for storage
export function dataURLToBlob(dataURL: string): Blob {
  const arr = dataURL.split(',');
  const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/png';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}
