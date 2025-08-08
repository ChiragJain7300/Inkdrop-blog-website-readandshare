"use client";

import ArticleSection from "@/components/ArticleSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SideSection from "@/components/SideSection";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function Home() {
  return (
    <div className="font-serif bg-gray-950 text-amber-100 w-full min-h-screen">
      <Header />
      <div className="w-full flex flex-col lg:flex-row py-12 max-w-7xl mx-auto min-h-screen">
        <ArticleSection />
        <SideSection />
      </div>
      <Footer />
    </div>
  );
}
