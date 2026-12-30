import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SmoothScrollProvider } from './components/providers/SmoothScrollProvider';
import { HomePage } from './pages/HomePage';

const ProductPage = lazy(() =>
  import('./pages/ProductPage').then((m) => ({ default: m.ProductPage }))
);
const PromptInjectionPage = lazy(() =>
  import('./pages/solutions/PromptInjectionPage').then((m) => ({ default: m.PromptInjectionPage }))
);
const DataLeakagePage = lazy(() =>
  import('./pages/solutions/DataLeakagePage').then((m) => ({ default: m.DataLeakagePage }))
);
const McpRuntimePage = lazy(() =>
  import('./pages/solutions/McpRuntimePage').then((m) => ({ default: m.McpRuntimePage }))
);
const ExcessiveAgencyPage = lazy(() =>
  import('./pages/solutions/ExcessiveAgencyPage').then((m) => ({ default: m.ExcessiveAgencyPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const DocsPage = lazy(() =>
  import('./pages/DocsPage').then((m) => ({ default: m.DocsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

export function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A] relative z-10 selection:bg-[#FF6700] selection:text-white font-sans antialiased">
          <Navbar />

          <main className="flex-1">
            <Suspense fallback={<div className="min-h-screen bg-white" />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/product" element={<ProductPage />} />
                <Route path="/solutions/prompt-injection" element={<PromptInjectionPage />} />
                <Route path="/solutions/data-leakage" element={<DataLeakagePage />} />
                <Route path="/solutions/mcp-runtime" element={<McpRuntimePage />} />
                <Route path="/solutions/excessive-agency" element={<ExcessiveAgencyPage />} />
                <Route path="/docs" element={<DocsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;
