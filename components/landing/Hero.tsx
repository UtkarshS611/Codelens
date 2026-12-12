import Link from "next/link";
import { buttonVariants } from "../ui/button";
import Highlight from "../ui/highlight";

export default function Hero() {
    return (
        <section className="py-44 px-6 lg:px-0 mx-auto w-full sm:max-w-4xl h-[200vh]">
            <div className="space-y-4">
                <h1 className="font-semibold text-3xl sm:text-4xl md:text-6xl">
                    Ship Better Code. <br /> Catch Bugs Before {" "}
                    <Highlight color="#B8E954">
                        <span className="text-black">
                            They Ship.
                        </span>
                    </Highlight>{" "}
                </h1>
                <p className="text-sm">
                    CodeLens uses AI to review your GitHub pull requests, identify potential bugs, and deliver actionable feedback directly where your team works and that too with 0 COST? DAMM.
                </p>
                <Link
                    href={"/"}
                    className={`${buttonVariants({ variant: "default", size: "lg" })}`}
                >
                    Get Started
                </Link>
            </div>
        </section>
    )
}