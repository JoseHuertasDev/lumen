import { LocaleProvider } from "@/components/LocaleProvider";
import { ScienceApp } from "@/components/ScienceApp";

export default function HomePage() {
  return (
    <LocaleProvider>
      <ScienceApp />
    </LocaleProvider>
  );
}
