export interface MemeState {
  templateId: string;
  templateImage: string;
  speechBubble: {
    x: number;
    y: number;
    width: number;
    height: number;
    text: string;
    fontSize: number;
  };
  factoryLabel: {
    x: number;
    y: number;
    text: string;
    fontSize: number;
  };
}

export const CANVAS_SIZE = 1024;

export const FONT_FAMILY = 'Impact';

export const getDefaultMemeState = (): MemeState => ({
  templateId: 'default',
  templateImage: '/templates/template.jpg',
  speechBubble: {
    x: 5,
    y: 385,
    width: 400,
    height: 120,
    text: 'insert text here',
    fontSize: 32,
  },
  factoryLabel: {
    x: 700,
    y: 380,
    text: 'insert text here',
    fontSize: 48,
  },
});
