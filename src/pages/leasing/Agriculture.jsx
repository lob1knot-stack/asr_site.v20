import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero';
import StatsCounter from '../../components/StatsCounter';
import LeaseSteps from '../../components/LeaseSteps';
import RequiredDocs from '../../components/RequiredDocs';
import GoodHands from '../../components/GoodHands';
import ApplicationForm from '../../components/ApplicationForm';
import SectionSeparator from '../../components/SectionSeparator';

function Agriculture() {
    return (
        <div className="leasing-page">
            <Hero pageKey="agriculture" />
            <StatsCounter pageKey="agriculture" />
            <SectionSeparator />
            <LeaseSteps pageKey="agriculture" />
            <SectionSeparator />
            <RequiredDocs />
            <SectionSeparator />

            <GoodHands partnerType="all" />
            <SectionSeparator />

            <ApplicationForm />
        </div>
    );
}

export default Agriculture;
