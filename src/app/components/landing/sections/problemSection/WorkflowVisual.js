import AgentOutput from "./AgentOutput";
import FuseConnector from "./FuseConnector";
import CleanOutput from "./CleanOutput";
import GeminiBorder from "@/app/components/HOC/motion/GeminiBorder";

function WorkflowVisual() {
    return (
        <div className=" relative grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1fr_110px_1fr] lg:gap-0 " >
            <AgentOutput />

            <FuseConnector />
            <GeminiBorder continuous>
            <CleanOutput />
            </GeminiBorder>
        </div>
    );
}

export default WorkflowVisual