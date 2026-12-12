import { hasText, safeImage, imageStyle, imageBackground, txtStyle, titleStyle, textStyle } from './layoutStyles.js';

const escape = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const escapeJsxText = (value) => escape(value).replace(/[{}]/g, (character) => character === '{' ? '&#123;' : '&#125;');
const cssProperty = (key) => key.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase());
const differences = (style, base) => Object.entries(style).filter(([key, value]) => value !== base[key]);

export const rule = (selector, style) => selector + ' {\n' + Object.entries(style).map(([key, value]) =>
  '  ' + cssProperty(key) + ': ' + value + ';').join('\n') + '\n}';

export function generateCode(boxes, format, { grid, layout, boxStyle, defaultStyle, hoverStyle, appearanceStyle }) {
  const firstImage = boxes.find((item) => item.hasImage);
  const textBoxes = boxes.filter(hasText);
  const firstText = textBoxes[0];
  const commonImage = firstImage ? imageStyle(firstImage) : {};
  const commonTitle = firstText
    ? titleStyle({ ...firstText, titleLines: textBoxes.every((item) => item.titleLines > 0) ? firstText.titleLines : 0 })
    : {};
  const commonTxt = firstText ? txtStyle(firstText) : {};
  const commonText = firstText
    ? textStyle({ ...firstText, lines: textBoxes.every((item) => item.lines > 0) ? firstText.lines : 0 })
    : {};
  function generateMarkup(format) {
    const classAttribute = format === 'JSX' ? 'className' : 'class';
    const escapeText = format === 'JSX' ? escapeJsxText : escape;
    const styleAttribute = (style, common) => {
      const overrides = differences(style, common);
      if (overrides.length === 0) return '';
      if (format === 'JSX') return ' style={' + JSON.stringify(Object.fromEntries(overrides)).replace(/</g, '\\u003c') + '}';
      return ' style="' + escape(overrides.map(([key, value]) => cssProperty(key) + ': ' + value + ';').join(' ')) + '"';
    };
    return ['<div ' + classAttribute + '="container">', ...boxes.map((item) => {
      const url = safeImage(item.image);
      const imageEnd = format === 'JSX' ? ' />' : '>';
      const picture = item.hasImage
        ? '      <div ' + classAttribute + '="pic"' + styleAttribute({ ...imageStyle(item), ...imageBackground(url) }, commonImage) + '>' + (url ? '<img src="' + escape(url) + '" alt=""' + imageEnd : '') + '</div>\n'
        : '';
      const copy = hasText(item)
        ? '      <div ' + classAttribute + '="txt"' + styleAttribute(txtStyle(item), commonTxt) + '><b' + styleAttribute(titleStyle(item), commonTitle) + '>' + escapeText(item.title) + '</b><p' + styleAttribute(textStyle(item), commonText) + '>' + escapeText(item.text) + '</p></div>\n'
        : '';
      const content = picture + copy;
      const link = '<a href="javascript:;">' + (content ? '\n' + content + '    ' : '') + '</a>';
      return '  <div>\n    ' + link + '\n  </div>';
    }), '</div>'].join('\n');
  }
  const childSelector = '.container > div';
  const currentStyles = boxes.map(boxStyle);
  const commonStyle = Object.fromEntries(Object.entries(defaultStyle).map(([key, value]) => {
    const firstValue = currentStyles[0]?.[key];
    return [key, currentStyles.every((style) => style[key] === firstValue) ? firstValue ?? value : value];
  }));
  const exportedCommonStyle = { ...commonStyle };
  if (exportedCommonStyle.height === 'auto') delete exportedCommonStyle.height;
  if (grid && exportedCommonStyle.gridColumn === 'span 1') delete exportedCommonStyle.gridColumn;
  if (grid && exportedCommonStyle.gridRow === 'span 1') delete exportedCommonStyle.gridRow;
  const css = [
    rule('.container', layout),
    rule(childSelector, { ...appearanceStyle, minWidth: '0', ...exportedCommonStyle }),
    rule(childSelector + ' > a', { display: 'block', color: 'inherit', textDecoration: 'none' }),
    ...(hoverStyle ? [rule(childSelector + ':hover', hoverStyle)] : []),
    ...currentStyles.flatMap((style, index) => {
      const overrides = differences(style, commonStyle);
      return overrides.length ? [rule(childSelector + ':nth-child(' + (index + 1) + ')', Object.fromEntries(overrides))] : [];
    }),
    ...(firstImage ? [rule(childSelector + ' .pic', commonImage)] : []),
    ...(boxes.some((item) => item.hasImage && safeImage(item.image)) ? [rule(childSelector + ' .pic img', { display: 'none' })] : []),
    ...(firstText ? [
      rule(childSelector + ' .txt', commonTxt),
      rule(childSelector + ' .txt b', commonTitle),
      rule(childSelector + ' .txt p', commonText),
    ] : []),
  ].join('\n\n');
  return { markup: generateMarkup(format), css, previewMarkup: format === 'HTML' ? null : generateMarkup('HTML') };
}
