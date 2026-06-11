import clsx from "clsx";
import Image from "next/image";
import { FunctionComponent } from "react";
import BackButton from "../BackButton";

interface PageHeaderProps {
  title?: string;
  className?: string;
  href?: string;
}

const PageHeader: FunctionComponent<PageHeaderProps> = ({
  title,
  className = "bg-gray-700",
}) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <BackButton href="/players" />
      <div className="w-fll flex items-center justify-center">
        <div className="flex items-center justify-center">
          <Image
            src="/assets/bondito_name.png"
            alt="Bondito logo"
            width={260}
            height={80}
            priority
            className="h-[80px] w-[260px] object-contain"
          />
        </div>
      </div>
      <div>
        <h1 className="text-white text-4xl font-extrabold tracking-tight mb-2">
          {title}
        </h1>
        <div className={clsx("h-1 w-24 rounded-full", className)} />
      </div>
    </div>
  );
};

export default PageHeader;
