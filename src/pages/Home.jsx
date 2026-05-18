import React from 'react';
import Hero from '../components/Hero';
import WhyUs from '../components/WhyUs';
import StatsCounter from '../components/StatsCounter';
import LeaseSteps from '../components/LeaseSteps';
import BuiltAroundYou from '../components/BuiltAroundYou';
import GoodHands from '../components/GoodHands';
import FAQ from '../components/FAQ';
import ApplicationForm from '../components/ApplicationForm';
import SecurityBadges from '../components/SecurityBadges';
import SectionSeparator from '../components/SectionSeparator';

function Home() {
    return (
        <>
            <Hero />
            <WhyUs />
            <SectionSeparator />
            <LeaseSteps />
            <SectionSeparator />
            <BuiltAroundYou />
            <SectionSeparator />
            <GoodHands />
            <SectionSeparator />
            <FAQ />
            <SectionSeparator />
            <ApplicationForm />
        </>
    );
}

export default Home;
