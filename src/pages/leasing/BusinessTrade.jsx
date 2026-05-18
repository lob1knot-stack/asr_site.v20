import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero';
import StatsCounter from '../../components/StatsCounter';
import LeaseSteps from '../../components/LeaseSteps';
import RequiredDocs from '../../components/RequiredDocs';
import GoodHands from '../../components/GoodHands';
import ApplicationForm from '../../components/ApplicationForm';
import SectionSeparator from '../../components/SectionSeparator';

function BusinessTrade() {
    return (
        <div className="leasing-page">
            <Hero pageKey="businessTrade" />
            <StatsCounter pageKey="businessTrade" />
            <SectionSeparator />
            <LeaseSteps pageKey="businessTrade" />
            <SectionSeparator />
            <RequiredDocs />
            <SectionSeparator />

            <GoodHands partnerType="all" />
            <SectionSeparator />

            <ApplicationForm />
        </div>
    );
}

export default BusinessTrade;
