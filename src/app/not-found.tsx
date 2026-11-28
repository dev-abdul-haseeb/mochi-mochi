import Link from "next/link";
import { MochiBlob } from "@/components/Art";

export default function NotFound() {
  return (
    <section className="nf">
      <MochiBlob flavour="ube" face="wow" className="nf-blob" />
      <p className="eyebrow"><span className="dot" />404 · Oh no</p>
      <h1 className="ph-h">This page got eaten.</h1>
      <p>We looked everywhere, but someone must have snacked on it. Let&apos;s find you something sweeter.</p>
      <div className="row-btns">
        <Link className="btn" href="/">Back home</Link>
        <Link className="btn ghost" href="/menu/">See the menu</Link>
      </div>
    </section>
  );
}
