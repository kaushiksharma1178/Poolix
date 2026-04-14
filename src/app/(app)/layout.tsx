import { PoolixProvider } from "@/lib/store";
import { AppShell } from "@/components/app-shell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <PoolixProvider>
      <AppShell>{children}</AppShell>
    </PoolixProvider>
  );
}
