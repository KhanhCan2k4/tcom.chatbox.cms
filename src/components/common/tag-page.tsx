interface ITagPageCustomProps {
  title: string;
}

export default function TagPageCustom({ title }: ITagPageCustomProps) {
  return (
    <div className="flex justify-between items-stretch pb-6 border-b dark:border-gray-700 border-gray-300">
      <div className="flex flex-col justify-between gap-3">
        <h2 className="text-xl font-semibold dark:text-gray-200 text-gray-900">
          {title}
        </h2>
      </div>
    </div>
  );
}
