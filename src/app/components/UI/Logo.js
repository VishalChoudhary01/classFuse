import Image from "next/image";
import clsx from "clsx";

import logo from "../../../../public/images/classfuze-logo.png";

export default function Logo({ className }) {
    return (
        <div
            className={clsx(
                "relative shrink-0",
                className
            )}
        >
            <Image
                src={logo}
                alt="ClassFuse logo"
                fill
                sizes="56px"
                priority
                className="select-none object-contain" 
            />
        </div>
    );
}