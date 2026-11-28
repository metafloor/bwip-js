// tsc --noEmit --strict --module nodenext chktypes-gen.mts
import bwipjs, { drawingSVG, raw, type RawOptions } from './dist/bwip-js-gen.mjs';

const options: RawOptions = { bcid: 'ean13', text: '5901234123457' };
bwipjs.raw(options);
bwipjs.raw('ean13', options.text, {});
raw({ text: '111311' }, drawingSVG()).startsWith('<svg');

// @ts-expect-error The named raw encoder requires a drawing context.
raw(options);
