'use client'
import React from 'react'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), { ssr: false,})

export default function Portfolio_Page() {
  return (
    <Layout headerStyle={1} footerStyle={4} breadcrumbTitle="Portfolio Grid" breadcrumbTitleTwo="Our Network & Industry Experience are Unmatched" breadcrumbTitleThree="Portfolio">
      <section className="portfolio-grid-1 protfolio-page">
          <PortfolioFilter1/>
      </section>
    </Layout>
  );
}
