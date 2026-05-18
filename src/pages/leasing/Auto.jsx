import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero';
import StatsCounter from '../../components/StatsCounter';
import LeaseSteps from '../../components/LeaseSteps';
import RequiredDocs from '../../components/RequiredDocs';
import GoodHands from '../../components/GoodHands';
import ApplicationForm from '../../components/ApplicationForm';
import CustomSections from '../../components/CustomSections';
import SectionSeparator from '../../components/SectionSeparator';

function Auto() {
    return (
        <div className="leasing-page">
            <Hero pageKey="auto" />
            <StatsCounter pageKey="auto" />
            <SectionSeparator />
            <LeaseSteps pageKey="auto" />
            <SectionSeparator />
            <CustomSections pageKey="auto" />
            <SectionSeparator />
            <RequiredDocs />
            <SectionSeparator />

            <GoodHands partnerType="all" />
            <SectionSeparator />

            <ApplicationForm />
        </div>
    );
}

export default Auto;
