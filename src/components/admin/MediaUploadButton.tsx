import { useEffect, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { userMessage } from '../../lib/api';
import { MEDIA_KINDS, MediaKind, uploadMedia } from '../../lib/mediaUpload';

interface Props {
  kind: MediaKind;
  onUploaded: (path: string) => void;
  /** So the form can hold back saving until the file has arrived. */
  onBusyChange: (busy: boolean) => void;
}

export function MediaUploadButton({ kind, onUploaded, onBusyChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const open = useRef(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [uploaded, setUploaded] = useState('');

  // A dialog closed mid-upload must not fill in whatever is opened next.
  useEffect(() => {
    open.current = true;
    return () => {
      open.current = false;
      onBusyChange(false);
    };
  }, []);

  const handleFile = async (file: File) => {
    setBusy(true);
    onBusyChange(true);
    setError('');
    try {
      const path = await uploadMedia(file, kind);
      if (!open.current) return;
      setUploaded(path);
      onUploaded(path);
    } catch (e) {
      if (open.current) setError(userMessage(e, "The upload didn't finish. Please try again."));
    } finally {
      if (open.current) {
        setBusy(false);
        onBusyChange(false);
      }
    }
  };

  return (
    <div className="mt-2">
      <input
        ref={input}
        type="file"
        accept={MEDIA_KINDS[kind].types.join(',')}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) void handleFile(file);
        }}
      />
      <button
        type="button"
        onClick={() => input.current?.click()}
        disabled={busy}
        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-50 px-4 py-2 text-xs font-semibold text-white"
      >
        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
        {busy ? 'Uploading…' : kind === 'image' ? 'Upload image' : 'Upload video'}
      </button>
      <p role="status" className={`mt-1 text-[11px] ${error ? 'text-rose-300' : 'text-white/60'}`}>
        {error || (uploaded && !busy ? 'Uploaded.' : '')}
      </p>
      {uploaded && kind === 'image' && <img src={uploaded} alt="Uploaded preview" className="h-20 rounded-lg object-cover" />}
      {uploaded && kind === 'video' && <video src={uploaded} controls preload="metadata" className="h-28 rounded-lg" />}
    </div>
  );
}
