import { ChangeEvent } from "react";
import Image from "next/image";

import { UploadedPhoto } from "@/types/routine";

type DayNotesProps = {
  notes: string;
  photos: UploadedPhoto[];
  onNotesChange: (notes: string) => void;
  onPhotosChange: (photos: UploadedPhoto[]) => void;
  disabled?: boolean;
};

export default function DayNotes({
  notes,
  photos,
  onNotesChange,
  onPhotosChange,
  disabled = false,
}: DayNotesProps) {
  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    Promise.all(
      files.map(
        (file) =>
          new Promise<UploadedPhoto>((resolve) => {
            const reader = new FileReader();

            reader.onload = () => {
              resolve({
                id: `${Date.now()}-${file.name}`,
                name: file.name,
                dataUrl: typeof reader.result === "string" ? reader.result : "",
                createdAt: new Date().toISOString(),
              });
            };

            reader.readAsDataURL(file);
          }),
      ),
    ).then((uploadedPhotos) => {
      onPhotosChange([...photos, ...uploadedPhotos.filter((photo) => photo.dataUrl)]);
    });

    event.target.value = "";
  };

  const removePhoto = (photoId: string) => {
    onPhotosChange(photos.filter((photo) => photo.id !== photoId));
  };

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <h3 className="text-base font-black text-text">Notities en fotos</h3>

      <textarea
        value={notes}
        onChange={(event) => onNotesChange(event.target.value)}
        readOnly={disabled}
        className="mt-4 min-h-44 w-full resize-none rounded-lg border border-white/10 bg-background/70 p-4 text-sm leading-6 text-text placeholder:text-text/40 read-only:cursor-not-allowed read-only:opacity-70"
        placeholder="Schrijf wat je wilt onthouden over deze dag..."
      />

      <label className={`mt-3 flex items-center justify-center rounded-md border border-dashed border-white/20 bg-white/[0.06] px-4 py-3 text-sm font-black text-text/80 transition ${
        disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:bg-white/10"
      }`}>
        Foto toevoegen
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handlePhotoUpload}
          disabled={disabled}
          className="sr-only"
        />
      </label>

      {photos.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="overflow-hidden rounded-lg border border-white/10 bg-background/60"
            >
              <Image
                src={photo.dataUrl}
                alt={photo.name}
                width={320}
                height={320}
                unoptimized
                className="aspect-square w-full object-cover"
              />
              <button
                type="button"
                onClick={() => removePhoto(photo.id)}
                disabled={disabled}
                className="w-full px-2 py-2 text-xs font-black text-text/70 hover:bg-white/10 hover:text-text disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-transparent disabled:hover:text-text/70"
              >
                Verwijderen
              </button>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
