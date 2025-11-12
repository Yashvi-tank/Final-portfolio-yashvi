import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./Components/header/Header";
import About from "./Components/about/About";
import Footer from "./Components/footer/Footer";
import Contact from "./Components/contact/Contact";
import Experience from "./Components/experience/Experience";
import Nav from "./Components/navbar/nav";

// Lazy-load Project (heaviest section usually)
const Project = React.lazy(() => import("./Components/projects/Project"));

// Lazy-load admin pages
const AdminLogin = React.lazy(() => import("./admin/AdminLogin"));
const AdminDashboard = React.lazy(() => import("./admin/AdminDashboard"));
const ProtectedRoute = React.lazy(() => import("./admin/ProtectedRoute"));

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Nav />

      <main>
        <Suspense fallback={<div style={{ textAlign: "center", padding: "2rem" }}>Loading…</div>}>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <About />
                  <Experience />
                  <Suspense fallback={<div style={{ textAlign: "center", padding: "2rem" }}>Loading projects…</div>}>
                    <Project />
                  </Suspense>
                  <Contact />
                </>
              }
            />

            {/* Admin routes */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<div className="container" style={{ padding: "3rem 0" }}>Not Found</div>} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
