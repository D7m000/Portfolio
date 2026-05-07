import { useLang } from "../../hooks/useLang";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <span>D7M</span>
      <p>{t.footer}</p>
    </footer>
  );
}
