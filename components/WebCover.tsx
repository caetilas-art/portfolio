import CatoEmblem from "./CatoEmblem";

/** Capa para projetos de web sem foto: emblema giratório da Cato sobre fundo escuro com brilho âmbar. */
export default function WebCover() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-clip bg-[#0F0F0F]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(245,158,11,0.16),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#f5f5f5_1px,transparent_1px),linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]"
      />
      <div className="-mt-[18%] md:-mt-[12%]">
        <CatoEmblem variant="cover" sizeClassName="size-28 sm:size-40 md:size-56 lg:size-60" />
      </div>
    </div>
  );
}
