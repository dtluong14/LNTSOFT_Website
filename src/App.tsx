import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import MainLayout from './layouts/MainLayout'
import ProductPage from './pages/ProductPage'
import IndustryPage from './pages/IndustryPage'
import ServicesPage from './pages/ServicesPage'
import { AISuitePage } from './components/viewOfIndustryPage_AISUITE'
import { SmartPlannerPage } from './components/viewOfIndustryPage_SmartPlannerPage'
import { SmartFactoryPage } from './components/viewOfIndustryPage_SmartFactoryPage'
import { SmartQMSPage } from './components/viewOfIndustryPage_SmartQMSPage'
import { WorkNotePage } from './components/viewOfIndustryPage_WorkNotePage'
import { AIInsightPage } from './components/viewOfIndustryPage_AIINSIGHT'
import { SmartWarehousePage } from './components/viewOfIndustryPage_SmartWarehousePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* group pages use template Nav and footer */}
        <Route path='/' element={<MainLayout />}>
          {/* Homepage default */}
          <Route index element={<HomePage />} />
          <Route path='product' element={<ProductPage />} />
          <Route path='services' element={<ServicesPage />} />
          <Route path='industry' element={<IndustryPage />} />
          <Route path='industry/ai-suite' element={<AISuitePage />} />
          <Route path='industry/smart-planner' element={<SmartPlannerPage />} />
          <Route path='industry/smart-factory' element={<SmartFactoryPage />} />
          <Route path='industry/smart-qms' element={<SmartQMSPage />} />
          <Route path='industry/worknote' element={<WorkNotePage />} />
          <Route path='industry/ai-insight' element={<AIInsightPage />} />
          <Route path='industry/smart-warehouse' element={<SmartWarehousePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App