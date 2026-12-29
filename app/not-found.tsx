import { assetPath } from "@/lib/asset-path";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="flex flex-col items-center gap-8">
        <p className="label">Error · Page not found</p>
        <h1>404</h1>
        <p className="max-w-md text-[1.3rem] leading-tight">
          That page isn’t here. The rest of the portfolio is.
        </p>
        <a className="block-link border" href={assetPath("/")}>
          <strong>
            Return home <span aria-hidden="true" className="arrow arrow-out">↗</span>
          </strong>
        </a>
      </div>
    </main>
  );
}
