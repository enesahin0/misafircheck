/** Colours, symbols and sizes shared by the board and the HTML interface. The pictures are in assets/kit/shells.webp, in the same order. */

export interface Paint { hex: number; css: string; dark: string; light: string; symbol: string }
/** Colour-blind friendly: every colour also has its own symbol and its own firework shape. */
export const PAINTS: Paint[] = [
  { hex: 0xff3b4e, css: '#ff3b4e', dark: '#b81f3a', light: '#ff9aa0', symbol: 'heart' },
  { hex: 0xffb300, css: '#ffb300', dark: '#c98a00', light: '#ffe08a', symbol: 'star' },
  { hex: 0x1fbf50, css: '#1fbf50', dark: '#0f8a45', light: '#a4f3c4', symbol: 'clover' },
  { hex: 0x19bdf5, css: '#19bdf5', dark: '#0a78b8', light: '#a9e8ff', symbol: 'drop' },
  { hex: 0xa441ea, css: '#a441ea', dark: '#6a1fb0', light: '#dcb2ff', symbol: 'moon' },
  { hex: 0xff5cb6, css: '#ff5cb6', dark: '#c23a8b', light: '#ffc4e6', symbol: 'flower' },
  { hex: 0xff7a1a, css: '#ff7a1a', dark: '#b8500a', light: '#ffc793', symbol: 'bolt' },
  { hex: 0xeaf2ff, css: '#eaf2ff', dark: '#93a4c8', light: '#ffffff', symbol: 'ring' },
  { hex: 0x2f5cff, css: '#2f5cff', dark: '#1c34ad', light: '#a1b4ff', symbol: 'square' },
];

export const TUBE_W = 1.3, TUBE_H = 4.36; // tube size measured in shells
export const STEP = 0.94;                 // vertical distance between shells
