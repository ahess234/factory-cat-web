import Konva from 'konva';
import { v4 as uuidv4 } from 'uuid';
import { saveMeme, dataURLToBlob, StoredMeme } from './storage';
import { CANVAS_SIZE } from './templates';

export interface ExportOptions {
  stage: Konva.Stage;
  templateId: string;
}

// Export the meme as a high-resolution PNG
export function exportAsPNG(stage: Konva.Stage): string {
  return stage.toDataURL({
    pixelRatio: 2, // 2048x2048 for sharpness
    mimeType: 'image/png',
  });
}

// Generate a thumbnail for the gallery
export function generateThumbnail(stage: Konva.Stage): string {
  return stage.toDataURL({
    pixelRatio: 0.25, // 256x256 thumbnail
    mimeType: 'image/png',
  });
}

// Download the meme as a PNG file
export function downloadPNG(stage: Konva.Stage, filename: string = 'factory-cat-meme'): void {
  const dataURL = exportAsPNG(stage);
  const link = document.createElement('a');
  link.download = `${filename}-${Date.now()}.png`;
  link.href = dataURL;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Save the meme to IndexedDB
export async function saveMemeToGallery(options: ExportOptions): Promise<StoredMeme> {
  const { stage, templateId } = options;
  
  // Generate full image and thumbnail
  const fullImageDataURL = exportAsPNG(stage);
  const thumbnailDataURL = generateThumbnail(stage);
  
  // Convert full image to Blob for efficient storage
  const imageBlob = dataURLToBlob(fullImageDataURL);
  
  // Serialize the stage for re-editing capability
  const stageJson = stage.toJSON();
  
  const meme: StoredMeme = {
    id: uuidv4(),
    createdAt: Date.now(),
    templateId,
    stageJson,
    imageBlob,
    thumbnail: thumbnailDataURL,
  };
  
  await saveMeme(meme);
  
  return meme;
}

// Download from a stored meme's blob
export async function downloadFromBlob(blob: Blob, filename: string = 'factory-cat-meme'): Promise<void> {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `${filename}-${Date.now()}.png`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Calculate responsive scale factor for canvas display
export function calculateScaleFactor(containerWidth: number): number {
  const maxWidth = Math.min(containerWidth, CANVAS_SIZE);
  return maxWidth / CANVAS_SIZE;
}
