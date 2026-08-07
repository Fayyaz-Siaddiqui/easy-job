'use client'
import React from 'react'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter4 = dynamic(() => import('@/components/elements/PortfolioFilter4'), { ssr: false,})

export default function Portfolio_Page() {
  return (
    <Layout headerStyle={1} footerStyle={4} breadcrumbTitle="Portfolio Wide" breadcrumbTitleTwo="Our Network & Industry Experience are Unmatched" breadcrumbTitleThree="Portfolio">
      <section className="portfolio-wide-1 protfolio-page">
          <PortfolioFilter4/>
      </section>
    </Layout>
  );
}
