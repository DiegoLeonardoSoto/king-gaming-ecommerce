import { useState } from "react";
import { Link } from "react-router-dom";
import { useUserContext } from "@/contexts/userContext";
import ContentContainer from "@/layout/ContentContainer";
import ProfileSidebar from "@/components/profile/ProfileSidebar";
import PersonalDataForm from "@/components/profile/PersonalDataForm";
import PurchaseHistory from "@/components/profile/PurchaseHistory";

export default function Profile() {
  const { user } = useUserContext();
  const [activeTab, setActiveTab] = useState("personal");

  if (!user) {
    return (
      <ContentContainer>
        <section className="w-full">
          <h1 className="font-heading text-3xl font-bold uppercase text-background mb-8">
            Mi Perfil
          </h1>
          <div className="flex flex-col items-center justify-center gap-6 py-16 bg-white rounded-md border border-surface">
            <p className="text-text-secondary text-lg text-center">
              Es necesario iniciar sesión para ver tu perfil.
            </p>
            <Link
              to="/login"
              state={{ from: "/profile" }}
              className="bg-background text-white px-8 py-3 rounded-md font-heading uppercase font-bold hover:bg-brand transition-colors"
            >
              INICIAR SESION
            </Link>
          </div>
        </section>
      </ContentContainer>
    );
  }

  return (
    <ContentContainer>
      <section className="w-full">
        <h1 className="font-heading text-3xl font-bold uppercase text-background mb-8">
          Mi Perfil
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-64 shrink-0">
            <ProfileSidebar
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          <div className="flex-1 min-w-0">
            {activeTab === "personal" && <PersonalDataForm />}
            {activeTab === "purchases" && <PurchaseHistory />}
          </div>
        </div>
      </section>
    </ContentContainer>
  );
}
