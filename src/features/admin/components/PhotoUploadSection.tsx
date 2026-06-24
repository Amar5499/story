interface Props {
  photos: string[];
  onUpload: (file: File) => void;
  onRemove: (index: number) => void;
}

const PhotoUploadSection = ({
  photos,
  onUpload,
  onRemove,
}: Props) => {
  return (
    <div>
      <label className="text-sm text-stone-500">
        Photos
      </label>

      <input
        type="file"
        accept="image/*"
        className="
          mt-3
          w-full
          rounded-2xl
          border
          border-dashed
          border-stone-300
          bg-stone-50
          p-4
        "
        onChange={(e) => {
          const file = e.target.files?.[0];

          if (file) {
            onUpload(file);
          }
        }}
      />

      {photos.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="relative"
            >
              <img
                src={photo}
                alt=""
                className="
                  h-32
                  w-full
                  rounded-2xl
                  object-cover
                "
              />

              <button
                onClick={() =>
                  onRemove(index)
                }
                className="
                  absolute
                  right-2
                  top-2
                  rounded-full
                  bg-black/70
                  px-2
                  py-1
                  text-xs
                  text-white
                "
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PhotoUploadSection;