'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Stage, Layer, Image, Text, Rect } from 'react-konva';
import Konva from 'konva';
import { MemeState, CANVAS_SIZE, FONT_FAMILY } from '@/lib/templates';

interface MemeEditorProps {
  memeState: MemeState;
  onStateChange: (state: MemeState) => void;
  stageRef: React.MutableRefObject<Konva.Stage | null>;
}

function useImage(url: string): [HTMLImageElement | null, boolean] {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) {
      setImage(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = url;

    img.onload = () => {
      setImage(img);
      setLoading(false);
    };

    img.onerror = () => {
      setImage(null);
      setLoading(false);
    };

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [url]);

  return [image, loading];
}

export default function MemeEditor({ memeState, onStateChange, stageRef }: MemeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const internalStageRef = useRef<Konva.Stage>(null);
  const [scale, setScale] = useState(1);
  const [templateImage] = useImage(memeState.templateImage);

  // Sync internal ref to external ref
  useEffect(() => {
    if (internalStageRef.current) {
      stageRef.current = internalStageRef.current;
    }
  });

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const maxWidth = Math.min(containerWidth, 700);
        const newScale = Math.min(maxWidth / CANVAS_SIZE, 1);
        setScale(newScale);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handleBubbleDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      onStateChange({
        ...memeState,
        speechBubble: { ...memeState.speechBubble, x: e.target.x(), y: e.target.y() },
      });
    },
    [memeState, onStateChange]
  );

  const handleLabelDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      onStateChange({
        ...memeState,
        factoryLabel: { ...memeState.factoryLabel, x: e.target.x(), y: e.target.y() },
      });
    },
    [memeState, onStateChange]
  );

  return (
    <div ref={containerRef} className="w-full max-w-[700px]">
      <div className="checkerboard rounded-lg p-3 border border-border">
        <div className="rounded overflow-hidden shadow-card">
          <Stage
            ref={internalStageRef}
            width={CANVAS_SIZE}
            height={CANVAS_SIZE}
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              width: CANVAS_SIZE * scale,
              height: CANVAS_SIZE * scale,
            }}
          >
            {/* Template Layer */}
            <Layer>
              {templateImage ? (
                <Image image={templateImage} width={CANVAS_SIZE} height={CANVAS_SIZE} />
              ) : (
                <Rect width={CANVAS_SIZE} height={CANVAS_SIZE} fill="#e5e5e5" />
              )}
            </Layer>

            {/* Factory Label */}
            <Layer>
              <Text
                x={memeState.factoryLabel.x}
                y={memeState.factoryLabel.y}
                text={memeState.factoryLabel.text}
                fontSize={memeState.factoryLabel.fontSize}
                fontFamily={FONT_FAMILY}
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth={2}
                shadowColor="black"
                shadowBlur={4}
                shadowOffset={{ x: 2, y: 2 }}
                draggable
                onDragEnd={handleLabelDragEnd}
                width={400}
              />
            </Layer>

            {/* Speech Text */}
            <Layer>
              <Text
                x={memeState.speechBubble.x}
                y={memeState.speechBubble.y}
                text={memeState.speechBubble.text}
                fontSize={memeState.speechBubble.fontSize}
                fontFamily={FONT_FAMILY}
                fill="#000000"
                width={memeState.speechBubble.width}
                height={memeState.speechBubble.height}
                align="center"
                verticalAlign="middle"
                wrap="word"
                draggable
                onDragEnd={handleBubbleDragEnd}
              />
            </Layer>
          </Stage>
        </div>
      </div>
      
      <p className="mt-3 text-center text-xs text-white/40">
        Drag text to reposition
      </p>
    </div>
  );
}
