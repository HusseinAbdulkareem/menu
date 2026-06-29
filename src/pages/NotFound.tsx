import { Button } from "antd";
import { Link } from "react-router-dom";
import { useTranslation } from "@/lib/i18n";

export function NotFound() {
  const { t, dir } = useTranslation();
  const nf = t.notFound;

  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 text-brand-ink" dir={dir}>
      <div className="text-center">
        <p className="text-8xl font-black text-brand-orange">404</p>
        <h1 className="mt-4 text-3xl font-black">{nf.heading}</h1>
        <p className="mt-3 leading-7 text-slate-600">{nf.body}</p>
        <Link to="/">
          <Button type="primary" size="large" className="mt-8">
            {nf.back}
          </Button>
        </Link>
      </div>
    </div>
  );
}
