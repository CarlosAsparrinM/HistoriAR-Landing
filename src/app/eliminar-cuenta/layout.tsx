import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eliminar Cuenta — HistoriAR",
  description:
    "Solicita la eliminación permanente de tu cuenta de HistoriAR y de todos los datos personales asociados.",
};

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
