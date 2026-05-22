import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { Toaster, toast } from "sonner";
import Navbar from "../components/Navbar"; // Sudah diperbaiki path-nya

import Beranda from "../imports/Beranda/Beranda.tsx";
import Tentang from "../imports/Tentang/Tentang.tsx";
import Lowongan from "../imports/Lowongan/Lowongan.tsx";
import Detail from "../imports/Detail/Detail.tsx";
import Login from "../imports/Login/Login.tsx";
import Daftar from "../imports/Daftar/Daftar.tsx";
import LupaKataSandi from "../imports/LupaKataSandi/LupaKataSandi.tsx";

const PAGE_WIDTH = 1440;

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minWidth: PAGE_WIDTH, position: "relative" }}>
      <Navbar /> {/* Navbar sekarang dipanggil di sini agar muncul di semua halaman */}
      {children}
    </div>
  );
}

// ... (Simpan fungsi helper Anda di sini: getText, getAncestor, hasAncestorWithText) ...
// (Saya tidak memasukkannya agar pesan tidak terlalu panjang, tapi pastikan fungsi-fungsi ini ada di bawah PageWrapper)

function AppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // ... (Gunakan logika useEffect handleClick Anda yang lama di sini) ...

  return (
    <div ref={wrapperRef} className="size-full">
      <Routes>
        <Route path="/" element={<PageWrapper><Beranda /></PageWrapper>} />
        <Route path="/tentang" element={<PageWrapper><Tentang /></PageWrapper>} />
        <Route path="/lowongan" element={<PageWrapper><Lowongan /></PageWrapper>} />
        <Route path="/detail" element={<PageWrapper><Detail /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/daftar" element={<PageWrapper><Daftar /></PageWrapper>} />
        <Route path="/lupa-kata-sandi" element={<PageWrapper><LupaKataSandi /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><Beranda /></PageWrapper>} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="size-full min-h-screen overflow-x-auto">
        <AppRoutes />
        <Toaster position="top-right" richColors closeButton toastOptions={{ duration: 3000 }} />
      </div>
    </BrowserRouter>
  );
}