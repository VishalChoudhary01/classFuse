"use client";

import { motion} from "motion/react";
import SectionTitle from "../../presentation/SectionTitle";
import FeatureCard from "./featureBento/FeatureCard";
import DuplicateFeature from "./featureBento/DuplicateFeature";
import SmallFeature from "./featureBento/SmallFeature";
import NoSetupFeature from "./featureBento/NoSetupFeature";
import WorkflowDemo from "./featureBento/WorkflowDemo";
import InstantFeature from "./featureBento/InstantFeature";
import OrderFeature from "./featureBento/OrderFeature";
import CopyFeature from "./featureBento/CopyFeature";
import HeroBackground from "../../presentation/HeroBackground";


export default function BentoFeatures() {
    return (
        <section className=" relative overflow-hidden border-t border-border dark:border-dark-border bg-background dark:bg-dark-background py-24 sm:py-28 lg:py-32 " >
            <HeroBackground />

            <div className=" relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 " >

                <div className=" grid grid-cols-1 gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16 " >
                    <SectionTitle titleNum={"03"} title={"Built to stay out of your way"} />

                    <div>
                        <motion.h2 initial={{ opacity: 0, y: 18, filter: "blur(6px)", }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", }} viewport={{ once: true, amount: 0.5, }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], }} className=" max-w-[760px] text-[38px] font-semibold leading-[1.02] tracking-[-0.05em] text-foreground dark:text-dark-foreground sm:text-[48px] lg:text-[56px] xl:text-[62px] " >
                            Clean when you need it.
                            <span className=" mt-1 block text-foreground-muted dark:text-dark-foreground-muted " >
                                Ordered when you want it.
                            </span>
                        </motion.h2>

                        <motion.p initial={{ opacity: 0, y: 10, }} whileInView={{ opacity: 1, y: 0, }} viewport={{ once: true, amount: 0.5, }} transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1], }} className=" mt-6 max-w-[680px] text-[14px] leading-7 text-foreground-muted dark:text-dark-foreground-muted sm:text-[15px] " >
                            Paste messy Tailwind classes and get one
                            clean line instantly. Extra whitespace and
                            duplicate utilities disappear while your
                            remaining class order stays untouched —
                            unless you choose Tailwind order.
                        </motion.p>
                    </div>
                </div>



                <div className=" mt-14 grid grid-cols-1 gap-3 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:grid-rows-[260px_260px] " >
                    {/* LARGE WORKFLOW */}

                    <FeatureCard className=" min-h-[470px] md:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-0 " >
                        <WorkflowDemo />
                    </FeatureCard>

                    {/* INSTANT */}

                    <FeatureCard className=" min-h-[250px] lg:col-span-5 lg:min-h-0 " >
                        <InstantFeature />
                    </FeatureCard>

                    {/* ORDER */}

                    <FeatureCard className=" min-h-[250px] lg:col-span-3 lg:min-h-0 " >
                        <OrderFeature />
                    </FeatureCard>

                    {/* COPY */}

                    <FeatureCard className=" min-h-[250px] lg:col-span-2 lg:min-h-0 " >
                        <CopyFeature />
                    </FeatureCard>
                </div>


                {/* SMALL FEATURE STRIP */}

                <div className=" mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 " >
                    {/* NEW — DUPLICATE REMOVAL */}

                    <DuplicateFeature />

                    <SmallFeature
                        index="02"
                        title="Tailwind-aware"
                        description="Responsive variants, arbitrary values, selectors, and dark-mode utilities stay intact."
                    />

                    <NoSetupFeature />
                </div>
            </div>
        </section>
    );
}


