import { redirect } from "next/navigation";
import Image from "next/image";

export default function Home() {
  redirect("/fr");
}

<div className="relative mx-auto h-72 w-72 overflow-hidden rounded-2xl border-4 border-blue-500/30 shadow-2xl shadow-blue-500/20">
  <Image
    src="/image/profile/bilali.jpeg"
    alt="Photo de Bilali Djanfarou"
    fill
    priority
    className="object-cover object-top"
    sizes="(max-width: 768px) 288px, 320px"
  />
</div>