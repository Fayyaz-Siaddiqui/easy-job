
import Layout from "@/components/layout/Layout";
// import Clients from "@/components/sections/home3/Clients";
import JobPlace from "@/components/sections/innersection/JobPlace";

export default function PlaceJob_Page() {

    return (
        <Layout headerStyle={3} footerStyle={3} breadcrumbTitle="Place Your Job" breadcrumbTitleTwo="Connect With Exceptional Talent & Scale Your Teams Faster" breadcrumbTitleThree="Employers">
            
            
            <JobPlace/>
            {/* <Clients/> */}

        </Layout>
    )
}
