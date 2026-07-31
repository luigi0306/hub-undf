import { ProfileView } from "@/components/profile/ProfileView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meu Perfil",
  description: "Configurações e informações do seu perfil no Hub UnDF.",
};

const MOCK_ME = {
  id: "me",
  name: "João da Silva",
  email: "joao.silva@undf.edu.br",
  role: "Estudante Ativo",
  period: "5º Período",
  course: "Engenharia de Software",
  phone: "(61) 9 0000-0000",
  initials: "JS",
};

export default function PerfilPage() {
  return <ProfileView user={MOCK_ME} isOwnProfile={true} />;
}
