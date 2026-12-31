import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

/**
 * Generates a real, scannable QR code image encoding the verified destination URL.
 * Always paired with a descriptive text link button for accessibility.
 */
export default function QrCodePlaceholder({ url, label }) {
  const [dataUrl, setDataUrl] = useState('');

  useEffect(() => {
    let active = true;
    if (!url) {
      setDataUrl('');
      return undefined;
    }
    QRCode.toDataURL(url, {
      width: 144,
      margin: 1,
      color: {
        dark: '#204B37',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [url]);

  if (!url) {
    return (
      <div className="inline-flex h-20 w-20 items-center justify-center rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-2 text-center text-[10px] font-medium text-[#6F9272]">
        QR Unavailable
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center gap-1 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-1.5">
      {dataUrl ? (
        <img
          src={dataUrl}
          alt={`QR code to open ${label}`}
          width={68}
          height={68}
          className="h-[68px] w-[68px] rounded-sm"
        />
      ) : (
        <div className="h-[68px] w-[68px] animate-pulse rounded-sm bg-[#FFFFFF]" aria-hidden="true" />
      )}
      <span className="text-[10px] font-medium tracking-wider uppercase text-[#204B37]">
        Scan to Open
      </span>
    </div>
  );
}
