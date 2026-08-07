'use client'
import React from 'react'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter2 = dynamic(() => import('@/components/elements/PortfolioFilter2'), { ssr: false,})

export default function Portfolio_Page() {
  return (
    <Layout headerStyle={1} footerStyle={4} breadcrumbTitle="Portfolio Grid" breadcrumbTitleTwo="Our Network & Industry Experience are Unmatched" breadcrumbTitleThree="Portfolio">
      <section className="portfolio-grid-2 protfolio-page">
          <PortfolioFilter2/>
      </section>
    </Layout>
  );
}
