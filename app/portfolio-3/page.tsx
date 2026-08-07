'use client'
import React from 'react'
import Layout from "@/components/layout/Layout";
import dynamic from 'next/dynamic'
const PortfolioFilter3 = dynamic(() => import('@/components/elements/PortfolioFilter3'), { ssr: false,})

export default function Portfolio_Page() {
  return (
    <Layout headerStyle={1} footerStyle={4} breadcrumbTitle="Masonry View" breadcrumbTitleTwo="Our Network & Industry Experience are Unmatched" breadcrumbTitleThree="Portfolio">
      <section className="portfolio-masonry protfolio-page">
          <PortfolioFilter3/>
      </section>
    </Layout>
  );
}
