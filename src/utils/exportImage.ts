import { toPng, toSvg } from 'html-to-image';

export async function exportCardElement(
  element: HTMLElement,
  format: 'png' | 'svg',
  fileName: string,
): Promise<void> {
  const dataUrl =
    format === 'png'
      ? await toPng(element, { pixelRatio: 3, cacheBust: true })
      : await toSvg(element, { cacheBust: true });

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${fileName}.${format}`;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
