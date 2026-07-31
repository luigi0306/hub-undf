import { ProfileView } from "@/components/profile/ProfileView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Perfil do Usuário",
  description: "Informações do usuário no Hub UnDF.",
};

const MOCK_THIRD_PARTY = {
  id: "outro-usuario",
  name: "Maria Oliveira",
  email: "maria.oliveira@undf.edu.br",
  role: "Estudante Ativa",
  period: "3º Período",
  course: "Gestão Pública",
  phone: "",
  initials: "MO",
};

export default function ThirdPartyPerfilPage() {
  return <ProfileView user={MOCK_THIRD_PARTY} isOwnProfile={false} />;
}
