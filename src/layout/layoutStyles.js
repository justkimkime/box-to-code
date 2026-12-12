const MIN_BOX_HEIGHT = 40;
export const boxShadows = {
  없음: 'none',
  약하게: '0 2px 6px rgb(0 0 0 / 12%)',
  보통: '0 4px 12px rgb(0 0 0 / 18%)',
  강하게: '0 8px 24px rgb(0 0 0 / 24%)',
};
export const boxHoverStyles = {
  없음: null,
  '위로 이동': { transform: 'translateY(-4px)' },
  확대: { transform: 'scale(1.03)' },
  '살짝 투명하게': { opacity: '0.8' },
};

const defaultBox = {
  grow: 1, col: 'auto', row: 'auto', cols: 1, rows: 1,
  hasImage: false, image: '', imageWidth: 0, imageHeight: 0, imageFit: 'contain',
  title: '', text: '', size: 18, weight: 700, titleLineHeight: 1, titleLines: 0, txtMarginTop: 10,
  textSize: 14, textWeight: 400, textLineHeight: 1.3, textMarginTop: 6, lines: 0,
};
export const newBox = () => ({ ...defaultBox, id: crypto.randomUUID() });
const gridStart = (start, span) => start === 'auto' ? 'span ' + span : start + ' / span ' + span;

export function getLayoutStyles(settings) {
  const { mode, appearance, direction, wrap, boxesPerLine, gap, justify, align, columns, rows, fillLastLine, padding } = settings;
  const hoverStyle = boxHoverStyles[appearance.hover];
  const appearanceStyle = {
    ...(appearance.hasBackground ? { backgroundColor: appearance.background } : {}),
    border: appearance.borderWidth ? appearance.borderWidth + 'px solid ' + (appearance.borderColor || 'rgba(0, 0, 0, 0.6)') : 'none',
    borderRadius: appearance.radius + 'px',
    ...(appearance.shadow !== '없음' ? { boxShadow: boxShadows[appearance.shadow] } : {}),
    ...(hoverStyle ? { transition: Object.keys(hoverStyle)[0] + ' 160ms ease' } : {}),
  };
  const grid = mode === 'Grid';
  const useFlexLines = !grid && direction.startsWith('row') && wrap !== 'nowrap';
  const lineBasis = 'calc((100% - ' + (gap * (boxesPerLine - 1)) + 'px) / ' + boxesPerLine + ')';
  const layout = grid
    ? { display: 'grid', gridTemplateColumns: 'repeat(' + columns + ', minmax(0, 1fr))', gridTemplateRows: 'repeat(' + rows + ', minmax(' + MIN_BOX_HEIGHT + 'px, auto))', gap: gap + 'px' }
    : { display: 'flex', flexDirection: direction, flexWrap: wrap, justifyContent: justify, alignItems: align, gap: gap + 'px' };
  const boxStyle = (item) => ({
    ...(grid
      ? { gridColumn: gridStart(item.col, item.cols), gridRow: gridStart(item.row, item.rows) }
      : {
        flexGrow: useFlexLines ? Number(fillLastLine) : item.grow,
        flexBasis: useFlexLines ? lineBasis : wrap === 'wrap' ? '140px' : 'auto',
      }),
    minHeight: MIN_BOX_HEIGHT + 'px',
    boxSizing: 'border-box',
    padding: padding + 'px',
    height: appearance.height ? appearance.height + 'px' : 'auto',
  });
  return { grid, useFlexLines, layout, boxStyle, hoverStyle, appearanceStyle, defaultStyle: boxStyle(defaultBox) };
}

export const safeImage = (value) => {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
};
export const imageStyle = (item) => ({
  width: item.imageWidth ? item.imageWidth + 'px' : '100%',
  maxWidth: '100%',
  height: item.imageHeight ? item.imageHeight + 'px' : 'auto',
  aspectRatio: item.imageHeight ? 'auto' : '16 / 9',
  backgroundSize: item.imageFit,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
});
export const imageBackground = (url) => url
  ? { backgroundImage: 'url(' + JSON.stringify(url).replace(/</g, '\\3c ') + ')' }
  : {};
export const txtStyle = (item) => ({ marginTop: item.txtMarginTop + 'px' });
const lineClampStyle = (lines) => lines > 0 ? {
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: String(lines),
  overflow: 'hidden',
} : {};
export const titleStyle = (item) => ({
  display: 'block',
  fontSize: item.size + 'px',
  fontWeight: String(item.weight),
  lineHeight: String(item.titleLineHeight),
  ...lineClampStyle(item.titleLines),
});
export const textStyle = (item) => ({
  fontSize: item.textSize + 'px',
  fontWeight: String(item.textWeight),
  lineHeight: String(item.textLineHeight),
  marginTop: item.textMarginTop + 'px',
  ...lineClampStyle(item.lines),
});

export const hasText = (item) => item.title || item.text;
