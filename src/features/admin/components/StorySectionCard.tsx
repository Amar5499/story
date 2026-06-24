interface Props {
  title: string;
  children: React.ReactNode;
}

const StorySectionCard = ({
  title,
  children,
}: Props) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-medium text-stone-900">
        {title}
      </h2>

      {children}
    </div>
  );
};

export default StorySectionCard;