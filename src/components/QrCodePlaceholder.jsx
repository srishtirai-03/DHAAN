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
        dark: '#24451F',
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
      <div className="inline-flex h-20 w-20 items-center justify-center rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-2 text-center text-[10px] font-medium text-[#4D6648]">
        QR Unavailable
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center gap-1 rounded-lg border border-[#C8D3A8] bg-white p-1.5">
      {dataUrl ? (
        <img
          src={dataUrl}
          alt={`QR code to open ${label}`}
          width={68}
          height={68}
          className="h-[68px] w-[68px] rounded-sm"
        />
      ) : (
        <div className="h-[68px] w-[68px] animate-pulse rounded bg-[#F5E9B5]" aria-hidden="true" />
      )}
      <span className="text-[10px] font-semibold tracking-wide uppercase text-[#24451F]">
        Scan to Open
      </span>
    </div>
  );
}
