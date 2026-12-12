export default function Logo() {
    return (
        <div className="bg-primary w-10 h-10 rounded-2xl relative">
            <div
                className="absolute h-5 w-5 bg-primary-foreground rounded-[8px] border-2 border-primary-foreground top-2 right-2"
            />
            <div
                className="absolute h-5 w-5 bg-primary/80 rounded-[8px] border-2 border-primary-foreground bottom-2 left-2 flex items-center justify-center backdrop-blur-[0.5px]"
            >
                <img src="/svgs/terminal.svg" alt="terminal" />
            </div>
        </div>
    )
}