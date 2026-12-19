export interface ImageSize {
  width: number;
  height: number;
  mime: 'image/png' | 'image/jpeg' | 'image/webp' | 'unknown';
}

export function dataUrlToBuffer(dataUrl: string): { buffer: Buffer; mime: string } | null {
  const match = /^data:([^;]+);base64,(.+)$/i.exec((dataUrl || '').trim());
  if (!match) return null;
  try {
    return { mime: match[1].toLowerCase(), buffer: Buffer.from(match[2], 'base64') };
  } catch {
    return null;
  }
}

export function readImageSize(buffer: Buffer, mimeHint?: string): ImageSize | null {
  if (!buffer?.length) return null;
  const mime = mimeHint?.toLowerCase() || '';
  if (buffer[0] === 0x89 && buffer[1] === 0x50) {
    return readPngSize(buffer);
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    return readJpegSize(buffer);
  }
  if (mime.includes('png')) return readPngSize(buffer);
  if (mime.includes('jpeg') || mime.includes('jpg')) return readJpegSize(buffer);
  return readPngSize(buffer) || readJpegSize(buffer);
}

function readPngSize(buf: Buffer): ImageSize | null {
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (!width || !height || width > 20000 || height > 20000) return null;
  return { width, height, mime: 'image/png' };
}

function readJpegSize(buf: Buffer): ImageSize | null {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xc0 || marker === 0xc2) {
      const height = buf.readUInt16BE(i + 5);
      const width = buf.readUInt16BE(i + 7);
      if (width && height) return { width, height, mime: 'image/jpeg' };
      return null;
    }
  const len = buf.readUInt16BE(i + 2);
    if (len < 2) return null;
    i += 2 + len;
  }
  return null;
}