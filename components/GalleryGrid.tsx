'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { StoredMeme, getAllMemes, deleteMeme, blobToDataURL } from '@/lib/storage';
import { downloadFromBlob } from '@/lib/export';
import Modal from './Modal';

export interface ExampleMeme {
  id: string;
  thumbnail: string;
  fullImage: string;
  caption: string;
}

interface GalleryGridProps {
  exampleMemes?: ExampleMeme[];
  showCreateButton?: boolean;
}

export default function GalleryGrid({ exampleMemes = [], showCreateButton = true }: GalleryGridProps) {
  const [memes, setMemes] = useState<StoredMeme[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMeme, setSelectedMeme] = useState<StoredMeme | null>(null);
  const [selectedExample, setSelectedExample] = useState<ExampleMeme | null>(null);
  const [fullImageUrl, setFullImageUrl] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadMemes();
  }, []);

  const loadMemes = async () => {
    try {
      const storedMemes = await getAllMemes();
      setMemes(storedMemes);
    } catch (error) {
      console.error('Failed to load memes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMemeClick = async (meme: StoredMeme) => {
    setSelectedMeme(meme);
    setSelectedExample(null);
    try {
      const url = await blobToDataURL(meme.imageBlob);
      setFullImageUrl(url);
    } catch (error) {
      console.error('Failed to load full image:', error);
    }
  };

  const handleExampleClick = (example: ExampleMeme) => {
    setSelectedExample(example);
    setSelectedMeme(null);
    setFullImageUrl(example.fullImage);
  };

  const handleCloseModal = () => {
    setSelectedMeme(null);
    setSelectedExample(null);
    setFullImageUrl(null);
  };

  const handleDownload = async () => {
    if (selectedMeme) {
      await downloadFromBlob(selectedMeme.imageBlob, 'factory-cat-meme');
    } else if (selectedExample && fullImageUrl) {
      // For example memes, fetch the image and download as blob
      try {
        const response = await fetch(fullImageUrl);
        const blob = await response.blob();
        await downloadFromBlob(blob, 'factory-cat-meme');
      } catch {
        // Fallback to direct link download
        const link = document.createElement('a');
        link.href = fullImageUrl;
        link.download = 'factory-cat-meme.png';
        link.click();
      }
    }
  };

  const handleDelete = async () => {
    if (!selectedMeme) return;
    setDeleting(selectedMeme.id);
    try {
      await deleteMeme(selectedMeme.id);
      setMemes(memes.filter((m) => m.id !== selectedMeme.id));
      handleCloseModal();
    } catch (error) {
      console.error('Failed to delete meme:', error);
    } finally {
      setDeleting(null);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-text-muted text-sm">Loading...</div>
      </div>
    );
  }

  const hasContent = memes.length > 0 || exampleMemes.length > 0;

  if (!hasContent) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-6xl mb-4">🐱</div>
        <p className="text-white/50 mb-6">No memes yet</p>
        {showCreateButton && (
          <Link href="/create" className="btn-primary">
            Create your first meme
          </Link>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {/* User's saved memes first (newest) */}
        {memes.map((meme) => (
          <div
            key={meme.id}
            className="card overflow-hidden cursor-pointer group hover:shadow-card-hover hover:scale-[1.02] transition-all duration-300"
            onClick={() => handleMemeClick(meme)}
          >
            <div className="aspect-square relative overflow-hidden bg-black">
              <img
                src={meme.thumbnail}
                alt="Meme"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        ))}

        {/* Example memes after user memes */}
        {exampleMemes.map((example) => (
          <div
            key={example.id}
            className="card overflow-hidden cursor-pointer group hover:shadow-card-hover hover:scale-[1.02] transition-all duration-300"
            onClick={() => handleExampleClick(example)}
          >
            <div className="aspect-square relative overflow-hidden bg-black">
              <img
                src={example.thumbnail}
                alt={example.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        ))}
      </div>

      {/* Modal for user memes */}
      <Modal isOpen={!!selectedMeme} onClose={handleCloseModal}>
        {selectedMeme && (
          <div className="flex flex-col gap-4">
            <div className="aspect-square bg-black rounded-xl overflow-hidden border border-white/10">
              {fullImageUrl ? (
                <img src={fullImageUrl} alt="Full meme" className="w-full h-full object-contain" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/40 text-sm">
                  Loading...
                </div>
              )}
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={handleDownload} className="btn-primary">
                Download PNG
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting === selectedMeme.id}
                className="btn-danger"
              >
                {deleting === selectedMeme.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal for example memes */}
      <Modal isOpen={!!selectedExample} onClose={handleCloseModal}>
        {selectedExample && (
          <div className="flex flex-col gap-4">
            <div className="aspect-square bg-black rounded-xl overflow-hidden border border-white/10">
              <img src={selectedExample.fullImage} alt={selectedExample.caption} className="w-full h-full object-contain" />
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={handleDownload} className="btn-primary">
                Download PNG
              </button>
              <Link href="/create" className="btn-secondary" onClick={handleCloseModal}>
                Create Your Own
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
