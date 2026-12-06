/** Types for the generated Hairline module beside this file (see figures/embed.mjs). */
export type HairlineRead = { textContent: string | null };
export type HairlineHandle = { set: (value: number) => void; destroy: () => void };
export type HairlineStop = [number, number] | null;
export type HairlineFigure = {
  name: string;
  means: string;
  rules: number[];
  range: [number, number, number];
  tour: HairlineStop[] | null;
  mount: (ctx: { stage: HTMLElement; svg: SVGSVGElement; read: HairlineRead }, value: number) => HairlineHandle;
};
export declare const figure: HairlineFigure;
export declare const HL: {
  inject: (root: Document | ShadowRoot) => void;
  mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement;
  tour: (stage: HTMLElement, stops: HairlineStop[], onStop?: (i: number) => void) => { stop: () => void };
  LAP: HairlineStop[];
};
