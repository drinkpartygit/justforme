import { IoCheckmark } from "react-icons/io5";

interface USPListItemProps {
  title: string;
  description: string;
}

export function USPListItem({ title, description }: USPListItemProps) {
  return (
    <li className="flex items-start gap-3 rounded-2xl border border-purple-dark-custom/40 bg-white/5 p-4">
      <div className="flex p-1 items-center justify-center rounded-full bg-purple-dark-custom/30">
        <IoCheckmark className="h-5 w-5 text-purple-light-custom" />
      </div>
      <div className="text-left">
        <h3 className="text-base font-extrabold text-white leading-snug">
          {title}
        </h3>
        <p className="text-sm text-gray-300">{description}</p>
      </div>
    </li>
  );
}
